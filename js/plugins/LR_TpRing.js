/*:
 * @target MZ
 * @plugindesc v1.3 หลอด TP แบบวงกลมเล็ก (มุมเพิ่มตาม TP) มุมขวาล่างของรูปตัวละคร (หน้าจอสถานะตอนต่อสู้)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_EnhancedTpSystem
 *
 * @param Size
 * @text ขนาดวง (px)
 * @desc เส้นผ่านศูนย์กลางรวมขอบ
 * @type number
 * @min 24
 * @default 44
 *
 * @param Thickness
 * @text ความหนาเส้น (px)
 * @type number
 * @min 2
 * @default 6
 *
 * @param OffsetX
 * @text เลื่อน X
 * @desc + = ขวา  - = ซ้าย
 * @default 0
 *
 * @param OffsetY
 * @text เลื่อน Y
 * @desc + = ลง  - = ขึ้น
 * @default 0
 *
 * @param ShowLabel
 * @text แสดงคำว่า TP
 * @type boolean
 * @default true
 *
 * @param Corners
 * @text มุมตาม TP
 * @desc TP ยิ่งมาก มุมยิ่งเยอะ (3,4,5,6 มุม) เต็ม 100% = วงกลม  false = วงกลมตลอด
 * @type boolean
 * @default true
 *
 * @param FullGlow
 * @text เรืองแสงเมื่อ TP เต็ม
 * @type boolean
 * @default true
 *
 * @help
 * - หน้าจอสถานะตอนต่อสู้ (layout แบบ default ของ VisuMZ BattleCore)
 *   เอาหลอด TP แนวนอนออก แล้ววาดวงกลมเล็กที่มุมขวาล่างของรูปหน้าแทน
 *   (แถว TP เดิมที่อยู่ล่างสุดจะว่าง ไม่โดนขอบจอตัดอีก)
 * - สีวงเปลี่ยนตาม TP: ต่ำกว่า 34% = แดง / 34-66% = เหลือง / 67% ขึ้นไป = เขียว
 * - v1.3 รูปทรงตาม TP: <25% สามเหลี่ยม / <50% สี่เหลี่ยม / <75% ห้าเหลี่ยม /
 *   <100% หกเหลี่ยม / เต็ม = วงกลม (พื้นหลังยังเป็นวงกลม ตัวเลขอ่านง่าย)
 * - ตัวเลขตรงกลาง = TP ปัจจุบัน  TP เต็ม = วงเรืองแสงกะพริบเบา ๆ
 * - ถ้า Database > System ปิด "แสดง TP ในฉากต่อสู้" วงนี้จะไม่แสดง
 * - ไม่ต้องใช้ NUUN_Base / NUUN_CircularGauge
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TpRing");
    const SIZE = Math.max(24, Number(P.Size || 44));
    const THICK = Math.max(2, Number(P.Thickness || 6));
    const OX = Number(P.OffsetX || 0), OY = Number(P.OffsetY || 0);
    const LABEL = String(P.ShowLabel || "true") === "true";
    const GLOW = String(P.FullGlow || "true") === "true";
    const CORNERS = String(P.Corners || "true") === "true";
    // จำนวนมุมตาม TP (0 = วงกลม)
    const sidesFor = rate => !CORNERS || rate >= 1 ? 0 : rate < 0.25 ? 3 : rate < 0.5 ? 4 : rate < 0.75 ? 5 : 6;
    // เดินเส้นรอบรูปหลายเหลี่ยม เริ่มจากมุมบนสุด ตามเข็มนาฬิกา ยาว frac ของเส้นรอบรูป
    const polyPath = (ctx, c, r, n, frac) => {
        const pt = k => { const a = -Math.PI / 2 + Math.PI * 2 * k / n; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
        let left = Math.max(0, Math.min(1, frac)) * n;
        ctx.moveTo(...pt(0));
        for (let k = 0; k < n && left > 0; k++) {
            const [x0, y0] = pt(k), [x1, y1] = pt(k + 1), t = Math.min(1, left);
            ctx.lineTo(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t);
            left -= t;
        }
        if (frac >= 1) ctx.closePath();
    };
    const PAD = 4; // เผื่อขอบเรืองแสง

    const ringOn = () => $dataSystem.optDisplayTp;

    //-------------------------------------------------------------------------
    class Sprite_LRTpRing extends Sprite_Gauge {
        bitmapWidth() { return SIZE + PAD * 2; }
        bitmapHeight() { return SIZE + PAD * 2; }
        gaugeHeight() { return THICK; }
        // ใช้ชนิด "lrtp" ของตัวเอง ไม่ให้ EnhancedTpSystem สร้างหลอด/ป้ายซ้อนทับ
        currentValue() { return this._battler ? this._battler.tp : NaN; }
        currentMaxValue() { return this._battler ? this._battler.maxTp() : NaN; }
        // v1.1: สีตามปริมาณ TP  น้อย = แดง / กลาง = เหลือง / มาก-เต็ม = เขียว
        lrTier() { const r = this.gaugeRate(); return r >= 0.67 ? 2 : r >= 0.34 ? 1 : 0; }
        gaugeColor1() { return ["#d8392f", "#e0a722", "#23b04a"][this.lrTier()]; }
        gaugeColor2() { return ["#ff7a5c", "#ffe066", "#7dff8f"][this.lrTier()]; }
        valueColor() { return ColorManager.normalColor(); }
        label() { return TextManager.tpA; }
        isValid() { return !!this._battler; }
        update() {
            super.update();
            if (GLOW && this._battler && this.isValid()) {
                const full = this._battler.tp >= this._battler.maxTp();
                if (full) { this._lrPulse = (this._lrPulse || 0) + 1; if (this._lrPulse % 4 === 0) this.redraw(); }
                else if (this._lrPulse) { this._lrPulse = 0; this.redraw(); }
            }
        }
        drawGauge() {
            const ctx = this.bitmap.context;
            const c = this.bitmapWidth() / 2, r = SIZE / 2 - THICK / 2 - 1;
            const start = -Math.PI / 2, rate = this.gaugeRate();
            ctx.save();
            // พื้นวงเข้ม (อ่านตัวเลขบนรูปหน้าได้)
            ctx.beginPath(); ctx.arc(c, c, r + THICK / 2 + 1, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(10, 6, 2, 0.72)"; ctx.fill();
            // รางวง
            const n = sidesFor(rate);
            ctx.lineJoin = "round";
            ctx.beginPath(); if (n) polyPath(ctx, c, r, n, 1); else ctx.arc(c, c, r, 0, Math.PI * 2);
            ctx.lineWidth = THICK; ctx.strokeStyle = this.gaugeBackColor(); ctx.stroke();
            if (rate > 0) {
                const g = ctx.createLinearGradient(0, 0, this.bitmapWidth(), this.bitmapHeight());
                g.addColorStop(0, this.gaugeColor1()); g.addColorStop(1, this.gaugeColor2());
                const full = rate >= 1;
                if (full && GLOW) {
                    const a = 0.55 + 0.45 * Math.sin((this._lrPulse || 0) * 0.12);
                    ctx.shadowColor = this.gaugeColor2(); ctx.shadowBlur = 4 + 4 * a;
                }
                ctx.beginPath();
                if (n) polyPath(ctx, c, r, n, rate); else ctx.arc(c, c, r, start, start + Math.PI * 2 * Math.min(1, rate));
                ctx.lineWidth = THICK; ctx.lineCap = full ? "butt" : "round"; ctx.strokeStyle = g; ctx.stroke();
            }
            ctx.restore();
            this.bitmap._baseTexture.update();
        }
        drawLabel() {
            if (!LABEL) return;
            const b = this.bitmap, w = this.bitmapWidth();
            b.fontFace = this.labelFontFace(); b.fontSize = Math.max(9, Math.round(SIZE * 0.22));
            b.textColor = this.labelColor(); b.outlineColor = "rgba(0,0,0,0.8)"; b.outlineWidth = 3;
            b.drawText(this.label(), 0, Math.round(w / 2 - SIZE * 0.36), w, Math.round(SIZE * 0.3), "center");
        }
        drawValue() {
            const b = this.bitmap, w = this.bitmapWidth();
            b.fontFace = this.valueFontFace(); b.fontSize = Math.max(11, Math.round(SIZE * 0.34));
            b.textColor = this.valueColor(); b.outlineColor = "rgba(0,0,0,0.9)"; b.outlineWidth = 3;
            const h = Math.round(SIZE * 0.42), y = LABEL ? Math.round(w / 2 - SIZE * 0.1) : Math.round(w / 2 - h / 2);
            b.drawText(this.currentValue(), 0, y, w, h, "center");
        }
    }
    window.Sprite_LRTpRing = Sprite_LRTpRing;

    //-------------------------------------------------------------------------
    // หน้าจอสถานะตอนต่อสู้: หลอด TP แนวนอน -> วง TP (แถว TP เดิมหายไป)
    const _placeGauge = Window_BattleStatus.prototype.placeGauge;
    Window_BattleStatus.prototype.placeGauge = function(actor, type, x, y) {
        if (type !== "tp" || !ringOn()) return _placeGauge.apply(this, arguments);
        // (x, y) = ตำแหน่งแถว TP เดิม: HP อยู่สูงขึ้นไป 2 แถว ชื่ออยู่เหนือ HP 1 บรรทัด
        // วางวงที่ปลายขวาของหลอด เหนือแถวชื่อ = มุมขวาล่างของรูปหน้า
        const gw = 128; // ความกว้างหลอดมาตรฐานของ Sprite_Gauge
        let rx = x + gw - SIZE + 4 + OX - PAD;
        let ry = y - this.gaugeLineHeight() * 2 - this.lineHeight() - SIZE + 10 + OY - PAD;
        // v1.2: LR_BattleCompact กำหนดจุดวางให้
        const an = this.lrRingAnchor && this.lrRingAnchor(actor);
        if (an) { rx = an.x - SIZE + 8 + OX - PAD; ry = an.y - SIZE + 6 + OY - PAD; }
        const key = "actor%1-lrTpRing".format(actor.actorId());
        const sprite = this.createInnerSprite(key, Sprite_LRTpRing);
        sprite.setup(actor, "lrtp");
        sprite.move(rx, ry);
        sprite.show();
    };
})();
