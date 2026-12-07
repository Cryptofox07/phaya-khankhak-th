/*:
 * @target MZ
 * @plugindesc v1.1 แก้ตัวเลือกแบบรูปภาพ (VisuMZ PictureChoices) เลือกผิดเมื่อหน้าต่างตัวเลือกทับรูป
 * @author LR
 * @orderAfter VisuMZ_2_PictureChoices
 *
 * @help
 * ปัญหา: VisuMZ_2_PictureChoices ให้รูปที่ผูกกับตัวเลือก (<Bind Picture: N>)
 * รับเมาส์/การแตะก่อนเสมอ ถ้าหน้าต่างตัวเลือกวางทับขอบรูปอื่นอยู่
 * การกดบรรทัด "คำแพง" ในหน้าต่าง อาจไปโดนรูปของ "บุญมา" ที่อยู่ข้างใต้
 * → ได้ตัวเลือกผิด
 *
 * แก้: ถ้าจุดเมาส์/นิ้วอยู่ในหน้าต่างตัวเลือก ให้หน้าต่างเป็นฝ่ายรับเสมอ
 * รูปภาพจะไม่รับ hover / คลิกในจุดนั้น (นอกหน้าต่างยังกดรูปได้ตามปกติ)
 * และใช้เฉพาะส่วนรูปที่ไม่โปร่งใสเป็นพื้นที่กด
 *
 * v1.1 (2026-12-06) จอสัมผัส (มือถือ/แท็บเล็ต): ตำแหน่งนิ้วล่าสุดค้างอยู่หลังแตะปิดข้อความ
 *   หรือกดปุ่ม A ของ LR_TouchPad → ถ้าบังเอิญอยู่บนรูปตัวเลือก (เช่น Choice_Boonma ใน
 *   Map002 EV009) จะถูกนับว่าแตะ/ชี้รูปนั้นทันที = เลือกเองโดยผู้เล่นไม่ได้กด
 *   แก้: เมื่อตัวเลือกเปิดขึ้น รูปจะรับการแตะเฉพาะ "การแตะครั้งใหม่" หลังจากนั้นเท่านั้น
 *   (เมาส์บนคอมยังชี้/คลิกรูปได้ตามเดิม)
 */
(() => {
    "use strict";
    const choiceWindowAt = (x, y) => {
        const sc = SceneManager._scene;
        const w = sc && sc._choiceListWindow;
        if (!w || !w.visible || !w.isOpen() || w.opacity === 0 && w.contentsOpacity === 0) return false;
        const p = w.worldTransform.applyInverse(new Point(x, y));
        return p.x >= 0 && p.y >= 0 && p.x < w.width && p.y < w.height;
    };

    const _touched = Sprite_Picture.prototype.isBeingTouched;
    Sprite_Picture.prototype.isBeingTouched = function() {
        if (!$gameMessage.isChoice()) return _touched.call(this);
        if (choiceWindowAt(TouchInput.x, TouchInput.y)) return false;
        if (!_touched.call(this)) return false;
        // ตัดส่วนโปร่งใสของรูปออก
        const bmp = this.bitmap;
        if (!bmp || !bmp.isReady() || !bmp.canvas) return true;
        try {
            const p = this.worldTransform.applyInverse(new Point(TouchInput.x, TouchInput.y));
            const fx = Math.floor(p.x + this.anchor.x * this.width);
            const fy = Math.floor(p.y + this.anchor.y * this.height);
            return bmp.getAlphaPixel(fx, fy) > 16;
        } catch (e) {
            return true;
        }
    };
    // ---- v1.1: จอสัมผัส ต้องแตะใหม่หลังตัวเลือกเปิด ----
    let lastTouch = false;      // อินพุตล่าสุดมาจากนิ้ว/ปากกา (ไม่ใช่เมาส์)
    let needFresh = false;      // ตัวเลือกเพิ่งเปิด ยังไม่มีการแตะครั้งใหม่
    const onPointer = e => { lastTouch = e.pointerType !== "mouse"; };
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("pointermove", e => { if (e.pointerType === "mouse") lastTouch = false; }, true);
    document.addEventListener("touchstart", () => { lastTouch = true; }, { capture: true, passive: true });

    const _start = Window_ChoiceList.prototype.start;
    Window_ChoiceList.prototype.start = function() {
        needFresh = true;
        _start.call(this);
    };

    const _touched11 = Sprite_Picture.prototype.isBeingTouched;
    Sprite_Picture.prototype.isBeingTouched = function() {
        if ($gameMessage.isChoice() && lastTouch && needFresh) {
            if (TouchInput.isTriggered()) needFresh = false;   // นิ้วกดลงใหม่ = นับได้
            else return false;
        }
        return _touched11.call(this);
    };
})();
