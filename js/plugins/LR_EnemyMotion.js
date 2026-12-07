/*:
 * @target MZ
 * @plugindesc v1.1 กำหนดท่า (motion) ของศัตรูตามสกิล — ให้ Dragonbones เล่นท่าต่างกันในแต่ละสกิล + เล่นท่ายาวให้จบ + ท่าโดนตีตอนร่างอ่อนแรง
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_DragonbonesUnion
 *
 * @help
 * ปกติ VisuMZ ให้ศัตรูใช้ท่า "thrust" (ท่าโจมตีตามอาวุธ) กับทุกสกิลกายภาพ
 * ปลั๊กอินนี้ให้เลือกท่าเองต่อศัตรูต่อสกิล
 *
 * Note ศัตรู (ใส่ได้หลายบรรทัด):
 *   <Skill Motion: 41, swing>     ใช้สกิล 41 → เล่นท่า swing
 *   <Skill Motion: 307, skill>    ใช้สกิล 307 → เล่นท่า skill
 * ท่าที่ใช้ได้: attack thrust swing missile skill spell item chant guard victory
 *   (v1.1) หรือชื่อท่าอื่นที่มีในไฟล์ Dragonbones ของศัตรูตัวนั้น เช่น jumpup
 *
 * แทนที่เฉพาะท่าจู่โจม (attack / thrust / swing / missile / skill / spell / item)
 * ท่าอื่น (โดนตี ตาย หลบ ฯลฯ) ไม่ยุ่ง ; สกิลที่ไม่ได้ระบุ = ท่าเดิมของ VisuMZ
 *
 * v1.1 เพิ่ม 2 อย่าง (เฉพาะศัตรูที่ใช้ Dragonbones):
 *   <Motion Hold: skill>          ท่าที่ระบุ (คั่นด้วย , ได้) จะเล่นจนจบก่อน แม้เกมสั่งกลับท่ายืนแล้ว
 *                                 ใช้กับท่ายาว เช่น กระโดดพ้นจอแล้วพุ่งลง ไม่ให้โดนตัดกลางอากาศ
 *                                 (ท่าโดนตี/ตาย/ท่าโจมตีใหม่ ยังแทรกได้ตามปกติ)
 *   ท่า damageWeak                ถ้าไฟล์ Dragonbones ของศัตรูมีท่าชื่อ damageWeak และศัตรูอยู่ในสภาพ
 *                                 ใกล้ตาย / ติดสถานะ (abnormal) / หลับ → ตอนโดนตีจะเล่น damageWeak แทน damage
 *                                 (ไม่ต้องใส่ note ; ศัตรูที่ไม่มีท่านี้ทำงานเหมือนเดิมทุกอย่าง)
 */
