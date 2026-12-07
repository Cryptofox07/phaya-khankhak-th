/*:
 * @target MZ
 * @plugindesc [v1.0] เอฟเฟกต์เสริมของท่าต่อสู้: ย้อมสีแอนิเมชัน · เอฟเฟกต์ตอนเริ่มท่า · ลมกว้าง + ควันตอนลงพื้น (ตั้งด้วยแท็กใน Note ของสกิล)
 * @author LightRukGame (Claude)
 * @help
 * ใส่แท็กใน Note ของสกิล (ใช้กับท่ากระโดดฟ้าของผี สกิล 317 / 319):
 *   <LR Anim Hue: 160>          ย้อมสีแอนิเมชันทุกตัวที่เล่นระหว่างท่านี้ (หมุนสีเป็นองศา 160 = เขียว → ม่วง) และเปลี่ยนแสงแฟลชเป็นสีม่วง
 *   <LR Start Anim: 411>        เล่นแอนิเมชันนี้ทันทีที่เริ่มท่า (บนฝ่ายตรงข้ามของผู้ใช้ท่า)
 *   <LR Land Fx: 93, 42, 190>   หลังเริ่มท่า 42 เฟรม เล่นแอนิเมชัน 93 ขยาย 190% ที่ตัวผู้ใช้ท่า พร้อมควันแผ่กว้างบังขา
 * ไม่มีพารามิเตอร์ ไม่มีไฟล์ภาพเพิ่ม (ควันวาดเอง) · วางไว้ล่างสุดของรายการปลั๊กอิน
 */
(() => {
    "use strict";
    const FX = (window.LR_SkyJumpFx = { version: "1.0" });
    let hue = 0, hueUntil = 0, hueSubject = null; const timers = []; const smokes = []; const wideIds = {};
    const tag = (item, key) => { if (!item || !item.note) return null; const m = item.note.match(new RegExp("<" + key + "\\s*:\\s*([^>]+)>", "i")); return m ? m[1].trim() : null; };
    const now = () => Graphics.frameCount;

    FX.onActionStart = function(subject, action) {
        try {
            const item = action && action.item ? action.item() : null;
            const h = tag(item, "LR Anim Hue");
            if (h !== null) { hue = Number(h) || 0; hueUntil = now() + 360; hueSubject = subject; }
            else if (subject !== hueSubject) { hue = 0; }
            const sa = tag(item, "LR Start Anim");
            if (sa && subject && subject.opponentsUnit) { const tg = subject.opponentsUnit().aliveMembers(); if (tg.length) $gameTemp.requestAnimation(tg, Number(sa)); }
            const lf = tag(item, "LR Land Fx");
            if (lf) { const p = lf.split(",").map(s => Number(s.trim())); timers.push({ at: now() + (p[1] || 42), subject: subject, anim: p[0] || 0, scale: p[2] || 190 }); }
        } catch (e) { console.warn("LR_SkyJumpFx", e); }
    };

    const _startAction = BattleManager.startAction;
    BattleManager.startAction = function() {
        const s = this._subject; const a = s && s.currentAction ? s.currentAction() : null;
        if (s && a) FX.onActionStart(s, a);
        _startAction.apply(this, arguments);
    };

    const _setup = Sprite_Animation.prototype.setup;
    Sprite_Animation.prototype.setup = function(targets, animation) {
        _setup.apply(this, arguments);
        if (hue && now() <= hueUntil && animation && $gameParty.inBattle()) {
            const f = new ColorFilter(); f.setHue(hue); this.filters = (this.filters || []).concat([f]); this.filterArea = new Rectangle(0, 0, Graphics.width, Graphics.height);
            this._animation = Object.assign({}, animation, { flashTimings: (animation.flashTimings || []).map(t => ({ frame: t.frame, duration: t.duration, color: [170, 80, 255, t.color[3]] })) });
        }
    };

    function wideAnim(id, scale) {
        const key = id + "x" + scale; if (wideIds[key] && $dataAnimations[wideIds[key]]) return wideIds[key];
        const src = $dataAnimations[id]; if (!src) return 0;
        const a = JsonEx.makeDeepCopy(src); a.id = $dataAnimations.length; a.displayType = 0; a.scale = scale; a.offsetY = (a.offsetY || 0) + 40; a.soundTimings = []; a.name = src.name + " (wide)";
        $dataAnimations.push(a); wideIds[key] = a.id; return a.id;
    }

    let puffBitmap = null;
    function puff() {
        if (puffBitmap) return puffBitmap;
        const b = new Bitmap(128, 128); const c = b.context; const g = c.createRadialGradient(64, 64, 4, 64, 64, 62);
        g.addColorStop(0, "rgba(238,228,248,0.95)"); g.addColorStop(0.55, "rgba(196,176,222,0.6)"); g.addColorStop(1, "rgba(160,140,195,0)");
        c.fillStyle = g; c.fillRect(0, 0, 128, 128); b._baseTexture.update(); puffBitmap = b; return b;
    }
    function spawnSmoke(sprite) {
        if (!sprite || !sprite.parent) return;
        const cont = new PIXI.Container(); const list = [];
        for (let i = 0; i < 22; i++) {
            const p = new Sprite(puff()); p.anchor.set(0.5); const k = i / 21 - 0.5;
            p.x = k * 420 + (Math.random() - 0.5) * 36; p.y = -14 - Math.random() * 64; p._vx = k * 2.6; p._vy = -0.35 - Math.random() * 0.55; p._s0 = 0.75 + Math.random() * 0.8; p.alpha = 0;
            cont.addChild(p); list.push(p);
        }
        cont.x = sprite.x; cont.y = sprite.y; sprite.parent.addChild(cont); smokes.push({ cont: cont, list: list, t: 0 });
    }
    function updateSmokes() {
        for (let i = smokes.length - 1; i >= 0; i--) {
            const s = smokes[i]; const t = ++s.t;
            for (const p of s.list) { p.x += p._vx * Math.max(0, 1 - t / 55); p.y += p._vy; p.scale.set(p._s0 * (0.45 + 0.95 * Math.min(1, t / 20))); p.alpha = Math.min(1, t / 6) * Math.max(0, 1 - Math.max(0, t - 34) / 46) * 0.92; }
            if (t > 84) { if (s.cont.parent) s.cont.parent.removeChild(s.cont); s.cont.destroy({ children: true }); smokes.splice(i, 1); }
        }
    }

    const _ssUpdate = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _ssUpdate.apply(this, arguments);
        for (let i = timers.length - 1; i >= 0; i--) {
            const tm = timers[i]; if (now() < tm.at) continue; timers.splice(i, 1);
            try {
                const id = tm.anim ? wideAnim(tm.anim, tm.scale) : 0; if (id) $gameTemp.requestAnimation([tm.subject], id);
                const spr = this.findTargetSprite ? this.findTargetSprite(tm.subject) : null; spawnSmoke(spr);
            } catch (e) { console.warn("LR_SkyJumpFx land", e); }
        }
        if (smokes.length) updateSmokes();
    };

    const _terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() { timers.length = 0; smokes.length = 0; hue = 0; hueSubject = null; _terminate.apply(this, arguments); };
})();
