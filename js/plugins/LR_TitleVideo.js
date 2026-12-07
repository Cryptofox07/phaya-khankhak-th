/*:
 * @target MZ
 * @plugindesc v1.1 ใช้วิดีโอวนซ้ำเป็นฉากหลังหน้า Title (webm/mp4)
 * @author LR
 *
 * @param File
 * @text ไฟล์วิดีโอ (ในโฟลเดอร์ movies ไม่ต้องใส่นามสกุล)
 * @default Title_Loop
 *
 * @param FadeIn
 * @text เฟดเข้า (เฟรม)
 * @type number
 * @default 60
 *
 * @help
 * วางไฟล์ movies/Title_Loop.webm (และ Title_Loop.mp4 สำรองได้)
 * ตั้งภาพ Title 1 ใน Database > System 1 เป็นเฟรมแรกของวิดีโอ (Title_Loop)
 * ภาพนั้นจะแสดงระหว่างรอวิดีโอโหลด แล้ววิดีโอจะค่อยๆ เฟดทับ
 * วิดีโอเล่นแบบไม่มีเสียง (เพลง Title ใช้ BGM ปกติ)
 * v1.1: แก้ Error "AbortError: The play() request was interrupted by a call to pause()"
 *       ตอนกดออกจาก Title เร็วๆ (หยุดวิดีโอหลังคำสั่ง play เสร็จก่อน)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TitleVideo");
    const FILE = P.File || "Title_Loop";
    const FADE = Number(P.FadeIn || 60);

    const makeVideo = () => {
        const v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true;
        v.setAttribute("playsinline", ""); v.crossOrigin = "anonymous";
        const ext = v.canPlayType("video/webm") ? ".webm" : ".mp4";
        v.src = "movies/" + FILE + ext;
        return v;
    };

    const safePlay = v => {
        if (!v || v._lrDead || v._lrPlay) return;
        const p = v.play();
        if (p && p.then) {
            v._lrPlay = p;
            const done = () => { v._lrPlay = null; };
            p.then(done, done);
        }
    };
    const killVideo = v => {
        v._lrDead = true;
        const kill = () => { try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} };
        if (v._lrPlay) v._lrPlay.then(kill, kill); else kill();
    };
    // กัน AbortError จาก play() ที่ถูก pause ขัด ไม่ให้ขึ้นหน้า Error ของเกม
    window.addEventListener("unhandledrejection", ev => {
        const r = ev.reason;
        if (r && r.name === "AbortError" && /play\(\)/.test(String(r.message))) {
            ev.preventDefault(); ev.stopImmediatePropagation();
        }
    });

    const _createBackground = Scene_Title.prototype.createBackground;
    Scene_Title.prototype.createBackground = function() {
        _createBackground.call(this);
        try {
            this._lrVideo = makeVideo();
            const tex = PIXI.Texture.from(this._lrVideo, { resourceOptions: { autoPlay: false } });
            this._lrVideoSprite = new PIXI.Sprite(tex);
            this._lrVideoSprite.alpha = 0;
            this._lrVideoSprite.width = Graphics.width;
            this._lrVideoSprite.height = Graphics.height;
            const idx = this.children.indexOf(this._backSprite2);
            this.addChildAt(this._lrVideoSprite, idx >= 0 ? idx : 1);
            safePlay(this._lrVideo);
        } catch (e) {
            console.warn("LR_TitleVideo:", e);
        }
    };

    const _update = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _update.call(this);
        const s = this._lrVideoSprite, v = this._lrVideo;
        if (s && v && v.readyState >= 2) {
            s.width = Graphics.width; s.height = Graphics.height;
            if (s.alpha < 1) s.alpha = Math.min(1, s.alpha + 1 / Math.max(1, FADE));
            if (v.paused) safePlay(v);
        }
    };

    const _terminate = Scene_Title.prototype.terminate;
    Scene_Title.prototype.terminate = function() {
        _terminate.call(this);
        if (this._lrVideo) {
            killVideo(this._lrVideo);
            this._lrVideo = null;
        }
        if (this._lrVideoSprite) { this._lrVideoSprite.destroy({ texture: true, baseTexture: true }); this._lrVideoSprite = null; }
    };
})();
