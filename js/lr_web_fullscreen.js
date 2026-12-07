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
