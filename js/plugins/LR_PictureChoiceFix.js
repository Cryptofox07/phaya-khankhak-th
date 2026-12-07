/*:
 * @target MZ
 * @plugindesc v1.0 แก้ตัวเลือกแบบรูปภาพ (VisuMZ PictureChoices) เลือกผิดเมื่อหน้าต่างตัวเลือกทับรูป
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
})();
