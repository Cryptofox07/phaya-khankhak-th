// lr_web_fullscreen.js — web build only (LightRukGame)
// Mobile/tablet: the first tap puts the page into fullscreen (hides the browser
// bar + status bar) and locks landscape where the browser allows it (Android).
// Browsers only allow fullscreen from a user tap, so it cannot happen on load.
// If the player leaves fullscreen (Back button), the next tap re-enters it,
// up to MAX_AUTO times, so a player who keeps leaving is not forced back in.
(function () {
    "use strict";
    var ua = navigator.userAgent || "";
    var touch = ("ontouchstart" in window) || (navigator.maxTouchPoints || 0) > 0;
    var mobile = /Android|iPhone|iPad|iPod|Mobi|Tablet/i.test(ua) || (touch && /Macintosh/.test(ua));
    if (!mobile) return;

    var MAX_AUTO = 3;
    var tries = 0;
    var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
    var installed = mq("(display-mode: fullscreen)") || mq("(display-mode: standalone)") || navigator.standalone === true;

    function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }

    function lockLandscape() {
        try {
            if (screen.orientation && screen.orientation.lock) {
                var p = screen.orientation.lock("landscape");
                if (p && p.catch) p.catch(function () {});
            }
        } catch (e) { /* not supported */ }
    }

    function enter() {
        if (installed) { lockLandscape(); return; }
        if (isFs() || tries >= MAX_AUTO) return;
        var el = document.documentElement;
        var req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (!req) return; // iPhone Safari: use "Add to Home Screen" instead
        tries++;
        try {
            var p = req.call(el, { navigationUI: "hide" });
            if (p && p.then) p.then(lockLandscape).catch(function () {});
            else lockLandscape();
        } catch (e) { /* ignore */ }
    }

    // touchend / click count as a user gesture for the Fullscreen API
    document.addEventListener("touchend", enter, { passive: true, capture: true });
    document.addEventListener("click", enter, true);

    // let the game re-fit its canvas after the size changes
    var refit = function () { try { window.dispatchEvent(new Event("resize")); } catch (e) {} };
    document.addEventListener("fullscreenchange", function () { setTimeout(refit, 250); });
    document.addEventListener("webkitfullscreenchange", function () { setTimeout(refit, 250); });
})();

// ---------------------------------------------------------------------------
// Auto-retry for data/*.json on the web. A phone on mobile data sometimes drops
// one of the ~100 requests at boot, and MZ then stops on "Failed to load ...
// Retry". Network errors (status 0) and server errors (5xx) are retried up to 4
// times with a short wait before MZ's own error screen is shown. A real 404 is
// passed to MZ straight away, as before.
// ---------------------------------------------------------------------------
(function () {
    "use strict";
    var MAX = 4, tries = {};
    function patch() {
        var DM = window.DataManager;
        if (!DM || DM.__lrRetry) return;
        DM.__lrRetry = true;
        var origErr = DM.onXhrError, origLoad = DM.onXhrLoad;
        DM.onXhrError = function (name, src, url) {
            var n = (tries[url] || 0) + 1;
            tries[url] = n;
            if (n <= MAX) {
                var self = this;
                setTimeout(function () { self.loadDataFile(name, src); }, 700 * n);
                return;
            }
            origErr.call(this, name, src, url);
        };
        DM.onXhrLoad = function (xhr, name, src, url) {
            if (xhr.status >= 400 && xhr.status < 500) { origErr.call(this, name, src, url); return; }
            origLoad.call(this, xhr, name, src, url);
        };
    }
    // patch right before the game starts (all engine scripts and plugins loaded)
    var wait = setInterval(function () {
        var SM = window.SceneManager;
        if (!SM || !SM.run) return;
        clearInterval(wait);
        var run = SM.run;
        SM.run = function () { patch(); return run.apply(this, arguments); };
    }, 5);
})();

