/*:
 * @target MZ
 * @plugindesc v1.2 ระบบความผูกพัน (Relation) กับเพื่อนร่วมทาง + จีบสาว (NPC) — หัวใจ 0–10 / คุย / ให้ของขวัญ / สมุดความผูกพัน
 * @author LR
 * @orderAfter VisuMZ_1_MainMenuCore
 *
 * @param Characters
 * @text ตัวละคร
 * @type struct<Char>[]
 * @default ["{\"Key\":\"kampang\",\"ActorId\":\"3\",\"Name\":\"\",\"Title\":\"นายพรานหนุ่มแห่งหมู่บ้าน\",\"Bust\":\"Bust_anim_Kampang\",\"BustCols\":\"3\",\"BustRows\":\"2\",\"Info0\":\"\\\"มือธนูที่แม่นที่สุดในหมู่บ้าน พูดน้อย แต่ไม่เคยทิ้งพวกพ้อง\\\"\",\"Info3\":\"\\\"ชอบของกินบ้าน ๆ ยิ่งเป็นข้าวเหนียวกับของปิ้งยิ่งดี\\\"\",\"Info6\":\"\\\"แอบกลัวที่มืดในรัง แต่ไม่เคยยอมให้ใครเห็น\\\"\",\"Info10\":\"\\\"สาบานกับท่านท้าวว่าจะยิงธนูปกป้องชาวบ้านตลอดไป\\\"\",\"Love\":\"[\\\"21\\\"]\",\"Like\":\"[\\\"31\\\"]\",\"Hate\":\"[\\\"20\\\"]\",\"LoveLine\":\"\\\"โอ้! ของโปรดข้อยเลย ขอบใจหลายเด้อท่านท้าว!\\\"\",\"LikeLine\":\"\\\"ของดีนี่... ข้อยจะเก็บไว้อย่างดี\\\"\",\"NormalLine\":\"\\\"ขอบใจท่านท้าว\\\"\",\"HateLine\":\"\\\"ควันธูปนี่... ข้อยแสบตาจริง ๆ\\\"\",\"HeartVariable\":\"0\"}","{\"Key\":\"boonma\",\"ActorId\":\"4\",\"Name\":\"\",\"Title\":\"ผู้สืบคาถาจากปู่\",\"Bust\":\"Bust_anim_Boonma\",\"BustCols\":\"3\",\"BustRows\":\"2\",\"Info0\":\"\\\"เรียนคาถามาจากปู่ ใจดีแต่ปากกล้า\\\"\",\"Info3\":\"\\\"เชื่อว่าคาถามีไว้ปกป้องคน ไม่ได้มีไว้ข่มใคร\\\"\",\"Info6\":\"\\\"กลิ่นธูปเทียนทำให้นึกถึงปู่ทุกครั้ง\\\"\",\"Info10\":\"\\\"ฝากชีวิตไว้กับท่านท้าวได้โดยไม่ลังเล\\\"\",\"Love\":\"[\\\"20\\\"]\",\"Like\":\"[\\\"32\\\"]\",\"Hate\":\"[]\",\"LoveLine\":\"\\\"ธูปเทียน... เหมือนที่ปู่เคยจุด ขอบใจนะท่าน\\\"\",\"LikeLine\":\"\\\"สวยจัง ข้อยจะเก็บไว้เป็นเครื่องราง\\\"\",\"NormalLine\":\"\\\"ขอบใจเด้อท่านท้าว\\\"\",\"HateLine\":\"\\\"อันนี้... ข้อยไม่ค่อยถูกกับมันเท่าไหร่\\\"\",\"HeartVariable\":\"0\"}","{\"Key\":\"mahesee\",\"ActorId\":\"2\",\"Name\":\"\",\"Title\":\"มเหสีของพญาคันคาก\",\"Bust\":\"\",\"BustCols\":\"1\",\"BustRows\":\"1\",\"Info0\":\"\\\"(รอเนื้อเรื่องบท 4)\\\"\",\"Info3\":\"\\\"\\\"\",\"Info6\":\"\\\"\\\"\",\"Info10\":\"\\\"\\\"\",\"Love\":\"[]\",\"Like\":\"[]\",\"Hate\":\"[]\",\"LoveLine\":\"\\\"ขอบพระทัยเพคะ\\\"\",\"LikeLine\":\"\\\"สวยงามนัก\\\"\",\"NormalLine\":\"\\\"ขอบพระทัยเพคะ\\\"\",\"HateLine\":\"\\\"...\\\"\",\"HeartVariable\":\"0\"}"]
 *
 * @param ExpPerHeart
 * @text EXP ต่อ 1 หัวใจ
 * @type number
 * @min 1
 * @default 10
 *
 * @param MaxHearts
 * @text หัวใจสูงสุด
 * @type number
 * @min 1
 * @max 10
 * @default 10
 *
 * @param TalkExp
 * @text คุย ได้ EXP
 * @type number
 * @default 2
 *
 * @param GiftLove
 * @text ของขวัญ: ของโปรด
 * @type number
 * @default 8
 *
 * @param GiftLike
 * @text ของขวัญ: ของที่ชอบ
 * @type number
 * @default 4
 *
 * @param GiftNormal
 * @text ของขวัญ: ทั่วไป
 * @type number
 * @default 1
 *
 * @param GiftHate
 * @text ของขวัญ: ของที่เกลียด (ลบ)
 * @type number
 * @default 3
 *
 * @param OncePerVisit
 * @text คุย/ให้ของได้ครั้งเดียวต่อการเข้าแมพ
 * @desc true = คุยได้ EXP 1 ครั้ง และให้ของได้ 1 ครั้ง ต่อคน ต่อการย้ายแมพ 1 ครั้ง (กันปั๊มหัวใจ)
 * @type boolean
 * @default true
 *
 * @param ExtraGifts
 * @text ไอเทมให้ได้เพิ่ม (ทุกคนรับแบบทั่วไป)
 * @desc ไอเทมอื่นที่ไม่ได้อยู่ในรายการชอบ/เกลียดของใคร แต่ให้เป็นของขวัญได้ (หรือใส่ <LR Gift> ใน Note ไอเทม)
 * @type item[]
 * @default ["33"]
 *
 * @param ShowUnmet
 * @text แสดงคนที่ยังไม่รู้จักเป็น ???
 * @type boolean
 * @default true
 *
 * @param HeartIcon
 * @text ไอคอนหัวใจ
 * @type number
 * @default 84
 *
 * @param LevelUpSe
 * @text เสียงหัวใจเพิ่ม
 * @type file
 * @dir audio/se/
 * @default Item3
 *
 * @param FormSwitch
 * @text สวิตช์ร่างมนุษย์
 * @desc ON = ร่างคน, OFF = ร่างคางคก (ใช้กับ ToadRate ของแต่ละคน) ; 0 = ไม่ใช้
 * @type switch
 * @default 1
 *
 * @param DayVariable
 * @text ตัวแปรวัน (NPC วันละครั้ง)
 * @desc ถ้าตั้ง: NPC คุย/รับของได้วันละครั้งตามค่าตัวแปรนี้ ; 0 = ใช้แบบครั้งละการย้ายแมพเหมือนเพื่อนในทีม
 * @type variable
 * @default 0
 *
 * @command Gift
 * @text ให้ของขวัญ (NPC ตรงหน้า)
 * @desc เปิดหน้าเลือกของขวัญให้คนนี้ทันที (ใช้ในอีเวนต์คุยกับ NPC) ; ผลลัพธ์อยู่ในตัวแปร GiftResultVar
 * @arg Key
 * @text Key
 *
 * @command Meet
 * @text รู้จัก (เปิดชื่อในสมุด)
 * @arg Key
 * @text Key หรือ Actor ID
 * @default kampang
 *
 * @command AddExp
 * @text เพิ่ม/ลด EXP ความผูกพัน
 * @arg Key
 * @text Key หรือ Actor ID
 * @default kampang
 * @arg Value
 * @text ค่า (ติดลบได้)
 * @type number
 * @min -999
 * @default 5
 * @arg Popup
 * @text แสดงป้ายบนจอ
 * @type boolean
 * @default true
 *
 * @command Talk
 * @text คุย (ได้ EXP ตามที่ตั้ง ครั้งเดียวต่อการเข้าแมพ)
 * @arg Key
 * @text Key หรือ Actor ID (0 = ทุกคนที่อยู่ในทีม)
 * @default 0
 *
 * @command Open
 * @text เปิดสมุดความผูกพัน
 * @arg Key
 * @text เลือกคนนี้ก่อน (ว่าง = คนแรก)
 * @default
 *
 * @help
 * ============================================================================
 * LR_Relation — ความผูกพันกับเพื่อนร่วมทาง
 * ============================================================================
 * - หัวใจ 0–10 ดวง (ExpPerHeart EXP ต่อดวง)
 * - รู้จักอัตโนมัติเมื่อตัวละคร (ActorId) เข้าทีมครั้งแรก หรือสั่ง Meet
 * - เมนู: "ความผูกพัน" (อยู่ในหมวด บันทึกข้อมูล ของ MainMenuCore)
 *   เลือกคน → ให้ของขวัญ (เฉพาะคนที่อยู่ในทีมตอนนี้)
 * - ของขวัญ: ของโปรด / ชอบ / ทั่วไป / เกลียด ตั้งในพารามิเตอร์ตัวละคร
 *   ไอเทมอื่นที่มี <LR Gift> ใน Note หรืออยู่ใน ExtraGifts = ทั่วไป
 *   ให้แล้วจะ "จำ" ว่าชอบ/ไม่ชอบ แสดงในสมุด
 * - คำสั่งคุย (Talk) ใส่ท้าย Common Event คุยกับเพื่อน
 * - OncePerVisit: คุยได้ EXP / ให้ของ ได้คนละ 1 ครั้ง ต่อการย้ายแมพ
 *
 * v1.1 จีบสาว / NPC
 * - ตัวละครที่ติ๊ก Npc = ไม่ต้องอยู่ในทีม ให้ของผ่านคำสั่ง Gift จากอีเวนต์ NPC
 *   (ในสมุดความผูกพันจะดูได้อย่างเดียว)
 * - HeartEvents เช่น 2:41, 4:42, 8:43 = หัวใจถึง 2 เรียก Common Event 41 (ครั้งเดียว)
 * - ToadRate = % EXP ที่ได้ตอนเป็นร่างคางคก (สวิตช์ FormSwitch OFF) เช่น 50 / 0 / 100
 * - ทดสอบคำตอบ: LR_Relation.add("lotus", 3, true) / LR_Relation.add("lotus", -2, true)
 * - คนแรกที่ถึงฉากสารภาพ: LR_Relation.claim("lotus") → true ถ้าเป็นคนแรก (หรือเป็นคนเดิม)
 *   LR_Relation.heroine() → Key ที่ได้สิทธิ์ ("" = ยังไม่มี)
 * - v1.2 LR_Relation.autoHeroine() → เลือกสาวที่หัวใจมากสุดเป็นนางเอก
 *   (เสมอ → ดูแต้มย่อย → ดูว่าใครไปคุย/ให้ของล่าสุด) คืน false ถ้ายังเสมอจริง ๆ (ให้ผู้เล่นเลือก)
 *   LR_Relation.rank() → Key เรียงจากหัวใจมากไปน้อย
 * - LR_Relation.canTalk("lotus") ใช้เช็กก่อนให้บทคุยแบบได้ EXP
 *
 * Script (ใช้ใน Conditional Branch):
 *   LR_Relation.hearts("kampang") >= 3
 *   LR_Relation.exp(3)        // ใช้ Actor ID ได้
 *   LR_Relation.add("boonma", 5)
 * ถ้าใส่ HeartVariable ในตัวละคร จะเขียนจำนวนหัวใจลง Variable นั้นให้ด้วย
 *
 * ภาพ: Bust = img/pictures แบบชีต (BustCols × BustRows) ใช้เฟรมแรก
 *      ไม่มี Bust → ใช้หน้า Face ของ Actor
 */
