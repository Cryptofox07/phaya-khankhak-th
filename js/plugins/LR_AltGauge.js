/*:
 * @target MZ
 * @plugindesc v1.0 เกจ HP/MP/TP แบบรูปภาพ (พอร์ตแนวคิดจาก KMS_AltGauge ของ TOMY/Kamesoft มาเป็น MZ)
 * @author LR (ต้นฉบับ MV: TOMY / Kamesoft, MIT License)
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter LR_BattleCompact
 *
 * @param HpImage
 * @text ภาพเกจ HP
 * @type file
 * @dir img/pictures
 * @default Gauges/GaugeHP
 *
 * @param MpImage
 * @text ภาพเกจ MP
 * @type file
 * @dir img/pictures
 * @default Gauges/GaugeMP
 *
 * @param TpImage
 * @text ภาพเกจ TP
 * @type file
 * @dir img/pictures
 * @default Gauges/GaugeTP
 *
 * @param TimeImage
 * @text ภาพเกจเวลา (ATB) ว่าง = แบบเดิม
 * @type file
 * @dir img/pictures
 * @default
 *
 * @param Angle
 * @text ความเอียง (องศา)
 * @desc 0 = ตรง ; ต้นฉบับใช้ 30 ; ค่าบวก = เอียงไปทางขวาด้านบน
 * @type number
 * @min -45
 * @max 45
 * @default 20
 *
 * @param Inset
 * @text ระยะเว้นขอบของแถบเติม (px)
 * @type number
 * @default 2
 *
 * @param InBattle
 * @text ใช้ในฉากต่อสู้ด้วย
 * @type boolean
 * @default true
 *
 * @help
 * ============================================================================
 * ภาพเกจ (img/pictures/Gauges/*.png) แบบเดียวกับ KMS_AltGauge:
 *   กว้างอะไรก็ได้ สูง 3 แถวเท่ากัน
 *   แถว 1 = พื้นหลัง/กรอบ  แถว 2 = แถบเติม  แถว 3 = (ไม่ใช้)
 *   ปลั๊กอินตัดเฉพาะส่วนที่มีภาพของแต่ละแถว แล้วยืดตามความกว้างเกจ
 *   (ปลายซ้าย-ขวา 4px ไม่ยืด ให้ขอบคม) และย่อ/ขยายตามความสูงเกจ
 * ไม่มีภาพ / ภาพยังโหลดไม่เสร็จ = วาดแบบเดิมของ MZ
 *
 * เครดิต: KMS_AltGauge (c) 2015 TOMY (Kamesoft) — MIT License
 * ============================================================================
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_AltGauge");
    const IMG = { hp: P.HpImage, mp: P.MpImage, tp: P.TpImage, time: P.TimeImage };
    const ANGLE = Number(P.Angle || 0) * Math.PI / 180;
    const INSET = Number(P.Inset === undefined ? 2 : P.Inset);
    const IN_BATTLE = String(P.InBattle) !== "false";
    const CAP = 4;
    const INFO = {};

    // หาขอบเขตส่วนที่มีภาพของแต่ละแถว (ทำครั้งเดียวต่อภาพ)
    const rowBox = (bmp, row) => {
        const rh = Math.floor(bmp.height / 3), w = bmp.width;
        const d = bmp.context.getImageData(0, row * rh, w, rh).data;
        let x0 = w, x1 = -1, y0 = rh, y1 = -1;
        for (let y = 0; y < rh; y++) for (let x = 0; x < w; x++) {
            if (d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        if (x1 < 0) return null;
        return { x: x0, y: row * rh + y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    };
    const info = type => {
        const name = IMG[type]; if (!name) return null;
        const bmp = ImageManager.loadPicture(name);
        if (!bmp.isReady()) return null;
        const key = name;
        if (!INFO[key]) {
            try { INFO[key] = { bmp, bg: rowBox(bmp, 0), fill: rowBox(bmp, 1) }; }
            catch (e) { INFO[key] = { bmp, bg: null, fill: null }; }
        }
        return INFO[key];
    };
    // วาดแบบ 3 ส่วน (ปลายไม่ยืด)
    const slice3 = (ctx, img, s, dx, dy, dw, dh) => {
        if (dw <= 0 || !s) return;
        const c = Math.min(CAP, Math.floor(s.w / 3), Math.floor(dw / 2));
        if (c <= 0) { ctx.drawImage(img, s.x, s.y, s.w, s.h, dx, dy, dw, dh); return; }
        ctx.drawImage(img, s.x, s.y, c, s.h, dx, dy, c, dh);
        ctx.drawImage(img, s.x + c, s.y, s.w - c * 2, s.h, dx + c, dy, Math.max(0, dw - c * 2), dh);
        ctx.drawImage(img, s.x + s.w - c, s.y, c, s.h, dx + dw - c, dy, c, dh);
    };

    const _drawGaugeRect = Sprite_Gauge.prototype.drawGaugeRect;
    Sprite_Gauge.prototype.drawGaugeRect = function(x, y, width, height) {
        const inf = (IN_BATTLE || !$gameParty.inBattle()) ? info(this._statusType) : null;
        if (!inf || !inf.bg || !inf.fill) return _drawGaugeRect.call(this, x, y, width, height);
        const ctx = this.bitmap.context, img = inf.bmp.canvas || inf.bmp._canvas || inf.bmp._image;
        const rate = Math.max(0, Math.min(1, this.gaugeRate()));
        const sk = Math.tan(ANGLE), shift = Math.ceil(Math.abs(sk) * height);
        const w = Math.max(8, width - shift);
        ctx.save();
        // เอียง: ขอบล่างอยู่ที่ x เดิม ขอบบนเลื่อนไปทางขวา
        ctx.setTransform(1, 0, -sk, 1, sk * (y + height) + (sk < 0 ? shift : 0), 0);
        ctx.imageSmoothingEnabled = false;
        slice3(ctx, img, inf.bg, x, y, w, height);
        const fw = Math.round((w - INSET * 2) * rate);
        if (fw > 0) {
            const s = inf.fill, sw = Math.max(1, Math.round(s.w * rate));
            slice3(ctx, img, { x: s.x, y: s.y, w: sw, h: s.h }, x + INSET, y + INSET, fw, Math.max(1, height - INSET * 2));
        }
        ctx.restore();
        this.bitmap.baseTexture.update();
    };

    // โหลดภาพไว้ก่อน (เกจแรกจะได้ไม่ใช้แบบเดิม)
    const _boot = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() {
        _boot.call(this);
        for (const k in IMG) if (IMG[k]) ImageManager.loadPicture(IMG[k]);
    };
})();
