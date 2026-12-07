/*:
 * @target MZ
 * @plugindesc v1.1 ช่วงพักฟื้นหลังบอสแบบ Persona — วันละ 4 ช่วง (กลางวัน 2 + กลางคืน 2), สนิทเพื่อน, มินิเกมแข่ง, สกิลคู่
 * @author LR
 * @orderAfter LR_Relation
 * @orderAfter LR_Fishing
 * @orderAfter LR_TripleTriad
 * @orderAfter LR_Archery
 *
 * @param SlotsPerPhase
 * @text กิจกรรมต่อครึ่งวัน
 * @type number
 * @min 1
 * @default 2
 *
 * @param LeaderActor
 * @text นักแสดงหลัก (คันคาก) — หลายร่างคั่นจุลภาค
 * @desc เช่น 1,11 = ร่างคางคกและร่างมนุษย์ ได้สกิลคู่ทั้งคู่
 * @default 1,11
 *
 * @param WorkVar
 * @text ตัวแปรทำงาน (ใช้ชั่วคราวตอนแข่ง)
 * @desc ตัวแปรว่างที่ปลั๊กอินใช้รับผลตกปลา/ไพ่ — ห้ามใช้ทำอย่างอื่น
 * @type variable
 * @default 98
 *
 * @param ResultVar
 * @text ตัวแปรผลแข่งล่าสุด
 * @desc 1 = ชนะ, 2 = เสมอ, 3 = แพ้ (ใช้แยกบทพูดต่อในอีเวนต์ได้)
 * @type variable
 * @default 97
 *
 * @param ActiveSwitch
 * @text สวิตช์: อยู่ในช่วงพักฟื้น
 * @type switch
 * @default 0
 *
 * @param NightSwitch
 * @text สวิตช์: กลางคืน
 * @desc ใช้ทำหน้าอีเวนต์กลางคืน (NPC/ไฟ/ร้านปิด)
 * @type switch
 * @default 0
 *
 * @param DayVar
 * @text ตัวแปร: วันที่
 * @type variable
 * @default 0
 *
 * @param NightTone
 * @text โทนกลางคืน (R,G,B,Gray)
 * @default -68,-60,0,40
 *
 * @param DayCE
 * @text Common Event ตอนเช้า (หลังตื่น)
 * @type common_event
 * @default 0
 *
 * @param NightCE
 * @text Common Event ตอนค่ำ
 * @type common_event
 * @default 0
 *
 * @param EndCE
 * @text Common Event เมื่อพักฟื้นครบ
 * @type common_event
 * @default 0
 *
 * @param SleepRecover
 * @text นอนแล้วฟื้นฟูทั้งทีม
 * @type boolean
 * @default true
 *
 * @param HangoutExp
 * @text ใช้เวลากับเพื่อน: EXP ความสนิท
 * @type number
 * @default 3
 *
 * @param WinExp
 * @text แข่งชนะ: EXP
 * @type number
 * @default 6
 *
 * @param DrawExp
 * @text แข่งเสมอ: EXP
 * @type number
 * @default 4
 *
 * @param LoseExp
 * @text แข่งแพ้: EXP
 * @type number
 * @default 2
 *
 * @param Friends
 * @text เพื่อน (Social Link)
 * @type struct<Friend>[]
 * @default ["{\"Key\":\"kampang\",\"Scenes\":\"0,0,0,0,0\",\"DefaultCE\":\"0\",\"Deck\":\"7,8,9,7,8\",\"FishMin\":\"30\",\"FishMax\":\"58\",\"ArchMin\":\"850\",\"ArchMax\":\"1250\",\"HelpSkill\":\"1\",\"HelpRate\":\"25\",\"Duo3\":\"0\",\"Duo5\":\"0\"}","{\"Key\":\"boonma\",\"Scenes\":\"0,0,0,0,0\",\"DefaultCE\":\"0\",\"Deck\":\"8,9,10,8,9\",\"FishMin\":\"25\",\"FishMax\":\"50\",\"HelpSkill\":\"1\",\"HelpRate\":\"25\",\"Duo3\":\"0\",\"Duo5\":\"0\"}","{\"Key\":\"mahesee\",\"Scenes\":\"0,0,0,0,0\",\"DefaultCE\":\"0\",\"Deck\":\"9,10,9,10,8\",\"FishMin\":\"28\",\"FishMax\":\"52\",\"HelpSkill\":\"1\",\"HelpRate\":\"20\",\"Duo3\":\"0\",\"Duo5\":\"0\"}"]
 *
 * @param BattleHelp
 * @text เพื่อนระดับ 2+ ช่วยตีต่อในฉากสู้
 * @type boolean
 * @default true
 *
 * @param HudPos
 * @text ตำแหน่ง HUD
 * @type select
 * @option บนกลาง
 * @value tc
 * @option บนซ้าย
 * @value tl
 * @option บนขวา
 * @value tr
 * @option ล่างซ้าย
 * @value bl
 * @default tc
 *
 * @command Start
 * @text เริ่มพักฟื้น
 * @arg days
 * @text จำนวนวัน
 * @type number
 * @min 1
 * @default 1
 * @arg title
 * @text หัวข้อการ์ดเปิด
 * @default พักฟื้น
 *
 * @command Spend
 * @text ใช้เวลา 1 ช่วง
 * @desc ใช้ 1 แต้มกิจกรรม ; หมดครึ่งวันจะเปลี่ยนเป็นกลางคืน/วันใหม่ให้อัตโนมัติ
 *
 * @command Hangout
 * @text ใช้เวลากับเพื่อน
 * @desc +ความสนิท ; ถ้าถึงระดับใหม่จะเล่นฉากคุยของระดับนั้น ; แล้วใช้เวลา 1 ช่วง
 * @arg key
 * @text เพื่อน (key)
 * @default kampang
 *
 * @command FishContest
 * @text แข่งตกปลา
 * @arg key
 * @text คู่แข่ง (key เพื่อน หรือชื่อ NPC)
 * @default kampang
 * @arg casts
 * @text จำนวนรอบ
 * @type number
 * @min 1
 * @default 3
 * @arg difficulty
 * @text ความยาก 1-5
 * @type number
 * @default 2
 * @arg fish
 * @text ปลาที่ตกได้ (ชื่อ/เลข คั่นจุลภาค ว่าง=ทั้งหมด)
 * @default
 * @arg spend
 * @text ใช้เวลา 1 ช่วง
 * @type boolean
 * @default true
 *
 * @command CardContest
 * @text แข่งไพ่ (Triple Triad)
 * @arg key
 * @text คู่แข่ง (key เพื่อน หรือชื่อ NPC)
 * @default kampang
 * @arg deck
 * @text สำรับ (ว่าง = สำรับของเพื่อน)
 * @default
 * @arg same
 * @type boolean
 * @default false
 * @arg plus
 * @type boolean
 * @default false
 * @arg reward
 * @text ชนะแล้วเลือกการ์ด
 * @type boolean
 * @default false
 * @arg spend
 * @text ใช้เวลา 1 ช่วง
 * @type boolean
 * @default true
 *
 * @command ArcheryContest
 * @text แข่งยิงธนู (LR_Archery)
 * @arg key
 * @text คู่แข่ง (key เพื่อน หรือชื่อ NPC)
 * @default kampang
 * @arg night
 * @text ฉากกลางคืน
 * @type boolean
 * @default false
 * @arg spend
 * @text ใช้เวลา 1 ช่วง
 * @type boolean
 * @default true
 *
 * @command End
 * @text จบพักฟื้นทันที
 *
 * @help
 * ============================================================================
 * ช่วงพักฟื้น (Downtime) แบบ Persona
 * ============================================================================
 * หลังชนะบอส: คำสั่ง Start (จำนวนวัน) → การ์ด "พักฟื้น N วัน"
 * 1 วัน = กลางวัน ☀☀ + กลางคืน ☾☾ (ค่าเริ่ม 2 ช่วงต่อครึ่งวัน)
 * เดินในเมืองไม่เสียเวลา — เสียเฉพาะตอนเลือกทำกิจกรรม (คำสั่ง Spend / Hangout / แข่ง)
 * ช่วงกลางวันหมด → การ์ด "กลางคืน" + โทนกลางคืน + สวิตช์กลางคืน
 * ช่วงกลางคืนหมด → นอน (ฟื้นฟู) → การ์ด "วันที่ 2" ; วันครบ → Common Event จบพักฟื้น
 *
 * ---- กิจกรรมในอีเวนต์ (ตัวอย่าง) ----
 *  เงื่อนไข: Script  LR_Downtime.canAct()        ยังมีเวลาทำกิจกรรม
 *            Script  LR_Downtime.isNight()       กลางคืน
 *  ทำกิจกรรมทั่วไป (ฝึก/ช่วยตลาด/นั่งสมาธิ): ใส่ผลที่ต้องการ แล้วคำสั่ง Spend
 *  ใช้เวลากับเพื่อน: คำสั่ง Hangout key=kampang
 *  แข่งตกปลา: FishContest — ตกปลา N รอบ เทียบปลาตัวใหญ่สุดกับคู่แข่ง
 *  แข่งยิงธนู: ArcheryContest — มินิเกมมุมบุคคลที่ 1 (ต้องมี LR_Archery) เทียบคะแนนกับคู่แข่ง
 *  แข่งไพ่: CardContest — ใช้สำรับของเพื่อน ; ผลเก็บในตัวแปร ResultVar (1 ชนะ 2 เสมอ 3 แพ้)
 *
 * ---- ระดับความสนิท (จากหัวใจ LR_Relation) ----
 *  หัวใจ 2/4/6/8/10 = ระดับ 1–5
 *  ทุกระดับมีฉากคุย 1 ฉาก (Scenes = เลข Common Event 5 ตัว) — เล่นตอน Hangout ครั้งแรกหลังถึงระดับ
 *  ระดับ 2 = เพื่อนช่วยตีต่อในฉากสู้ (HelpSkill, โอกาส HelpRate% +5% ต่อระดับที่เกิน)
 *  ระดับ 3 = คันคากได้สกิลคู่ (Duo3) ; ระดับ 5 = ท่าไม้ตายคู่ (Duo5)
 *  สกิลคู่ใช้ได้เฉพาะตอนเพื่อนคนนั้นอยู่ในทีมสู้และยังไม่ล้ม
 *
 * Script: LR_Downtime.active() / day() / days() / slots() / rank("kampang")
 */