// ---------------------------------------------------------------------------
// Mobile lite (web build, phones/tablets only). The PC version is untouched.
// 1) Before plugins start, lower the heavy settings:
//    mz3d (3D maps): render at 70% resolution, no anti-aliasing, no dynamic or
//    soft shadows, no bump/specular/emissive maps, shorter view distance.
//    TRP particles: cap the particle count. LR_WebLite: always on, bloom off.
//    LR_Preload: start fetching the next maps at once, 4 files at a time.
// 2) While the title screen is shown, quietly download the prologue (Map080)
//    pictures and sounds into the browser cache, so the story pictures do not
//    arrive late on mobile data.
// ---------------------------------------------------------------------------
(function () {
    "use strict";
    var ua = navigator.userAgent || "";
    var touch = ("ontouchstart" in window) || (navigator.maxTouchPoints || 0) > 0;
    var mobile = /Android|iPhone|iPad|iPod|Mobi|Tablet/i.test(ua) || (touch && /Macintosh/.test(ua));
    if (!mobile) return;

    var OVERRIDES = {
        "mz3d": {
            resScale: "0.7", antialiasing: "false", softShadows: "false",
            dynShadowEnabled: "false", defShadowQuality: "LOW",
            useBumpTexture: "false", useSpecularTexture: "false", useEmissiveTexture: "false",
            renderDist: "18", lightLimit: "4"
        },
        "TRP_ParticleMZ": { maxParticles: "1200" },
        "LR_WebLite": { Default: "on", Bloom: "true" },
        "LR_Preload": { StartDelay: "0", Concurrent: "4" }
    };
    var FIRST_MAP = 80;

    function applyOverrides(list) {
        if (!Array.isArray(list)) return;
        list.forEach(function (p) {
            var ov = p && OVERRIDES[p.name];
            if (!ov || !p.parameters) return;
            Object.keys(ov).forEach(function (k) {
                if (k in p.parameters || p.name !== "mz3d") p.parameters[k] = ov[k];
            });
        });
    }

    function prefetchMap(mapId) {
        if (!window.$dataSystem || !window.Utils) return;
        var pad = ("000" + mapId).slice(-3);
        var imgSuf = Utils.hasEncryptedImages() ? "_" : "";
        var audSuf = Utils.hasEncryptedAudio() ? "_" : "";
        var ext = (window.AudioManager && AudioManager.audioFileExt) ? AudioManager.audioFileExt() : ".ogg";
        fetch("data/Map" + pad + ".json").then(function (r) { return r.json(); }).then(function (map) {
            var urls = {};
            var add = function (u) { urls[u] = true; };
            var aud = function (folder, o) { if (o && o.name) add("audio/" + folder + Utils.encodeURI(o.name) + ext + audSuf); };
            (map.events || []).forEach(function (ev) {
                if (!ev) return;
                ev.pages.forEach(function (pg) {
                    pg.list.forEach(function (c) {
                        var a = c.parameters || [];
                        if (c.code === 231 && a[1]) add("img/pictures/" + Utils.encodeURI(a[1]) + ".png" + imgSuf);
                        else if (c.code === 241) aud("bgm/", a[0]);
                        else if (c.code === 245) aud("bgs/", a[0]);
                        else if (c.code === 249) aud("me/", a[0]);
                        else if (c.code === 250) aud("se/", a[0]);
                    });
                });
            });
            var queue = Object.keys(urls), running = 0;
            var next = function () {
                while (running < 3 && queue.length) {
                    running++;
                    fetch(queue.shift(), { priority: "low" }).catch(function () {}).then(function () { running--; next(); });
                }
            };
            next();
        }).catch(function () {});
    }

    // 1) parameter overrides, applied just before plugins are set up
    var w1 = setInterval(function () {
        var PM = window.PluginManager;
        if (!PM || !PM.setup) return;
        clearInterval(w1);
        var setup = PM.setup;
        PM.setup = function (plugins) {
            try { applyOverrides(plugins); } catch (e) {}
            return setup.apply(this, arguments);
        };
    }, 2);

    // 2) title-screen prefetch of the first map (once per page load)
    var w2 = setInterval(function () {
        var SM = window.SceneManager;
        if (!SM || !SM.run) return;
        clearInterval(w2);
        var run = SM.run, done = false;
        SM.run = function () {
            if (window.Scene_Title) {
                var start = Scene_Title.prototype.start;
                Scene_Title.prototype.start = function () {
                    start.apply(this, arguments);
                    if (!done) { done = true; setTimeout(function () { prefetchMap(FIRST_MAP); }, 500); }
                };
            }
            return run.apply(this, arguments);
        };
    }, 5);
})();

