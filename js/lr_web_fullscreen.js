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
