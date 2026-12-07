/*:
 * @target MZ
 * @plugindesc v2.3 ระบบ Parry: กดปุ่มให้ทันจังหวะตอนศัตรูโจมตี = ไม่โดนดาเมจ (กดเป๊ะ = สวนกลับ)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param Image
 * @text ภาพปุ่ม (img/system, 4 ช่องแนวนอน)
 * @type file
 * @dir img/system
 * @default Parry_Enter
 *
 * @param ImageTouch
 * @text ภาพปุ่มสำหรับมือถือ (img/system, 4 ช่อง)
 * @type file
 * @dir img/system
 * @desc ใช้แทนภาพปุ่มเมื่อเล่นบนมือถือ/แท็บเล็ต (แตะจอตรงไหนก็ได้ หรือปุ่ม A ของ LR_TouchPad) ว่าง = ใช้ภาพเดิม
 * @default Parry_Touch
 *
 * @param Impact
 * @text เฟรมที่วงปิดพอดี (จังหวะกด)
 * @type number
 * @default 26
 *
 * @param Good
 * @text ระยะกดทัน ± เฟรม
 * @type number
 * @default 7
 *
 * @param Perfect
 * @text ระยะกดเป๊ะ ± เฟรม (สวนกลับ)
 * @type number
 * @default 2
 *
 * @param TpGain
 * @text TP ที่ได้เมื่อ Parry
 * @type number
 * @default 10
 *
 * @param CounterChance
 * @text โอกาสสวนกลับเมื่อกดเป๊ะ % (v1.8)
 * @desc กดเป๊ะแล้วยังต้องลุ้นโอกาสนี้ ไม่ติด = ได้แค่ Parry ; เพิ่มได้ด้วย Note <Counter Chance: +X%>
 * @type number
 * @max 100
 * @default 40
 *
 * @param PerfectTpGain
 * @text TP ที่ได้เมื่อ Parry เป๊ะ (สวนกลับ)
 * @type number
 * @default 20
 *
 * @param CutIn
 * @text คัตอินตอน Parry สำเร็จ (v1.4)
 * @type boolean
 * @default true
 *
 * @param CutInBusts
 * @text ภาพคัตอินของแต่ละตัวละคร
 * @desc actorId=ภาพใน img/pictures (แผ่น 3×2 ใช้ช่องซ้ายบน) คั่นด้วย , ; ไม่มี = ใช้ภาพหน้า (Face)
 * @default 1=Bust_anim_Khankhak_Frog,11=Bust_anim_Khankhak_Frog,3=Bust_anim_Kampang,4=Bust_anim_Boonma
 *
 * @param CounterAnim
 * @text อนิเมชันตอนสวนกลับ (v1.7)
 * @desc แสดงบนศัตรู (v2.1 เริ่มหลังคัตอินขึ้น CounterDelay เฟรม) ; ตัวที่ไม่ระบุ = อนิเมชันอาวุธ ; actorId=animationId คั่นด้วย , ; none = ไม่แสดง
 * @default 1=7,11=7,3=11
 *
 * @param CounterDelay
 * @text เฟรมจากคัตอินขึ้น → อนิเมชันสวนกลับ (v2.1)
 * @desc คัตอินสวนกลับขึ้นแล้วกี่เฟรมจึงเล่นอนิเมชันฟันศัตรู คัตอินจะเลื่อนออกพร้อมกัน (60 เฟรม = 1 วิ)
 * @type number
 * @min 1
 * @default 15
 *
 * @param CounterPortraits
 * @text ภาพคัตอินเฉพาะตอนสวนกลับ (v1.8)
 * @desc actorId=ภาพ หรือ actorId=ภาพ:เลื่อนX:เลื่อนY (เช่น 3=Cutin_Kampang_Counter:0:-90 = ขึ้น 90px) คั่นด้วย , ; ร่างคนใช้ภาพปกติ
 * @default 1=Cutin_Khankhak_Counter,3=Cutin_Kampang_Counter:0:-90,4=Cutin_Boonma_Counter,9=Cutin_HerbDoctor_Counter
 *
 * @param CounterHeal
 * @text สวนกลับแบบฮีล (v1.9)
 * @desc actorId=skillId:เปอร์เซ็นต์ คั่นด้วย , (เช่น 9=52:33 = สวนติดแล้วฮีลเพื่อนที่ HP น้อยสุด 33% ของสกิล 52 แทนการโจมตี)
 * @default 9=52:33
 *
 * @param CounterBuff
 * @text สวนกลับแล้วบัพป้องกัน (v2.0)
 * @desc actorId=party|self:พารามิเตอร์:เทิร์น:Animation คั่นด้วย , (พารามิเตอร์ 3 = ป้องกัน, 5 = ป้องกันเวท) เช่น 10=party:3:3:332
 * @default 10=party:3:3:332
 *
 * @param CutInOn
 * @text ขึ้นคัตอินเมื่อ (v1.5)
 * @type select
 * @option counter
 * @option both
 * @desc counter = เฉพาะสวนกลับ (กดเป๊ะ) ; both = ทั้งปัดและสวนกลับ
 * @default counter
 *
 * @param CutInStyle
 * @text สไตล์คัตอิน (v1.5)
 * @desc fes = แบบ FesStyleCutin (แถบดำบนล่าง + ภาพตัวละครเลื่อนเข้า + ลำแสง) ต้องเปิดปลั๊กอิน FesStyleCutin ; band = แถบเฉียงของ LR
 * @type select
 * @option fes
 * @option band
 * @default fes
 *
 * @param HumanSwitch
 * @text Switch ร่างคน (ภาพ _Frog → _Human)
 * @type switch
 * @default 1
 *
 * @param AnimSync
 * @text Parry ตามจังหวะอนิเมชันศัตรู (v2.2)
 * @desc true = วงเริ่มหดตอนอนิเมชันโจมตีขึ้นที่ตัวละคร กดตอนท่าฟันโดนจริง (ไม่หยุดฉากรอ) ; false = แบบเดิม (หยุดฉากหลังอนิเมชัน)
 * @type boolean
 * @default true
 *
 * @param Lead
 * @text เวลาวงหด (เฟรม)
 * @desc วงเริ่มหดก่อนจังหวะโดนกี่เฟรม ; ถ้าท่าโดนเร็วกว่านี้ อนิเมชันจะรอให้วงหดก่อน
 * @type number
 * @default 26
 *
 * @param PartialReduce
 * @text กดถูกบางครั้ง: ลดดาเมจ % ต่อครั้ง (v2.2)
 * @desc ท่าหลายจังหวะ กดไม่ครบ = ยังโดน แต่ลดดาเมจตามจำนวนครั้งที่กดทัน ; 0 = ไม่ลด
 * @type number
 * @default 10
 *
 * @param DisableSwitch
 * @text Switch ปิดระบบ (0 = ไม่ใช้)
 * @type switch
 * @default 0
 *
 * @help
 * ใช้กับการโจมตีกายภาพเป้าเดี่ยวของศัตรูที่โจมตีสมาชิกปาร์ตี้
 * ก่อนโดนตี การต่อสู้จะหยุดชั่วครู่ วงแหวนหดเข้าหาปุ่ม กดตอนวงปิดพอดี:
 *   ปุ่ม Enter (หรือ Z / Space)  หรือ แตะจอ (มือถือ)  หรือ ปุ่ม A จอย
 *   (v1.2: X / Esc ไม่ใช้ Parry แล้ว แต่ระหว่าง QTE กด X จะไม่หลุดไปโดนเมนู)
 *   ปุ่มขยายเข้า-ออก และเรืองแสงตอนอยู่ในจังหวะที่กดได้
 *   ทัน      = ไม่โดนดาเมจ + "PARRY!" + TP
 *   เป๊ะ     = + สวนกลับทันที (TP มากกว่า: PerfectTpGain ค่าเริ่ม 20)
 *   กดพลาด   = ไม่เสีย TP (โดนดาเมจตามปกติ)
 *   กดเร็ว/ช้าไป = พลาด (กดรัวไม่ได้)
 * ตัวละครที่ขยับไม่ได้ (หลับ อัมพาต) Parry ไม่ได้
 * Note สกิลหรือศัตรู <No Parry> = ท่านี้ Parry ไม่ได้
 *
 * v1.8 สวนกลับยากกว่า Parry และอัปได้ด้วยสกิลติดตัว (Passive)
 *   กดเป๊ะ → ลุ้นโอกาส CounterChance (ค่าเริ่ม 40%) ติด = สวนกลับ / ไม่ติด = PARRY ธรรมดา
 *   Note ที่ใส่ได้ใน: สกิลที่เรียนแล้ว (ใช้เป็น Passive), ตัวละคร, อาชีพ, อาวุธ/ชุด, สถานะ
 *     <Counter Chance: +20%>   เพิ่มโอกาสสวนกลับ (ใส่ติดลบได้ รวมกันเกิน 100 = สวนทุกครั้ง)
 *     <Counter Window: +1>     ขยายจังหวะกดเป๊ะ ± เฟรม (กดง่ายขึ้น)
 *   ตัวอย่าง สกิล Passive "สัญชาตญาณนักรบ Lv1/2/3" = <Counter Chance: +15%> / +30% / +45%
 *   Script: LR_Parry.counterChance($gameActors.actor(1))  ดูโอกาสปัจจุบัน
 * v1.9 สวนกลับแบบฮีล (สายหมอยา): สวนติดแล้ว "ไม่ตีกลับ" แต่ฮีลเพื่อนที่ HP% น้อยที่สุด
 *   คิดจากค่าฮีลของสกิลที่กำหนด × เปอร์เซ็นต์ (ค่าเริ่ม 33% = 1/3 ของฮีลปกติ) เล่นอนิเมชันของสกิลนั้น
 *   ตั้งได้ที่พารามิเตอร์ CounterHeal หรือ Note ตัวละคร/อาชีพ/อุปกรณ์/สถานะ/สกิล Passive:
 *     <Counter Heal: 52, 33%>
 * v2.2 Parry ตามอนิเมชัน: วงหดตั้งแต่อนิเมชันโจมตีของศัตรูเริ่ม กดตอนท่าโดนจริง ไม่หยุดฉากรอหลังอนิเมชันแล้ว
 * v2.3 ท่าที่ไม่ใส่ <Parry Beats> ใช้แฟลชแรกของอนิเมชันเป็นจังหวะกด (เดิมใช้แฟลชสุดท้าย → ต้องกดช้า)
 *      ท่าหลายจังหวะ: Note สกิล <Parry Beats: 9, 17, 30, 41, 74> (เฟรมของอนิเมชันที่ต้องกด)
 *        ต้องกดทันครบทุกจังหวะ = ปัดได้ ; เป๊ะครบทุกจังหวะ = ลุ้นสวนกลับ ; ไม่ครบ = โดน แต่ลดดาเมจ PartialReduce% ต่อจังหวะที่ทัน
 *      ไม่มี Note = 1 จังหวะ ที่แฟลชสุดท้ายของอนิเมชัน (ไม่มีแฟลช = เสียงสุดท้าย) ; อนิเมชันแบบ MV/ไม่มีอนิเมชัน = แบบเดิม
 *      Note <Parry Beats: debug> = กด Enter ระหว่างอนิเมชันแล้วดูเฟรมใน Console (F8) ใช้หาเลขจังหวะ
 * v2.1 สวนกลับเร็วขึ้น: คัตอินขึ้น 15 เฟรม (CounterDelay) แล้วอนิเมชันฟันศัตรูโผล่ทันที คัตอินเลื่อนออกพร้อมกัน
 *      คันคาก (Actor 1/11) สวนด้วย Slash Effect (Animation 7) แทนท่าฟันธรรมดา
 * v2.0 สวนกลับแล้วบัพ (สายนักรบโล่): สวนติด = ตีกลับตามปกติ + บัพป้องกัน (+1 ขั้น) ให้ทั้งทีมหรือตัวเอง
 *   ตั้งได้ที่พารามิเตอร์ CounterBuff หรือ Note:  <Counter Buff: party, 3, 3>  (เป้าหมาย, พารามิเตอร์, เทิร์น)
 * Script: $gameSystem._lrParryStats  (จำนวนครั้งที่ Parry สำเร็จ)
  * v1.8: ภาพคัตอินเฉพาะตอนสวนกลับ (CounterPortraits) + โอกาสสวน (CounterChance, <Counter Chance>, <Counter Window>)
 *       แก้ตัวหนังสือ "สวนกลับ!/PERFECT COUNTER" ไม่ขึ้นในโหมด fes (ชื่อตัวแปร _mask ชนกับ mask ของ PIXI)
 * v1.6.1: แก้กล่องดำสี่เหลี่ยมกลางจอตอนคัตอิน — แถบดำบน-ล่าง (Letterbox) ของ FesStyleCutin
 *         ถูกวาดเยื้องไปมุมขวาล่าง (จุดหมุนกลางภาพไม่ทำงาน) → จัดตำแหน่งใหม่ให้ชิดขอบจอ
 * v1.5: CutInStyle = fes ใช้ FesStyleCutin (ภาพ/ลำแสง/แถบดำชุดเดียวกับสกิล) + ตัวหนังสือ ปัด!/สวนกลับ!
 * v1.4: คัตอินเมื่อ Parry สำเร็จ 2 แบบ — ปัดได้ (แถบทอง "ปัด!") / สวนกลับ (แถบแดง "สวนกลับ!")
 *       ภาพตัวละครพุ่งเข้าแถบเฉียง + เส้นความเร็ว การต่อสู้หยุดระหว่างคัตอิน (~0.6–0.8 วิ)
 * v1.3: มือถือ/แท็บเล็ตใช้ภาพ ImageTouch (ค่าเริ่ม Parry_Touch = "แตะจอ") แทน Parry_Enter อัตโนมัติ
 *       วิธีกดบนมือถือ: แตะจอตรงไหนก็ได้ หรือปุ่ม A ของ LR_TouchPad
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Parry");
    const IMG = (Utils.isMobileDevice() && P.ImageTouch) ? P.ImageTouch : (P.Image || "Parry_Enter"); // v1.3 มือถือใช้ภาพ "แตะจอ"
    const IMPACT = Number(P.Impact || 26), GOOD = Number(P.Good || 7), PERFECT = Number(P.Perfect || 2);
    const TP = Number(P.TpGain || 10), TP_PERFECT = Number(P.PerfectTpGain || 20), SW = Number(P.DisableSwitch || 0);

    const CUTIN = String(P.CutIn || "true") !== "false";
    const HUMAN_SW = Number(P.HumanSwitch || 0);
    const BUSTS = {};
    String(P.CutInBusts === undefined ? "1=Bust_anim_Khankhak_Frog,11=Bust_anim_Khankhak_Frog,3=Bust_anim_Kampang,4=Bust_anim_Boonma" : P.CutInBusts)
        .split(",").forEach(t => { const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v) BUSTS[Number(k)] = v; });
    let cutinBusy = 0;
    const STYLE = String(P.CutInStyle || "fes");
    const CUT_ON = String(P.CutInOn || "counter");
    const FES = $plugins.find(p => p.name === "FesStyleCutin" && p.status);
    const FP = FES ? FES.parameters : {};
    const FES_PIC = Number(FP.pictureId || 1), FES_ANIM = Number(FP.animationId || 0);
    const FES_SET = (() => { try { return JSON.parse(FP.portraitSettings || "{}"); } catch (e) { return {}; } })();
    const FES_OX = Number(FES_SET.offsetX || -48), FES_OY = Number(FES_SET.offsetY || 174), FES_SLIDE = Number(FES_SET.slideDuration || 8);
    const FES_SE = (() => { try { const o = JSON.parse(FP.se || "null"); if (o) { o.volume = +o.volume; o.pitch = +o.pitch; o.pan = +o.pan; } return o; } catch (e) { return null; } })();
    let qte = null;   // { subject, target, t, res, pending }
    // v1.7 อนิเมชันสวนกลับ (เล่นบนศัตรูหลังคัตอินจบ)
    const CA_RAW = String(P.CounterAnim === undefined ? "1=7,11=7,3=11" : P.CounterAnim).trim();
    const C_DELAY = Math.max(1, Number(P.CounterDelay || 15));   // v2.1
    const SYNC = String(P.AnimSync) !== "false", LEAD = Math.max(10, Number(P.Lead || 26)), PARTIAL = Number(P.PartialReduce === undefined ? 10 : P.PartialReduce) / 100;   // v2.2
    const CA = {}; CA_RAW.split(",").forEach(t => { const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v && !isNaN(Number(k))) CA[Number(k)] = Number(v); });
    const counterAnimOf = actor => {
        if (/^none$/i.test(CA_RAW)) return 0;
        if (CA[actor.actorId()]) return CA[actor.actorId()];
        return actor.attackAnimationId1 ? (actor.attackAnimationId1() || 1) : 1;
    };
    // v1.8 ภาพคัตอินเฉพาะตอนสวนกลับ
    const CP_RAW = String(P.CounterPortraits === undefined ? "1=Cutin_Khankhak_Counter,3=Cutin_Kampang_Counter:0:-90,4=Cutin_Boonma_Counter,9=Cutin_HerbDoctor_Counter" : P.CounterPortraits).trim();
    const CP = {}; CP_RAW.split(",").forEach(t => { const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v && !isNaN(Number(k))) { const [n, ox, oy] = v.split(":").map(x => x.trim()); CP[Number(k)] = { name: n, ox: Number(ox || 0), oy: Number(oy || 0) }; } });
    // v1.8 โอกาสสวนกลับ + ช่วงกดเป๊ะ จาก Note (สกิล Passive / ตัวละคร / อาชีพ / อุปกรณ์ / สถานะ)
    const COUNTER_CHANCE = Number(P.CounterChance === undefined ? 40 : P.CounterChance);
    const noteSum = (actor, re) => {
        if (!actor || !actor.isActor || !actor.isActor()) return 0;
        const objs = actor.traitObjects().concat(actor.skills ? actor.skills() : []);
        let n = 0; for (const o of objs) { const m = o && o.note && o.note.match(re); if (m) n += Number(m[1]); }
        return n;
    };
    const counterChance = actor => Math.max(0, Math.min(100, COUNTER_CHANCE + noteSum(actor, /<Counter Chance:\s*([+-]?\d+)\s*%?\s*>/i)));
    const perfectWin = actor => Math.max(0, PERFECT + noteSum(actor, /<Counter Window:\s*([+-]?\d+)\s*>/i));
    // v1.9 สวนกลับแบบฮีล
    const CH = {}; String(P.CounterHeal === undefined ? "9=52:33" : P.CounterHeal).split(",").forEach(t => { const m = t.match(/^\s*(\d+)\s*=\s*(\d+)\s*(?::\s*(\d+(?:\.\d+)?))?\s*$/); if (m) CH[Number(m[1])] = { skillId: Number(m[2]), rate: m[3] === undefined ? 33 : Number(m[3]) }; });
    const counterHealOf = actor => {
        if (!actor || !actor.isActor || !actor.isActor()) return null;
        const objs = actor.traitObjects().concat(actor.skills ? actor.skills() : []);
        for (const o of objs) { const m = o && o.note && o.note.match(/<Counter Heal:\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?)\s*%?)?\s*>/i); if (m) return { skillId: Number(m[1]), rate: m[2] === undefined ? 33 : Number(m[2]) }; }
        return CH[actor.actorId()] || null;
    };
    const counterHealPlan = (healer, ch) => {
        const skill = $dataSkills[ch.skillId]; if (!skill) return null;
        const mem = $gameParty.aliveMembers(); if (!mem.length) return null;
        const target = mem.reduce((a, b) => (b.hpRate() < a.hpRate() ? b : a));
        const act = new Game_Action(healer); act.setSkill(ch.skillId);
        let v = 0; try { v = -act.makeDamageValue(target, false); } catch (e) { v = 0; }
        const amount = Math.max(1, Math.round(Math.max(0, v) * ch.rate / 100));
        return { healer, target, amount, anim: skill.animationId > 0 ? skill.animationId : 0 };
    };
    // v2.0 สวนกลับแล้วบัพ
    const PNAME = ["HP สูงสุด", "MP สูงสุด", "พลังโจมตี", "พลังป้องกัน", "พลังเวท", "ป้องกันเวท", "ความเร็ว", "โชค"];
    const CB = {}; String(P.CounterBuff === undefined ? "10=party:3:3:332" : P.CounterBuff).split(",").forEach(t => {
        const m = t.match(/^\s*(\d+)\s*=\s*(party|self)\s*:\s*(\d+)\s*(?::\s*(\d+))?\s*(?::\s*(\d+))?\s*$/i);
        if (m) CB[Number(m[1])] = { scope: m[2].toLowerCase(), param: Number(m[3]), turns: Number(m[4] || 3), anim: Number(m[5] || 0) };
    });
    const counterBuffOf = actor => {
        if (!actor || !actor.isActor || !actor.isActor()) return null;
        const objs = actor.traitObjects().concat(actor.skills ? actor.skills() : []);
        for (const o of objs) { const m = o && o.note && o.note.match(/<Counter Buff:\s*(party|self)\s*,\s*(\d+)\s*(?:,\s*(\d+))?\s*>/i); if (m) return { scope: m[1].toLowerCase(), param: Number(m[2]), turns: Number(m[3] || 3), anim: (CB[actor.actorId()] || {}).anim || 0 }; }
        return CB[actor.actorId()] || null;
    };
    const applyCounterBuff = (actor, cb) => {
        const list = cb.scope === "party" ? $gameParty.aliveMembers() : [actor];
        for (const b of list) {
            b.result().clear(); b.addBuff(cb.param, cb.turns); b.startDamagePopup();
            if (b.refresh) b.refresh();
        }
        if (cb.anim && $dataAnimations[cb.anim]) $gameTemp.requestAnimation(list, cb.anim);
        if (BattleManager._logWindow) BattleManager._logWindow.addText(actor.name() + " ตั้งโล่! " + (cb.scope === "party" ? "ทั้งทีม" : "") + PNAME[cb.param] + "เพิ่มขึ้น");
    };
    window.LR_Parry = { counterChance, perfectWin, counterHealOf, counterHealPlan, counterBuffOf, applyCounterBuff };
    let pendingBuff = null;   // v2.0 { actor, cb, wait }
    let pendingAnim = null;   // { target, id, wait }
    let pendingHeal = null;   // v1.9 { target, amount, anim, wait }

    const noParry = obj => obj && obj.note && /<No Parry>/i.test(obj.note);
    const eligible = (subject, action, targets) => {
        if (SW && $gameSwitches.value(SW)) return null;
        if (!subject || !subject.isEnemy() || !action || !targets || targets.length !== 1) return null;
        const t = targets[0];
        if (!t || !t.isActor() || !t.isAlive() || !t.canMove()) return null;
        if (!action.isPhysical() || !action.isForOne()) return null;
        if (noParry(action.item()) || noParry(subject.enemy())) return null;
        return t;
    };
    const pressed = () => Input.isTriggered("ok") || TouchInput.isTriggered();
    const anyKey = () => pressed() || Input.isTriggered("cancel");

    // ---------------------------------------------------------------
    // v2.2 Parry ตามจังหวะอนิเมชัน
    let partialRate = 1;
    const animIdOf = (subject, action) => {
        const item = action.item(); let id = item ? item.animationId : 0;
        if (id < 0) { try { id = subject.attackAnimationId1 ? subject.attackAnimationId1() : 0; } catch (e) { id = 0; } }
        return id || 0;
    };
    const setupBeats = (q, action) => {
        const item = action.item(), id = animIdOf(q.subject, action), anim = id > 0 ? $dataAnimations[id] : null;
        if (!anim || anim.effectName === undefined) return;   // ไม่มีอนิเมชัน / แบบ MV → แบบเดิม
        const m = /<Parry Beats:\s*([^>]+)>/i.exec((item && item.note) || "");
        let beats = [], debug = false;
        if (m && /debug/i.test(m[1])) debug = true;
        else if (m) beats = m[1].split(",").map(x => Number(x.trim())).filter(x => x >= 0).sort((a, b) => a - b);
        if (!beats.length) {
            const fl = (anim.flashTimings || []).map(x => x.frame), so = (anim.soundTimings || []).map(x => x.frame);
            // v2.3 ค่าเริ่ม = จังหวะที่ท่า "โดน" ครั้งแรก (แฟลชแรกบนเป้า) ไม่ใช่แฟลชสุดท้าย — กันรู้สึกต้องกดช้า
            const tf = (anim.flashTimings || []).filter(x => x.frame > 0).map(x => x.frame);
            const sf = so.filter(f => f > 2);
            beats = [tf.length ? Math.min(...tf) : sf.length ? Math.min(...sf) : (fl.length ? Math.min(...fl) : 0)];
        }
        q.beat = { animId: id, beats, hits: [], idx: 0, spr: null, done: false, debug, born: 0 };
    };
    // เฟรมปัจจุบันของอนิเมชัน (ช่วงรอ delay = ติดลบ)
    const beatClock = b => { const s = b.spr; return !s ? -999 : s._started ? s._frameIndex : -(s._delay || 0); };
    // จับตอนอนิเมชันเริ่มที่ตัวละคร (ผูกที่ Sprite_Animation.setup — VisuMZ แทนที่ createAnimationSprite ของฉากต่อสู้)
    const _saSetup = Sprite_Animation.prototype.setup;
    Sprite_Animation.prototype.setup = function(targets, animation, mirror, delay, previous) {
        _saSetup.call(this, targets, animation, mirror, delay, previous);
        const b = qte && !qte.used && qte.beat;
        if (!b || b.spr || !animation || animation.id !== b.animId) return;
        const objs = this.targetObjects || [], tsp = targets || [];
        if (!objs.includes(qte.target) && !tsp.some(s => s && s._battler === qte.target)) return;
        b.spr = this;
        const need = LEAD - b.beats[0];
        if (need > 0) this._delay = (this._delay || 0) + need;   // ท่าโดนเร็ว: รอให้วงหดก่อน
        qte.started = true;
        const sc = SceneManager._scene; if (sc && sc._lrParry) sc._lrParry.begin(qte.target);
    };
    const updateBeats = scene => {
        const b = qte.beat, clk = beatClock(b), spr = scene._lrParry;
        if (b.debug) {
            if (pressed()) { console.log("[LR_Parry] อนิเมชัน " + b.animId + " เฟรม " + clk); Input.clear(); TouchInput.clear(); }
            if (!b.spr.isPlaying() || b.spr._frameIndex > 600) { b.done = true; b.hits = b.beats.map(() => "fail"); }
            if (b.done && qte.pending) resolve(BattleManager);
            return;
        }
        if (!b.done) {
            const nb = b.beats[b.idx];
            if (pressed()) {
                Input.clear(); TouchInput.clear();
                const d = clk - nb;
                let r = Math.abs(d) <= perfectWin(qte.target) ? "perfect" : Math.abs(d) <= GOOD ? "good" : "fail";
                b.hits[b.idx] = r; b.idx++;
                if (spr) spr.beatMark(r);
                AudioManager.playSe(r === "fail" ? { name: "Buzzer1", volume: 55, pitch: 130, pan: 0 } : { name: "Parry", volume: 80, pitch: r === "perfect" ? 130 : 110, pan: 0 });
            } else if (clk > nb + GOOD || !b.spr.isPlaying()) { b.hits[b.idx] = "fail"; b.idx++; if (spr) spr.beatMark("fail"); }
            if (b.idx >= b.beats.length) {
                b.done = true;
                const all = res => b.hits.every(h => res.includes(h));
                qte.res = all(["perfect"]) ? "perfect" : all(["perfect", "good"]) ? "good" : "fail";
                if (qte.res === "perfect" && Math.random() * 100 >= counterChance(qte.target)) qte.res = "good";   // ลุ้นโอกาสสวน
            }
        }
        if (b.done && qte.pending) resolve(BattleManager);
    };
    LR_Parry._test = { get qte() { return qte; }, set qte(v) { qte = v; }, setupBeats };   // สำหรับทดสอบ
    const _mdvP = Game_Action.prototype.makeDamageValue;
    Game_Action.prototype.makeDamageValue = function(target, critical) {
        const v = _mdvP.call(this, target, critical);
        return partialRate < 1 ? Math.round(v * partialRate) : v;
    };

    const _start = BattleManager.startAction;
    BattleManager.startAction = function() {
        _start.call(this);
        qte = null;
        const t = eligible(this._subject, this._action, this._targets);
        if (t) {
            qte = { subject: this._subject, target: t, t: 0, res: null, pending: false, started: false };
            if (SYNC) setupBeats(qte, this._action);   // v2.2
        }
    };

    const _invoke = BattleManager.invokeAction;
    BattleManager.invokeAction = function(subject, target) {
        if (qte && qte.target === target && qte.subject === subject && !qte.used && qte.beat) {   // v2.2 ตามอนิเมชัน
            const b = qte.beat;
            if (!b.spr) qte.beat = null;   // อนิเมชันไม่ขึ้นที่ตัวละคร → ใช้แบบเดิม
            else if (!b.done) { qte.pending = true; return; }   // ยังมีจังหวะค้าง → รอ
            else return resolve(this);
        }
        if (qte && qte.target === target && qte.subject === subject && !qte.used) {
            // จังหวะก่อนโดนตี: หยุดการต่อสู้ชั่วครู่ วงแหวนหดเข้าหาปุ่ม
            if (!qte.started) {
                qte.started = true; qte.pending = true; qte.t = 0;
                const sc = SceneManager._scene;
                if (sc && sc._lrParry) sc._lrParry.begin(target);
                return;
            }
            if (qte.res === null) { qte.pending = true; return; }
            return resolve(this);
        }
        _invoke.call(this, subject, target);
    };

    const resolve = bm => {
        const q = qte; if (!q || q.used) return;
        q.used = true; q.pending = false;
        const sc = SceneManager._scene, spr = sc && sc._lrParry;
        if (q.res === "good" || q.res === "perfect") {
            const r = q.target.result(); r.clear(); r.used = true;
            AudioManager.playSe({ name: "Parry", volume: 95, pitch: q.res === "perfect" ? 125 : 105, pan: 0 });
            $gameScreen.startFlash([255, 255, 255, q.res === "perfect" ? 160 : 90], 8);
            q.target.gainSilentTp(q.res === "perfect" ? TP_PERFECT : TP);
            $gameSystem._lrParryStats = ($gameSystem._lrParryStats || 0) + 1;
            if (spr) spr.success(q.res === "perfect");
            if (CUTIN && sc && sc._lrCutin && (q.res === "perfect" || CUT_ON === "both")) { sc._lrCutin.play(q.target, q.res === "perfect", q.subject); cutinBusy = sc._lrCutin.duration(); }
            const chv = q.res === "perfect" ? counterHealOf(q.target) : null;
            if (chv) {   // v1.9 สวนกลับแบบฮีล
                const pl = counterHealPlan(q.target, chv);
                if (pl) pendingHeal = Object.assign(pl, { wait: Math.max(1, cutinBusy || 1) });
            } else if (q.res === "perfect" && q.subject.isAlive()) {
                const aid = counterAnimOf(q.target);
                if (aid > 0 && $dataAnimations[aid]) pendingAnim = { target: q.subject, id: aid, wait: cutinBusy > 0 ? Math.min(C_DELAY, cutinBusy) : 1 };   // v2.1
                bm.invokeCounterAttack(q.subject, q.target);
            }
            const cbv = q.res === "perfect" ? counterBuffOf(q.target) : null;   // v2.0
            if (cbv) pendingBuff = { actor: q.target, cb: cbv, wait: Math.max(1, cutinBusy || 1) + 20 };
        } else {
            if (spr) spr.fail();
            const ok = q.beat ? q.beat.hits.filter(x => x === "good" || x === "perfect").length : 0;   // v2.2 กดทันบางจังหวะ = ลดดาเมจ
            partialRate = ok > 0 && PARTIAL > 0 ? Math.max(0, 1 - PARTIAL * ok) : 1;
            try { _invoke.call(bm, q.subject, q.target); } finally { partialRate = 1; }
        }
    };

    const _endAction = BattleManager.endAction;
    BattleManager.endAction = function() {
        if (qte && !qte.used) { const sc = SceneManager._scene; if (sc && sc._lrParry) sc._lrParry.fail(); }
        qte = null;
        _endAction.call(this);
    };

    const _bmBusy = BattleManager.isBusy;
    BattleManager.isBusy = function() { return _bmBusy.call(this) || !!(qte && qte.pending) || cutinBusy > 0; };
    const _logBusy = Window_BattleLog.prototype.isBusy;
    Window_BattleLog.prototype.isBusy = function() { return _logBusy.call(this) || !!(qte && qte.pending) || cutinBusy > 0; };

    // ---------------------------------------------------------------
    class Sprite_LRParry extends Sprite {
        constructor() {
            super();
            this._btn = new Sprite(ImageManager.loadSystem(IMG));
            this._btn.anchor.set(0.5, 0.68);   // ตัวปุ่มอยู่ล่างช่อง (ข้างบนเป็นคำว่า PUSH)
            // v1.2: กรอบมนรอบปุ่ม Enter (ปุ่มกว้าง) แทนวงกลม
            const ring = (w, h, lw, col) => {
                const b = new Bitmap(w + lw * 2 + 4, h + lw * 2 + 4), c = b.context, r = h / 2;
                const x = lw + 2, y = lw + 2;
                c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
                c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
                c.lineTo(x + r, y + h); c.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.stroke();
                b.baseTexture.update(); const s = new Sprite(b); s.anchor.set(0.5, 0.5); return s;
            };
            this._target = ring(160, 58, 3, "rgba(255,255,255,0.55)");
            this._ring = ring(160, 58, 5, "rgba(255,214,90,1)"); this._ring.blendMode = 1;
            this.addChild(this._target); this.addChild(this._ring); this.addChild(this._btn);
            const tb = new Bitmap(320, 60);
            this._text = new Sprite(tb); this._text.anchor.set(0.5, 0.5); this.addChild(this._text);
            this.visible = false; this._mode = "";
        }
        frame(i) { const b = this._btn.bitmap; if (b.isReady()) { const w = b.width / 4; this._btn.setFrame(i * w, 0, w, b.height); } }
        place(actor) {
            const sc = SceneManager._scene, sw = sc && sc._statusWindow;
            let x = Graphics.boxWidth / 2, y = Graphics.boxHeight * 0.55;
            if (sw && sw.visible && sw.itemRect) {
                const r = sw.itemRect(actor.index());
                x = sw.x + sw.padding + r.x + r.width / 2 - (sw.origin ? sw.origin.x : 0);
                y = sw.y - 46;
            }
            this.x = x + (Graphics.width - Graphics.boxWidth) / 2;
            this.y = Math.max(80, y + (Graphics.height - Graphics.boxHeight) / 2);
        }
        begin(actor) {
            this._hold = 0; this._dotKey = ""; if (this._dots) this._dots.visible = false;
            this.place(actor); this.visible = true; this.opacity = 255; this._mode = "run"; this._t = 0;
            this._ring.visible = this._target.visible = this._btn.visible = true; this._text.visible = false;
            this.frame(0);
        }
        say(text, col, big) {
            const b = this._text.bitmap; b.clear();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = big ? 40 : 32; b.outlineWidth = 6; b.outlineColor = "rgba(30,10,0,0.9)";
            b.textColor = col; b.drawText(text, 0, 0, 320, 60, "center");
            this._text.visible = true; this._text.y = -52; this._text.scale.set(1.6); this._text.opacity = 255;
        }
        success(perfect) {
            this._mode = "ok"; this._t = 0; this.frame(3); this._ring.visible = false;
            this.say(perfect ? "PERFECT!" : "PARRY!", perfect ? "#ff9a3c" : "#ffe27a", perfect);
        }
        fail() { if (this._mode === "run") { this._mode = "out"; this._t = 0; this.frame(2); } }
        // v2.2 จุดนับจังหวะใต้ปุ่ม (●ทัน ●เป๊ะ ✕พลาด ○ยัง)
        drawDots(b) {
            if (!this._dots) { this._dots = new Sprite(new Bitmap(240, 28)); this._dots.anchor.set(0.5, 0.5); this._dots.y = 44; this.addChild(this._dots); this._dotKey = ""; }
            const n = b.beats.length; this._dots.visible = n > 1;
            if (n <= 1) return;
            const key = b.hits.join(",") + "|" + n;
            if (key === this._dotKey) return; this._dotKey = key;
            const bm = this._dots.bitmap, c = bm.context; bm.clear();
            const gap = 22, x0 = 120 - (n - 1) * gap / 2;
            for (let i = 0; i < n; i++) {
                const h = b.hits[i], x = x0 + i * gap, y = 14;
                c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2);
                c.fillStyle = h === "perfect" ? "#ff9a3c" : h === "good" ? "#ffe27a" : h ? "#5a6470" : "rgba(255,255,255,0.18)";
                c.fill(); c.lineWidth = 2; c.strokeStyle = "rgba(0,0,0,0.75)"; c.stroke();
            }
            bm.baseTexture.update();
        }
        beatMark(r) {   // v2.2 ผลแต่ละจังหวะ
            this.frame(r === "fail" ? 2 : 3); this._hold = 8;
            if (r !== "fail") this.say(r === "perfect" ? "เป๊ะ!" : "ทัน!", r === "perfect" ? "#ff9a3c" : "#ffe27a", false);
        }
        update() {
            super.update();
            if (!this.visible) return;
            const t = ++this._t;
            if (this._mode === "run" && qte && qte.beat) {   // v2.2
                const b = qte.beat, nb = b.beats[b.idx];
                if (nb !== undefined) {
                    const remain = nb - beatClock(b), k = 1 - Math.max(0, Math.min(1, remain / LEAD));
                    this._ring.visible = true; this._ring.scale.set(1 + 1.6 * (1 - k)); this._ring.opacity = 120 + 135 * k;
                    const inWin = Math.abs(remain) <= GOOD;
                    if (!this._hold) this.frame(inWin ? 1 : 0);
                    this._btn.scale.set(1 + (inWin ? 0.10 : 0.05) * (0.5 + 0.5 * Math.sin(t * (inWin ? 0.9 : 0.35))));
                } else this._ring.visible = false;
                if (this._hold > 0 && --this._hold === 0) this.frame(0);
                if (this._text.visible) { this._text.scale.set(Math.max(1, this._text.scale.x - 0.08)); this._text.opacity -= 9; }
                this.drawDots(b);
            } else if (this._mode === "run" && qte) {
                const k = Math.min(1, qte.t / IMPACT);
                this._ring.scale.set(1 + 1.6 * (1 - k));
                this._ring.opacity = 120 + 135 * k;
                // v1.2: ขยายเข้า-ออก + เรืองแสงเมื่ออยู่ในจังหวะที่กดได้
                const inWin = Math.abs(qte.t - IMPACT) <= GOOD;
                this.frame(inWin ? 1 : 0);
                const pulse = inWin ? 0.10 : 0.05;
                this._btn.scale.set(1 + pulse * (0.5 + 0.5 * Math.sin(t * (inWin ? 0.9 : 0.35))));
            }
            if (this._mode === "ok") {
                this._text.scale.set(Math.max(1, this._text.scale.x - 0.06)); this._text.y -= 0.6;
                this._btn.scale.set(1 + Math.max(0, 0.3 - t * 0.02));
                if (t > 50) this.opacity -= 16;
                if (this.opacity <= 0) this.visible = false;
            }
            if (this._mode === "out") { this.opacity -= 24; if (this.opacity <= 0) this.visible = false; }
        }
    }

    const _createAll = Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function() {
        _createAll.call(this);
        this._lrParry = new Sprite_LRParry();
        this.addChild(this._lrParry);
    };
    const _update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        if (pendingAnim && --pendingAnim.wait <= 0) {
            const pa = pendingAnim; pendingAnim = null;
            $gameTemp.requestAnimation([pa.target], pa.id);
        }
        if (pendingBuff && --pendingBuff.wait <= 0) {   // v2.0
            const pb = pendingBuff; pendingBuff = null;
            if (pb.actor.isAlive()) applyCounterBuff(pb.actor, pb.cb);
        }
        if (pendingHeal && --pendingHeal.wait <= 0) {   // v1.9
            const ph = pendingHeal; pendingHeal = null;
            if (ph.target.isAlive()) {
                if (ph.anim && $dataAnimations[ph.anim]) $gameTemp.requestAnimation([ph.target], ph.anim);
                ph.target.result().clear(); ph.target.gainHp(ph.amount); ph.target.startDamagePopup();
                if (BattleManager._logWindow) BattleManager._logWindow.addText(ph.healer.name() + " ใช้สมุนไพรฟื้นฟู " + ph.target.name() + " " + ph.amount);
            }
        }
        if (qte && !qte.used && qte.beat && qte.beat.spr) updateBeats(this);   // v2.2
        if (qte && !qte.used && qte.started && !qte.beat) {
            qte.t++;
            if (qte.res === null) {
                if (pressed()) {
                    const d = Math.abs(qte.t - IMPACT);
                    qte.res = d <= perfectWin(qte.target) ? "perfect" : d <= GOOD ? "good" : "fail";
                    if (qte.res === "perfect" && Math.random() * 100 >= counterChance(qte.target)) qte.res = "good";   // v1.8 ลุ้นโอกาสสวน
                    Input.clear(); TouchInput.clear();
                    if (qte.res !== "fail" && this._lrParry) this._lrParry.frame(3);
                } else if (qte.t > IMPACT + GOOD) qte.res = "fail";
            }
            // ตัดสินผล: สำเร็จ = ทันที / พลาด = ตอนวงปิด
            if (qte.pending && qte.res !== null && (qte.res !== "fail" || qte.t >= IMPACT)) resolve(BattleManager);
        }
        // v1.1: ระหว่างศัตรูตีที่ปัดได้ ปุ่ม Z/X ทั้งหมดเป็นของ QTE
        // (กันกดเร็ว/กดซ้ำ ไปโดนหน้าต่างคำสั่ง ATB ที่เปิดค้าง -> เผลอหนี/เลือกคำสั่ง)
        if (qte && anyKey()) { Input.clear(); TouchInput.clear(); }
        _update.call(this);
    };

    // ---------------------------------------------------------------
    // v1.4 คัตอิน
    class Sprite_LRCutin extends Sprite {
        constructor() {
            super();
            const W = Graphics.width, H = Graphics.height;
            this._dim = new Sprite(new Bitmap(W, H)); this._dim.bitmap.fillAll("rgba(0,0,0,1)"); this.addChild(this._dim);
            this._band = new Sprite(); this._band.x = W / 2; this._band.y = H / 2; this._band.rotation = -0.12; this.addChild(this._band);
            this._bg = new Sprite(); this._bg.anchor.set(0.5, 0.5); this._band.addChild(this._bg);
            this._lines = new TilingSprite(this.linesBitmap()); this._lines.move(-W, -120, W * 2, 240); this._lines.blendMode = 1; this._band.addChild(this._lines);
            this._bust = new Sprite(); this._bust.anchor.set(0.5, 0.62); this._band.addChild(this._bust);
            this._lrMask = new PIXI.Graphics(); this._band.addChild(this._lrMask); this._bust.mask = this._lrMask;
            this._edge = new Sprite(); this._edge.anchor.set(0.5, 0.5); this._band.addChild(this._edge);
            this._text = new Sprite(new Bitmap(560, 120)); this._text.anchor.set(0.5, 0.5); this._band.addChild(this._text);
            this._sub = new Sprite(new Bitmap(400, 40)); this._sub.anchor.set(0.5, 0.5); this._band.addChild(this._sub);
            this.visible = false; this._t = 0; this._dur = 0;
        }
        linesBitmap() {
            const b = new Bitmap(512, 240), c = b.context;
            for (let i = 0; i < 46; i++) {
                const y = Math.random() * 240, w = 60 + Math.random() * 260, x = Math.random() * 512, a = 0.08 + Math.random() * 0.22;
                c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, w, 1 + Math.random() * 2);
            }
            b.baseTexture.update(); return b;
        }
        duration() { return this._dur; }
        bandBitmap(perfect, hh) {
            const W = Graphics.width * 2, b = new Bitmap(W, hh * 2), c = b.context;
            const g = c.createLinearGradient(0, 0, W, 0);
            if (perfect) { g.addColorStop(0, "rgba(90,8,0,0.96)"); g.addColorStop(0.5, "rgba(200,40,10,0.96)"); g.addColorStop(1, "rgba(90,8,0,0.96)"); }
            else { g.addColorStop(0, "rgba(20,14,40,0.95)"); g.addColorStop(0.5, "rgba(70,50,20,0.95)"); g.addColorStop(1, "rgba(20,14,40,0.95)"); }
            c.fillStyle = g; c.fillRect(0, 0, W, hh * 2);
            b.baseTexture.update(); return b;
        }
        edgeBitmap(perfect, hh) {
            const W = Graphics.width * 2, b = new Bitmap(W, hh * 2 + 12), c = b.context;
            c.fillStyle = perfect ? "rgba(255,170,60,1)" : "rgba(255,220,110,1)";
            c.fillRect(0, 0, W, 5); c.fillRect(0, hh * 2 + 7, W, 5);
            b.baseTexture.update(); return b;
        }
        bustFor(actor) {
            let name = BUSTS[actor.actorId()];
            if (name && HUMAN_SW && $gameSwitches.value(HUMAN_SW)) name = name.replace("_Frog", "_Human");
            if (name) return { bmp: ImageManager.loadPicture(name), sheet: true };
            return { bmp: ImageManager.loadFace(actor.faceName()), face: actor.faceIndex() };
        }
        fesPortrait(actor, perfect) {
            const d = actor.cutinPortrait ? actor.cutinPortrait() : null;
            const human = HUMAN_SW && $gameSwitches.value(HUMAN_SW);
            if (perfect && CP[actor.actorId()] && !human) {
                const c = CP[actor.actorId()]; return { name: c.name, x: ((d && d.x) || 0) + FES_OX + c.ox, y: ((d && d.y) || 0) + FES_OY + c.oy };
            }
            if (d && d.filename) {
                let f = d.filename;
                if (HUMAN_SW && $gameSwitches.value(HUMAN_SW)) f = f.replace("_Frog", "_Human");
                return { name: f, x: (d.x || 0) + FES_OX, y: (d.y || 0) + FES_OY };
            }
            return null;
        }
        playFes(actor, perfect, subject) {
            const sb = SceneManager._scene && SceneManager._scene._spriteset;
            const por = this.fesPortrait(actor, perfect);
            if (!sb || !sb._fesLetterbox || !por) return false;
            this._fesMode = true; this._perfect = perfect; this._t = 0; this._dur = perfect ? C_DELAY + FES_SLIDE : 44;   // v2.1 สวนกลับ: เลื่อนออกตอนอนิเมชันเริ่ม
            this.visible = true; this.opacity = 255;
            this._dim.visible = false; this._bg.visible = this._lines.visible = this._bust.visible = this._edge.visible = false;
            sb._fesLetterbox.box();
            if (FES_SE) AudioManager.playSe(FES_SE);
            const bmp = ImageManager.loadPicture(por.name);
            const w = bmp.isReady() ? bmp.width : 480;
            $gameScreen.showPicture(FES_PIC, por.name, 0, -w, por.y, 100, 100, 255, 0);
            $gameScreen.movePicture(FES_PIC, 0, por.x, por.y, 100, 100, 255, 0, FES_SLIDE, 2);
            this._fesPic = { y: por.y, w };
            const anim = $dataAnimations[FES_ANIM];
            if (anim && subject) sb.createAnimationSprite([subject], anim, false, 0);
            this.drawWords(perfect);
            this._band.scale.set(1, 1); this._band.rotation = 0;
            AudioManager.playSe({ name: perfect ? "Slash1" : "Parry", volume: 80, pitch: perfect ? 120 : 140, pan: 0 });
            return true;
        }
        drawWords(perfect) {
            const t = this._text.bitmap; t.clear(); t.fontFace = $gameSystem.mainFontFace(); t.fontSize = perfect ? 74 : 66; t.fontBold = true;
            t.outlineWidth = 10; t.outlineColor = "rgba(20,6,0,0.95)"; t.textColor = perfect ? "#ffb347" : "#ffe27a";
            t.drawText(perfect ? "สวนกลับ!" : "ปัด!", 0, 0, 560, 120, "center");
            const u = this._sub.bitmap; u.clear(); u.fontFace = $gameSystem.mainFontFace(); u.fontSize = 22; u.outlineWidth = 5; u.outlineColor = "rgba(0,0,0,0.8)";
            u.textColor = "#ffffff"; u.drawText(perfect ? "PERFECT COUNTER" : "PARRY", 0, 0, 400, 40, "center");
        }
        updateFes() {
            const t = ++this._t, D = this._dur, W = Graphics.width;
            if (cutinBusy > 0) cutinBusy--;
            const tk = Math.min(1, Math.max(0, (t - 4) / 6)), e = 1 - Math.pow(1 - tk, 3);
            this._text.x = W * 0.2; this._text.y = 118; this._text.scale.set(1 + (1 - e) * 1.4); this._text.opacity = 255 * tk * (t > D - 8 ? (D - t) / 8 : 1);
            this._sub.x = this._text.x; this._sub.y = 182; this._sub.opacity = this._text.opacity;
            if (t === 5) $gameScreen.startShake(this._perfect ? 6 : 3, 9, 8);
            if (t === D - FES_SLIDE) {
                const sb = SceneManager._scene && SceneManager._scene._spriteset;
                if (sb && sb._fesLetterbox) sb._fesLetterbox.unbox();
                if (this._fesPic) $gameScreen.movePicture(FES_PIC, 0, -this._fesPic.w, this._fesPic.y, 100, 100, 255, 0, FES_SLIDE, 2);
            }
            if (t >= D) {
                $gameScreen.erasePicture(FES_PIC);
                const sb = SceneManager._scene && SceneManager._scene._spriteset;
                if (sb && sb._animationSprites) { const sp = sb._animationSprites.find(s => s._animation && s._animation.id === FES_ANIM); if (sp) sb.removeAnimation(sp); }
                this.visible = false; this._fesMode = false; cutinBusy = 0;
                this._dim.visible = this._bg.visible = this._lines.visible = this._bust.visible = this._edge.visible = true;
            }
        }
        play(actor, perfect, subject) {
            if (STYLE === "fes" && this.playFes(actor, perfect, subject)) return;
            this._fesMode = false;
            const hh = 120;
            this._perfect = perfect; this._t = 0; this._dur = perfect ? C_DELAY + 9 : 40; this.visible = true; this.opacity = 255;   // v2.1
            this._bg.bitmap = this.bandBitmap(perfect, hh); this._edge.bitmap = this.edgeBitmap(perfect, hh);
            this._lrMask.clear(); this._lrMask.beginFill(0xffffff); this._lrMask.drawRect(-Graphics.width, -hh, Graphics.width * 2, hh * 2); this._lrMask.endFill();
            const b = this.bustFor(actor); this._bust.bitmap = b.bmp; this._bustInfo = b;
            const fit = () => {
                if (!b.bmp.isReady()) return false;
                if (b.sheet) { const fs = b.bmp.height / 2; this._bust.setFrame(0, 0, fs, fs); this._bust.scale.set((hh * 2.6) / fs); }
                else { const fw = ImageManager.faceWidth, fh = ImageManager.faceHeight; this._bust.setFrame((b.face % 4) * fw, Math.floor(b.face / 4) * fh, fw, fh); this._bust.scale.set((hh * 1.9) / fh); }
                return true;
            };
            this._fitted = fit(); this._fit = fit;
            const t = this._text.bitmap; t.clear(); t.fontFace = $gameSystem.mainFontFace(); t.fontSize = perfect ? 74 : 66; t.fontBold = true;
            t.outlineWidth = 10; t.outlineColor = "rgba(20,6,0,0.95)"; t.textColor = perfect ? "#ffb347" : "#ffe27a";
            t.drawText(perfect ? "สวนกลับ!" : "ปัด!", 0, 0, 560, 120, "center");
            const u = this._sub.bitmap; u.clear(); u.fontFace = $gameSystem.mainFontFace(); u.fontSize = 22; u.outlineWidth = 5; u.outlineColor = "rgba(0,0,0,0.8)";
            u.textColor = "#ffffff"; u.drawText(perfect ? "PERFECT COUNTER" : "PARRY", 0, 0, 400, 40, "center");
            this._side = perfect ? 1 : -1;   // ปัด: ภาพมาจากซ้าย / สวน: มาจากขวา
            AudioManager.playSe({ name: perfect ? "Slash1" : "Parry", volume: 85, pitch: perfect ? 120 : 140, pan: 0 });
        }
        update() {
            super.update();
            if (!this.visible) return;
            if (this._fesMode) { this.updateFes(); return; }
            if (!this._fitted) this._fitted = this._fit();
            const t = ++this._t, D = this._dur, W = Graphics.width;
            if (cutinBusy > 0) cutinBusy--;
            const inK = Math.min(1, t / 7), outK = Math.max(0, (t - (D - 9)) / 9);
            const ease = k => 1 - Math.pow(1 - k, 3);
            this._dim.opacity = 120 * inK * (1 - outK);
            this._band.scale.set(1, Math.max(0.001, ease(inK) * (1 - outK)));
            this._lines.origin.x += this._side * -38;
            // ภาพตัวละคร: พุ่งเข้าเร็ว แล้วไหลช้า
            const s = this._side, bx0 = s * (W * 0.75), bx1 = s * (W * 0.22);
            const k = ease(Math.min(1, t / 10));
            this._bust.x = bx0 + (bx1 - bx0) * k - s * t * 0.8;
            this._bust.y = 30;
            // ตัวหนังสือ: ซูมกระแทก
            const tk = Math.min(1, Math.max(0, (t - 4) / 6));
            this._text.x = -s * W * 0.18; this._text.y = -10;
            this._text.scale.set(1 + (1 - ease(tk)) * 1.4); this._text.opacity = 255 * tk;
            this._sub.x = this._text.x; this._sub.y = 52; this._sub.opacity = 255 * tk;
            if (t === 5) $gameScreen.startShake(this._perfect ? 6 : 3, 9, 8);
            if (t >= D) { this.visible = false; cutinBusy = 0; }
        }
    }
    const _createAll2 = Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function() {
        _createAll2.call(this);
        this._lrCutin = new Sprite_LRCutin();
        Object.values(CP).forEach(c => ImageManager.loadPicture(c.name));   // v1.8 โหลดภาพสวนกลับไว้ก่อน (ให้รู้ความกว้างตอนเลื่อนเข้า)
        this.addChild(this._lrCutin);
        cutinBusy = 0;
    };
    // v1.6.1 แก้ Letterbox ของ FesStyleCutin: แถบถูกวาดจากกลางจอไปขวาล่าง (เห็นเป็นกล่องดำทับศัตรู)
    const _cul = Spriteset_Battle.prototype.createUpperLayer;
    Spriteset_Battle.prototype.createUpperLayer = function() {
        _cul.call(this);
        const L = this._fesLetterbox, b = L && L._bars;
        if (!b) return;
        b.anchor.set(0, 0);
        // ชั้นบนถูกกล้อง/การสั่นของฉากเลื่อนไป → ยึดแถบกับขอบจอทุกเฟรม
        const _u = L.update;
        L.update = function() {
            _u.apply(this, arguments);
            if (!this.visible || !this.parent) return;
            this.parent.updateTransform && this.updateTransform();
            const p = this.toLocal(new Point(0, 0));
            const wt = this.worldTransform, sx = Math.hypot(wt.a, wt.b) || 1, sy = Math.hypot(wt.c, wt.d) || 1;
            b.x = p.x; b.y = p.y; b.scale.set(1 / sx, 1 / sy);
        };
    };
})();