// ---------------------------------------------------------------------------
// Browser extensions (crypto wallets etc.) sometimes reject a promise inside
// the page, e.g. {code:-32603,message:"Internal JSON-RPC error."}. MZ treats
// every unhandled rejection as a fatal game error ("Error [object Object]").
// Ignore rejections that do not come from the game: values that are not Error
// objects, and errors whose stack points into an extension.
// ---------------------------------------------------------------------------
(function () {
    "use strict";
    var w = setInterval(function () {
        var SM = window.SceneManager;
        if (!SM || !SM.onReject) return;
        clearInterval(w);
        var orig = SM.onReject;
        SM.onReject = function (event) {
            var r = event && event.reason;
            var stack = String((r && r.stack) || "");
            if (!(r instanceof Error) || /(chrome|moz|safari-web)-extension:\/\//.test(stack)) {
                try { if (event.preventDefault) event.preventDefault(); } catch (e) {}
                try { console.warn("[LR web] ignored outside promise rejection", r); } catch (e) {}
                return;
            }
            return orig.apply(this, arguments);
        };
    }, 2);
})();

// ---------------------------------------------------------------------------
// On-screen field-skill button for touch screens (web build).
// LR_FieldSkills (dig for treasure / raise spirits) opens only with the F key,
// so phones had no way to use it. This adds a round button above the sword
// button whenever LR_TouchPad is showing and a field skill can be used here.
// Pressing it sends the same key the plugin listens for.
// ---------------------------------------------------------------------------
(function () {
    "use strict";
    var btn = null, sig = "", shown = false, tick = 0, usable = false;
    var ICON = '<svg viewBox="0 0 24 24" width="60%" height="60%" style="pointer-events:none">' +
        '<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z" fill="#d9a520" stroke="#333" stroke-width="0.9"/>' +
        '<circle cx="18.5" cy="18.5" r="2" fill="#f4f1e6" stroke="#333" stroke-width="0.8"/></svg>';

    function sym() {
        var P = PluginManager.parameters("LR_FieldSkills");
        var key = Number(P.HotKey === undefined ? 70 : P.HotKey);
        if (!key) return null;
        if (!Input.keyMapper[key]) Input.keyMapper[key] = "lrField";
        return Input.keyMapper[key];
    }
    function press(ev) {
        ev.preventDefault(); ev.stopPropagation();
        var s = sym();
        if (!s) return;
        btn.style.transform = "scale(0.94)";
        Input._currentState[s] = true;
        setTimeout(function () { Input._currentState[s] = false; btn.style.transform = ""; }, 120);
    }
    function build() {
        var TP = PluginManager.parameters("LR_TouchPad");
        var opa = Math.min(100, Math.max(0, Number(TP.Opacity === undefined ? 55 : TP.Opacity))) / 100;
        btn = document.createElement("div");
        btn.id = "lrFieldBtn";
        btn.style.cssText = "position:absolute;border-radius:50%;display:none;align-items:center;justify-content:center;" +
            "touch-action:none;pointer-events:auto;user-select:none;-webkit-user-select:none;z-index:6;" +
            "background:rgba(255,255,255,0.85);box-shadow:0 0 0 3px rgba(0,0,0,0.35) inset, 0 2px 8px rgba(0,0,0,0.35);opacity:" + opa + ";";
        btn.innerHTML = ICON;
        btn.addEventListener("touchstart", press, { passive: false });
        btn.addEventListener("mousedown", press);
        document.body.appendChild(btn);
    }
    function layout() {
        var cv = Graphics._canvas;
        if (!cv) return;
        var r = cv.getBoundingClientRect();
        var s = [r.left, r.top, r.width, r.height, window.scrollX, window.scrollY].join(",");
        if (s === sig) return;
        sig = s;
        var TP = PluginManager.parameters("LR_TouchPad");
        var scale = Math.min(200, Math.max(50, Number(TP.Scale === undefined ? 100 : TP.Scale))) / 100;
        var margin = Math.max(0, Number(TP.Margin === undefined ? 18 : TP.Margin));
        // same grid as the sword button of LR_FieldStrike, one step higher
        var k = (r.width / Graphics.width) * scale, m = margin * k;
        var b = Math.min(r.width * 0.115, 84 * k), bs = b * 0.82, sw = bs * 0.95;
        var right = m + b * 1.05 + (bs - sw) / 2, bottom = m + bs * 1.25 + sw * 1.18;
        btn.style.width = btn.style.height = sw + "px";
        btn.style.left = (r.left + window.scrollX + r.width - right - sw) + "px";
        btn.style.top = (r.top + window.scrollY + r.height - bottom - sw) + "px";
    }
    function want() {
        if (!window.LR_TouchPad || !LR_TouchPad.isVisible() || !window.LR_FieldSkills) return false;
        var sc = SceneManager._scene;
        if (!(sc instanceof Scene_Map) || !window.$gamePlayer || !window.$gameMap) return false;
        if ($gameMessage.isBusy() || $gameMap.isEventRunning() || $gamePlayer.isInVehicle()) return false;
        if (tick++ % 20 === 0) {
            try { usable = LR_FieldSkills.candidates().length > 0; } catch (e) { usable = false; }
        }
        return usable;
    }
    function update() {
        var v = want();
        if (v && !btn) build();
        if (!btn) return;
        if (v !== shown) { shown = v; btn.style.display = v ? "flex" : "none"; if (v) sig = ""; }
        if (v) layout();
    }
    window.addEventListener("resize", function () { sig = ""; });
    var w = setInterval(function () {
        var SM = window.SceneManager;
        if (!SM || !SM.run) return;
        clearInterval(w);
        var run = SM.run;
        SM.run = function () {
            var upd = SM.updateScene;
            SM.updateScene = function () { upd.call(this); try { update(); } catch (e) {} };
            return run.apply(this, arguments);
        };
    }, 5);
})();