/*~struct~Char:
 * @param Key
 * @text Key (ภาษาอังกฤษ)
 * @param ActorId
 * @text Actor ID (0 = NPC)
 * @type actor
 * @default 0
 * @param Npc
 * @text เป็น NPC (จีบได้ ไม่อยู่ในทีม)
 * @type boolean
 * @default false
 * @param Character
 * @text ภาพเดิน (ใช้แทนรูปเมื่อไม่มี Bust/Face)
 * @type file
 * @dir img/characters/
 * @param Name
 * @text ชื่อ (ว่าง = ชื่อ Actor)
 * @param Title
 * @text ฉายา
 * @param Bust
 * @text ภาพ (img/pictures)
 * @type file
 * @dir img/pictures/
 * @param BustCols
 * @type number
 * @default 1
 * @param BustRows
 * @type number
 * @default 1
 * @param Info0
 * @type multiline_string
 * @param Info3
 * @type multiline_string
 * @param Info6
 * @type multiline_string
 * @param Info10
 * @type multiline_string
 * @param Love
 * @text ของโปรด
 * @type item[]
 * @default []
 * @param Like
 * @text ของที่ชอบ
 * @type item[]
 * @default []
 * @param Hate
 * @text ของที่เกลียด
 * @type item[]
 * @default []
 * @param LoveLine
 * @type multiline_string
 * @param LikeLine
 * @type multiline_string
 * @param NormalLine
 * @type multiline_string
 * @param HateLine
 * @type multiline_string
 * @param HeartVariable
 * @type variable
 * @default 0
 * @param HeartEvents
 * @text ฉากหัวใจ (หัวใจ:CE, ...)
 * @desc เช่น 2:41, 4:42, 8:43
 * @param ToadRate
 * @text % EXP ตอนเป็นร่างคางคก
 * @type number
 * @default 100
 */
