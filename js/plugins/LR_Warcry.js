/*:
 * @target MZ
 * @plugindesc v1.4 เสียงตะโกนในฉากต่อสู้: เริ่มศึก / โจมตี / ใช้สกิล / โดนหนัก / HP ต่ำ / ล้ม / ชนะ / ถูกฟื้นฟู / สวนกลับสำเร็จ
 * @author LR
 * @base LR_Voice
 * @orderAfter LR_Voice
 * @orderAfter LR_Parry
 *
 * @param Actors
 * @text เสียงของแต่ละตัวละคร
 * @type struct<Shout>[]
 * @default ["{\"Actor\":\"1\",\"Start\":\"VO_KK_Start\",\"Attack\":\"VO_KK_Attack1, VO_KK_Attack2\",\"AttackChance\":\"35\",\"Skills\":\"233=VO_KK_Skill233; 306=VO_KK_Skill306; 231=VO_KK_Skill231; 232=VO_KK_Skill232\",\"Hurt\":\"VO_KK_Hurt\",\"LowHp\":\"VO_KK_LowHP\",\"Death\":\"VO_KK_Death\",\"Victory\":\"VO_KK_Victory\",\"Healed\":\"VO_KK_Healed\",\"Counter\":\"VO_KK_Counter\"}","{\"Actor\":\"11\",\"Start\":\"VO_KK_Start\",\"Attack\":\"VO_KK_Attack1, VO_KK_Attack2\",\"AttackChance\":\"35\",\"Skills\":\"233=VO_KK_Skill233; 306=VO_KK_Skill306; 231=VO_KK_Skill231; 232=VO_KK_Skill232\",\"Hurt\":\"VO_KK_Hurt\",\"LowHp\":\"VO_KK_LowHP\",\"Death\":\"VO_KK_Death\",\"Victory\":\"VO_KK_Victory\",\"Healed\":\"VO_KK_Healed\",\"Counter\":\"VO_KK_Counter\"}"]
 *
 * @param HurtPercent
 * @text "โดนหนัก" เมื่อเสีย HP ครั้งเดียวเกิน (% ของ HP สูงสุด)
 * @type number
 * @default 25
 *
 * @param HurtChance
 * @text โอกาสร้อง "เจ็บ" ตอนโดนเบา (%)
 * @desc โดนตีเบากว่า HurtPercent มีโอกาสร้องเท่านี้ (100 = ทุกครั้ง, 0 = ไม่ร้อง) ; โดนหนักร้องทุกครั้ง
 * @type number
 * @default 100
 *
 * @param HurtCooldown
 * @text เว้นระหว่างเสียง "เจ็บ" (เฟรม)
 * @desc กันร้องรัวตอนโดนหลายฮิต/โดนทั้งปาร์ตี้ ; เสียงเจ็บไม่ติดคูลดาวน์รวม (Cooldown)
 * @type number
 * @default 24
 *
 * @text "HP ต่ำ" เมื่อ HP เหลือต่ำกว่า (%) — ศึกละครั้ง
 * @type number
 * @default 25
 *
 * @param Cooldown
 * @text เว้นระหว่างเสียงตะโกน (เฟรม)
 * @desc กันพูดซ้อนรัว ๆ (60 = 1 วินาที) ; สกิล/ล้ม/ชนะ ไม่ติดเงื่อนไขนี้
 * @type number
 * @default 70
 *
 * @param Volume
 * @text ความดัง (%)
 * @type number
 * @default 100
 *
 * @param BattleBoost
 * @text ขยายเสียงตอนต่อสู้ (%)
 * @desc คูณเพิ่มจากความดังปกติ (200 = 2 เท่า) ; มีเพดานไม่ให้เกินความดังเต็มของไฟล์ จึงไม่แตก
 * @type number
 * @default 200
 *
 * @help
 * - ไฟล์เสียงอยู่ใน audio/se และต้องมีชื่ออยู่ในรายการ "files" ของ data/LR_VoiceMap.json (ของ LR_Voice)
 *   ไฟล์ที่ยังไม่มี = ข้ามเงียบ ๆ ไม่ Error → ใส่ปลั๊กอินไว้ก่อนได้ เสียงมาเมื่อไรก็ดังเอง
 * - ช่องที่ใส่หลายไฟล์ (คั่นด้วย ,) = สุ่ม 1 ไฟล์
 * - สกิล: "เลขสกิล=ไฟล์; เลขสกิล=ไฟล์|ไฟล์" (ใส่ | = สุ่ม) ; สกิลที่ไม่อยู่ในรายการ = เงียบ
 *   (สกิล 316 อัญเชิญพญาปลวก ไม่ใส่เสียงตามที่สั่งไว้ — คลิปมีดนตรีอยู่แล้ว)
 * - สวนกลับสำเร็จ อ่านผลจาก LR_Parry (ถ้ามี)
 */
