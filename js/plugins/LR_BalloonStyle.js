/*:
 * @target MZ
 * @plugindesc v1.2 ปรับขนาด/ความทึบของไอคอน Balloon (! ? … ♥) + ไอคอนลอย MOG_EventIndicators ทั้งแมพ 2D และฉาก 3D
 * @author LR
 * @orderAfter mz3d
 * @orderAfter LR_3DMode
 *
 * @param Scale
 * @text ขนาด (%)
 * @type number
 * @min 10
 * @max 300
 * @default 50
 *
 * @param Opacity
 * @text ความทึบ (%)
 * @type number
 * @min 0
 * @max 100
 * @default 75
 *
 * @param OffsetY
 * @text เลื่อนลง (px)
 * @desc auto = วางชิดเหนือหัวจริงของแต่ละตัว (วัดจากภาพ)  หรือใส่ตัวเลข + = ลง  - = ขึ้น
 * @default auto
 *
 * @param Gap
 * @text ระยะห่างจากหัว (px) โหมด auto
 * @type number
 * @min -40
 * @default 2
 *
 * @param IndicatorScale
 * @text ขนาดไอคอน MOG_EventIndicators (%)
 * @desc v1.2 ไอคอนลอยเหนือหัว NPC (Talk / ! / Save ...) ; ว่าง = เท่ากับ Scale
 * @type number
 * @default
 *
 * @help
 * ย่อไอคอนลอยเหนือหัว (Show Balloon Icon) และปรับให้โปร่งขึ้น
 * ไอคอนยังเกาะเหนือหัวตัวละครเหมือนเดิม (ย่อเข้าหาฐานล่าง)
 * v1.1 OffsetY = auto: วัดที่ว่างเหนือหัวจากภาพตัวละครจริง แล้ววางไอคอนชิดหัว (ห่าง Gap px)
 *      ตัวสูง/มีมงกุฎ ไอคอนอยู่สูงตาม ตัวเตี้ยไอคอนลงต่ำตาม
 * v1.2 ย่อไอคอนของ MOG_EventIndicators ด้วย (ค่าเริ่ม = ขนาดเดียวกับ Balloon)
 *      ย่อเข้าหาฐานล่าง จุดเกาะเหนือหัวเท่าเดิม ; เอฟเฟกต์ซูม/ลอยของ MOG ยังทำงาน
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BalloonStyle");
    const S = Math.max(0.1, Number(P.Scale || 50) / 100);
    const O = Math.round(255 * Math.min(1, Math.max(0, Number(P.Opacity === undefined ? 75 : P.Opacity) / 100)));

    const OYRAW = String(P.OffsetY === undefined || P.OffsetY === "" ? "auto" : P.OffsetY).trim().toLowerCase();
    const AUTO = OYRAW === "auto";
    const OY = AUTO ? 0 : Number(OYRAW) || 0;
    const GAP = Number(P.Gap === undefined || P.Gap === "" ? 2 : P.Gap);
    const padCache = new Map();
    // ที่ว่างเหนือหัวในเฟรมปัจจุบันของตัวละคร (px ในภาพ)
    const topPad = spr => {
        const b = spr && spr.bitmap, f = spr && spr._frame;
        if (!b || !b.isReady() || !f || f.width <= 0 || f.height <= 0) return 0;
        const key = (b._url || b.url || "") + "|" + f.x + "," + f.y + "," + f.width + "," + f.height;
        if (padCache.has(key)) return padCache.get(key);
        let pad = 0;
        try {
            const d = b.context.getImageData(f.x, f.y, f.width, f.height).data;
            pad = f.height;
            outer: for (let y = 0; y < f.height; y++) for (let x = 0; x < f.width; x++) {
                if (d[(y * f.width + x) * 4 + 3] > 40) { pad = y; break outer; }
            }
            if (pad >= f.height) pad = 0;
        } catch (e) { pad = 0; }
        if (padCache.size > 500) padCache.clear();
        padCache.set(key, pad);
        return pad;
    };
    const _pos = Sprite_Balloon.prototype.updatePosition;
    Sprite_Balloon.prototype.updatePosition = function() {
        _pos.apply(this, arguments);
        if (AUTO) {
            const t = this._target;
            // ตัวละครที่จมหญ้า (bush) เฟรมหลักกว้าง 0 → วัดจากร่างท่อนบน
            const src = t && t._frame && t._frame.width === 0 && t._upperBody ? t._upperBody : t;
            const sy = t && t.scale ? Math.abs(t.scale.y) : 1;
            this.y += Math.max(0, topPad(src) - GAP) * sy;
        } else {
            this.y += OY;
        }
    };

    const _update = Sprite_Balloon.prototype.update;
    Sprite_Balloon.prototype.update = function() {
        _update.call(this);
        this.scale.set(S, S);
        this.opacity = O;
    };

    // ฉาก 3D (MZ3D): ไอคอนเป็นแผ่นในฉาก → ย่อ/จางที่ตัวแผ่น
    const patch3D = () => {
        if (!window.mz3d || typeof mz3d.showBalloon !== "function" || mz3d._lrBalloonStyle) return;
        const _show = mz3d.showBalloon;
        mz3d.showBalloon = function(...a) {
            const b = _show.apply(this, a);
            try {
                if (b && b.scaling) b.scaling.scaleInPlace(S);
                const vis = n => { if (n && "visibility" in n) n.visibility = O / 255; };
                if (b && b.getChildMeshes) b.getChildMeshes(false).forEach(vis);
            } catch (e) { /* ไม่ให้ไอคอนทำเกมพัง */ }
            return b;
        };
        mz3d._lrBalloonStyle = true;
    };
    const _boot = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() { patch3D(); _boot.call(this); };
    // v1.2 MOG_EventIndicators: ย่อภาพไอคอน/ข้อความ (ไม่ยุ่งกับ scale ของตัวหลักที่ MOG ใช้ทำเอฟเฟกต์)
    const _PB = PluginManager.parameters("LR_BalloonStyle");
    const IND_K = (String(_PB.IndicatorScale || "").trim() === "" ? Number(_PB.Scale || 50) : Number(_PB.IndicatorScale)) / 100;
    const patchInd = () => {
        if (typeof EventIndicators === "undefined" || EventIndicators.prototype._lrScaled) return;
        const _u = EventIndicators.prototype.update;
        EventIndicators.prototype.update = function() {
            _u.apply(this, arguments);
            if (this._indicator && this._indicator.scale.x !== IND_K) this._indicator.scale.set(IND_K, IND_K);
            if (this._text && this._text.scale.x !== IND_K) this._text.scale.set(IND_K, IND_K);
        };
        EventIndicators.prototype._lrScaled = true;
    };
    const _boot2 = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() { patchInd(); _boot2.call(this); };
})();
