/*:
 * @target MZ
 * @plugindesc v1.0 หน้าจอสถานะตอนต่อสู้แบบเตี้ย: รูปหน้าเล็กด้านซ้าย + ชื่อ/HP/MP ด้านขวา (เหลือพื้นที่ให้มอนสเตอร์ยืนบนพื้น)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter LR_TpRing
 *
 * @param Height
 * @text ความสูงหน้าต่างสถานะ (px)
 * @desc เดิมของ VisuMZ = 210
 * @type number
 * @min 100
 * @default 132
 *
 * @param FaceSize
 * @text ขนาดรูปหน้า (px)
 * @desc ย่อรูปหน้า 144x144 ลงเหลือเท่านี้ (ไม่ตัดหัว)
 * @type number
 * @min 48
 * @default 72
 *
 * @help
 * ใช้กับ VisuMZ BattleCore layout แบบ default
 * - หน้าต่างสถานะชิดล่าง สูงเท่า Height
 * - รูปหน้าย่อทั้งรูป (ไม่ครอป) วางซ้ายของการ์ด
 * - ชื่อ / HP / MP อยู่ขวาของรูป
 * - คอลัมน์ขวาสุดของการ์ด: ไอคอนโล่ (Break Shield) ด้านบน + วง TP ด้านล่าง
 * - หลอดชื่อ/HP/MP แคบลงให้พอดีช่องกลาง
 * ตำแหน่งมอนสเตอร์ปรับใน Database > Troops (ยิ่ง y มาก ยิ่งต่ำ)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BattleCompact");
    const H = Math.max(100, Number(P.Height || 132));
    const S = Math.max(48, Number(P.FaceSize || 72));
    const on = w => w instanceof Window_BattleStatus && !(w instanceof Window_BattleActor) && w.battleLayoutStyle && w.battleLayoutStyle() === "default";

    const _rect = Scene_Battle.prototype.statusWindowRect;
    Scene_Battle.prototype.statusWindowRect = function() {
        const r = _rect.call(this);
        if (r.height > 0 && r.height > H && this.battleLayoutStyle && this.battleLayoutStyle() === "default") {
            r.y = r.y + r.height - H;
            r.height = H;
        }
        return r;
    };

    const _faceRect = Window_BattleStatus.prototype.faceRect;
    Window_BattleStatus.prototype.faceRect = function(index) {
        if (!on(this)) return _faceRect.call(this, index);
        const r = this.itemRect(index);
        const s = Math.min(S, r.height - 4);
        return new Rectangle(r.x + 2, r.y + Math.floor((r.height - s) / 2), s, s);
    };
    const textX = (w, rect) => rect.x + Math.min(S, rect.height - 4) + 6;
    const _nameX = Window_BattleStatus.prototype.nameX;
    Window_BattleStatus.prototype.nameX = function(rect) {
        return on(this) ? textX(this, rect) : _nameX.call(this, rect);
    };
    const _gx = Window_BattleStatus.prototype.basicGaugesX;
    Window_BattleStatus.prototype.basicGaugesX = function(rect) {
        return on(this) ? textX(this, rect) : _gx.call(this, rect);
    };
    const _gy = Window_BattleStatus.prototype.basicGaugesY;
    Window_BattleStatus.prototype.basicGaugesY = function(rect) {
        if (!on(this)) return _gy.call(this, rect);
        // HP/MP 2 แถวชิดล่าง (TP เป็นวงกลมแล้ว)
        return rect.y + rect.height - this.gaugeLineHeight() * 2 - 4;
    };

    // รูปหน้า: ย่อทั้งรูปลงกรอบ (ไม่ตัด)
    const _drawFace = Window_BattleStatus.prototype.drawFace;
    Window_BattleStatus.prototype.drawFace = function(faceName, faceIndex, x, y, width, height) {
        if (!on(this)) return _drawFace.apply(this, arguments);
        const bitmap = ImageManager.loadFace(faceName);
        const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
        const sx = (faceIndex % 4) * pw, sy = Math.floor(faceIndex / 4) * ph;
        const s = Math.min(width, height);
        if (bitmap.isReady()) this.contents.blt(bitmap, sx, sy, pw, ph, x, y, s, s);
        else bitmap.addLoadListener(() => this.refresh && this.refresh());
    };

    // ---- ความกว้างหลอด/ชื่อ (ช่องกลางระหว่างรูปหน้ากับคอลัมน์ขวา) ----
    const RCOL = 50; // คอลัมน์ขวา (วง TP 44px)
    const midW = (w, index) => {
        const r = w.itemRect(index), f = w.faceRect(index);
        return Math.max(60, r.x + r.width - RCOL - (f.x + f.width + 4));
    };
    for (const K of [Sprite_Gauge, Sprite_Name]) {
        const _init = K.prototype.initialize;
        K.prototype.initialize = function() {
            this._lrW = K._lrNextW || 0;
            _init.apply(this, arguments);
        };
        const _bw = K.prototype.bitmapWidth;
        K.prototype.bitmapWidth = function() {
            return this._lrW || _bw.call(this);
        };
    }

    // VisuMZ จัดตำแหน่งชื่อ/หลอดเองตรงกลางการ์ด -> ย้ายหลังวาดเสร็จ
    const _dis = Window_BattleStatus.prototype.drawItemStatus;
    Window_BattleStatus.prototype.drawItemStatus = function(index) {
        if (!on(this)) return _dis.call(this, index);
        Sprite_Gauge._lrNextW = Sprite_Name._lrNextW = midW(this, index);
        try { _dis.call(this, index); } finally { Sprite_Gauge._lrNextW = Sprite_Name._lrNextW = 0; }
        const actor = this.actor(index);
        if (!actor) return;
        const r = this.itemRect(index), f = this.faceRect(index);
        const tx = f.x + f.width + 4;
        const colX = r.x + r.width - RCOL / 2 - 2;
        const pre = "actor%1-".format(actor.actorId());
        for (const [key, sp] of Object.entries(this._additionalSprites)) {
            if (!key.startsWith(pre) || !sp) continue;
            const k = key.slice(pre.length);
            if (k === "name" || (k.startsWith("gauge-") && !(sp instanceof Sprite_Gauge && sp._lrW === 0))) sp.x = tx;
            else if (k === "boostPoints") sp.x = tx + 4;
            else if (k === "stateIcon") { sp.x = f.x + f.width - 14; sp.y = f.y + 14; }
            else if (k === "breakShieldIcon") { sp.x = colX; sp.y = r.y + r.height - 66; }
        }
    };

    // จุดวาง LR_TpRing: คอลัมน์ขวาล่างของการ์ด
    Window_BattleStatus.prototype.lrRingAnchor = function(actor) {
        if (!on(this)) return null;
        const i = $gameParty.battleMembers().indexOf(actor);
        if (i < 0) return null;
        const r = this.itemRect(i);
        return { x: r.x + r.width - 10, y: r.y + r.height - 8 };
    };
})();