(() => {
    "use strict";
    const NAME = "LR_Relation";
    const P = PluginManager.parameters(NAME);
    const J = s => { try { return JSON.parse(s); } catch (e) { return s; } };
    const nums = s => (J(s || "[]") || []).map(Number).filter(n => n > 0);
    const text = s => { const v = J(s || "\"\""); return typeof v === "string" ? v : String(v || ""); };
    const CHARS = (J(P.Characters || "[]") || []).map(J).map(c => ({
        key: String(c.Key || "").trim(),
        actorId: Number(c.ActorId || 0),
        name: String(c.Name || ""),
        title: String(c.Title || ""),
        bust: String(c.Bust || ""),
        cols: Math.max(1, Number(c.BustCols || 1)),
        rows: Math.max(1, Number(c.BustRows || 1)),
        info: [[0, text(c.Info0)], [3, text(c.Info3)], [6, text(c.Info6)], [10, text(c.Info10)]].filter(x => x[1]),
        love: nums(c.Love), like: nums(c.Like), hate: nums(c.Hate),
        lines: { love: text(c.LoveLine), like: text(c.LikeLine), normal: text(c.NormalLine), hate: text(c.HateLine) },
        heartVar: Number(c.HeartVariable || 0),
        npc: String(c.Npc || "false") === "true",
        chr: String(c.Character || ""),
        hev: String(c.HeartEvents || "").split(",").map(t => t.split(":").map(Number)).filter(a => a.length === 2 && a[0] > 0 && a[1] > 0).sort((a, b) => a[0] - b[0]),
        toad: c.ToadRate === undefined || c.ToadRate === "" ? 100 : Number(c.ToadRate)
    })).filter(c => c.key);
    const EXP_PER = Math.max(1, Number(P.ExpPerHeart || 10));
    const MAXH = Math.max(1, Number(P.MaxHearts || 10));
    const MAXEXP = EXP_PER * MAXH;
    const GAIN = { talk: Number(P.TalkExp || 2), love: Number(P.GiftLove || 8), like: Number(P.GiftLike || 4),
        normal: Number(P.GiftNormal || 1), hate: -Math.abs(Number(P.GiftHate || 3)) };
    const ONCE = P.OncePerVisit !== "false";
    const EXTRA = nums(P.ExtraGifts);
    const SHOW_UNMET = P.ShowUnmet !== "false";
    const HEART = Number(P.HeartIcon || 84);
    const LV_SE = String(P.LevelUpSe || "Item3");
    const FORM_SW = Number(P.FormSwitch === undefined ? 1 : P.FormSwitch || 0);
    const DAY_VAR = Number(P.DayVariable || 0);
    const TIER_TEXT = { love: "ของโปรด", like: "ชอบ", normal: "ทั่วไป", hate: "ไม่ชอบ" };
    const TIER_COLOR = { love: "#ff7aa8", like: "#ffd27a", normal: "#cfd6e0", hate: "#8fa0b8" };

    // ------------------------------------------------------------------ data
    const find = k => {
        if (k === undefined || k === null || k === "") return null;
        const n = Number(k);
        if (String(k).trim() !== "" && !isNaN(n)) return CHARS.find(c => c.actorId === n) || null;
        return CHARS.find(c => c.key === String(k).trim()) || null;
    };
    const store = () => {
        const s = $gameSystem;
        if (!s._lrRel) s._lrRel = { visit: 0, c: {} };
        return s._lrRel;
    };
    const rec = c => {
        const s = store();
        if (!s.c[c.key]) s.c[c.key] = { exp: 0, met: false, known: {}, talk: -1, gift: -1 };
        return s.c[c.key];
    };
    const inParty = c => c.actorId > 0 && $gameParty.members().some(a => a.actorId() === c.actorId);
    const stamp = c => (c.npc && DAY_VAR > 0) ? "d" + $gameVariables.value(DAY_VAR) : store().visit;   // v1.1
    const formRate = c => (FORM_SW > 0 && !$gameSwitches.value(FORM_SW)) ? Math.max(0, c.toad) / 100 : 1;
    const scaled = (c, v) => v > 0 ? Math.round(v * formRate(c)) : v;
    const isMet = c => { const r = rec(c); if (!r.met && inParty(c)) r.met = true; return r.met; };
    const heartsOf = c => Math.min(MAXH, Math.floor(rec(c).exp / EXP_PER));
    const nameOf = c => c.name || ($dataActors[c.actorId] && $dataActors[c.actorId].name) || c.key;
    const tierOf = (c, itemId) => c.love.includes(itemId) ? "love" : c.like.includes(itemId) ? "like" :
        c.hate.includes(itemId) ? "hate" : "normal";
    const isGift = item => {
        if (!item || !DataManager.isItem(item) || item.itypeId !== 1) return false;
        const id = item.id;
        if (EXTRA.includes(id) || /<LR Gift>/i.test(item.note || "")) return true;
        return CHARS.some(c => c.love.includes(id) || c.like.includes(id) || c.hate.includes(id));
    };
    const cmpChar = (a, b) => (heartsOf(a) - heartsOf(b)) || (rec(a).exp - rec(b).exp) || ((rec(a).last || 0) - (rec(b).last || 0));   // v1.2
    const syncVar = c => { if (c.heartVar > 0) $gameVariables.setValue(c.heartVar, heartsOf(c)); };
    const checkEvents = c => {   // v1.1 ฉากหัวใจ
        const r = rec(c), h = heartsOf(c);
        if (!r.ev) r.ev = {};
        for (const [need, ce] of c.hev) if (h >= need && !r.ev[need]) { r.ev[need] = true; $gameTemp.reserveCommonEvent(ce); }
    };

    const addExp = (c, v, popup) => {
        if (!c || !v) return 0;
        const r = rec(c);
        r.met = true;
        const before = heartsOf(c);
        const s = store(); s.tick = (s.tick || 0) + 1; r.last = s.tick;   // v1.2 ใครคุย/ให้ของล่าสุด
        const old = r.exp;
        r.exp = Math.max(0, Math.min(MAXEXP, r.exp + v));
        const after = heartsOf(c);
        syncVar(c);
        const d = r.exp - old;
        if (popup) toast(`\\I[${HEART}] ${nameOf(c)} ${d >= 0 ? "+" : ""}${d}`);
        if (after > before) {
            AudioManager.playSe({ name: LV_SE, volume: 90, pitch: 110, pan: 0 });
            toast(`\\I[${HEART}] ความผูกพันกับ${nameOf(c)} เพิ่มเป็น ${after} ดวง`, true);
            checkEvents(c);
        }
        return d;
    };

    const api = {
        chars: CHARS,
        find,
        hearts: k => { const c = find(k); return c ? heartsOf(c) : 0; },
        exp: k => { const c = find(k); return c ? rec(c).exp : 0; },
        add: (k, v, popup) => addExp(find(k), Number(v || 0), !!popup),
        meet: k => { const c = find(k); if (c) { rec(c).met = true; syncVar(c); } },
        isMet: k => { const c = find(k); return !!c && isMet(c); },
        anyMet: () => CHARS.some(isMet),
        canTalk: k => { const c = find(k); return !!c && (!ONCE || rec(c).talk !== stamp(c)); },
        canGift: (k, direct) => { const c = find(k); return !!c && (inParty(c) || (c.npc && !!direct)) && (!ONCE || rec(c).gift !== stamp(c)); },
        claim: k => { const c = find(k), s = store(); if (!c) return false; if (!s.heroine) s.heroine = c.key; return s.heroine === c.key; },
        heroine: () => store().heroine || "",
        // v1.2 จัดอันดับสาว ๆ (NPC): หัวใจ > แต้ม > ใครไปหาล่าสุด
        rank: () => CHARS.filter(c => c.npc).sort((a, b) => cmpChar(b, a)).map(c => c.key),
        // v1.2 เลือกนางเอกอัตโนมัติ: true = ได้แล้ว (หรือมีอยู่แล้ว), false = เสมอกันจริง ๆ ให้ผู้เล่นเลือกเอง
        autoHeroine: () => {
            const s = store(); if (s.heroine) return true;
            const list = CHARS.filter(c => c.npc).sort((a, b) => cmpChar(b, a));
            if (!list.length) return false;
            if (list.length > 1 && cmpChar(list[0], list[1]) === 0) return false;
            s.heroine = list[0].key; return true;
        },
        isToad: () => FORM_SW > 0 && !$gameSwitches.value(FORM_SW),
        talk: k => {
            const list = (k === 0 || k === "0" || k === "" || k === undefined) ? CHARS.filter(inParty) : [find(k)].filter(Boolean);
            for (const c of list) {
                if (ONCE && rec(c).talk === stamp(c)) continue;
                rec(c).talk = stamp(c);
                addExp(c, scaled(c, GAIN.talk), true);
            }
        },
        gift: (k, itemId) => {
            const c = find(k), item = $dataItems[itemId];
            if (!c || !item) return null;
            const tier = tierOf(c, itemId);
            $gameParty.loseItem(item, 1);
            const r = rec(c);
            r.known[itemId] = tier;
            r.gift = stamp(c);
            const d = addExp(c, scaled(c, GAIN[tier]), false);
            return { tier, d, line: c.lines[tier] || "" };
        }
    };
    window.LR_Relation = api;

    // เข้าทีม = รู้จัก
    const _addActor = Game_Party.prototype.addActor;
    Game_Party.prototype.addActor = function(actorId) {
        _addActor.call(this, actorId);
        const c = CHARS.find(x => x.actorId === actorId);
        if (c && $gameSystem) { rec(c).met = true; syncVar(c); }
    };
    // นับการย้ายแมพ
    const _perf = Game_Player.prototype.performTransfer;
    Game_Player.prototype.performTransfer = function() {
        if (this.isTransferring() && $gameSystem) store().visit++;
        _perf.call(this);
    };

    PluginManager.registerCommand(NAME, "Meet", a => api.meet(a.Key));
    PluginManager.registerCommand(NAME, "AddExp", a => api.add(a.Key, Number(a.Value || 0), a.Popup !== "false"));
    PluginManager.registerCommand(NAME, "Talk", a => api.talk(a.Key));
    PluginManager.registerCommand(NAME, "Open", a => { Scene_LRRelation._focus = a.Key || ""; SceneManager.push(Scene_LRRelation); });
    PluginManager.registerCommand(NAME, "Gift", a => {   // v1.1 ให้ของ NPC ตรงหน้า
        const c = find(a.Key); if (!c) return;
        rec(c).met = true;
        Scene_LRRelation._focus = c.key; Scene_LRRelation._direct = c.key; SceneManager.push(Scene_LRRelation);
    });

    // ------------------------------------------------------------------ toast (แมพ)
    const QUEUE = [];
    function toast(t, big) { QUEUE.push({ t, big }); }
    class Sprite_LRRelToast extends Sprite {
        constructor() {
            super(new Bitmap(Graphics.width, 48));
            this.anchor.set(0.5, 0);
            this.x = Graphics.width / 2; this.y = 70;
            this.opacity = 0; this._t = 0; this._busy = false;
        }
        show(item) {
            const w = new Window_Base(new Rectangle(0, 0, 10, 10));
            const tw = w.textSizeEx(item.t).width;
            w.destroy();
            const b = this.bitmap; b.clear();
            const bw = Math.min(Graphics.width - 40, tw + 48), x0 = (b.width - bw) / 2;
            b.fillRect(x0, 4, bw, 40, item.big ? "rgba(60,20,30,0.85)" : "rgba(0,0,0,0.6)");
            b.fillRect(x0, 4, bw, 2, item.big ? "#ff7aa8" : "#ffd27a");
            const win = new Window_Base(new Rectangle(0, 0, bw + 48, 72));
            win.contents.clear();
            win.drawTextEx(item.t, 12, 2, bw);
            b.blt(win.contents, 0, 0, bw + 24, 40, x0 + 12, 6);
            win.destroy();
            this._t = item.big ? 150 : 90; this._busy = true; this.opacity = 0;
        }
        update() {
            super.update();
            if (!this._busy && QUEUE.length) this.show(QUEUE.shift());
            if (!this._busy) return;
            this._t--;
            this.opacity = this._t > 15 ? Math.min(255, this.opacity + 40) : this._t * 17;
            if (this._t <= 0) { this._busy = false; this.opacity = 0; }
        }
    }
    const _smCreate = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _smCreate.call(this);
        this._lrRelToast = new Sprite_LRRelToast();
        this.addChild(this._lrRelToast);
    };

    // ------------------------------------------------------------------ drawing helpers
    const bustBitmap = c => c.bust ? ImageManager.loadPicture(c.bust) : null;
    function drawBust(win, c, x, y, size, dim) {
        const b = bustBitmap(c);
        if (b) {
            if (!b.isReady()) { b.addLoadListener(() => win.refresh()); return; }
            const fw = b.width / c.cols, fh = b.height / c.rows;
            win.contents.paintOpacity = dim ? 60 : 255;
            win.contents.blt(b, 0, 0, fw, fh, x, y, size, size * fh / fw);
            win.contents.paintOpacity = 255;
            return;
        }
        const a = $dataActors[c.actorId];
        if ((!a || !a.faceName) && c.chr) {   // v1.1 NPC ไม่มีภาพ → ใช้ภาพเดินท่าหันหน้า
            const cb = ImageManager.loadCharacter(c.chr);
            if (!cb.isReady()) { cb.addLoadListener(() => win.refresh()); return; }
            const big = ImageManager.isBigCharacter(c.chr), pw = cb.width / (big ? 3 : 12), ph = cb.height / (big ? 4 : 8);
            const sc = Math.min(size / pw, size / ph), dw = pw * sc, dh = ph * sc;
            win.contents.paintOpacity = dim ? 60 : 255;
            win.contents.blt(cb, pw, 0, pw, ph, x + (size - dw) / 2, y + (size - dh) / 2, dw, dh);
            win.contents.paintOpacity = 255;
            return;
        }
        if (!a || !a.faceName) return;
        const f = ImageManager.loadFace(a.faceName);
        if (!f.isReady()) { f.addLoadListener(() => win.refresh()); return; }
        const fw = ImageManager.faceWidth, fh = ImageManager.faceHeight;
        win.contents.paintOpacity = dim ? 60 : 255;
        win.contents.blt(f, (a.faceIndex % 4) * fw, Math.floor(a.faceIndex / 4) * fh, fw, fh, x, y, size, size * fh / fw);
        win.contents.paintOpacity = 255;
    }
    function drawHearts(win, c, x, y, sz, max) {
        const n = heartsOf(c), set = ImageManager.loadSystem("IconSet");
        const pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
        const sx = (HEART % 16) * pw, sy = Math.floor(HEART / 16) * ph;
        for (let i = 0; i < (max || MAXH); i++) {
            win.contents.paintOpacity = i < n ? 255 : 55;
            win.contents.blt(set, sx, sy, pw, ph, x + i * (sz + 2), y, sz, sz);
        }
        win.contents.paintOpacity = 255;
    }

    // ------------------------------------------------------------------ windows
    class Window_LRRelList extends Window_Selectable {
        initialize(rect) { super.initialize(rect); this.refresh(); }
        list() { return CHARS.filter(c => isMet(c) || SHOW_UNMET); }
        maxItems() { return this.list().length; }
        itemHeight() { return 92; }
        current() { return this.list()[this.index()] || null; }
        drawItem(i) {
            const c = this.list()[i], r = this.itemLineRect(i), met = isMet(c);
            if (met) drawBust(this, c, r.x, r.y + 2, 76, false);
            else { this.changePaintOpacity(false); this.contents.fontSize = 48; this.drawText("?", r.x, r.y + 14, 76, "center"); this.contents.fontSize = $gameSystem.mainFontSize(); this.changePaintOpacity(true); }
            const tx = r.x + 86;
            this.resetTextColor();
            if (!met) { this.changePaintOpacity(false); this.drawText("？？？？？", tx, r.y + 8, r.width - 86); this.changePaintOpacity(true); return; }
            this.drawText(nameOf(c), tx, r.y + 4, r.width - 86);
            if (inParty(c)) { this.changeTextColor(ColorManager.textColor(24)); this.contents.fontSize = 16; this.drawText("ในทีม", tx, r.y + 4, r.width - 90, "right"); this.contents.fontSize = $gameSystem.mainFontSize(); this.resetTextColor(); }
            drawHearts(this, c, tx, r.y + 44, 20, MAXH);
        }
        callUpdateHelp() { if (this._infoWindow) this._infoWindow.setChar(this.current()); }
        setInfoWindow(w) { this._infoWindow = w; this.callUpdateHelp(); }
        isCurrentItemEnabled() { const c = this.current(); return !!c && isMet(c); }
    }

    class Window_LRRelInfo extends Window_Base {
        setChar(c) { if (this._c !== c) { this._c = c; this.refresh(); } }
        refresh() {
            this.contents.clear();
            const c = this._c;
            if (!c) return;
            const W = this.innerWidth, met = isMet(c);
            const bs = 230;
            const x = bs + 16, w = W - x;
            if (!met) { this.changePaintOpacity(false); this.contents.fontSize = 120; this.drawText("?", 0, 60, bs, "center"); this.contents.fontSize = $gameSystem.mainFontSize(); this.drawText("ยังไม่รู้จัก", x, 10, w); this.changePaintOpacity(true); return; }
            drawBust(this, c, 0, 0, bs, false);
            this.contents.fontSize = 32; this.drawText(nameOf(c), x, 0, w); this.contents.fontSize = $gameSystem.mainFontSize();
            this.changeTextColor(ColorManager.systemColor()); this.drawText(c.title, x, 40, w); this.resetTextColor();
            drawHearts(this, c, x, 84, 28, MAXH);
            const r = rec(c), h = heartsOf(c);
            const cur = r.exp - h * EXP_PER, full = h >= MAXH;
            const by = 122, bw = Math.min(w, 300);
            this.contents.fillRect(x, by, bw, 10, "rgba(0,0,0,0.5)");
            this.contents.gradientFillRect(x, by, full ? bw : Math.floor(bw * cur / EXP_PER), 10, "#ff7aa8", "#ffd27a");
            this.contents.fontSize = 16;
            this.drawText(full ? "เต็มแล้ว" : `${cur}/${EXP_PER}`, x + bw + 8, by - 10, 120);
            this.contents.fontSize = $gameSystem.mainFontSize();
            // ข้อมูลที่ปลดแล้ว (คอลัมน์ขวา ใต้แถบหัวใจ)
            let y = 146;
            this.contents.fontSize = 18;
            for (const [need, t] of c.info) {
                if (h >= need) { this.resetTextColor(); this.drawTextEx(`\\FS[18]・${t}`, x, y, w); }
                else { this.changePaintOpacity(false); this.drawText(`・(ปลดเมื่อหัวใจ ${need} ดวง)`, x, y, w); this.changePaintOpacity(true); }
                y += 30;
            }
            // ของขวัญที่รู้แล้ว (ใต้รูป)
            let gy = bs + 2;
            this.contents.fontSize = 16;
            this.changeTextColor(ColorManager.systemColor()); this.drawText("ของขวัญที่รู้แล้ว", 0, gy, bs); this.resetTextColor();
            gy += 26;
            const known = Object.keys(r.known).map(Number).filter(id => $dataItems[id]);
            if (!known.length) { this.changePaintOpacity(false); this.drawText("(ยังไม่เคยให้)", 0, gy, bs); this.changePaintOpacity(true); }
            let gx = 0;
            for (const id of known) {
                const t = r.known[id];
                this.drawIcon($dataItems[id].iconIndex, gx + 8, gy);
                this.contents.textColor = TIER_COLOR[t];
                this.drawText(TIER_TEXT[t], gx, gy + 28, 48, "center");
                gx += 52;
                if (gx > bs - 48) { gx = 0; gy += 54; }
            }
            this.resetTextColor();
            this.contents.fontSize = $gameSystem.mainFontSize();
        }
    }

    class Window_LRRelCmd extends Window_HorzCommand {
        maxCols() { return 2; }
        setChar(c) { this._c = c; this.refresh(); }
        makeCommandList() {
            const c = this._c;
            this.addCommand("ให้ของขวัญ", "gift", !!c && api.canGift(c.key, Scene_LRRelation._direct === c.key) && giftItems().length > 0);
            this.addCommand("กลับ", "back");
        }
        hint() {
            const c = this._c;
            if (!c) return "";
            if (c.npc && Scene_LRRelation._direct !== c.key) return `ให้ของ${nameOf(c)}ได้ตอนไปคุยด้วย`;
            if (!c.npc && !inParty(c)) return `${nameOf(c)} ไม่ได้อยู่ในทีมตอนนี้`;
            if (ONCE && rec(c).gift === stamp(c)) return c.npc && DAY_VAR > 0 ? "วันนี้ให้ของไปแล้ว พรุ่งนี้ค่อยมาใหม่" : "ให้ของได้อีกครั้งเมื่อย้ายไปที่อื่น";
            if (!giftItems().length) return "ยังไม่มีของที่ให้เป็นของขวัญได้";
            return "";
        }
    }
    const giftItems = () => $gameParty.items().filter(isGift);

    class Window_LRGiftList extends Window_ItemList {
        includes(item) { return isGift(item); }
        isEnabled(item) { return !!item; }
        maxCols() { return 1; }
    }

    // ------------------------------------------------------------------ scene
    class Scene_LRRelation extends Scene_MenuBase {
        create() {
            super.create();
            const top = this.mainAreaTop(), H = this.mainAreaHeight(), W = Graphics.boxWidth;
            const lw = 330;
            this._list = new Window_LRRelList(new Rectangle(0, top, lw, H));
            this._cmd = new Window_LRRelCmd(new Rectangle(lw, top + H - this.calcWindowHeight(1, true), W - lw, this.calcWindowHeight(1, true)));
            this._info = new Window_LRRelInfo(new Rectangle(lw, top, W - lw, H - this._cmd.height));
            this._help = new Window_Help(new Rectangle(lw, top + H - this._cmd.height - this.calcWindowHeight(2, false), W - lw, this.calcWindowHeight(2, false)));
            this._help.hide();
            const gw = 420, gh = Math.min(H - 40, 360);
            this._gift = new Window_LRGiftList(new Rectangle((W - gw) / 2 + lw / 2, top + 20, gw, gh));
            this._gift.hide(); this._gift.deactivate();
            this._list.setHandler("ok", this.onChar.bind(this));
            this._list.setHandler("cancel", this.popScene.bind(this));
            this._cmd.setHandler("gift", this.onGiftCmd.bind(this));
            this._cmd.setHandler("back", this.onBack.bind(this));
            this._cmd.setHandler("cancel", this.onBack.bind(this));
            this._gift.setHandler("ok", this.onGiftOk.bind(this));
            this._gift.setHandler("cancel", this.onGiftCancel.bind(this));
            [this._list, this._info, this._cmd, this._help, this._gift].forEach(w => this.addWindow(w));
            this._list.setInfoWindow(this._info);
            const f = find(Scene_LRRelation._focus);
            Scene_LRRelation._focus = "";
            const idx = f ? this._list.list().indexOf(f) : 0;
            this._list.select(Math.max(0, idx));
            this._list.activate();
            this._cmd.setChar(this._list.current());
            this._cmd.deactivate(); this._cmd.deselect();
            if (Scene_LRRelation._direct) {   // v1.1 เปิดจาก NPC → เข้าหน้าให้ของเลย
                this._directKey = Scene_LRRelation._direct;
                this._list.deactivate(); this.onChar();
                if (this._cmd.isCommandEnabled(0)) { this._cmd.deactivate(); this.onGiftCmd(); }
                else this._autoClose = 150;
            }
        }
        update() {
            super.update();
            if (this._autoClose > 0 && --this._autoClose === 0) this.popScene();
            if (this._list.active && this._lastC !== this._list.current()) {
                this._lastC = this._list.current();
                this._cmd.setChar(this._lastC); this._cmd.deselect();
            }
            if (this._msgT > 0 && --this._msgT === 0) this._help.hide();
        }
        say(t, frames) { this._help.setText(t); this._help.show(); this._msgT = frames || 0; }
        onChar() {
            const c = this._list.current();
            this._cmd.setChar(c);
            this._cmd.activate(); this._cmd.select(this._cmd.isCommandEnabled(0) ? 0 : 1);
            const h = this._cmd.hint();
            if (h) this.say(h, 150); else this._help.hide();
        }
        onBack() { this._help.hide(); this._cmd.deselect(); this._cmd.deactivate(); this._list.activate(); }
        onGiftCmd() {
            this._gift.refresh(); this._gift.show(); this._gift.activate(); this._gift.select(0);
            this.say("เลือกของที่จะให้", 0);
        }
        onGiftCancel() { if (this._directKey) { this.popScene(); return; } this._gift.hide(); this._gift.deactivate(); this._help.hide(); this._cmd.activate(); }
        onGiftOk() {
            const c = this._list.current(), item = this._gift.item();
            this._gift.hide(); this._gift.deactivate();
            if (!c || !item) { this.onBack(); return; }
            const h0 = heartsOf(c);
            const res = api.gift(c.key, item.id);
            const up = heartsOf(c) > h0 ? `  \\I[${HEART}] เพิ่มเป็น ${heartsOf(c)} ดวง!` : "";
            if (res.tier === "hate") SoundManager.playBuzzer(); else AudioManager.playSe({ name: "Decision2", volume: 90, pitch: 100, pan: 0 });
            const sign = res.d >= 0 ? "+" : "";
            this.say(`${nameOf(c)}: "${res.line}"\n\\C[${res.tier === "hate" ? 8 : 27}]${TIER_TEXT[res.tier]} ・ ความผูกพัน ${sign}${res.d}\\C[0]${up}`, 240);
            this._info.refresh(); this._list.refresh();
            this._cmd.setChar(c); this._cmd.deselect(); this._cmd.deactivate();
            if (this._directKey) { this._autoClose = 210; return; }
            this._list.activate();
        }
    }
    Scene_LRRelation._focus = "";
    window.Scene_LRRelation = Scene_LRRelation;

    // toast ที่ค้างตอนอยู่ในเมนู → ทิ้ง (เมนูแสดงผลเองแล้ว)
    const _popScene = Scene_LRRelation.prototype.popScene;
    Scene_LRRelation.prototype.popScene = function() { QUEUE.length = 0; Scene_LRRelation._direct = ""; _popScene.call(this); };
    Scene_LRRelation._direct = "";
})();