/*~struct~Friend:
 * @param Key
 * @text key (ตรงกับ LR_Relation)
 * @default kampang
 * @param Scenes
 * @text ฉากคุยระดับ 1–5 (Common Event คั่นจุลภาค)
 * @default 0,0,0,0,0
 * @param DefaultCE
 * @text ฉากทั่วไป (ไม่มีฉากใหม่)
 * @type common_event
 * @default 0
 * @param Deck
 * @text สำรับไพ่ (เลขการ์ด 5 ใบ)
 * @default 7,8,9,7,8
 * @param FishMin
 * @text แข่งตกปลา: ขนาดต่ำสุดของคู่แข่ง (ซม.)
 * @type number
 * @default 30
 * @param FishMax
 * @text แข่งตกปลา: ขนาดสูงสุดของคู่แข่ง (ซม.)
 * @type number
 * @default 55
 * @param ArchMin
 * @text แข่งยิงธนู: คะแนนต่ำสุดของคู่แข่ง
 * @type number
 * @default 600
 * @param ArchMax
 * @text แข่งยิงธนู: คะแนนสูงสุดของคู่แข่ง
 * @type number
 * @default 1000
 * @param HelpSkill
 * @text สกิลช่วยตี (ระดับ 2)
 * @type skill
 * @default 1
 * @param HelpRate
 * @text โอกาสช่วยตี (%)
 * @type number
 * @default 25
 * @param Duo3
 * @text สกิลคู่ (ระดับ 3)
 * @type skill
 * @default 0
 * @param Duo5
 * @text ท่าไม้ตายคู่ (ระดับ 5)
 * @type skill
 * @default 0
 *
 * v1.1: แมพที่ Note มี <No Night Tint> จะไม่ทาโทนมืดตอนกลางคืน (ออกไปแมพอื่นจะทาโทนให้ใหม่เอง)
 */
