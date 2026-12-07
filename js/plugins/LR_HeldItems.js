/*:
 * @target MZ
 * @plugindesc v1.0 ของพกพา (แบบโปเกมอน): เพิ่มเงิน/ดร็อป, ฟื้น HP อัตโนมัติแล้วหาย ฯลฯ
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_4_ExtraEnemyDrops
 *
 * @param HealAnim
 * @text Animation ตอนดื่ม/ใช้ของ
 * @type animation
 * @default 41
 *
 * @param UseText
 * @text ข้อความตอนใช้ของ
 * @desc %1 = ชื่อคน  %2 = ชื่อของ  %3 = HP ที่ฟื้น
 * @default %1 ใช้%2! ฟื้น HP %3
 *
 * @help
 * ใส่ใน Note ของเกราะ (ชนิด "ของพกพา" ช่อง "ของพกพา")
 *
 *   <Held Gold Rate: +20%>      ชนะการต่อสู้ได้เงินเพิ่ม 20%
 *   <Held Drop Rate: +20%>      โอกาสดร็อปของจากศัตรู ×1.2 (25% -> 30%)
 *       หลายคนถือ = บวกกัน (สองคนถือ +20% = +40%)
 *
 *   <Held Heal: 30%>            ฟื้น HP 30% ของ HP สูงสุด  (หรือ <Held Heal: 150> = ฟื้น 150)
 *   <Held Trigger HP: 50%>      ทำงานเมื่อโดนตีแล้ว HP เหลือต่ำกว่า 50% (ค่าเริ่มต้น 50%)
 *   <Held Consume>              ใช้แล้วหาย (ช่องว่าง ไม่คืนกระเป๋า) ไม่ใส่ = ใช้ได้ครั้งเดียวต่อไฟต์
 *
 *   ตัวอย่างในเกม: หินโชคลาภ (คำแพง, ไม่หาย) / ห่อข้าวเหนียวหมูปิ้ง (บุญมา, กินแล้วหมด)
 *   ข้าวเหนียวหมูปิ้งแบบกินเอง = Item 21 (ใช้จากเมนูไอเทม)
 *
 * - ฟื้น HP ทำงานเฉพาะตอนต่อสู้ หลังการโจมตีนั้นจบ (ยังไม่ตาย)
 * - ขึ้นตัวเลขฟื้น + Animation + ข้อความในช่องบอกเหตุการณ์
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_HeldItems");
    const ANIM = Number(P.HealAnim || 41);
    const TEXT = String(P.UseText || "%1 ใช้%2! ฟื้น HP %3");

    const num = (note, tag) => {
        const m = String(note || "").match(new RegExp("<" + tag + ":\\s*([+-]?\\d+(?:\\.\\d+)?)\\s*(%?)\\s*>", "i"));
        return m ? { v: Number(m[1]), pct: m[2] === "%" } : null;
    };
    const armorsOf = a => a.armors().filter(Boolean);
    const partySum = tag => $gameParty.members().reduce((s, a) =>
        s + armorsOf(a).reduce((t, o) => { const n = num(o.note, tag); return t + (n ? n.v / 100 : 0); }, 0), 0);

    // ---- เงิน / ดร็อป ----
    const _goldRate = Game_Troop.prototype.goldRate;
    Game_Troop.prototype.goldRate = function() {
        return _goldRate.call(this) * Math.max(0, 1 + partySum("Held Gold Rate"));
    };
    const _dropRate = Game_Enemy.prototype.dropItemRate;
    Game_Enemy.prototype.dropItemRate = function() {
        return _dropRate.call(this) * Math.max(0, 1 + partySum("Held Drop Rate"));
    };

    // ---- ฟื้น HP อัตโนมัติ ----
    const healItem = actor => armorsOf(actor).find(o => num(o.note, "Held Heal"));
    const _apply = Game_Action.prototype.apply;
    Game_Action.prototype.apply = function(target) {
        _apply.call(this, target);
        if ($gameParty.inBattle() && target && target.isActor() && target.result().hpDamage > 0) target._lrHeldCheck = true;
    };
    const tryHeal = actor => {
        actor._lrHeldCheck = false;
        if (!actor.isAlive()) return;
        const it = healItem(actor);
        if (!it) return;
        const trig = num(it.note, "Held Trigger HP"), limit = trig ? trig.v / 100 : 0.5;
        if (actor.hpRate() >= limit) return;
        const consume = /<Held Consume>/i.test(it.note);
        actor._lrHeldUsed = actor._lrHeldUsed || [];
        if (!consume && actor._lrHeldUsed.includes(it.id)) return;
        const h = num(it.note, "Held Heal");
        const value = Math.max(1, Math.round(h.pct ? actor.mhp * h.v / 100 : h.v));
        const before = actor.hp;
        actor.gainHp(value);
        actor.startDamagePopup();
        if (SceneManager._scene && SceneManager._scene._spriteset) $gameTemp.requestAnimation([actor], ANIM);
        if (consume) {
            const slot = actor.equips().indexOf(it);
            if (slot >= 0) { actor._equips[slot].setObject(null); actor.refresh(); }
        } else actor._lrHeldUsed.push(it.id);
        const log = BattleManager._logWindow;
        if (log) log.addText(TEXT.format(actor.name(), it.name, actor.hp - before));
    };
    const _endAction = BattleManager.endAction;
    BattleManager.endAction = function() {
        _endAction.call(this);
        for (const a of $gameParty.battleMembers()) if (a._lrHeldCheck) tryHeal(a);
    };
    const _onBattleEnd = Game_Battler.prototype.onBattleEnd;
    Game_Battler.prototype.onBattleEnd = function() {
        _onBattleEnd.call(this);
        this._lrHeldCheck = false; this._lrHeldUsed = [];
    };
})();
