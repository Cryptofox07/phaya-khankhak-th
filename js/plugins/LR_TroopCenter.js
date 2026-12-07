/*:
 * @target MZ
 * @plugindesc v1.0 จัดกลุ่มศัตรูให้อยู่กลางจออัตโนมัติ (แนวนอน) — 1 ตัวอยู่กลาง, 2 ตัวกึ่งกลางระหว่างสองตัว
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param Enable
 * @text เปิดใช้
 * @type boolean
 * @default true
 *
 * @param OffsetX
 * @text เลื่อนจุดกึ่งกลาง (px)
 * @desc ค่าบวก = ขวา ค่าลบ = ซ้าย (0 = กลางจอพอดี)
 * @type number
 * @min -2000
 * @default 0
 *
 * @help
 * ตอนเริ่มต่อสู้ คำนวณขอบซ้าย-ขวาของศัตรูที่โผล่ตั้งแต่ต้น (ไม่นับตัวที่ซ่อนไว้รอโผล่)
 * แล้วเลื่อนทั้งกลุ่มให้กึ่งกลางอยู่กลางจอ ระยะห่างระหว่างตัวและความสูง (y) คงเดิมตามที่วางใน Troops
 * ตัวที่ซ่อนไว้ (Appear Halfway) เลื่อนตามเท่ากัน ตำแหน่งเทียบกับกลุ่มจึงไม่เพี้ยน
 * ศัตรูตายระหว่างสู้ ตัวที่เหลือไม่ขยับ
 *
 * ไม่ต้องการให้ Troop ไหนจัดกลาง: ใส่ Comment ในหน้า 1 ของ Troop นั้น
 *   <LR No Center>
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TroopCenter");
    const ENABLE = P.Enable !== "false";
    const OFFSET = Number(P.OffsetX || 0);

    const noCenter = troop => {
        const page = troop && troop.pages && troop.pages[0];
        if (!page) return false;
        return page.list.some(c => (c.code === 108 || c.code === 408) && /<LR No Center>/i.test(String(c.parameters[0] || "")));
    };

    const _setup = Game_Troop.prototype.setup;
    Game_Troop.prototype.setup = function(troopId) {
        _setup.call(this, troopId);
        if (!ENABLE || noCenter(this.troop())) return;
        const all = this._enemies || [];
        const shown = all.filter(e => !e.isHidden());
        const list = shown.length ? shown : all;
        if (!list.length) return;
        const xs = list.map(e => Number(e._screenX) || 0);
        const mid = (Math.min(...xs) + Math.max(...xs)) / 2;
        const dx = Math.round(Graphics.boxWidth / 2 + OFFSET - mid);
        if (Math.abs(dx) < 2) return;
        for (const e of all) e._screenX = (Number(e._screenX) || 0) + dx;
    };
})();
