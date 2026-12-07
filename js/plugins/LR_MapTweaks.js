//=============================================================================
// LR_MapTweaks.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.1.1] ปิดเอฟเฟกต์จุดคลิกบนแผนที่ + เสียงเดินเริ่มต้นสำหรับ GabeMZ_StepSound + ย่อขนาดเครื่องหมาย (Balloon)
 * @author Project6
 * @orderAfter GabeMZ_StepSound
 *
 * @param HideDestination
 * @text ซ่อนเอฟเฟกต์จุดคลิก
 * @desc ซ่อนกรอบสี่เหลี่ยมกระพริบตรงจุดที่คลิก/แตะบนแผนที่ (ยังเดินไปจุดนั้นได้ตามปกติ)
 * @type boolean
 * @on ซ่อน
 * @off แสดง
 * @default true
 *
 * @param DefaultStepSound
 * @text เสียงเดินเริ่มต้น (ID)
 * @desc ID ของ Step Sound (ลำดับใน GabeMZ_StepSound) ที่ใช้เมื่อช่องนั้นไม่มี Region/Terrain กำหนดไว้ 0 = ไม่มีเสียง
 * @type number
 * @min 0
 * @default 1
 *
 * @param BalloonScale
 * @text ขนาดเครื่องหมาย (Balloon)
 * @desc 1 = ขนาดเดิม  0.7 = เล็กลง 30%
 * @default 0.7
 *
 * @param BalloonOffsetY
 * @text เลื่อนเครื่องหมายลง (px)
 * @desc + = ลงมาใกล้หัว  - = ขึ้น
 * @default 14
 *
 * @help
 * 1) ซ่อนเอฟเฟกต์จุดคลิก
 *    ปิดกรอบขาวกระพริบ (Sprite_Destination) ตอนคลิกเมาส์หรือแตะจอมือถือ
 *
 * 2) เสียงเดินเริ่มต้น (ต้องมี GabeMZ_StepSound อยู่ด้านบน)
 *    ลำดับการเลือกเสียง:
 *      Region ของแผนที่  →  Terrain Tag ของ Tileset  →  ค่าเริ่มต้นของแผนที่
 *      →  ค่าเริ่มต้นของ Tileset  →  ค่าเริ่มต้นของปลั๊กอิน (DefaultStepSound)
 *
 *    Map Note:
 *      <stepSound default: 2>   ใช้เสียง ID 2 ทั้งแผนที่ (เช่น ในวัง = ไม้)
 *      <noStepSound>            แผนที่นี้ไม่มีเสียงเดิน
 *
 *    ID ที่ตั้งไว้ใน Project6 (แก้ได้ใน GabeMZ_StepSound):
 *      1 = ดิน/หญ้า   2 = พื้นไม้   3 = หิน/พื้นวัง   4 = น้ำตื้น
 *
 *    Tileset Note:
 *      <stepSound default: 2>   เสียงเริ่มต้นของ Tileset นี้
 *
 *    ตั้งไว้ให้แล้วใน Project6:
 *      Overworld/Outside = ดิน, Inside/SF Inside = ไม้, Dungeon/SF Outside = หิน
 *      และทุก Tileset: Terrain Tag 1 = ไม้, 2 = หิน, 3 = น้ำ, 4 = ดิน
 *      → ระบาย Terrain Tag ในหน้า Tilesets เพิ่มได้ ถ้าอยากให้เสียงต่างตามพื้น
 */
(() => {
    "use strict";
    const params = PluginManager.parameters("LR_MapTweaks");
    const HIDE_DEST = params.HideDestination !== "false";
    const DEFAULT_ID = Number(params.DefaultStepSound || 0);

    //--------------------------------------------------------------------------
    // 1) Hide click destination
    if (HIDE_DEST) {
        const _update = Sprite_Destination.prototype.update;
        Sprite_Destination.prototype.update = function() {
            _update.call(this);
            this.visible = false;
        };
    }

    //--------------------------------------------------------------------------
    // 2) Default step sound
    if (typeof GabeMZ === "undefined" || !GabeMZ.StepSound) return;

    const settingFor = function(id) {
        const list = GabeMZ.StepSound.stepSoundSettings || [];
        const raw = list[id - 1];
        if (!raw) return null;
        return typeof raw === "string" ? JSON.parse(raw) : raw;
    };

    Game_Map.prototype.lrStepSoundDefault = function() {
        if (this._lrStepMapId !== this._mapId) {
            this._lrStepMapId = this._mapId;
            const note = ($dataMap && $dataMap.note) || "";
            const tsNote = (this.tileset() && this.tileset().note) || "";
            const re = /<stepSound\s+default\s*:\s*(\d+)\s*>/i;
            if (/<noStepSound>/i.test(note)) {
                this._lrStepDefault = 0;
            } else {
                const m = note.match(re) || tsNote.match(re);
                this._lrStepDefault = m ? Number(m[1]) : DEFAULT_ID;
            }
        }
        return this._lrStepDefault;
    };

    const _stepSound = Game_CharacterBase.prototype.stepSound;
    Game_CharacterBase.prototype.stepSound = function() {
        const found = _stepSound.call(this);
        if (found) return found;
        if (/<noStepSound>/i.test(($dataMap && $dataMap.note) || "")) return null;
        const id = $gameMap.lrStepSoundDefault();
        return id > 0 ? settingFor(id) : null;
    };

    // v1.1.0: ย่อเครื่องหมาย ! ? ... (Balloon) เหนือหัวตัวละคร
    const BSCALE = Number(PluginManager.parameters("LR_MapTweaks").BalloonScale || 0.7);
    const _bSetup = Sprite_Balloon.prototype.setup;
    Sprite_Balloon.prototype.setup = function() {
        _bSetup.apply(this, arguments);
        this.scale.set(BSCALE, BSCALE);
    };
    // v1.1.1: เลื่อนลงมาชิดหัว (ภาพตัวละครสูง 80 มีที่ว่างเหนือหัว)
    const BOY = Number(PluginManager.parameters("LR_MapTweaks").BalloonOffsetY ?? 14) || 0;
    const _bPos = Sprite_Balloon.prototype.updatePosition;
    Sprite_Balloon.prototype.updatePosition = function() {
        _bPos.apply(this, arguments);
        this.y += BOY;
    };
})();