/*~struct~Shout:
 * @param Actor
 * @text ตัวละคร
 * @type actor
 * @param Start
 * @text เริ่มศึก
 * @param Attack
 * @text โจมตีปกติ
 * @param AttackChance
 * @text โอกาสพูดตอนโจมตี (%)
 * @type number
 * @default 35
 * @param Skills
 * @text สกิล (เลข=ไฟล์; ...)
 * @param Hurt
 * @text โดนหนัก
 * @param LowHp
 * @text HP ต่ำ
 * @param Death
 * @text ล้ม
 * @param Victory
 * @text ชนะ
 * @param Healed
 * @text ถูกเพื่อนฟื้นฟู
 * @param Counter
 * @text สวนกลับสำเร็จ (Parry)
 * @param CutIn
 * @text ตอนเริ่มคัตอินสกิล (v1.3)
 * @desc เสียงสั้นตอนคัตอินสกิลเริ่ม (ก่อนเสียงสกิล) ; ว่าง = ใช้ค่าในโค้ด (คำแพง = VO_KP_Bark_Ok1)
 */
(() => {
    "use strict";
    const NAME = "LR_Warcry";
    const P = PluginManager.parameters(NAME);
    const num = (v, d) => (v === undefined || v === "" ? d : Number(v));
    const HURT = num(P.HurtPercent, 25) / 100, LOW = num(P.LowHpPercent, 25) / 100;
    // v1.3 (ผู้ใช้: "ตอนโดนโจมตี คำแพงไม่ได้ยินเสียง Hurt" / "Hurt ผมว่าทุกครั้งที่โดนโจมตี")
    //      เดิมร้องเฉพาะโดนหนัก ≥25% HP + ติดคูลดาวน์รวม 70 เฟรม → ศัตรูต้นเกมตีเบา ไม่เคยดัง
    const HURT_CH = num(P.HurtChance, 100) / 100, HURT_CD = num(P.HurtCooldown, 24);
    // v1.3 เสียงตอนเริ่มคัตอินสกิล (ผู้ใช้: "ตอนเริ่ม Cutin สกิลมีเสียงนี้ก็ดีนะ" + ส่ง VO_KP_Bark_Ok1 "อื้อ!")
    const CUTIN_DEF = { 3: ["VO_KP_Bark_Ok1"] };
    // v1.1: เสียงตะโกนในศึกดังกว่าเสียงพากย์ในบทพูด (ผู้ใช้: "ต้องดังนะเทียบเกมอื่น ๆ") — LR_Voice ตั้งเพดานไว้ 1.0 จึงไม่แตก
    const BOOST = num(P.BattleBoost, 200);
    const CD = num(P.Cooldown, 70), VOL = num(P.Volume, 100) * BOOST / 100;
    const list = s => String(s || "").split(/[,|]/).map(x => x.trim()).filter(Boolean);
    const table = {};
    let parsed = [];
    try { parsed = JSON.parse(P.Actors || "[]").map(s => JSON.parse(s)); } catch (e) { console.warn(NAME + ": พารามิเตอร์ Actors ผิดรูปแบบ", e); }
    for (const r of parsed) {
        const skills = {};
        for (const part of String(r.Skills || "").split(";")) {
            const m = /^\s*(\d+)\s*=\s*(.+)$/.exec(part);
            if (m) skills[Number(m[1])] = list(m[2]);
        }
        table[Number(r.Actor)] = {
            start: list(r.Start), attack: list(r.Attack), attackChance: num(r.AttackChance, 35), skills,
            hurt: list(r.Hurt), lowHp: list(r.LowHp), death: list(r.Death), victory: list(r.Victory),
            healed: list(r.Healed), counter: list(r.Counter),
            cutin: list(r.CutIn).length ? list(r.CutIn) : (CUTIN_DEF[Number(r.Actor)] || [])
        };
    }
    const V = () => window.LR_Voice;
    let last = -9999, lastHurt = -9999, frame = 0, queue = [];
    const pick = arr => {
        const ok = arr.filter(n => V() && V().has(n));
        return ok.length ? ok[Math.floor(Math.random() * ok.length)] : null;
    };
    // force = ไม่สนคูลดาวน์ (สกิล/ล้ม/ชนะ)
    const shout = (actor, kind, opt = {}) => {
        if (!actor || !actor.isActor || !actor.isActor() || !V()) return false;
        const t = table[actor.actorId()]; if (!t) return false;
        const arr = kind === "skill" ? (t.skills[opt.skillId] || []) : (t[kind] || []);
        if (!arr.length) return false;
        if (!opt.force && (frame - last < CD || duoBusy)) return false;
        const name = pick(arr); if (!name) return false;
        if (window.LR_Cinematic && LR_Cinematic.isSkipping && LR_Cinematic.isSkipping()) return false;
        V().play(name, { volume: VOL });
        last = frame;
        return name;
    };
    const voiced = () => $gameParty.battleMembers().filter(a => table[a.actorId()] && a.isAlive());
    const randomOf = arr => arr[Math.floor(Math.random() * arr.length)];
    // v1.4 เริ่มศึก/ชนะ: สุ่มคนที่ "มีไฟล์เสียงของจังหวะนั้นจริง" ; ถ้ามี 2 คนขึ้นไป สุ่ม 2 คนพูดต่อกัน (คนที่สองรอคนแรกพูดจบ)
    let duoBusy = false;
    const duo = (kind, wait) => {
        const v = voiced().filter(a => pick((table[a.actorId()] || {})[kind] || []));
        if (!v.length) return;
        const a = randomOf(v), rest = v.filter(x => x !== a), b = rest.length ? randomOf(rest) : null;
        duoBusy = true;
        const second = () => {
            let guard = 0;
            const step = () => {
                if (V() && V().isPlaying && V().isPlaying() && guard++ < 420) { queue.push({ wait: 1, fn: step }); return; }
                queue.push({ wait: 8, fn: () => { if (b && (kind === "victory" || b.isAlive())) shout(b, kind, { force: true }); queue.push({ wait: 45, fn: () => { duoBusy = false; } }); } });
            };
            queue.push({ wait: 12, fn: step });
        };
        queue.push({ wait: wait, fn: () => { shout(a, kind, { force: true }); if (b) second(); else queue.push({ wait: 45, fn: () => { duoBusy = false; } }); } });
    };
    window.LR_Warcry = { shout, table, _queue: () => queue };

    // นับเฟรม + คิวเสียงหน่วงเวลา
    const _sbUpd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _sbUpd.call(this);
        frame++;
        for (let i = queue.length - 1; i >= 0; i--) {
            if (--queue[i].wait <= 0) { const q = queue.splice(i, 1)[0]; q.fn(); }
        }
        // สวนกลับสำเร็จ (LR_Parry)
        const q = window.LR_Parry && LR_Parry._test && LR_Parry._test.qte;
        if (q && q.res === "perfect" && !q._lrWarcry) { q._lrWarcry = true; shout(q.target, "counter", { force: true }); }
    };
    // เริ่มศึก: สุ่มคนที่มีเสียง 2 คนพูดต่อกัน (มีคนเดียว = คนเดียว)
    const _startBattle = BattleManager.startBattle;
    BattleManager.startBattle = function() {
        _startBattle.call(this);
        frame = 0; last = -9999; lastHurt = -9999; queue = []; duoBusy = false;
        for (const a of $gameParty.members()) a._lrLowShout = false;
        duo("start", 50);
    };
    // โจมตี / สกิล
    const _startAction = BattleManager.startAction;
    BattleManager.startAction = function() {
        const subject = this._subject, action = subject && subject.currentAction();
        _startAction.call(this);
        if (!subject || !subject.isActor() || !action) return;
        if (action.isAttack()) {
            const t = table[subject.actorId()];
            if (t && Math.random() * 100 < t.attackChance) shout(subject, "attack");
        } else if (action.isSkill()) {
            // v1.2 สกิลที่มีฉากชิบิ (LR_ChibiStrike): เลื่อนเสียงไปตอนเริ่มท่าเล็ง/ชาร์จ (หลังคัตอิน+วิดีโอ) — ผู้ใช้: "ให้ใช้ช่วงตอนกำลังเล็งยิงธนู"
            const ss = SceneManager._scene && SceneManager._scene._spriteset, cs = ss && ss._lrCS;
            if (cs && cs.phase === "pre" && cs.t === 0 && typeof ss.lrCSStartIn === "function" && !cs._lrVoice) {
                cs._lrVoice = { subject, skillId: action.item().id };
                shout(subject, "cutin", { force: true });   // v1.3 "อื้อ!" ตอนคัตอินเริ่ม → เสียงสกิลตามมาตอนเล็ง
                queue.push({ wait: 600, fn: () => { if (cs._lrVoice) { const v = cs._lrVoice; cs._lrVoice = null; shout(v.subject, "skill", { skillId: v.skillId, force: true }); } } });   // กันพลาด: ถ้าไม่เข้าท่าเล็งใน 10 วิ ก็พูดเลย
            } else shout(subject, "skill", { skillId: action.item().id, force: true });
        }
    };
    const hookAim = () => {
        const SB = Spriteset_Battle.prototype;
        if (typeof SB.lrCSStartIn !== "function" || SB._lrWarcryAim) return;
        const o = SB.lrCSStartIn; SB._lrWarcryAim = true;
        SB.lrCSStartIn = function(st) {
            const r = o.apply(this, arguments);
            if (st && st._lrVoice) { const v = st._lrVoice; st._lrVoice = null; shout(v.subject, "skill", { skillId: v.skillId, force: true }); }
            return r;
        };
    };
    const _bootW = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() { hookAim(); _bootW.call(this); };
    // โดนหนัก / HP ต่ำ / ถูกฟื้นฟู
    const _exec = Game_Action.prototype.executeHpDamage;
    Game_Action.prototype.executeHpDamage = function(target, value) {
        const before = target.hp;
        _exec.call(this, target, value);
        if (!$gameParty.inBattle() || !target.isActor()) return;
        if (value > 0 && target.isAlive()) {
            if (!target._lrLowShout && target.hp / target.mhp < LOW && before / target.mhp >= LOW) {
                target._lrLowShout = true; shout(target, "lowHp", { force: true });
            } else if ((before - target.hp >= target.mhp * HURT || Math.random() < HURT_CH) && frame - lastHurt >= HURT_CD) {
                if (shout(target, "hurt", { force: true })) lastHurt = frame;   // v1.3 ทุกครั้งที่โดน (ไม่ติดคูลดาวน์รวม)
            }
        } else if (value < 0 && this.subject() !== target && target.isAlive()) {
            shout(target, "healed");
        }
    };
    // ล้ม
    const _collapse = Game_Actor.prototype.performCollapse;
    Game_Actor.prototype.performCollapse = function() {
        _collapse.call(this);
        if ($gameParty.inBattle()) shout(this, "death", { force: true });
    };
    // ชนะ
    const _victory = BattleManager.processVictory;
    BattleManager.processVictory = function() {
        queue = []; duoBusy = false;
        duo("victory", 1);
        _victory.call(this);
    };
})();