(() => {
    "use strict";
    const ACTS = ["attack", "thrust", "swing", "missile", "skill", "spell", "item"];
    const cache = {};
    const table = enemy => {
        if (!enemy) return null;
        if (cache[enemy.id] !== undefined) return cache[enemy.id];
        const t = {}; const re = /<Skill Motion:\s*(\d+)\s*,\s*([a-zA-Z]+)\s*>/gi; let m, n = 0;
        while ((m = re.exec(enemy.note || ""))) { t[Number(m[1])] = m[2].toLowerCase(); n++; }
        return (cache[enemy.id] = n ? t : null);
    };
    const pick = (battler, motionType) => {
        if (!battler || !battler.isEnemy || !battler.isEnemy() || !ACTS.includes(String(motionType).toLowerCase())) return motionType;
        const t = table(battler.enemy());
        const act = t && ((BattleManager._subject === battler && BattleManager._action) || (battler.currentAction && battler.currentAction()));
        const item = act && act.item();
        return item && act.isSkill() && t[item.id] ? t[item.id] : motionType;
    };
    // ภาพศัตรูธรรมดา / SV
    const _rm = Game_Battler.prototype.requestMotion;
    Game_Battler.prototype.requestMotion = function(motionType) {
        return _rm.call(this, pick(this, motionType));
    };
    // Dragonbones (VisuMZ_2_DragonbonesUnion เรียกท่าผ่านฟังก์ชันนี้โดยตรง)
    if (Sprite_Enemy.prototype.playDragonbonesMotion) {
        const LOOPS = ["idle", "walk", "wait", "chant", "guard", "dying", "abnormal", "sleep", "victory", "escape"];
        const WEAK = { damage: "damageWeak" };
        const STD = ["idle", "walk", "wait", "chant", "guard", "damage", "evade", "thrust", "swing", "missile", "skill", "spell", "item", "escape", "victory", "dying", "abnormal", "sleep", "dead", "attack"];
        const holdCache = {};
        const holds = enemy => {
            if (!enemy) return null;
            if (holdCache[enemy.id] !== undefined) return holdCache[enemy.id];
            const m = /<Motion Hold:\s*([a-zA-Z,\s]+)>/i.exec(enemy.note || "");
            return (holdCache[enemy.id] = m ? m[1].toLowerCase().split(",").map(x => x.trim()).filter(Boolean) : null);
        };
        const anim = spr => { const d = spr._dragonbones; return d && d.animation ? d.animation : null; };
        const isWeak = b => !!b && b.isAlive() && (b.isDying() || [1, 2].includes(b.stateMotionIndex()));
        const _pdm = Sprite_Enemy.prototype.playDragonbonesMotion;
        Sprite_Enemy.prototype.playDragonbonesMotion = function(motion) {
            const m = pick(this._battler, motion), key = String(m).toLowerCase(), a = anim(this), b = this._battler;
            if (!a || !b || !b.isEnemy || !b.isEnemy()) return _pdm.call(this, m);
            const st = a.lastAnimationState;
            if (this._lrHold && st && st.name === this._lrHold && !st.isCompleted && LOOPS.includes(key)) { this._lrHoldRefresh = true; return; }   // ท่ายาวยังไม่จบ → รอ
            this._lrHold = null; this._lrHoldRefresh = false;
            const wk = WEAK[key];
            if (!STD.includes(key)) {                                              // ชื่อท่านอกมาตรฐาน (เช่น jumpup จาก <Skill Motion>) → เล่นท่าชื่อเดียวกันในไฟล์ Dragonbones จนจบ
                const own = (a.animationNames || []).find(n => String(n).toLowerCase() === key);
                if (own) { a.play(own, 1); this._lrHold = own; this._lrHoldRefresh = true; return; }
            }
            const real = wk && isWeak(b) ? (a.animationNames || []).find(n => String(n).toLowerCase() === wk.toLowerCase()) : null;   // VisuMZ แปลงชื่อท่าเป็นตัวพิมพ์เล็ก
            if (real) { a.play(real, 1); this._lrHold = real; this._lrHoldRefresh = true; return; }                   // โดนตีตอนร่างอ่อนแรง
            const r = _pdm.call(this, m), h = holds(b.enemy());
            if (h && h.includes(key)) { this._lrHold = a.lastAnimationName || null; this._lrHoldRefresh = false; }
            return r;
        };
        // VisuMZ สั่งกลับท่ายืนเองทุกเฟรมผ่านฟังก์ชันนี้ (ไม่ผ่าน playDragonbonesMotion) → ต้องกันไว้ด้วย ไม่งั้นท่ายาวโดนตัด
        const holding = spr => { const a = anim(spr), st = a && a.lastAnimationState; return !!(spr._lrHold && st && st.name === spr._lrHold && !st.isCompleted); };
        if (Sprite_Enemy.prototype.playDragonbonesIdleAnimation) {
            const _idle = Sprite_Enemy.prototype.playDragonbonesIdleAnimation;
            Sprite_Enemy.prototype.playDragonbonesIdleAnimation = function() {
                if (holding(this)) { this._lrHoldRefresh = true; return; }
                return _idle.apply(this, arguments);
            };
        }
        const _upd = Sprite_Enemy.prototype.update;
        Sprite_Enemy.prototype.update = function() {
            _upd.apply(this, arguments);
            if (!this._lrHold) return;
            const a = anim(this), st = a && a.lastAnimationState;
            if (st && st.name === this._lrHold && !st.isCompleted) return;
            const again = this._lrHoldRefresh; this._lrHold = null; this._lrHoldRefresh = false;
            if (again && this.refreshMotionDragonbones && this._battler && this._battler.isAlive()) this.refreshMotionDragonbones();
        };
    }
})();
