/*:
 * @target MZ
 * @plugindesc v1.0.1 ตัวเลขดาเมจแบบภาพ (ลายพู่กัน+ลายไทยทอง) แทนตัวอักษร — ใช้ภาพจาก img/system
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param File
 * @text ไฟล์ภาพ (img/system)
 * @desc DamageThai = เลขอารบิกลายพู่กัน+ขอบทอง/ลายกนก ; DamageThaiNum = เลขไทย ; DamageBrush = ลายพู่กันเดิม
 * @type file
 * @dir img/system
 * @default DamageThai
 *
 * @param Scale
 * @text ขนาด (%)
 * @type number
 * @default 80
 *
 * @param Spacing
 * @text ระยะห่างตัวเลข (% ของความกว้างช่อง)
 * @desc น้อยกว่า 100 = ตัวเลขเกยกันเล็กน้อย
 * @type number
 * @default 78
 *
 * @help
 * รูปแบบภาพ: 10 คอลัมน์ x 5 แถว (ช่องเท่ากัน)
 *   แถว 1 ดาเมจ HP   แถว 2 ฟื้น HP   แถว 3 ดาเมจ MP   แถว 4 ฟื้น MP
 *   แถว 5 คำว่า "พลาด/MISS" กว้าง 4 ช่องแรก
 * ช่องเรียงเลข 0-9 จากซ้ายไปขวา
 * ถ้าภาพยังโหลดไม่เสร็จ หรือข้อความไม่ใช่ตัวเลขล้วน จะใช้ตัวอักษรแบบเดิม
 * วางไว้ใต้ VisuMZ_1_BattleCore
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_DamageImage");
    const FILE = String(P.File || "DamageThai");
    const S = Math.max(0.1, Number(P.Scale || 80) / 100);
    const SP = Math.max(0.3, Number(P.Spacing || 78) / 100);
    let sheet = null;
    const getSheet = () => { if (!sheet) sheet = ImageManager.loadSystem(FILE); return sheet; };

    const _boot = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() { _boot.call(this); getSheet(); };

    const ready = () => { const b = getSheet(); return b.isReady() && b.width > 0; };
    // ใช้ child sprite ของเกม (ให้ระบบเด้ง/กระพริบเดิมทำงาน) แล้วเปลี่ยนภาพเป็นช่องจากแผ่น
    const makeCell = (spr, fx, fy, fw, fh) => {
        const c = spr.createChildSprite(fw, fh);
        if (c.bitmap && c.bitmap !== getSheet()) c.bitmap.destroy();
        c.bitmap = getSheet();
        c.setFrame(fx, fy, fw, fh);
        c.scale.set(S, S);
        c._lrShared = true;
        return c;
    };

    const _digits = Sprite_Damage.prototype.createDigits;
    Sprite_Damage.prototype.createDigits = function(value) {
        const str = String(Math.abs(Math.round(Number(value) || 0)));
        if (!ready() || !/^\d+$/.test(str)) return _digits.apply(this, arguments);
        const b = getSheet(), cw = b.width / 10, ch = b.height / 5;
        const row = Math.max(0, Math.min(3, this._colorType || 0));
        for (let i = 0; i < str.length; i++) {
            const c = makeCell(this, Number(str[i]) * cw, row * ch, cw, ch);
            c.x = (i - (str.length - 1) / 2) * cw * S * SP;
            c.dy = -i;
        }
    };

    const _miss = Sprite_Damage.prototype.createMiss;
    Sprite_Damage.prototype.createMiss = function() {
        if (!ready()) return _miss.apply(this, arguments);
        const b = getSheet(), cw = b.width / 10, ch = b.height / 5;
        const c = makeCell(this, 0, 4 * ch, cw * 4, ch);
        c.dy = 0;
    };

    // ห้ามทำลายภาพแผ่นรวมตอนตัวเลขหายไป
    const _destroy = Sprite_Damage.prototype.destroy;
    Sprite_Damage.prototype.destroy = function(options) {
        for (const c of this.children) if (c && c._lrShared) c.bitmap = null;
        _destroy.call(this, options);
    };
})();
