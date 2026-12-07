//=============================================================================
// LR_InvestigateMark.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.0 ไอคอนทองลอยเหนือจุดสำรวจเมื่อเข้าใกล้ (<Investigate Mark>)
 * @author LR
 * @orderAfter LR_ParallaxLayers
 * @orderAfter LR_EventFx
 *
 * @param Range
 * @text ระยะที่ไอคอนเริ่มขึ้น (ช่อง)
 * @type number
 * @default 3
 *
 * @param Color
 * @text สีทอง
 * @default #ffd27a
 *
 * @help
 * ใส่ Comment ในหน้าอีเวนต์ที่ให้ผู้เล่นกดสำรวจ:
 *   <Investigate Mark>            ไอคอนแว่นขยายทองลอยเหนือช่องอีเวนต์
 *   <Investigate Mark: +24, -8>   เลื่อนไอคอน (px) เช่น อีเวนต์ 2 ช่องติดกัน ใส่ +24 ที่ช่องซ้ายให้อยู่กลาง
 *   <Investigate Mark Range: 4>   ระยะเฉพาะอีเวนต์นี้
 *
 * - ผู้เล่นเข้าใกล้ในระยะ → ไอคอนค่อย ๆ ขึ้น ลอยขึ้นลงช้า ๆ + แสงอำพันจาง ๆ (สไตล์เดียวกับลูกศรทางออก)
 * - เปลี่ยนหน้าอีเวนต์ที่ไม่มี Comment นี้ (เช่น สำรวจแล้ว Self Switch) = ไอคอนหาย
 * - ซ่อนระหว่างคัตซีน/ข้อความ
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_InvestigateMark");
    const RANGE = Number(P.Range || 3);
    const COLOR = String(P.Color || "#ffd27a");

    const readMark = ev => {
        if (!ev || ev._erased || !ev.page()) return null;
        let mark = null, range = RANGE;
        for (const c of ev.list() || []) {
            if (c.code !== 108 && c.code !== 408) continue;
            const t = String(c.parameters[0]); let m;
            if ((m = t.match(/<Investigate Mark(?::\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*)?>/i))) mark = { ox: Number(m[1] || 0), oy: Number(m[2] || 0) };
            if ((m = t.match(/<Investigate Mark Range:\s*(\d+)\s*>/i))) range = Number(m[1]);
        }
        if (mark) mark.range = range;
        return mark;
    };
    const hasTagAnyPage = data => data && data.pages.some(pg => pg.list.some(c =>
        (c.code === 108 || c.code === 408) && /<Investigate Mark/i.test(String(c.parameters[0]))));

    // ภาพไอคอน (สร้างครั้งเดียว): วงแสงอำพัน + แว่นขยายทองขอบเข้ม
    let iconBmp = null;
    const icon = () => {
        if (iconBmp) return iconBmp;
        const S = 56, b = new Bitmap(S, S), c = b.context, h = S / 2;
        const g = c.createRadialGradient(h, h, 2, h, h, h);
        g.addColorStop(0, "rgba(255,200,110,0.55)"); g.addColorStop(0.55, "rgba(255,170,70,0.18)"); g.addColorStop(1, "rgba(255,160,60,0)");
        c.fillStyle = g; c.fillRect(0, 0, S, S);
        const draw = (lw, col) => {
            c.lineCap = "round"; c.lineWidth = lw; c.strokeStyle = col;
            c.beginPath(); c.arc(h - 4, h - 4, 10, 0, Math.PI * 2); c.stroke();
            c.beginPath(); c.moveTo(h + 3.5, h + 3.5); c.lineTo(h + 12, h + 12); c.stroke();
        };
        draw(7, "rgba(40,22,6,0.9)");      // ขอบเข้ม
        draw(3.5, COLOR);                   // ทอง
        c.fillStyle = "rgba(255,240,200,0.35)"; c.beginPath(); c.arc(h - 4, h - 4, 7.5, 0, Math.PI * 2); c.fill();   // กระจก
        c.fillStyle = "rgba(255,255,255,0.8)"; c.beginPath(); c.arc(h - 7, h - 7, 2.2, 0, Math.PI * 2); c.fill();   // ประกาย
        b.baseTexture.update();
        return (iconBmp = b);
    };

    class Sprite_LRInvestigateMark extends Sprite {
        constructor(ev) {
            super(icon());
            this._ev = ev; this.anchor.set(0.5, 0.5); this.z = 8; this.opacity = 0;
            this._t = Math.random() * 6; this._key = null; this._mark = null;
        }
        update() {
            super.update();
            const ev = this._ev;
            const key = ev && !ev._erased ? ev._pageIndex : -1;
            if (key !== this._key) { this._key = key; this._mark = readMark(ev); }
            const m = this._mark;
            let target = 0;
            if (m && !$gameMap.isEventRunning() && !$gameMessage.isBusy()) {
                const d = $gameMap.distance(ev.x, ev.y, $gamePlayer.x, $gamePlayer.y);
                if (d <= m.range) target = d <= 1 ? 255 : 210;
            }
            this.opacity += (target - this.opacity) * 0.15;
            this.visible = this.opacity > 2;
            if (!this.visible || !m) return;
            this._t += 0.06;
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this.x = Math.round($gameMap.adjustX(ev._realX) * tw + tw / 2 + m.ox);
            this.y = Math.round($gameMap.adjustY(ev._realY) * th - 10 + m.oy + Math.sin(this._t) * 4);
            const s = 1 + Math.sin(this._t * 0.8) * 0.04;
            this.scale.set(s, s);
        }
    }

    const _cc = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _cc.call(this);
        for (const ev of $gameMap.events()) {
            if (hasTagAnyPage(ev.event())) this._tilemap.addChild(new Sprite_LRInvestigateMark(ev));
        }
    };
})();
