/*:
 * @target MZ
 * @plugindesc v1.0 สูตรลับ: กด OK ตรงเสียงฟันตอนคันคากโจมตี = ระเบิดซ้ำ (แบบ Trigger ของ FF8) ไม่มีบอกบนจอ
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter LR_Parry
 *
 * @param Actors
 * @text นักแสดงที่ใช้ได้ (คั่นจุลภาค)
 * @default 1,11
 *
 * @param Skills
 * @text สกิลที่ใช้ได้ (คั่นจุลภาค ; 1 = โจมตีปกติ)
 * @default 1,233
 *
 * @param Early
 * @text กดก่อนเสียงได้ (เฟรม)
 * @type number
 * @default 8
 *
 * @param Late
 * @text กดหลังเสียงได้ (เฟรม)
 * @type number
 * @default 8
 *
 * @param Bonus
 * @text ดาเมจระเบิด (% ของดาเมจที่ฟัน)
 * @type number
 * @default 50
 *
 * @param Animation
 * @text อนิเมชันระเบิด
 * @type animation
 * @default 397
 *
 * @param Se
 * @text เสียงระเบิด
 * @type file
 * @dir audio/se
 * @default Explosion1
 *
 * @help
 * ตอนคันคาก (นักแสดงในรายการ) ใช้โจมตีปกติหรือสกิลในรายการกับศัตรู
 * กด OK / คลิก / แตะ ให้ตรงกับเสียงฟันเสียงแรกของอนิเมชัน (ช่วง −Early ถึง +Late เฟรม)
 * = ระเบิดซ้ำที่เป้า ดาเมจเพิ่ม Bonus% + จอสั่น + แฟลช
 * กดได้ครั้งเดียวต่อการโจมตี (กดมั่วก่อนเวลา = เสียสิทธิ์ครั้งนั้น)
 * ไม่มีปุ่มหรือข้อความบอกบนจอ — เป็นสูตรลับ
 * ใส่ <No Trigger> ในโน้ตสกิลเพื่อปิดเฉพาะท่า หรือ <Trigger> เพื่อเปิดท่าที่ไม่อยู่ในรายการ
 * สถิติ: $gameSystem._lrTrig = { ok, try }
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_SecretTrigger");
    const list = s => String(s || "").split(",").map(Number).filter(n => !isNaN(n) && n > 0);
    const ACTORS = list(P.Actors || "1,11"), SKILLS = list(P.Skills || "1,233");
    const EARLY = Number(P.Early || 8), LATE = Number(P.Late || 8), BONUS = Number(P.Bonus || 50) / 100;
    const ANIM = Number(P.Animation || 397), SE = String(P.Se || "Explosion1");
    let T = null;
    const now = () => Graphics.frameCount;
    const eligible = (subj, act) => {
        if (!subj || !act || !subj.isActor() || !ACTORS.includes(subj.actorId())) return false;
        const it = act.item(); if (!it || !act.isForOpponent()) return false;
        if (/<No Trigger>/i.test(it.note || "")) return false;
        if (/<Trigger>/i.test(it.note || "")) return true;
        return act.isSkill() && (SKILLS.includes(it.id) || (act.isAttack() && SKILLS.includes(1)));
    };
    const stat = () => ($gameSystem._lrTrig = $gameSystem._lrTrig || { ok: 0, try: 0 });

    const _start = BattleManager.startAction;
    BattleManager.startAction = function() {
        _start.call(this);
        T = null;
        try {
            const subj = this._subject, act = this._action;
            if (eligible(subj, act)) T = { act, t0: now(), sound: 0, press: 0, ok: false, done: false, dmg: new Map(), blasted: new Set(), queue: [] };
        } catch (e) { T = null; }
    };
    const _endA = BattleManager.endAction;
    BattleManager.endAction = function() { _endA.call(this); if (T && !T.queue.length) T = null; else if (T) T.ending = true; };

    const judge = () => {
        if (!T || T.done) return;
        if (T.press && T.sound) {
            const d = T.press - T.sound;
            T.done = true; stat().try++;
            if (d >= -EARLY && d <= LATE) { T.ok = true; stat().ok++; for (const [b, v] of T.dmg) blastLater(b, v); }
        } else if (T.sound && !T.press && now() - T.sound > LATE) T.done = true;
        else if (T.press && !T.sound && now() - T.press > 90) T.done = true;   // กดก่อนเวลานานเกิน
    };
    const blastLater = (b, v) => { if (!T || T.blasted.has(b)) return; T.blasted.add(b); T.queue.push({ b, v, at: now() + 4 }); };

    // บันทึกดาเมจที่ฟันได้ของการโจมตีนี้
    const _ehd = Game_Action.prototype.executeHpDamage;
    Game_Action.prototype.executeHpDamage = function(target, value) {
        _ehd.call(this, target, value);
        if (T && this === T.act && value > 0 && target.isEnemy()) {
            T.dmg.set(target, (T.dmg.get(target) || 0) + value);
            if (T.ok) blastLater(target, T.dmg.get(target));
        }
    };

    // จับเวลาเสียงฟันเสียงแรกของอนิเมชันบนศัตรู
    const onSound = (targets) => {
        if (!T || T.sound) return;
        if (targets && targets.some(s => s && s._battler && s._battler.isEnemy())) { T.sound = now(); judge(); }
    };
    const _pst = Sprite_Animation.prototype.processSoundTimings;
    Sprite_Animation.prototype.processSoundTimings = function() {
        if (T && !T.sound && this._animation && (this._animation.soundTimings || []).some(t => t.frame === this._frameIndex && t.se && t.se.name)) onSound(this._targets);
        _pst.call(this);
    };
    if (window.Sprite_AnimationMV) {
        const _ptd = Sprite_AnimationMV.prototype.processTimingData;
        Sprite_AnimationMV.prototype.processTimingData = function(timing) {
            if (timing && timing.se && timing.se.name) onSound([this._target]);
            _ptd.call(this, timing);
        };
    }

    const blast = (b, v) => {
        if (!b || b.isDead()) return;
        const extra = Math.max(1, Math.round(v * BONUS));
        $gameTemp.requestAnimation([b], ANIM);
        AudioManager.playSe({ name: SE, volume: 95, pitch: 100 + Math.randomInt(10), pan: 0 });
        $gameScreen.startShake(6, 9, 18);
        $gameScreen.startFlash([255, 230, 180, 140], 10);
        const r = b.result(); r.clear(); r.used = true; r.success = true;
        b.gainHp(-extra);
        b.startDamagePopup();
        if (b.isDead()) b.performCollapse();
    };
    const _upd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _upd.call(this);
        if (!T) return;
        if (!T.press && !T.done && now() - T.t0 > 2 && (Input.isTriggered("ok") || TouchInput.isTriggered())) { T.press = now(); judge(); }
        judge();
        if (T.queue.length) {
            for (const q of T.queue.slice()) if (now() >= q.at) { T.queue.splice(T.queue.indexOf(q), 1); try { blast(q.b, q.v); } catch (e) { console.warn("LR_SecretTrigger", e); } }
        }
        if (T && T.ending && !T.queue.length) T = null;
    };
    const _setup = BattleManager.setup;
    BattleManager.setup = function() { _setup.apply(this, arguments); T = null; };
})();
