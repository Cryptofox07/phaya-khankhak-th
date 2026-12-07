/*:
 * @target MZ
 * @plugindesc v1.1.1 ป้ายชื่อแมพแบบกราฟิก (สไลด์เข้า วงแหวนหมุน ประกายลอย) แทนชื่อแมพเดิม
 * @author LR (ไอเดียจาก MOG_MapNameHud)
 *
 * @param X
 * @text ตำแหน่ง X (-1 = กลางจอ)
 * @type number
 * @min -1
 * @default -1
 *
 * @param Y
 * @text ตำแหน่ง Y
 * @type number
 * @default 16
 *
 * @param HudDelay
 * @text รอก่อนแสดง HUD (เฟรม)
 * @desc หลังป้ายชื่อหายไป จะรอกี่เฟรมก่อนให้มินิแมพ/แถบเควส/ไอคอนโผล่
 * @type number
 * @default 15
 *
 * @param Duration
 * @text เวลาแสดง (เฟรม)
 * @type number
 * @default 170
 *
 * @param FontSize
 * @text ขนาดตัวอักษร
 * @type number
 * @default 24
 *
 * @param TextColor
 * @text สีตัวอักษร
 * @default #5a2a08
 *
 * @param Particles
 * @text จำนวนประกาย
 * @type number
 * @default 14
 *
 * @help
 * ใช้ภาพใน img/system:  MapName.png  MapName_Circle.png  MapName_Particles.png
 * แสดงชื่อแมพจาก "Display Name" ของแมพ (ต้องเปิด Display Map Name)
 * ระหว่างป้ายแสดง มินิแมพ แถบเควส และไอคอนเหนือหัวจะซ่อนไว้
 * พอป้ายหายแล้วรอ HudDelay เฟรม ค่อยโผล่ (ใช้ LR_HudHidden())
 * ป้ายจะเลื่อนลงจากด้านบน ชื่อขยายเด้ง วงแหวนหมุน มีประกายลอยขึ้น แล้วจางหาย
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_MapNameHud");
    const PX = P.X === undefined ? -1 : Number(P.X), Y = Number(P.Y || 16), HUD_DELAY = Number(P.HudDelay || 15), DUR = Number(P.Duration || 170);
    const FS = Number(P.FontSize || 24), COL = P.TextColor || "#5a2a08", NP = Number(P.Particles || 14);

    class Sprite_LRMapName extends Sprite {
        constructor() {
            super();
            this._t = 0; this._name = ""; this.visible = false;
            this._circle = new Sprite(ImageManager.loadSystem("MapName_Circle"));
            this._circle.anchor.set(0.5, 0.5); this._circle.x = 34; this._circle.y = 36; this._circle.scale.set(0.72);
            this._frame = new Sprite(ImageManager.loadSystem("MapName"));
            this._text = new Sprite(new Bitmap(250, 50)); this._text.anchor.set(0.5, 0.5);
            this._text.x = 198; this._text.y = 36;
            this._parts = new Sprite();
            this._pList = [];
            for (let i = 0; i < NP; i++) {
                const p = new Sprite(ImageManager.loadSystem("MapName_Particles"));
                p.anchor.set(0.5, 0.5); p.blendMode = 1; this._pList.push(p); this._parts.addChild(p);
            }
            this.addChild(this._circle); this.addChild(this._frame); this.addChild(this._text); this.addChild(this._parts);
        }
        baseX() { return PX < 0 ? Math.floor((Graphics.width - 312) / 2) : PX; }
        hudHidden() { return this._pending || this.visible || (this._after || 0) > 0; }
        show(name) {
            this._name = name; this._t = 0; this.visible = true; this._pending = false; this._after = HUD_DELAY;
            const b = this._text.bitmap; b.clear();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = FS; b.textColor = COL;
            b.outlineColor = "rgba(255,240,200,0.9)"; b.outlineWidth = 4;
            b.drawText(name, 0, 0, 250, 50, "center");
            for (const p of this._pList) this.resetParticle(p, true);
        }
        resetParticle(p, first) {
            p.x = 95 + Math.random() * 210; p.y = 20 + Math.random() * 40 + (first ? 0 : 20);
            p._vy = 0.3 + Math.random() * 0.6; p._vx = (Math.random() - 0.5) * 0.3;
            p.opacity = 0; p._life = 40 + Math.random() * 50; p._age = first ? -Math.random() * 60 : 0;
            p.scale.set(0.4 + Math.random() * 0.6);
        }
        update() {
            super.update();
            if (this._pending && ++this._pendingT > 180) this._pending = false; // กันค้าง
            if (!this.visible) { if (this._after > 0) this._after--; return; }
            const t = ++this._t;
            const inT = 22, outT = DUR - 30;
            if (t <= inT) {
                const k = 1 - Math.pow(1 - t / inT, 3);
                this.x = this.baseX(); this._dy = -30 * (1 - k); this.opacity = 255 * k;
                this._text.scale.set(1.6 - 0.6 * k);
            } else if (t >= outT) {
                const k = (t - outT) / 30;
                this.x = this.baseX(); this._dy = -20 * k; this.opacity = 255 * (1 - k);
                if (k >= 1) { this.visible = false; return; }
            } else { this.x = this.baseX(); this._dy = 0; this.opacity = 255; this._text.scale.set(1); }
            this.y = Y + (this._dy || 0);
            this._circle.rotation += 0.02;
            for (const p of this._pList) {
                p._age++; if (p._age < 0) continue;
                p.x += p._vx; p.y -= p._vy;
                const k = p._age / p._life; p.opacity = 255 * Math.sin(Math.min(1, k) * Math.PI);
                if (p._age > p._life) this.resetParticle(p, false);
            }
        }
    }

    window.LR_HudHidden = () => {
        const s = SceneManager._scene;
        return !!(s && s._lrMapName && s._lrMapName.hudHidden());
    };
    // รอให้ภาพทุกชั้น (Parallax/Light/Shadow/หมอก/ไอคอน) โหลดครบก่อนเฟดเข้าแมพ
    const _isReady = Scene_Map.prototype.isReady;
    Scene_Map.prototype.isReady = function() {
        if (!_isReady.call(this)) return false;
        if (!ImageManager.isReady()) return false;
        this._lrReadyWait = (this._lrReadyWait || 0) + 1;
        return this._lrReadyWait > 2;
    };
    const _start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _start.call(this);
        if (window.LR_HudHidden()) {
            if (this._lrMinimap) this._lrMinimap.opacity = 0;
            if (this._questTrackerWindow) { this._questTrackerWindow._lrFade = 0; this._questTrackerWindow.opacity = 0; this._questTrackerWindow.contentsOpacity = 0; }
            if (this._lrIndField) this._lrIndField.opacity = 0;
        }
    };
    // replace default window
    const _createMapName = Scene_Map.prototype.createMapNameWindow;
    Scene_Map.prototype.createMapNameWindow = function() {
        _createMapName.call(this);
        if (this._mapNameWindow) this._mapNameWindow.visible = false;
        this._lrMapName = new Sprite_LRMapName();
        // v1.1.1: รอป้ายชื่อเฉพาะตอนย้ายแมพ (กลับจากเมนู/ต่อสู้ ไม่มีป้าย → ไอคอนเหนือหัวไม่ถูกซ่อนค้าง)
        this._lrMapName._pending = !!(this._transfer && $gameMap.isNameDisplayEnabled() && $gameMap.displayName());
        this._lrMapName._pendingT = 0;
        this.addChild(this._lrMapName);
    };
    Window_MapName.prototype.open = function() { this._lrWant = true; };
    const _update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _update.call(this);
        const w = this._mapNameWindow;
        if (w && w._lrWant) {
            w._lrWant = false;
            const n = $gameMap.displayName();
            if (n && this._lrMapName) this._lrMapName.show(n);
            else if (this._lrMapName) this._lrMapName._pending = false;
        }
    };
})();
