//=============================================================================
// LR_MZ3D_Compat.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.1.0] แพตช์ให้ MZ3D 0.6.8.2 ทำงานกับ RPG Maker MZ 1.3+ (วางไว้ "เหนือ" mz3d)
 * @author Project6
 * @orderBefore mz3d
 *
 * @help
 * MZ3D 0.6.8.2 (ปี 2021) เรียก Game_Map.tileWidth()/tileHeight() ตอนโหลด
 * ปลั๊กอิน ซึ่งเป็นช่วงที่ $dataSystem ยังไม่ถูกโหลด ใน MZ 1.3.0 ขึ้นไป
 * ฟังก์ชันนี้อ่านค่า tileSize จาก $dataSystem จึงเกิด Error ทันทีที่เปิดเกม
 *
 * แพตช์นี้คืนค่า 48 (ขนาด Tile มาตรฐาน) เฉพาะตอนที่ $dataSystem ยังไม่พร้อม
 * หลังโหลดข้อมูลแล้วจะใช้ค่าจริงจาก System.json ตามปกติ
 *
 * v1.1.0: Babylon 4.1 ใน MZ3D ประกาศ sampler2DShadow (เงาแบบ Dynamic Shadows) โดยไม่ระบุ precision
 * บน WebGL2 ตัวคอมไพล์ shader (ANGLE) ปฏิเสธ → วัตถุ/ตัวละครไม่ขึ้น เห็นแต่สีหมอก
 * แพตช์เติม "precision highp sampler2DShadow;" ให้ fragment shader ก่อนคอมไพล์
 *
 * ไม่ได้แก้ไขหรือข้ามระบบไลเซนส์ใด ๆ ของ MZ3D
 */
(() => {
    "use strict";
    const _tileWidth = Game_Map.prototype.tileWidth;
    Game_Map.prototype.tileWidth = function() {
        return $dataSystem ? _tileWidth.call(this) : 48;
    };
    const _tileHeight = Game_Map.prototype.tileHeight;
    Game_Map.prototype.tileHeight = function() {
        return $dataSystem ? _tileHeight.call(this) : 48;
    };

    // v1.1.0 shader precision (ทำหลังปลั๊กอินทั้งหมดโหลดแล้ว เพราะ BABYLON มากับ mz3d)
    const fixFragment = code => {
        if (typeof code !== "string" || !/sampler2DShadow/.test(code) || /precision\s+\w+\s+sampler2DShadow/.test(code)) return code;
        const m = /precision\s+(?:highp|mediump|lowp)\s+float\s*;/.exec(code);
        if (m) return code.slice(0, m.index + m[0].length) + "\nprecision highp sampler2DShadow;" + code.slice(m.index + m[0].length);
        return code;
    };
    const patchBabylon = () => {
        const B = window.BABYLON;
        if (!B) return;
        for (const cls of [B.ThinEngine, B.Engine]) {
            const proto = cls && cls.prototype;
            if (!proto || !Object.prototype.hasOwnProperty.call(proto, "createShaderProgram") || proto._lrPrecisionPatched) continue;
            const _csp = proto.createShaderProgram;
            proto.createShaderProgram = function(pipelineContext, vertexCode, fragmentCode, ...rest) {
                if (this._webGLVersion > 1) fragmentCode = fixFragment(fragmentCode);
                return _csp.call(this, pipelineContext, vertexCode, fragmentCode, ...rest);
            };
            proto._lrPrecisionPatched = true;
        }
    };
    patchBabylon();
    const _boot = Scene_Boot.prototype.initialize;
    Scene_Boot.prototype.initialize = function() {
        patchBabylon();
        _boot.apply(this, arguments);
    };
})();
