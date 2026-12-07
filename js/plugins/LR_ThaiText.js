//=============================================================================
// LR_ThaiText.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.0] แก้สระบน-ล่าง/วรรณยุกต์ไทยลอยหรือเยื้อง เวลาข้อความแสดงทีละตัวอักษร
 * @author Project6 (แนวคิดจาก ThaiFontAutoAdjuster โดย XthemeCore, MIT)
 * @orderAfter VisuMZ_1_MessageCore
 *
 * @param ExtraMarks
 * @text อักขระเพิ่มเติม
 * @desc อักขระที่ต้องติดกับตัวหน้าเสมอ (นอกจากสระ/วรรณยุกต์ไทยมาตรฐาน) เว้นว่างได้
 * @default
 *
 * @help
 * ปัญหา:
 *   หน้าต่างข้อความ (Show Text) ของ MZ วาดตัวอักษรทีละตัว
 *   สระบน-ล่างและวรรณยุกต์ (เช่น  ิ ี ่ ้ ุ ู ั ็ ์ ำ) จึงถูกวาดแยกจาก
 *   พยัญชนะ ทำให้ลอยเยื้องไปทางขวาหรือซ้อนผิดที่
 *
 * วิธีแก้ของปลั๊กอินนี้:
 *   เมื่อวาดพยัญชนะ 1 ตัว จะดึงสระ/วรรณยุกต์ที่ตามมาทั้งหมดเข้าไป
 *   วาดพร้อมกันเป็นกลุ่มเดียว (เช่น "น้ำ" "ที่" "กั้น")
 *   ใช้ได้กับทุกหน้าต่าง รวม VisuStella MessageCore (Text Speed,
 *   Text Code ต่าง ๆ) และ MsgLetterSounds โดยไม่ต้องตั้งค่า
 *
 * ต่างจาก ThaiFontAutoAdjuster ตัวเดิม:
 *   - ไม่ข้ามรหัสควบคุม (\C[n] ฯลฯ) และไม่อ่านเกินท้ายข้อความ
 *   - รองรับวรรณยุกต์ซ้อนกี่ตัวก็ได้ (เดิมรองรับแค่ 2)
 *   - ไม่ต้องพึ่ง YEP_MessageCore
 *
 * ไม่มี Plugin Command
 */
(() => {
    "use strict";
    const params = PluginManager.parameters("LR_ThaiText");
    const extra = String(params.ExtraMarks || "").replace(/[\\\]\-^]/g, "\\$&");
    // ั(0E31) ำ(0E33) ิ-ฺ(0E34-0E3A) ็-๎(0E47-0E4E)
    const MARK = new RegExp("[\\u0E31\\u0E33-\\u0E3A\\u0E47-\\u0E4E" + extra + "]");

    const absorbMarks = function(textState) {
        const text = textState.text;
        while (textState.index < text.length && MARK.test(text[textState.index])) {
            textState.buffer += text[textState.index++];
        }
    };

    const _processCharacter = Window_Base.prototype.processCharacter;
    Window_Base.prototype.processCharacter = function(textState) {
        const index = textState.index;
        const bufLen = textState.buffer.length;
        _processCharacter.call(this, textState);
        // ดึงสระ/วรรณยุกต์ตามมา เฉพาะตอนที่เพิ่งเพิ่มตัวอักษรปกติลง buffer
        if (textState.index > index && textState.buffer.length > bufLen) {
            absorbMarks(textState);
        }
    };
})();