// ---------------------------------------------------------------------------
// Battle loading on slow connections (web build, every device).
// Problem seen on mobile data: the battle started while the enemies' Dragonbones
// files and the party's battle pictures were still downloading, so characters
// were invisible for a long time, and background preloads of the next maps were
// competing for bandwidth.
//  1) Gate: the battle scene does not start until the files it asked for have
//     arrived (pending XHR, Dragonbones queue) and the enemy/party battle files
//     have been fetched. The normal loading screen stays up meanwhile.
//     Safety timeout 45 s, after which the battle starts anyway.
//  2) Low-priority background fetches (LR_Preload and the ones in this file)
//     are held while a battle scene is loading or running.
//  3) While the player is on a map, battle files are downloaded in the
//     background: a fixed list (js/lr_web_battle_manifest.json) plus the
//     Dragonbones files of every troop that can be fought on that map.
// ---------------------------------------------------------------------------
(function () {
    "use strict";
    var pendingXhr = 0, held = [], manifest = null, fetched = {}, queue = [], running = 0;
    var origFetch = window.fetch ? window.fetch.bind(window) : null;
    if (!origFetch) return;

    // --- pending XHR counter (images, json, effects; not audio / movies) ---
    var xo = XMLHttpRequest.prototype.open, xs = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (m, url) { this.__lrUrl = String(url || ""); return xo.apply(this, arguments); };
    XMLHttpRequest.prototype.send = function () {
        if (!/(^|\/)(audio|movies)\//.test(this.__lrUrl)) {
            pendingXhr++;
            var done = false;
            this.addEventListener("loadend", function () { if (!done) { done = true; pendingXhr--; } });
        }
        return xs.apply(this, arguments);
    };

    function inBattle() {
        var SM = window.SceneManager;
        if (!SM || !window.Scene_Battle) return false;
        return (SM._scene instanceof Scene_Battle) || (SM._nextScene instanceof Scene_Battle);
    }

    // --- hold low-priority fetches during battle ---
    window.fetch = function (input, init) {
        if (init && init.priority === "low" && inBattle()) {
            return new Promise(function (resolve, reject) {
                held.push(function () { origFetch(input, init).then(resolve, reject); });
            });
        }
        return origFetch(input, init);
    };
    function releaseHeld() { var h = held; held = []; h.forEach(function (f) { try { f(); } catch (e) {} }); }

    // --- url helpers ---
    function enc(path) { return path.split("/").map(function (p) { return encodeURIComponent(p); }).join("/"); }
    function fixAudio(u) {
        if (u.indexOf("audio/") !== 0 || !window.AudioManager || !AudioManager.audioFileExt) return u;
        return u.replace(/\.ogg_$/, AudioManager.audioFileExt() + "_");
    }
    function get(u, low) {           // warm the HTTP cache once per url
        if (fetched[u]) return fetched[u];
        var opt = low ? { priority: "low" } : {};
        fetched[u] = origFetch(enc(fixAudio(u)), opt).then(function (r) { return r.ok ? r.arrayBuffer() : null; })
            .then(function () { return true; }, function () { delete fetched[u]; return false; });
        return fetched[u];
    }
    function dbFiles(enemy) {
        var out = [], note = (enemy && enemy.note) || "";
        var m = /<Dragonbones Battler:\s*([^>\r\n]+)>/i.exec(note) || /<Dragonbones Battler Settings>[\s\S]*?Battler:\s*([^\r\n]+)/i.exec(note);
        if (m) {
            var n = m[1].trim();
            out.push("dragonbones_assets/" + n + "_ske.json", "dragonbones_assets/" + n + "_tex.json", "dragonbones_assets/" + n + "_tex.png");
        }
        return out;
    }
    function troopFiles(troopId) {
        var out = [], t = window.$dataTroops && $dataTroops[troopId];
        if (!t) return out;
        t.members.forEach(function (mem) { out = out.concat(dbFiles($dataEnemies[mem.enemyId])); });
        return out;
    }
    function partyFiles() {
        var out = [];
        if (!manifest || !window.$gameParty) return out;
        out = out.concat(manifest.core || []);
        $gameParty.members().forEach(function (a) { out = out.concat(manifest["a" + a.actorId()] || []); });
        return out;
    }

    // --- background queue (only outside battle) ---
    function pump() {
        while (running < 2 && queue.length && !inBattle()) {
            var u = queue.shift();
            if (fetched[u]) continue;
            running++;
            get(u, true).then(function () { running--; pump(); });
        }
    }
    function enqueue(list) { list.forEach(function (u) { if (!fetched[u] && queue.indexOf(u) < 0) queue.push(u); }); pump(); }
    function mapTroops() {
        var ids = {}, m = window.$dataMap;
        if (!m) return [];
        (m.encounterList || []).forEach(function (e) { ids[e.troopId] = 1; });
        (m.events || []).forEach(function (ev) {
            if (!ev) return;
            ev.pages.forEach(function (pg) {
                pg.list.forEach(function (c) { if (c.code === 301 && c.parameters[0] === 0) ids[c.parameters[1]] = 1; });
            });
        });
        return Object.keys(ids).map(Number);
    }
    function planMap() {
        var list = [];
        mapTroops().forEach(function (id) { list = list.concat(troopFiles(id)); });
        enqueue(list.concat(partyFiles()));
    }

    // --- hooks ---
    var w = setInterval(function () {
        var SM = window.SceneManager;
        if (!SM || !SM.run) return;
        clearInterval(w);
        var run = SM.run;
        SM.run = function () {
            try { install(); } catch (e) {}
            return run.apply(this, arguments);
        };
    }, 5);

    function install() {
        origFetch("js/lr_web_battle_manifest.json").then(function (r) { return r.ok ? r.json() : null; })
            .then(function (j) { manifest = j; }, function () {});

        var mapStart = Scene_Map.prototype.start;
        Scene_Map.prototype.start = function () {
            mapStart.apply(this, arguments);
            try { releaseHeld(); setTimeout(planMap, 1500); } catch (e) {}
        };

        var create = Scene_Battle.prototype.create;
        Scene_Battle.prototype.create = function () {
            create.apply(this, arguments);
            try {
                var list = partyFiles(), self = this;
                $gameTroop.members().forEach(function (e) { list = list.concat(dbFiles(e.enemy())); });
                this._lrGate = { t: 0, quiet: 0, left: 0, done: false };
                list.forEach(function (u) {
                    self._lrGate.left++;
                    get(u, false).then(function () { self._lrGate.left--; });
                });
            } catch (e) { this._lrGate = null; }
        };

        var ready = Scene_Battle.prototype.isReady;
        Scene_Battle.prototype.isReady = function () {
            var ok = ready.apply(this, arguments);
            var g = this._lrGate;
            if (!g || g.done) return ok;
            g.t++;
            var db = window.DragonbonesManager, busy = !ok || pendingXhr > 0 || g.left > 0;
            try {
                if (db && db.LoadQueue && db.LoadQueue.length > 0) busy = true;
                if (window.PIXI && PIXI.Loader && PIXI.Loader.shared && PIXI.Loader.shared.loading) busy = true;
            } catch (e) {}
            g.quiet = busy ? 0 : g.quiet + 1;
            if (g.t > 60 * 45) { g.done = true; return ok; }      // safety: never block forever
            if (g.quiet >= 12) { g.done = true; return true; }
            return false;
        };

        var term = Scene_Battle.prototype.terminate;
        Scene_Battle.prototype.terminate = function () {
            term.apply(this, arguments);
            setTimeout(function () { if (!inBattle()) { releaseHeld(); pump(); } }, 300);
        };
    }
})();