(() => {
    "use strict";
    const NAME = "LR_Downtime";
    const P = PluginManager.parameters(NAME);
    const N = (v, d) => { const n = Number(v); return isNaN(n) ? d : n; };
    const SLOTS = Math.max(1, N(P.SlotsPerPhase, 2));
    const LEADERS = String(P.LeaderActor || "1").split(",").map(Number).filter(n => n > 0);
    const isLead = a => !!a && a.isActor() && LEADERS.includes(a.actorId());
    const WORK = N(P.WorkVar, 98), RES = N(P.ResultVar, 97);
    const SW_ACT = N(P.ActiveSwitch, 0), SW_NIGHT = N(P.NightSwitch, 0), V_DAY = N(P.DayVar, 0);
    const TONE = String(P.NightTone || "-68,-60,0,40").split(",").map(Number);
    const CE_DAY = N(P.DayCE, 0), CE_NIGHT = N(P.NightCE, 0), CE_END = N(P.EndCE, 0);
    const RECOVER = P.SleepRecover !== "false";
    const EXP = { hang: N(P.HangoutExp, 3), win: N(P.WinExp, 6), draw: N(P.DrawExp, 4), lose: N(P.LoseExp, 2) };
    const HELP = P.BattleHelp !== "false";
    const HUDPOS = String(P.HudPos || "tc");
    const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };
    const FRIENDS = (parse(P.Friends || "[]") || []).map(parse).filter(Boolean).map(f => ({
        key: String(f.Key || "").trim(),
        scenes: String(f.Scenes || "").split(",").map(Number).map(n => n || 0),
        defCE: N(f.DefaultCE, 0),
        deck: String(f.Deck || "").split(",").map(Number).filter(n => n > 0),
        fmin: N(f.FishMin, 30), fmax: N(f.FishMax, 55), amin: N(f.ArchMin, 600), amax: N(f.ArchMax, 1000),
        help: N(f.HelpSkill, 1), rate: N(f.HelpRate, 25),
        duo3: N(f.Duo3, 0), duo5: N(f.Duo5, 0)
    })).filter(f => f.key);
    const friend = k => FRIENDS.find(f => f.key === String(k).trim()) || null;
    const REL = () => window.LR_Relation || null;
    const relChar = k => { const r = REL(); return r && r.find ? r.find(k) : null; };
    const actorOf = k => { const c = relChar(k); return c && c.actorId ? $gameActors.actor(c.actorId) : null; };
    const nameOf = k => { const a = actorOf(k); if (a) return a.name(); const c = relChar(k); return (c && (c.name || c.key)) || String(k); };
    const hearts = k => { const r = REL(); return r ? r.hearts(k) : 0; };
    const rankOf = k => Math.min(5, Math.floor(hearts(k) / 2));

    // ---------------------------------------------------------------- state
    const S = () => {
        if (!$gameSystem._lrDown) $gameSystem._lrDown = { active: false, day: 1, days: 1, night: false, slots: SLOTS, seen: {}, got: {} };
        return $gameSystem._lrDown;
    };
    const syncFlags = () => {
        const s = S();
        if (SW_ACT) $gameSwitches.setValue(SW_ACT, !!s.active);
        if (SW_NIGHT) $gameSwitches.setValue(SW_NIGHT, !!(s.active && s.night));
        if (V_DAY) $gameVariables.setValue(V_DAY, s.active ? s.day : 0);
        if (HUD) HUD.dirty = true;
    };
    const HUD = { dirty: true, notes: [] };
    // v1.1 แมพที่ Note มี <No Night Tint> (เช่น ตลาดกลางคืน Map073 มีแสงของตัวเอง) ไม่ทาโทนมืดกลางคืน
    const noNightTint = () => !!($dataMap && $dataMap.meta && $dataMap.meta["No Night Tint"]);
    const _lrDownSetup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _lrDownSetup.call(this, mapId);
        const s = $gameSystem && $gameSystem._lrDown;
        if (s && s.active && s.night) $gameScreen.startTint(noNightTint() ? [0, 0, 0, 0] : TONE, 0);
    };
    const note = (t) => { HUD.notes.push(t); };

    const api = {
        active: () => !!S().active,
        day: () => S().day, days: () => S().days,
        isNight: () => !!(S().active && S().night),
        slots: () => S().active ? S().slots : 0,
        canAct: () => !!(S().active && S().slots > 0),
        rank: k => rankOf(k),
        friends: FRIENDS
    };
    window.LR_Downtime = api;

    // ---------------------------------------------------------------- rewards
    const checkRewards = () => {
        const s = S(), leads = LEADERS.map(id => $gameActors.actor(id)).filter(Boolean), lead = leads[0];
        const learn = id => leads.forEach(a => a.learnSkill(id));
        for (const f of FRIENDS) {
            const r = rankOf(f.key);
            const g = s.got[f.key] = s.got[f.key] || {};
            if (r >= 2 && !g.r2 && f.help > 0) { g.r2 = true; note(`ระดับ 2 กับ${nameOf(f.key)}: ช่วยโจมตีต่อในฉากสู้`); }
            if (r >= 3 && !g.r3 && f.duo3 > 0 && lead) { g.r3 = true; learn(f.duo3); note(`ปลดล็อกสกิลคู่: ${$dataSkills[f.duo3].name}`); }
            if (r >= 5 && !g.r5 && f.duo5 > 0 && lead) { g.r5 = true; learn(f.duo5); note(`ปลดล็อกท่าไม้ตายคู่: ${$dataSkills[f.duo5].name}`); }
        }
    };
    const addExp = (k, v) => { const r = REL(); if (r && relChar(k) && v) { r.add(k, v, true); checkRewards(); } };

    // สกิลคู่: ต้องมีเพื่อนคนนั้นอยู่ในทีม (ในฉากสู้ = ทีมสู้ และยังไม่ล้ม)
    const DUO = {};
    for (const f of FRIENDS) { if (f.duo3) DUO[f.duo3] = f.key; if (f.duo5) DUO[f.duo5] = f.key; }
    const _msc = Game_BattlerBase.prototype.meetsSkillConditions;
    Game_BattlerBase.prototype.meetsSkillConditions = function(skill) {
        if (!_msc.call(this, skill)) return false;
        const k = skill && DUO[skill.id];
        if (!k) return true;
        const a = actorOf(k);
        if (!a || a === this) return false;
        const list = $gameParty.inBattle() ? $gameParty.battleMembers() : $gameParty.members();
        return list.includes(a) && a.isAlive() && (!$gameParty.inBattle() || a.canMove());
    };

    // เพื่อนระดับ 2+ ช่วยตีต่อ
    if (HELP) {
        const _end = BattleManager.endAction;
        BattleManager.endAction = function() {
            const subj = this._subject, act = this._action;
            if (subj && subj.isActor() && !isLead(subj)) this._lrHelping = false;
            _end.call(this);
            try {
                if (!subj || !act || !isLead(subj) || this._lrHelping || this._actionForcedBattler) return;
                if (!(act.isAttack() || act.isSkill()) || !act.isForOpponent() || $gameTroop.isAllDead()) return;
                const cands = FRIENDS.filter(f => f.help > 0 && rankOf(f.key) >= 2).map(f => ({ f, a: actorOf(f.key) }))
                    .filter(o => o.a && $gameParty.battleMembers().includes(o.a) && o.a.canMove() && !o.a.isInputting() && this.actor() !== o.a);
                if (!cands.length) return;
                const o = cands[Math.randomInt(cands.length)];
                const rate = o.f.rate + 5 * (rankOf(o.f.key) - 2);
                if (Math.randomInt(100) >= rate) return;
                const tm = $gameTroop.members()[act._targetIndex];
                const ti = act._targetIndex >= 0 && tm && tm.isAlive() ? act._targetIndex : -1;
                const keep = o.a._actions ? o.a._actions.slice() : [];
                o.a.forceAction(o.f.help, ti);
                if (keep.length) o.a._actions.push(...keep);   // คืนแอ็กชันเดิมของเพื่อน (ไม่ให้ช่วยแล้วเสียตา)
                this._lrHelping = true;
                this.forceAction(o.a);
            } catch (e) { console.warn("LR_Downtime help", e); }
        };
        const _sb = BattleManager.setup;
        BattleManager.setup = function() { _sb.apply(this, arguments); this._lrHelping = false; };
    }

    // ---------------------------------------------------------------- time flow
    const card = (title, sub, kind) => {
        $gameTemp._lrDownBusy = true;
        SceneManager.snapForBackground();
        Scene_LRDownCard._data = { title, sub, kind };
        SceneManager.push(Scene_LRDownCard);
    };
    // คืนค่า: true = มีการ์ด (ต้องรอ)
    const advance = () => {
        const s = S();
        if (!s.active) return false;
        s.slots = Math.max(0, s.slots - 1);
        HUD.dirty = true;
        if (s.slots > 0) return false;
        if (!s.night) {
            s.night = true; s.slots = SLOTS; syncFlags();
            $gameScreen.startTint(noNightTint() ? [0, 0, 0, 0] : TONE, 90);
            card("กลางคืน", `พักฟื้น วันที่ ${s.day}/${s.days}`, "night");
            if (CE_NIGHT) $gameTemp.reserveCommonEvent(CE_NIGHT);
            return true;
        }
        if (s.day >= s.days) {
            s.active = false; s.night = false; syncFlags();
            $gameScreen.startTint([0, 0, 0, 0], 1);
            if (RECOVER) $gameParty.members().forEach(a => a.recoverAll());
            card("พักฟื้นครบแล้ว", "ถึงเวลาออกเดินทางอีกครั้ง", "end");
            if (CE_END) $gameTemp.reserveCommonEvent(CE_END);
            return true;
        }
        s.day++; s.night = false; s.slots = SLOTS; syncFlags();
        $gameScreen.startTint([0, 0, 0, 0], 1);
        if (RECOVER) $gameParty.members().forEach(a => a.recoverAll());
        card(`วันที่ ${s.day}`, `เหลือเวลาพักฟื้นอีก ${s.days - s.day + 1} วัน`, "day");
        if (CE_DAY) $gameTemp.reserveCommonEvent(CE_DAY);
        return true;
    };
    api.start = (days, title) => {
        const s = S();
        Object.assign(s, { active: true, day: 1, days: Math.max(1, days | 0), night: false, slots: SLOTS });
        syncFlags(); checkRewards();
        $gameScreen.startTint([0, 0, 0, 0], 1);
        card(title || "พักฟื้น", `${s.days} วัน · วันละ ${SLOTS * 2} กิจกรรม`, "start");
    };
    api.end = () => { const s = S(); s.active = false; s.night = false; syncFlags(); $gameScreen.startTint([0, 0, 0, 0], 30); };
    api._spendFrom = interp => { if (advance()) interp.setWaitMode("lrDown"); };

    // ---------------------------------------------------------------- commands
    const msgList = (lines, speaker) => {
        const L = [{ code: 101, indent: 0, parameters: ["", 0, 0, 2, speaker || ""] }];
        for (const t of lines) L.push({ code: 401, indent: 0, parameters: [t] });
        return L;
    };
    const tail = () => [{ code: 355, indent: 0, parameters: ["LR_Downtime._spendFrom(this);"] }, { code: 0, indent: 0, parameters: [] }];

    PluginManager.registerCommand(NAME, "Start", function(a) { api.start(N(a.days, 1), a.title); this.setWaitMode("lrDown"); });
    PluginManager.registerCommand(NAME, "End", function() { api.end(); });
    PluginManager.registerCommand(NAME, "Spend", function() { if (advance()) this.setWaitMode("lrDown"); });
    PluginManager.registerCommand(NAME, "Hangout", function(a) {
        const k = String(a.key || "").trim(), f = friend(k), s = S();
        addExp(k, EXP.hang);
        const r = rankOf(k), seen = s.seen[k] = s.seen[k] || [];
        let list = null;
        if (f) for (let i = 0; i < 5; i++) {
            const id = f.scenes[i];
            if (id > 0 && r >= i + 1 && !seen.includes(i + 1) && $dataCommonEvents[id]) { seen.push(i + 1); list = $dataCommonEvents[id].list.slice(0, -1); break; }
        }
        if (!list && f && f.defCE > 0 && $dataCommonEvents[f.defCE]) list = $dataCommonEvents[f.defCE].list.slice(0, -1);
        if (!list) list = msgList([`ใช้เวลาอยู่กับ${nameOf(k)} พูดคุยเรื่องสัพเพเหระ...`, `(ความสนิทระดับ ${r})`]);
        this.setupChild(list.concat(tail()), this.eventId());
    });
    PluginManager.registerCommand(NAME, "FishContest", function(a) {
        if (!window.LR_Fishing) return;
        this._lrDC = { type: "fish", key: String(a.key || "").trim(), n: Math.max(1, N(a.casts, 3)), diff: N(a.difficulty, 2), fish: a.fish || "",
            spend: a.spend !== "false", i: 0, best: 0, rbest: 0, st: "cast" };
        this.setWaitMode("lrDownContest");
    });
    PluginManager.registerCommand(NAME, "CardContest", function(a) {
        if (!window.LR_TT || !LR_TT.duel) return;
        const k = String(a.key || "").trim(), f = friend(k), act = actorOf(k);
        const deck = String(a.deck || "").trim() ? String(a.deck).split(",").map(Number) : (f && f.deck.length ? f.deck : [7, 8, 9, 7, 8]);
        $gameVariables.setValue(WORK, 0);
        const ok = LR_TT.duel({ name: nameOf(k), deck, same: a.same === "true", plus: a.plus === "true", open: true,
            reward: a.reward === "true", loseCard: false, resultVar: WORK,
            charName: act ? act.characterName() : "", charIndex: act ? act.characterIndex() : 0 });
        if (!ok) return;
        this._lrDC = { type: "card", key: k, spend: a.spend !== "false", st: "duel" };
        this.setWaitMode("lrDownContest");
    });

    PluginManager.registerCommand(NAME, "ArcheryContest", function(a) {
        if (!window.LR_Archery) return;
        const k = String(a.key || "").trim(), f = friend(k);
        $gameVariables.setValue(WORK, 0);
        LR_Archery.start({ rival: nameOf(k), rivalMin: f ? f.amin : 600, rivalMax: f ? f.amax : 1000, resultVar: WORK, night: a.night === "true" || api.isNight() });
        this._lrDC = { type: "arch", key: k, spend: a.spend !== "false", st: "arch" };
        this.setWaitMode("lrDownContest");
    });
    const rnd = (a, b) => a + Math.random() * (b - a);
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrDown") { if ($gameTemp._lrDownBusy) return true; this._waitMode = ""; return false; }
        if (this._waitMode === "lrDownContest") { if (this.updateLRContest()) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };
    Game_Interpreter.prototype.updateLRContest = function() {
        const c = this._lrDC;
        if (!c) return false;
        if ($gameMessage.isBusy() || $gameTemp._lrDownBusy) return true;
        const rival = nameOf(c.key), f = friend(c.key);
        const finish = (res) => {
            $gameVariables.setValue(RES, res);
            const lines = res === 1 ? ["\\C[17]ชนะ!\\C[0]"] : res === 2 ? ["เสมอกัน"] : ["แพ้...ครั้งหน้าเอาใหม่"];
            addExp(c.key, res === 1 ? EXP.win : res === 2 ? EXP.draw : EXP.lose);
            $gameMessage.add(lines.join("\n"));
            c.st = "spend";
        };
        switch (c.st) {
            case "cast":
                $gameVariables.setValue(WORK, 0);
                LR_Fishing.start({ fish: c.fish, repeat: false, canLose: true, difficulty: c.diff, sizeVar: WORK });
                c.st = "fishing"; return true;
            case "fishing": {
                if ($gameTemp._lrFishBusy) return true;
                const size = $gameVariables.value(WORK) || 0;
                const lo = f ? f.fmin : 30, hi = f ? f.fmax : 55;
                const ry = Math.random() < 0.18 ? 0 : Math.round(rnd(lo, hi));
                c.best = Math.max(c.best, size); c.rbest = Math.max(c.rbest, ry); c.i++;
                $gameMessage.add(`รอบ ${c.i}/${c.n}\nท่าน: ${size ? size + " ซม." : "หลุด"}　　${rival}: ${ry ? ry + " ซม." : "หลุด"}\n\\C[6]ตัวใหญ่สุด ท่าน ${c.best} ซม. ・ ${rival} ${c.rbest} ซม.\\C[0]`);
                c.st = c.i < c.n ? "cast" : "result"; return true;
            }
            case "result":
                finish(c.best > c.rbest ? 1 : c.best === c.rbest ? 2 : 3); return true;
            case "arch": {
                if ($gameTemp._lrArcheryBusy) return true;
                finish($gameVariables.value(WORK) || 3); return true;
            }
            case "duel": {
                if ($gameTemp._ttBusy) return true;
                const r = $gameVariables.value(WORK) || 3;
                finish(r === 1 ? 1 : r === 2 ? 2 : 3); return true;
            }
            case "spend":
                this._lrDC = null;
                if (c.spend && advance()) { this._lrDC = { st: "wait" }; return true; }
                return false;
            case "wait":
                this._lrDC = null; return false;
        }
        return false;
    };

    // ---------------------------------------------------------------- card scene
    class Scene_LRDownCard extends Scene_Base {
        create() {
            super.create();
            const d = Scene_LRDownCard._data || { title: "", sub: "", kind: "day" };
            this._d = d; this._t = 0; this._dur = 170;
            this._bg = new Sprite(SceneManager.backgroundBitmap()); this.addChild(this._bg);
            const W = Graphics.width, H = Graphics.height;
            this._dark = new Sprite(new Bitmap(W, H));
            const night = d.kind === "night", ctx = this._dark.bitmap.context;
            const g = ctx.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, night ? "rgba(8,14,40,1)" : d.kind === "end" ? "rgba(30,18,8,1)" : "rgba(40,26,8,1)");
            g.addColorStop(1, night ? "rgba(2,4,14,1)" : "rgba(10,6,2,1)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); this._dark.bitmap.baseTexture.update();
            this._dark.opacity = 0; this.addChild(this._dark);
            this._icon = new Sprite(this.makeIcon(night)); this._icon.anchor.set(0.5, 0.5);
            this._icon.x = W / 2; this._icon.y = H / 2 - 74; this._icon.opacity = 0; this.addChild(this._icon);
            const t = new Sprite(new Bitmap(W, 140)); t.y = H / 2 - 40;
            t.bitmap.fontFace = $gameSystem.mainFontFace(); t.bitmap.fontSize = 52; t.bitmap.outlineWidth = 6;
            t.bitmap.textColor = night ? "#cfe0ff" : "#ffe7b0";
            t.bitmap.drawText(d.title, 0, 0, W, 70, "center");
            t.bitmap.fontSize = 24; t.bitmap.textColor = "#ffffff"; t.bitmap.outlineWidth = 4;
            t.bitmap.drawText(d.sub, 0, 72, W, 40, "center");
            t.opacity = 0; this._text = t; this.addChild(t);
            AudioManager.playSe({ name: night ? "Darkness1" : d.kind === "end" ? "Item3" : "Saint3", volume: night ? 45 : 60, pitch: night ? 80 : 110, pan: 0 });
        }
        makeIcon(night) {
            const b = new Bitmap(120, 120), c = b.context;
            if (night) {
                c.fillStyle = "#e6eeff"; c.shadowColor = "#9fb8ff"; c.shadowBlur = 24;
                c.beginPath(); c.arc(60, 60, 34, 0, Math.PI * 2); c.fill();
                c.globalCompositeOperation = "destination-out"; c.shadowBlur = 0;
                c.beginPath(); c.arc(76, 50, 30, 0, Math.PI * 2); c.fill();
            } else {
                c.fillStyle = "#ffd76a"; c.shadowColor = "#ffb030"; c.shadowBlur = 26;
                c.beginPath(); c.arc(60, 60, 24, 0, Math.PI * 2); c.fill();
                c.strokeStyle = "#ffd76a"; c.lineWidth = 5; c.lineCap = "round";
                for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(60 + Math.cos(a) * 34, 60 + Math.sin(a) * 34); c.lineTo(60 + Math.cos(a) * 46, 60 + Math.sin(a) * 46); c.stroke(); }
            }
            b.baseTexture.update(); return b;
        }
        update() {
            super.update();
            const t = ++this._t, D = this._dur;
            const inA = Math.min(1, t / 30), outA = Math.min(1, (D - t) / 30);
            this._dark.opacity = 235 * Math.min(inA, outA);
            const ta = Math.min(1, Math.max(0, (t - 18) / 25)) * Math.min(1, Math.max(0, (D - 12 - t) / 22));
            this._text.opacity = this._icon.opacity = 255 * ta;
            this._icon.y = Graphics.height / 2 - 74 - Math.sin(Math.min(1, t / 60) * Math.PI / 2) * 10;
            if (t > 45 && t < D - 40 && (Input.isTriggered("ok") || TouchInput.isTriggered())) this._t = D - 40;
            if (t >= D) { $gameTemp._lrDownBusy = false; SceneManager.pop(); }
        }
        terminate() { super.terminate(); $gameTemp._lrDownBusy = false; }
    }
    window.Scene_LRDownCard = Scene_LRDownCard;

    // ---------------------------------------------------------------- HUD
    class Window_LRDownHud extends Window_Base {
        constructor() {
            const w = 330, h = 60, W = Graphics.boxWidth, H = Graphics.boxHeight;
            const x = HUDPOS === "tl" || HUDPOS === "bl" ? 8 : HUDPOS === "tr" ? W - w - 8 : (W - w) / 2;
            const y = HUDPOS === "bl" ? H - h - 8 : 4;
            super(new Rectangle(x, y, w, h));
            this.opacity = 0; this.contentsOpacity = 0; this._key = ""; this._noteT = 0;
            this._back = new Sprite(new Bitmap(w, h)); this.addChildToBack(this._back);
            const c = this._back.bitmap.context, g = c.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.15, "rgba(10,8,20,0.62)"); g.addColorStop(0.85, "rgba(10,8,20,0.62)"); g.addColorStop(1, "rgba(0,0,0,0)");
            c.fillStyle = g; c.fillRect(0, 10, w, h - 20); this._back.bitmap.baseTexture.update();
        }
        update() {
            super.update();
            const s = S();
            const show = s.active && !$gameMessage.isBusy() && !this._hideByScene();
            const target = show ? 255 : 0;
            this.contentsOpacity += (target - this.contentsOpacity) * 0.15;
            this._back.opacity = this.contentsOpacity;
            if (HUD.notes.length && this._noteT <= 0) { this._note = HUD.notes.shift(); this._noteT = 200; HUD.dirty = true; AudioManager.playSe({ name: "Item3", volume: 80, pitch: 120, pan: 0 }); }
            if (this._noteT > 0 && --this._noteT === 0) { this._note = ""; HUD.dirty = true; }
            const key = [s.active, s.day, s.days, s.night, s.slots, this._note || ""].join("|");
            if (key !== this._key || HUD.dirty) { this._key = key; HUD.dirty = false; this.refresh(); }
        }
        _hideByScene() { return $gameMap.isEventRunning() && $gameMessage.isBusy(); }
        refresh() {
            const s = S(), c = this.contents; c.clear();
            if (this._note) {
                c.fontSize = 18; this.changeTextColor("#ffe08a");
                c.drawText(this._note, 0, 2, this.innerWidth, this.innerHeight - 4, "center"); this.resetFontSettings(); return;
            }
            c.fontSize = 18;
            this.changeTextColor(s.night ? "#bcd0ff" : "#ffe1a0");
            c.drawText(`พักฟื้น วันที่ ${s.day}/${s.days} · ${s.night ? "กลางคืน" : "กลางวัน"}`, 8, 2, 230, this.innerHeight - 4, "left");
            const ctx = c.context; let x = this.innerWidth - 20;
            for (let i = SLOTS - 1; i >= 0; i--) {
                const on = i < s.slots, cy = this.innerHeight / 2;
                ctx.save(); ctx.globalAlpha = on ? 1 : 0.28;
                if (s.night) {
                    ctx.fillStyle = "#dfe8ff"; ctx.beginPath(); ctx.arc(x, cy, 9, 0, Math.PI * 2); ctx.fill();
                    ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(x + 5, cy - 3, 8, 0, Math.PI * 2); ctx.fill();
                } else {
                    ctx.fillStyle = "#ffd25a"; ctx.beginPath(); ctx.arc(x, cy, 6.5, 0, Math.PI * 2); ctx.fill();
                    ctx.strokeStyle = "#ffd25a"; ctx.lineWidth = 2;
                    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 9, cy + Math.sin(a) * 9); ctx.lineTo(x + Math.cos(a) * 12, cy + Math.sin(a) * 12); ctx.stroke(); }
                }
                ctx.restore(); x -= 30;
            }
            c.baseTexture.update(); this.resetFontSettings();
        }
    }
    const _cAll = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _cAll.call(this);
        this._lrDownHud = new Window_LRDownHud();
        this.addWindow(this._lrDownHud);
    };
    // โหลดเซฟ: ซิงก์สวิตช์/โทน
    const _onLoad = Scene_Load.prototype.onLoadSuccess;
    Scene_Load.prototype.onLoadSuccess = function() { _onLoad.call(this); if ($gameSystem._lrDown) syncFlags(); };
})();
