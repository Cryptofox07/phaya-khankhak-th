/*:
 * @target MZ
 * @plugindesc v1.9.1 เกมการ์ดแบบ Triple Triad (กระดาน 3x3 การ์ด 5 ใบ) + สะสมการ์ดจากมอนสเตอร์ + อัลบั้ม
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param ScoreOrb
 * @text คะแนนในลูกแก้ว (v1.8.1)
 * @desc true = วงกลมล่างเป็นลูกแก้วมีคะแนนตรงกลาง (ไม่มีตัวการ์ตูน) ; false = แบบเดิม
 * @type boolean
 * @default true
 *
 * @param OrbImages
 * @text ภาพลูกแก้ว (ฝั่งเรา,คู่ต่อสู้)
 * @desc img/pictures
 * @default Cards/TT_Orb_Blue,Cards/TT_Orb_Red
 *
 * @param Cards
 * @text ค่าการ์ด (enemyId=บน,ขวา,ล่าง,ซ้าย:ระดับ)
 * @desc คั่นด้วย |  เลข 1-10 (10 แสดงเป็น A)  ระดับ 1-4 = กรอบทองแดง/เงิน/ทอง/ทองขาว  Note ศัตรู <TT Card: 4,3,2,5> <TT Tier: 2> ใช้แทนได้
 * @default 7=4,3,2,5:1|8=2,5,4,3:1|9=3,6,5,2:2|10=6,4,7,3:3|6=9,7,8,10:4
 *
 * @param Art
 * @text ภาพการ์ดพิเศษ (enemyId=ภาพใน img/pictures)
 * @desc img/pictures (เต็มช่อง) หรือ enemies/ชื่อ (img/enemies ทั้งตัว)  ไม่ใส่ = ภาพศัตรูใน Database  Note <TT Art: ...> ใช้แทนได้
 * @default 6=Cards/TT_Art_TermiteKing|7=enemies/Termite_Soldier|8=enemies/Termite_Mud|9=enemies/Termite_Armored|10=enemies/LR_GoldBalloon
 *
 * @param ActorCards
 * @text การ์ดตัวละคร (v1.2) actorId=บน,ขวา,ล่าง,ซ้าย:ระดับ:ภาพ
 * @desc คั่นด้วย |  รหัสการ์ด = 1000+actorId  ได้การ์ดอัตโนมัติเมื่อตัวละครเข้าทีมครั้งแรก
 * @default 3=7,3,4,6:3:Cards/TT_Art_Kampang|4=4,6,6,5:3:Cards/TT_Art_Boonma|9=5,4,6,6:3:Cards/TT_Art_HerbDoctor|10=7,6,3,5:3:Cards/TT_Art_ShieldGuard
 *
 * @param ActorCardNames
 * @text ชื่อบนการ์ดตัวละคร (v1.2.2) actorId=ชื่อ
 * @desc คั่นด้วย |  ว่าง = ใช้ชื่อตัวละคร
 * @default 3=พรานสาว|4=หมอผี
 *
 * @param CardElements
 * @text ธาตุของการ์ด (v1.3) id=ธาตุ
 * @desc id การ์ด (enemyId หรือ 1000+actorId) = เลขธาตุใน Database (2 ไฟ 3 น้ำแข็ง 4 สายฟ้า 5 น้ำ 6 ดิน 7 ลม 8 แสง 9 มืด) หรือชื่อธาตุ ; Note ศัตรู <TT Element: ดิน> ก็ได้
 * @default 6=6|7=6|8=6|9=6|10=4|1003=7|1004=9|1009=8|1010=6|1001=5|1011=5
 *
 * @param CardSkills
 * @text ความสามารถพิเศษของการ์ด (v1.4) id=รหัส
 * @desc rally หนุนทัพ, mud โคลนดูด, armor เกราะแข็ง, thunder สายฟ้าฟาด, royal ราชโองการ, snipe ธนูไกล, curse คำสาป, bless พรแสง, guard ตั้งโล่, pierce หอกอาฆาต (v1.8.2) ; Note ศัตรู <TT Skill: rally>
 * @default 7=rally|8=mud|9=armor|10=thunder|6=royal|1003=snipe|1004=curse|1009=bless|1010=guard
 *
 * @param Hologram
 * @text โฮโลแกรมมอนสเตอร์ตอนลงการ์ด (v1.4)
 * @type boolean
 * @default true
 *
 * @param HoloImages
 * @text ภาพโฮโลแกรมของการ์ด (v1.4) id=ภาพ pictures[@กว้างxสูงของเฟรมแรก]
 * @desc ไม่ใส่ = ใช้ภาพบนการ์ด (ภาพมอนสเตอร์พื้นใส) ; การ์ดตัวละครใช้ภาพครึ่งตัว
 * @default 1003=Bust_anim_Kampang@512x512|1004=Bust_anim_Boonma@512x512|1009=Bust_HerbDoctor|1010=Bust_ShieldGuard
 *
 * @param CellFx
 * @text เอฟเฟกต์อนุภาคบนช่องธาตุ (v1.7.1)
 * @desc true = ช่องธาตุที่ยังว่างมีอนุภาคตามธาตุ (ไฟ=ประกายไฟ น้ำ=ฟอง ลม=ลมหมุน ฯลฯ)
 * @type boolean
 * @default true
 *
 * @param ElementIcons
 * @text ภาพไอคอนธาตุ (แถว 8 ช่อง 32px)
 * @desc img/pictures: ไฟ, น้ำแข็ง, สายฟ้า, น้ำ, ดิน, ลม, แสง, มืด (ธาตุ 2-9) ; ว่าง = ใช้ IconSet 64-71
 * @type file
 * @dir img/pictures
 * @default Cards/TT_ElementIcons
 *
 * @param Background
 * @text ภาพพื้นหลังกระดาน (v1.6.3)
 * @desc ภาพใน img/pictures ขยายเต็มจอ ; ว่าง = ใช้ภาพแผนที่เบลอแบบเดิม
 * @type file
 * @dir img/pictures
 * @default Cards/TT_Table
 *
 * @param ChibiImages
 * @text ตัวการ์ตูนในวงกลมล่าง (v1.6) id=ภาพ pictures
 * @desc ใส่ @จำนวนเฟรม ถ้าเป็นภาพแถวเฟรม ; ท่าโจมตีต่อท้ายด้วย ; (เช่น Cards/TT_Chibi_1001@4;Cards/TT_Chibi_1001_Atk@5) ; เลือก/ลงการ์ดใบไหน ตัวการ์ตูนของใบนั้นขึ้นในวงกลมพร้อมท่า (หายใจ/กระโดดโจมตี/โดนตี) ; ไม่มีภาพ = ตัวเดินของผู้เล่น/คู่ต่อสู้
 * @default 1001=Cards/TT_Chibi_1001@4;Cards/TT_Chibi_1001_Atk@5
 *
 * @param ElementalDefault
 * @text กฎ Elemental เป็นค่าเริ่ม (v1.3)
 * @desc ช่องบนกระดานบางช่องมีธาตุ: การ์ดธาตุตรง +1 ทุกด้าน, ไม่ตรง/ไม่มีธาตุ -1 (แบบ FF8)
 * @type boolean
 * @default true
 *
 * @param StarterDeck
 * @text การ์ดเริ่มต้น (ให้อัตโนมัติถ้ามีไม่ถึง 5 ใบ)
 * @default 7,7,8,8,9
 *
 * @param NoDropTier
 * @text การ์ดระดับนี้ขึ้นไปไม่ดรอป (v1.9.0)
 * @desc 3 = กรอบทอง/ทองขาว ไม่ดรอปจากศัตรู (เก็บไว้เปิดกาชา) ; 5 = ดรอปได้ทุกระดับ
 * @type number
 * @default 3
 *
 * @param DropRate
 * @text โอกาสดรอปการ์ดจากศัตรู (%)
 * @desc ต่อศัตรู 1 ตัวที่ล้ม  Note ศัตรู <TT Drop: 15%> ใช้แทนได้  0 = ปิด
 * @type number
 * @default 8
 *
 * @param Bgm
 * @text เพลงระหว่างเล่น (audio/bgm) ว่าง = TT_Duel_Mekong
 * @type file
 * @dir audio/bgm
 * @default
 *
 * @command Duel
 * @text ท้าเล่นการ์ด
 * @arg name
 * @text ชื่อคู่ต่อสู้
 * @default นักเล่นการ์ด
 * @arg face
 * @text หน้าคู่ต่อสู้ (img/faces: ชื่อไฟล์,ลำดับ)
 * @desc เช่น People1,3 ; ว่าง = ไม่มีหน้า (แสดง ?)
 * @default
 * @arg char
 * @text ตัวละครคู่ต่อสู้ (img/characters: ชื่อไฟล์,ลำดับ)
 * @desc ว่าง = ใช้ภาพของอีเวนต์ที่เรียกคำสั่งนี้
 * @default
 * @arg deck
 * @text การ์ดคู่ต่อสู้ (enemyId 5 ใบ คั่นด้วย ,)
 * @default 7,8,7,9,8
 * @arg same
 * @text กฎ Same
 * @type boolean
 * @default false
 * @arg plus
 * @text กฎ Plus
 * @type boolean
 * @default false
 * @arg open
 * @text เปิดไพ่คู่ต่อสู้ (Open)
 * @type boolean
 * @default true
 * @arg reward
 * @text ชนะแล้วเลือกการ์ด 1 ใบของคู่ต่อสู้
 * @type boolean
 * @default true
 * @arg loseCard
 * @text แพ้แล้วเสียการ์ด 1 ใบ
 * @type boolean
 * @default false
 * @arg elemental
 * @text กฎ Elemental (ว่าง = ค่าเริ่มของปลั๊กอิน)
 * @type select
 * @option ค่าเริ่ม
 * @value
 * @option เปิด
 * @value true
 * @option ปิด
 * @value false
 * @default
 * @arg resultVar
 * @text ตัวแปรเก็บผล (1 ชนะ / 2 เสมอ / 3 แพ้ / 0 ยกเลิก)
 * @type variable
 * @default 0
 *
 * @command DebugAllCards
 * @text (Debug) ได้การ์ดทุกใบ
 * @desc ให้การ์ดทุกชนิด ชนิดละ 1 ใบ (ใช้ทดสอบ)
 *
 * @command GainCard
 * @text ได้การ์ด
 * @arg id
 * @text enemyId
 * @type enemy
 * @default 7
 * @arg count
 * @type number
 * @default 1
 *
 * @command Album
 * @text เปิดอัลบั้มการ์ด
 *
 * @help
 * ============================================================================
 *  Triple Triad
 * ============================================================================
 * กระดาน 3x3 ผลัดกันลงการ์ด การ์ดมีเลข 4 ด้าน ลงข้างการ์ดของอีกฝ่าย
 * ถ้าเลขด้านที่ชนกันของเรามากกว่า = ยึดการ์ดใบนั้นมาเป็นของเรา (กรอบเปลี่ยนสี)
 * กระดานเต็มแล้วนับการ์ดของใครมากกว่า (รวมใบที่เหลือในมือ) ชนะ
 *   Same : เลขชนกันเท่ากัน 2 ด้านขึ้นไป = ยึดทั้งหมด (+ Combo ต่อ)
 *   Plus : ผลบวกเลขที่ชนกันเท่ากัน 2 ด้านขึ้นไป = ยึดทั้งหมด (+ Combo ต่อ)
 *
 * ใช้งาน: Plugin Command "ท้าเล่นการ์ด" ในอีเวนต์ NPC (ผลอยู่ในตัวแปรที่ตั้ง)
 *   Script: LR_TT.gain(7, 2) / LR_TT.count(7) / LR_TT.album()
 * การ์ด = ศัตรูใน Database ที่มีค่าในพารามิเตอร์ Cards หรือ Note <TT Card>
 *   (ใส่ <No TT Card> ถ้าไม่ต้องการ)
 * ศัตรูที่ล้มมีโอกาสดรอปการ์ด (DropRate) ขึ้นป้ายบนแมพ
 *
 * ภาพ: img/pictures/Cards/TT_Back, TT_Frame1-4, ภาพศัตรู img/enemies
 *
 * v1.9.0 รวมการ์ด (เลเวล):
 *   สมุดการ์ด: มีการ์ดเดียวกัน 3 ใบขึ้นไป กด Z/Enter (หรือแตะใบที่เลือกอีกครั้ง) = รวม 3 ใบเป็น 1 ใบ เลเวล +1 (สูงสุด 3)
 *   แต่ละเลเวลที่เพิ่ม: ด้านที่ต่ำสุดของการ์ด +1 (เฉพาะการ์ดของผู้เล่น)
 *   โล่ซ้ายบนการ์ด: เลเวล 1 ว่าง / 2 อัญมณีเงินฟ้า + แสงวาบเงิน / 3 อัญมณีทอง + แสงรุ้งวิ่งผ่านการ์ด
 *   Script: LR_TT.level(id) / LR_TT.merge(id)
 *   การ์ดระดับ NoDropTier ขึ้นไป (ค่าเริ่ม 3 = ทอง) ไม่ดรอปจากศัตรู แม้มี <TT Drop>
 */
var LR_TT = LR_TT || {};
(() => {
    "use strict";
    const NAME = "LR_TripleTriad";
    const P = PluginManager.parameters(NAME);
    const DEF_CARDS = String(P.Cards === undefined ? "7=4,3,2,5:1|8=2,5,4,3:1|9=3,6,5,2:2|10=6,4,7,3:3|6=9,7,8,10:4" : P.Cards);
    const DEF_ART = String(P.Art === undefined ? "6=Cards/TT_Art_TermiteKing|7=enemies/Termite_Soldier|8=enemies/Termite_Mud|9=enemies/Termite_Armored|10=enemies/LR_GoldBalloon" : P.Art);
    const STARTER = String(P.StarterDeck || "7,7,8,8,9").split(",").map(Number).filter(n => n > 0);
    const DROP = Number(P.DropRate === undefined ? 8 : P.DropRate);
    const NODROP_TIER = Number(P.NoDropTier === undefined || P.NoDropTier === "" ? 3 : P.NoDropTier);   // v1.9.0
    const BGM = String(P.Bgm || "TT_Duel_Mekong");   // v1.6.5 ว่าง = เพลงการ์ด Thunder Across The Mekong
    // ---- ตำแหน่งในภาพการ์ด 256x380 ----
    const CARD_W = 256, CARD_H = 380, SCALE = 0.5;
    const WIN = { 1: [40, 42, 216, 244], 2: [45, 46, 211, 238], 3: [51, 58, 204, 233], 4: [42, 49, 213, 246] };
    const GEM0 = [43, 47, 15];
    const GEMT = { 1: [43, 47, 17], 2: [33.5, 49.5, 15], 3: [39.6, 45, 15.5], 4: [39.4, 54, 16.5] };
    const SHL0 = [29, 335], SHR0 = [227, 335];   // v1.3 กลางโล่ล่างซ้าย/ขวาของกรอบ
    // v1.6.8 กลางโล่จริงของกรอบแต่ละระดับ [ซ้าย, ขวา]
    const SHIELD = { 1: [[38, 337], [218, 337]], 2: [[28, 330], [228, 330]], 3: [[32, 343], [221, 343]], 4: [[29, 330], [225, 330]] };
    const NUM = { top: [128, 270], right: [172, 299], bottom: [128, 330], left: [84, 299] };
    const COL = {
        1: { a: "#3f78ff", b: "#0c1c5a", gem: "#5aa0ff" },   // ผู้เล่น = น้ำเงิน
        2: { a: "#e0473a", b: "#4f0b0b", gem: "#ff6a5a" }    // คู่ต่อสู้ = แดง
    };

    // ---- ฐานข้อมูลการ์ด ----
    const parseTable = s => { const o = {}; s.split("|").forEach(t => { const m = t.match(/^\s*(\d+)\s*=\s*(.+?)\s*$/); if (m) o[Number(m[1])] = m[2]; }); return o; };
    const TBL = parseTable(DEF_CARDS), ARTS = parseTable(DEF_ART);
    let _db = null;
    const db = () => {
        if (_db) return _db;
        _db = {};
        for (const e of $dataEnemies) {
            if (!e || !e.name || /<No TT Card>/i.test(e.note || "")) continue;
            let vals = null, tier = 1;
            const mn = (e.note || "").match(/<TT Card:\s*([^>]+)>/i);
            const src = mn ? mn[1] : TBL[e.id];
            if (!src) continue;
            const [v, t] = String(src).split(":");
            vals = v.split(",").map(x => Math.max(1, Math.min(10, /^a$/i.test(x.trim()) ? 10 : Number(x))));
            if (vals.length !== 4 || vals.some(isNaN)) continue;
            if (t) tier = Number(t);
            const mt = (e.note || "").match(/<TT Tier:\s*(\d)\s*>/i); if (mt) tier = Number(mt[1]);
            const ma = (e.note || "").match(/<TT Art:\s*([^>]+)>/i);
            const md = (e.note || "").match(/<TT Drop:\s*(\d+(?:\.\d+)?)\s*%?\s*>/i);
            _db[e.id] = { id: e.id, name: e.name, vals, tier: Math.max(1, Math.min(4, tier)),
                art: ma ? ma[1].trim() : (ARTS[e.id] || null), battler: e.battlerName, hue: e.battlerHue || 0,
                drop: md ? Number(md[1]) : DROP };
        }
        // v1.2 การ์ดตัวละคร
        String(P.ActorCards === undefined ? "3=7,3,4,6:3:Cards/TT_Art_Kampang|4=4,6,6,5:3:Cards/TT_Art_Boonma|9=5,4,6,6:3:Cards/TT_Art_HerbDoctor|10=7,6,3,5:3:Cards/TT_Art_ShieldGuard" : P.ActorCards).split("|").forEach(t => {
            const m = t.match(/^\s*(\d+)\s*=\s*([^:]+)(?::\s*(\d))?(?::\s*(.+))?$/); if (!m) return;
            const a = $dataActors[Number(m[1])]; if (!a) return;
            const vals = m[2].split(",").map(x => Math.max(1, Math.min(10, /^a$/i.test(x.trim()) ? 10 : Number(x))));
            if (vals.length !== 4 || vals.some(isNaN)) return;
            const id = 1000 + a.id;
            const nm = parseTable(P.ActorCardNames === undefined ? "3=พรานสาว|4=หมอผี" : String(P.ActorCardNames))[a.id];
            _db[id] = { id, name: nm || a.name, vals, tier: Math.max(1, Math.min(4, Number(m[3] || 3))), art: m[4] ? m[4].trim() : null, battler: "", hue: 0, drop: 0, actor: a.id };
        });
        // v1.3 ธาตุ
        const elName = v => { v = String(v || "").trim(); if (/^\d+$/.test(v)) return Number(v); const i = ($dataSystem.elements || []).findIndex(n => n && n.replace(/^ธาตุ/, "") === v.replace(/^ธาตุ/, "")); return i > 0 ? i : 0; };
        const ET = parseTable(P.CardElements === undefined ? "6=6|7=6|8=6|9=6|10=4|1003=7|1004=9|1009=8|1010=6|1001=5|1011=5" : String(P.CardElements));
        for (const id in _db) {
            const c = _db[id]; let el = ET[id] !== undefined ? elName(ET[id]) : 0;
            if (!c.actor && $dataEnemies[c.id]) { const m = ($dataEnemies[c.id].note || "").match(/<TT Element:\s*([^>]+)>/i); if (m) el = elName(m[1]); }
            c.el = el >= 2 && el <= 9 ? el : 0;
        }
        // v1.4 ความสามารถพิเศษ
        const KT = parseTable(P.CardSkills === undefined ? "7=rally|8=mud|9=armor|10=thunder|6=royal|1003=snipe|1004=curse|1009=bless|1010=guard" : String(P.CardSkills));
        for (const id in _db) {
            const c = _db[id]; let sk = KT[id] ? String(KT[id]).trim().toLowerCase() : "";
            if (!c.actor && $dataEnemies[c.id]) { const m = ($dataEnemies[c.id].note || "").match(/<TT Skill:\s*([^>]+)>/i); if (m) sk = m[1].trim().toLowerCase(); }
            c.skill = SKILLS[sk] ? sk : "";
            c.termite = /ปลวก/.test(c.name);
        }
        return _db;
    };
    const card = id => db()[id] || null;
    const SKILLS = {
        rally: { name: "หนุนทัพ", desc: "ลงแล้ว การ์ดสายดินฝ่ายเราที่อยู่ติดกัน +1 ทุกด้าน" },
        mud: { name: "โคลนดูด", desc: "ลงแล้ว การ์ดศัตรูที่อยู่ติดด้านซ้ายและขวา -1 ทุกด้าน (ยกเว้นธาตุดินและลม)" },   // v1.8.2 เหลือแค่ซ้าย-ขวา
        armor: { name: "เกราะแข็ง", desc: "ลงแล้ว สุ่มด้านหนึ่ง +1" },
        thunder: { name: "สายฟ้าฟาด", desc: "ลงแล้ว การ์ดศัตรูที่แข็งที่สุดบนกระดาน -2 ทุกด้าน" },
        royal: { name: "ราชโองการ", desc: "ลงแล้ว การ์ดปลวกฝ่ายเราทุกใบบนกระดาน +1 ทุกด้าน" },
        snipe: { name: "ธนูไกล", desc: "ยิงข้ามได้: เทียบแต้มกับการ์ดที่ห่าง 2 ช่องแนวตรงด้วย" },
        curse: { name: "คำสาป", desc: "ลงแล้ว การ์ดในมือศัตรู 1 ใบ (สุ่ม) -1 ทุกด้าน" },
        bless: { name: "พรแสง", desc: "ลงแล้ว การ์ดพวกเดียวกันที่อยู่ติดกันได้เกราะกันพลิก 1 ครั้ง" },
        pierce: { name: "หอกอาฆาต", desc: "ลงแล้ว การ์ดศัตรูที่อยู่ติดด้านบนและด้านล่าง -1 ทุกด้าน" },   // v1.8.2 อ้ายจันทร์
        guard: { name: "ตั้งโล่", desc: "ด้านที่อ่อนที่สุด +2 และไม่ถูกพลิกด้วย Same/Plus/Combo" }
    };
    const HOLO = String(P.Hologram === undefined ? "true" : P.Hologram) !== "false";
    const TABLE_BG = String(P.Background === undefined ? "Cards/TT_Table" : P.Background).trim();
    const CHIBI = parseTable(P.ChibiImages === undefined ? "1001=Cards/TT_Chibi_1001@4;Cards/TT_Chibi_1001_Atk@5" : String(P.ChibiImages));
    // v1.6.2 ภาพแถวเฟรม: "Cards/TT_Chibi_1001@4" = 4 เฟรมเรียงแนวนอน (ท่ายืนหายใจ)
    // v1.6.4 ท่าโจมตีแยกไฟล์: "Cards/TT_Chibi_1001@4;Cards/TT_Chibi_1001_Atk@5"
    const chibiPart = (id, k) => String(String(CHIBI[id] || "").split(";")[k] || "");
    const chibiFile = (id, k = 0) => chibiPart(id, k).split("@")[0].trim();
    const chibiFrames = (id, k = 0) => Math.max(1, Number(chibiPart(id, k).split("@")[1]) || 1);
    const HOLOIMG = parseTable(P.HoloImages === undefined ? "1003=Bust_anim_Kampang@512x512|1004=Bust_anim_Boonma@512x512|1009=Bust_HerbDoctor|1010=Bust_ShieldGuard" : String(P.HoloImages));
    const HBOX = {};
    // กรอบภาพจริง (ตัดพื้นใสรอบ ๆ) ของเฟรมแรก
    const holoBox = (key, bmp, fw, fh) => {
        if (HBOX[key]) return HBOX[key];
        let r = { x: 0, y: 0, w: fw || bmp.width, h: fh || bmp.height };
        try {
            const cv = document.createElement("canvas"); cv.width = r.w; cv.height = r.h;
            const cx = cv.getContext("2d"); cx.drawImage(bmp._canvas || bmp._image, 0, 0, r.w, r.h, 0, 0, r.w, r.h);
            const d = cx.getImageData(0, 0, r.w, r.h).data; let x0 = r.w, y0 = r.h, x1 = -1, y1 = -1;
            for (let y = 0; y < r.h; y += 3) for (let x = 0; x < r.w; x += 3) if (d[(y * r.w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
            if (x1 > x0 && y1 > y0) r = { x: x0, y: y0, w: x1 - x0 + 3, h: y1 - y0 + 3 };
        } catch (e) { }
        return (HBOX[key] = r);
    };
    const ELEM_DEF = String(P.ElementalDefault === undefined ? "true" : P.ElementalDefault) !== "false";
    const elIcon = e => (e >= 2 && e <= 9) ? 62 + e : 0;
    const elText = e => (e && $dataSystem.elements[e]) ? $dataSystem.elements[e] : "";
    const effVals = (id, cell, cellEl, owner, lv) => {
        const base = valsOf(id, owner, lv), e = cellEl && cellEl[cell];   // v1.9.0 เลเวล
        if (!e) return base;
        const m = card(id).el === e ? 1 : -1;
        return base.map(x => Math.max(1, Math.min(10, x + m)));
    };
    // v1.7 ไอคอนธาตุแบบไม่มีกรอบ (แถวภาพแยก) ; ไม่มีภาพ = IconSet เดิม
    const EL_IMG = String(P.ElementIcons === undefined ? "Cards/TT_ElementIcons" : P.ElementIcons || "");
    const drawEl = (b, e, cx, cy, size) => {
        const ic = IMG.elIcons;
        if (ic && ic.isReady() && ic.width >= 256 && e >= 2 && e <= 9) { b.blt(ic, (e - 2) * 32, 0, 32, 32, cx - size / 2, cy - size / 2, size, size); return; }
        drawIcon(b, elIcon(e), cx, cy, size);
    };
    const drawIcon = (b, idx, cx, cy, size) => {
        const ic = IMG.icons; if (!idx || !ic || !ic.isReady()) return;
        b.blt(ic, (idx % 16) * 32, Math.floor(idx / 16) * 32, 32, 32, cx - size / 2, cy - size / 2, size, size);
    };
    const allIds = () => Object.keys(db()).map(Number).sort((a, b) => card(a).tier - card(b).tier || a - b);
    const store = () => { if (!$gameSystem._ttCards) $gameSystem._ttCards = {}; return $gameSystem._ttCards; };
    LR_TT.gain = (id, n = 1) => { if (!card(id)) return; const s = store(); s[id] = Math.max(0, (s[id] || 0) + n); };
    LR_TT.count = id => store()[id] || 0;
    LR_TT.total = () => Object.values(store()).reduce((a, b) => a + b, 0);
    LR_TT.card = card; LR_TT.ids = allIds;
    LR_TT.album = () => SceneManager.push(Scene_LRTriadAlbum);
    // v1.9.0 เลเวลจากการรวมการ์ด
    const MAXLV = 3;
    const lvStore = () => { if (!$gameSystem._ttLevels) $gameSystem._ttLevels = {}; return $gameSystem._ttLevels; };
    LR_TT.level = id => Math.max(1, Math.min(MAXLV, lvStore()[id] || 1));
    LR_TT.canMerge = id => !!card(id) && LR_TT.count(id) >= 3 && LR_TT.level(id) < MAXLV;
    LR_TT.merge = id => { if (!LR_TT.canMerge(id)) return false; store()[id] -= 2; lvStore()[id] = LR_TT.level(id) + 1; return true; };
    const lvVals = (vals, lv) => { const v = vals.slice(); for (let k = 1; k < lv; k++) { let lo = -1; v.forEach((x, i) => { if (x < 10 && (lo < 0 || x < v[lo])) lo = i; }); if (lo >= 0) v[lo]++; } return v; };
    const valsOf = (id, owner, lv) => lvVals(card(id).vals, lv != null ? lv : (owner === 1 ? LR_TT.level(id) : 1));
    LR_TT.valsOf = valsOf;
    LR_TT.debugAll = (n = 1) => { allIds().forEach(id => { if (LR_TT.count(id) < n) LR_TT.gain(id, n - LR_TT.count(id)); }); };
    // v1.2 ตัวละครเข้าทีมครั้งแรก = ได้การ์ดของคนนั้น
    const _addActor = Game_Party.prototype.addActor;
    Game_Party.prototype.addActor = function(actorId) {
        _addActor.call(this, actorId);
        const id = 1000 + actorId;
        if (!$gameSystem || !card(id)) return;
        const got = $gameSystem._ttActorGot = $gameSystem._ttActorGot || {};
        if (!got[id]) { got[id] = true; LR_TT.gain(id, 1); ($gameTemp._ttDrops = $gameTemp._ttDrops || []).push(id); }
    };
    const numText = v => v >= 10 ? "A" : String(v);

    // ---- วาดการ์ด ----
    const IMG = {};
    const ORB = P.ScoreOrb === undefined ? true : String(P.ScoreOrb) !== "false";
    const ORB_IMG = String(P.OrbImages || "Cards/TT_Orb_Blue,Cards/TT_Orb_Red").split(",").map(t => t.trim());
    const loadAll = () => {
        for (const k in CACHE) delete CACHE[k];
        for (const k in SMASK) delete SMASK[k]; for (const k in SHINE) delete SHINE[k];   // v1.9.0   // ฉากก่อนถูกทำลายพร้อม texture → วาดใหม่
        IMG.back = ImageManager.loadPicture("Cards/TT_Back");
        if (TABLE_BG) IMG.table = ImageManager.loadPicture(TABLE_BG);
        IMG.icons = ImageManager.loadSystem("IconSet");
        if (ORB) { IMG.orb1 = ImageManager.loadPicture(ORB_IMG[0] || "Cards/TT_Orb_Blue"); IMG.orb2 = ImageManager.loadPicture(ORB_IMG[1] || ORB_IMG[0] || "Cards/TT_Orb_Red"); }
        if (EL_IMG) IMG.elIcons = ImageManager.loadPicture(EL_IMG);
        for (const k in HOLOIMG) IMG["h" + k] = ImageManager.loadPicture(String(HOLOIMG[k]).split("@")[0].trim());
        for (let t = 1; t <= 4; t++) IMG["f" + t] = ImageManager.loadPicture("Cards/TT_Frame" + t);
        for (const id of allIds()) {
            const c = card(id);
            if (c.art && /^enemies\//i.test(c.art)) IMG["a" + id] = ImageManager.loadBitmap("img/enemies/", c.art.replace(/^enemies\//i, ""));
            else if (c.art) IMG["a" + id] = ImageManager.loadPicture(c.art);
            else if (c.battler) IMG["a" + id] = ImageManager.loadEnemy(c.battler);
        }
    };
    const allReady = () => Object.values(IMG).every(b => b.isReady());
    const CACHE = {};
    const cardBitmap = (id, owner, lv) => {
        lv = lv != null ? lv : (owner === 1 ? LR_TT.level(id) : 1);
        const key = id + ":" + owner + ":" + lv;
        const hit = CACHE[key];
        if (hit && hit.baseTexture && hit.baseTexture.valid && !hit.baseTexture.destroyed) return hit;
        const c = card(id), b = new Bitmap(CARD_W, CARD_H), x = b.context, col = COL[owner] || COL[1];
        const w = WIN[c.tier];
        const g = x.createLinearGradient(0, w[1], 0, w[3]);
        g.addColorStop(0, col.a); g.addColorStop(1, col.b);
        x.fillStyle = g; x.fillRect(w[0] - 4, w[1] - 4, w[2] - w[0] + 8, w[3] - w[1] + 8);
        // ภาพมอนสเตอร์ พอดีช่อง ชิดล่าง
        const art = IMG["a" + id];
        if (art && art.width) {
            const bw = w[2] - w[0], bh = w[3] - w[1];
            if (c.art && !/^enemies\//i.test(c.art)) {
                const s = Math.max(bw / art.width, bh / art.height);
                const dw = art.width * s, dh = art.height * s;
                b.blt(art, 0, 0, art.width, art.height, w[0] + (bw - dw) / 2, w[1] + (bh - dh) / 2, dw, dh);
            } else {
                const s = Math.min((bw - 8) / art.width, (bh - 6) / art.height);
                const dw = art.width * s, dh = art.height * s;
                b.blt(art, 0, 0, art.width, art.height, w[0] + (bw - dw) / 2, w[3] - dh - 2, dw, dh);
            }
        }
        const fr = IMG["f" + c.tier];
        if (fr) b.blt(fr, 0, 0, fr.width, fr.height, 0, 0, CARD_W, CARD_H);
        // อัญมณีเจ้าของ (มุมซ้ายบน)
        x.save();
        const GEM = GEMT[c.tier] || GEM0;   // v1.6.9 กลางช่องวงกลมของกรอบแต่ละระดับ
        const rg = x.createRadialGradient(GEM[0] - 4, GEM[1] - 5, 2, GEM[0], GEM[1], GEM[2]);
        rg.addColorStop(0, "#ffffff"); rg.addColorStop(0.25, col.gem); rg.addColorStop(1, col.b);
        x.fillStyle = rg; x.beginPath(); x.arc(GEM[0], GEM[1], GEM[2], 0, Math.PI * 2); x.fill(); x.restore();
        // เลข 4 ด้าน (v1.1: มุมขวาบนของช่องภาพ แบบ FF8 — มองเห็นแม้การ์ดในมือซ้อนกัน)
        x.save();
        const ncx = w[2] - 40, ncy = w[1] + 50, D = 27;
        const bg = x.createRadialGradient(ncx, ncy, 8, ncx, ncy, 56);
        bg.addColorStop(0, "rgba(10,6,2,0.78)"); bg.addColorStop(0.75, "rgba(10,6,2,0.55)"); bg.addColorStop(1, "rgba(10,6,2,0)");
        x.fillStyle = bg; x.beginPath(); x.arc(ncx, ncy, 56, 0, Math.PI * 2); x.fill();
        x.font = "bold 40px " + $gameSystem.mainFontFace(); x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
        const v = lvVals(c.vals, lv), pos = [[ncx, ncy - D], [ncx + D, ncy], [ncx, ncy + D], [ncx - D, ncy]];
        for (let i = 0; i < 4; i++) {
            const t = numText(v[i]);
            x.lineWidth = 7; x.strokeStyle = "rgba(0,0,0,0.95)"; x.strokeText(t, pos[i][0], pos[i][1]);
            x.fillStyle = v[i] >= 10 ? "#ffd84a" : "#ffffff"; x.fillText(t, pos[i][0], pos[i][1]);
        }
        // ชื่อการ์ดบนแผ่นกระดาษด้านล่าง
        x.font = "bold 26px " + $gameSystem.mainFontFace(); x.lineWidth = 5; x.strokeStyle = "rgba(255,248,230,0.9)";
        x.strokeText(c.name, 128, 300); x.fillStyle = "#3a1f08"; x.fillText(c.name, 128, 300);
        if (c.skill) { x.font = "bold 21px " + $gameSystem.mainFontFace(); x.lineWidth = 4; x.strokeStyle = "rgba(255,248,230,0.9)"; x.strokeText("✦ " + SKILLS[c.skill].name, 128, 332); x.fillStyle = "#6a2a8a"; x.fillText("✦ " + SKILLS[c.skill].name, 128, 332); }
        else { x.font = "22px " + $gameSystem.mainFontFace(); x.fillStyle = "#8a5a12"; x.fillText("★".repeat(c.tier), 128, 332); }
        // v1.3 โล่ซ้าย = ธาตุ, โล่ขวา = ระดับ (เลขไทย)
        if (lv >= 2) {   // v1.9.0 โล่ซ้าย = เลเวลจากการรวม (สี): 2 เงินฟ้า / 3 ทอง
            const SL = (SHIELD[c.tier] || [[SHL0[0], SHL0[1]]])[0], R = 15;
            const pal = lv >= 3 ? ["#fffbe0", "#ffd24a", "#b86a00", "rgba(255,210,80,"] : ["#ffffff", "#b8e4ff", "#3c6fb0", "rgba(150,210,255,"];
            const halo = x.createRadialGradient(SL[0], SL[1], 4, SL[0], SL[1], R * 2.2);
            halo.addColorStop(0, pal[3] + "0.85)"); halo.addColorStop(1, pal[3] + "0)");
            x.fillStyle = halo; x.beginPath(); x.arc(SL[0], SL[1], R * 2.2, 0, Math.PI * 2); x.fill();
            const gg = x.createRadialGradient(SL[0] - 4, SL[1] - 5, 1, SL[0], SL[1], R);
            gg.addColorStop(0, pal[0]); gg.addColorStop(0.35, pal[1]); gg.addColorStop(1, pal[2]);
            x.fillStyle = gg; x.beginPath(); x.moveTo(SL[0], SL[1] - R); x.lineTo(SL[0] + R * 0.8, SL[1]); x.lineTo(SL[0], SL[1] + R); x.lineTo(SL[0] - R * 0.8, SL[1]); x.closePath(); x.fill();
            x.lineWidth = 2; x.strokeStyle = "rgba(40,20,0,0.8)"; x.stroke();
            x.fillStyle = "rgba(255,255,255,0.9)"; x.beginPath(); x.arc(SL[0] - 3, SL[1] - 5, 2.5, 0, Math.PI * 2); x.fill();
        }
        if (false && c.el) {   // v1.7.2 ย้ายไอคอนธาตุไปช่องวงกลมบน (โล่ซ้ายเว้นว่าง)
            const SHL = (SHIELD[c.tier] || [SHL0])[0];
            const sg = x.createRadialGradient(SHL[0], SHL[1], 2, SHL[0], SHL[1], 22);
            sg.addColorStop(0, "rgba(255,255,255,0.55)"); sg.addColorStop(1, "rgba(255,255,255,0)");
            x.fillStyle = sg; x.beginPath(); x.arc(SHL[0], SHL[1], 22, 0, Math.PI * 2); x.fill();
        }
        x.font = "bold 30px " + $gameSystem.mainFontFace(); x.lineWidth = 6; x.strokeStyle = "rgba(0,0,0,0.9)";
        const tn = "๑๒๓๔"[c.tier - 1] || String(c.tier);
        const SHR = (SHIELD[c.tier] || [0, SHR0])[1], ty = SHR[1] + 2;
        x.strokeText(tn, SHR[0], ty); x.fillStyle = "#ffe08a"; x.fillText(tn, SHR[0], ty);
        x.restore();
        if (c.el) drawEl(b, c.el, GEM[0], GEM[1], Math.round(GEM[2] * 1.9));   // v1.7.2 ไอคอนธาตุบนอัญมณีเจ้าของ (มุมซ้ายบน)
        b.baseTexture.update();
        return (CACHE[key] = b);
    };

    // ---- กติกา ----
    const NB = [[-1, 0], [0, 1], [1, 0], [0, -1]];   // [dr, dc] บน ขวา ล่าง ซ้าย
    const neighbors = i => { const r = Math.floor(i / 3), c = i % 3, out = []; NB.forEach(([dr, dc], d) => { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < 3 && cc >= 0 && cc < 3) out.push([d, rr * 3 + cc]); }); return out; };
    // คืนค่า [[idx...] คลื่นแรก, [combo]...]
    const resolve = (board, idx, rules) => {
        const me = board[idx], waves = [];
        const ns = neighbors(idx).filter(([, j]) => board[j]);
        const special = new Set();
        waves.blocked = [];
        if (rules.same) {
            const m = ns.filter(([d, j]) => me.v[d] === board[j].v[(d + 2) % 4]);
            if (m.length >= 2) m.forEach(([, j]) => { if (board[j].o !== me.o && !board[j].guard) special.add(j); });
        }
        if (rules.plus) {
            const sums = {};
            ns.forEach(([d, j]) => { const s = me.v[d] + board[j].v[(d + 2) % 4]; (sums[s] = sums[s] || []).push(j); });
            Object.values(sums).forEach(list => { if (list.length >= 2) list.forEach(j => { if (board[j].o !== me.o && !board[j].guard) special.add(j); }); });
        }
        const first = new Set(special);
        ns.forEach(([d, j]) => { if (board[j].o !== me.o && me.v[d] > board[j].v[(d + 2) % 4]) first.add(j); });
        // v1.4 ธนูไกล: เทียบกับการ์ดห่าง 2 ช่องแนวตรง
        if (me.skill === "snipe") {
            const r = Math.floor(idx / 3), c = idx % 3;
            NB.forEach(([dr, dc], d) => {
                const rr = r + dr * 2, cc = c + dc * 2; if (rr < 0 || rr > 2 || cc < 0 || cc > 2) return;
                const j = rr * 3 + cc, t = board[j];
                if (t && t.o !== me.o && me.v[d] > t.v[(d + 2) % 4]) first.add(j);
            });
        }
        // v1.4 เกราะ: กันการพลิก 1 ครั้ง
        const tryFlip = j => { const n = board[j]; if (n.shield) { n.shield = false; waves.blocked.push(j); return false; } n.o = me.o; return true; };
        const w0 = [...first].filter(j => tryFlip(j));
        if (!w0.length) return waves;
        waves.push(w0);
        let q = [...special].filter(j => w0.includes(j));
        while (q.length) {
            const wave = [];
            for (const k of q) neighbors(k).forEach(([d, j]) => {
                const n = board[j];
                if (n && n.o !== me.o && !n.guard && board[k].v[d] > n.v[(d + 2) % 4] && !wave.includes(j) && tryFlip(j)) wave.push(j);
            });
            if (wave.length) waves.push(wave);
            q = wave;
        }
        return waves;
    };
    const cloneBoard = b => b.map(c => c ? Object.assign({}, c, { v: c.v.slice() }) : null);
    const addMod = (bd, d) => { bd.v = bd.v.map(x => Math.max(1, Math.min(10, x + d))); bd.mod = (bd.mod || 0) + d; };
    // v1.4 สร้างช่องบนกระดาน + ผลตอนลงการ์ด ; คืนรายการเอฟเฟกต์ [{cells, d, kind}]
    const makeCell = (id, cell, owner, cellEl, hmod) => {
        const c = card(id); let v = effVals(id, cell, cellEl, owner).slice();
        const em = cellEl && cellEl[cell] ? (c.el === cellEl[cell] ? 1 : -1) : 0;
        const bd = { id, v, o: owner, mod: em, skill: c.skill, shield: false, guard: c.skill === "guard" };
        if (hmod) addMod(bd, hmod);
        if (c.skill === "guard") { const lo = Math.min(...bd.v), k = bd.v.indexOf(lo); bd.v[k] = Math.min(10, lo + 2); bd.boost = { k, d: 2 }; }
        // v1.6.1 เกราะแข็ง: สุ่มด้านหนึ่ง +1 (เดิมกันการพลิกครั้งแรก — ผู้ใช้ว่าโกงเกิน)
        if (c.skill === "armor") { const ks = [0, 1, 2, 3].filter(i => bd.v[i] < 10), k = ks.length ? ks[Math.floor(Math.random() * ks.length)] : 0; bd.v[k] = Math.min(10, bd.v[k] + 1); bd.boost = { k, d: 1 }; }
        return bd;
    };
    const RALLY_EL = 6; // หนุนทัพ: เฉพาะการ์ดธาตุดิน (System ธาตุ 6)
    const placeEffects = (board, cell) => {
        const me = board[cell], fx = [];
        const adj = neighbors(cell).map(([, j]) => j).filter(j => board[j]);
        if (me.skill === "rally") { const cs = adj.filter(j => board[j].o === me.o && card(board[j].id).el === RALLY_EL); cs.forEach(j => addMod(board[j], 1)); if (cs.length) fx.push({ cells: cs, d: 1 }); }
        if (me.skill === "mud") { const cs = neighbors(cell).filter(([d, j]) => (d === 1 || d === 3) && board[j]).map(([, j]) => j).filter(j => board[j].o !== me.o && ![6, 7].includes(card(board[j].id).el));   /* v1.8.2 ซ้าย-ขวาเท่านั้น */ /* v1.7.2 ดิน/ลม ไม่โดน */ cs.forEach(j => addMod(board[j], -1)); if (cs.length) fx.push({ cells: cs, d: -1 }); }
        if (me.skill === "pierce") { const cs = neighbors(cell).filter(([d, j]) => (d === 0 || d === 2) && board[j] && board[j].o !== me.o).map(([, j]) => j); cs.forEach(j => addMod(board[j], -1)); if (cs.length) fx.push({ cells: cs, d: -1 }); }   // v1.8.2 บน+ล่าง
        if (me.skill === "bless") { const cs = adj.filter(j => board[j].o === me.o && !board[j].shield); cs.forEach(j => { board[j].shield = true; }); if (cs.length) fx.push({ cells: cs, d: 0, kind: "shield" }); }
        if (me.skill === "royal") { const cs = board.map((b, j) => j).filter(j => j !== cell && board[j] && board[j].o === me.o && card(board[j].id).termite); cs.forEach(j => addMod(board[j], 1)); if (cs.length) fx.push({ cells: cs, d: 1 }); }
        if (me.skill === "thunder") {
            let best = -1, bs = -1; board.forEach((b, j) => { if (b && b.o !== me.o) { const t = b.v.reduce((a, x) => a + x, 0); if (t > bs) { bs = t; best = j; } } });
            if (best >= 0) { addMod(board[best], -2); fx.push({ cells: [best], d: -2, kind: "thunder" }); }
        }
        return fx;
    };
    const aiMove = (board, hand, owner, rules) => {
        let best = null;
        hand.forEach((cid, hi) => {
            if (cid == null) return;
            for (let i = 0; i < 9; i++) {
                if (board[i]) continue;
                const hm = rules.handMod && rules.handMod[owner] ? rules.handMod[owner][hi] || 0 : 0;
                const b = cloneBoard(board); b[i] = makeCell(cid, i, owner, rules.cellEl, hm);
                const v = b[i].v;
                placeEffects(b, i);
                const waves = resolve(b, i, rules);
                let gain = waves.reduce((a, w) => a + w.length, 0) * 10;
                // ด้านที่เปิดโล่งให้อีกฝ่าย = เสี่ยง
                neighbors(i).forEach(([d, j]) => { if (!b[j]) gain -= (10 - v[d]) * 0.6; });
                gain -= (v[0] + v[1] + v[2] + v[3]) * 0.15;   // เก็บใบแรงไว้ทีหลัง
                gain += Math.random() * 1.5;
                if (!best || gain > best.g) best = { g: gain, hi, cell: i };
            }
        });
        return best;
    };

    // ---- สไปรต์การ์ด ----
    // v1.9.0 แถบแสงเฉียง (กว้าง 3 เท่าการ์ด เลื่อนกรอบ) + หน้ากากรูปการ์ด
    const SHINE = {}, SMASK = {};
    const shineBand = lv => {
        if (SHINE[lv] && SHINE[lv].baseTexture && !SHINE[lv].baseTexture.destroyed) return SHINE[lv];
        const W = CARD_W * 3, b = new Bitmap(W, CARD_H), x = b.context;
        const g = x.createLinearGradient(CARD_W * 0.9, 0, CARD_W * 2.1, CARD_H * 0.35);
        if (lv >= 3) {
            g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.36, "rgba(255,120,200,0.18)"); g.addColorStop(0.44, "rgba(255,220,120,0.55)");
            g.addColorStop(0.5, "rgba(255,255,230,0.85)"); g.addColorStop(0.56, "rgba(140,255,200,0.5)"); g.addColorStop(0.64, "rgba(120,170,255,0.18)"); g.addColorStop(1, "rgba(255,255,255,0)");
        } else {
            g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.42, "rgba(170,220,255,0.15)"); g.addColorStop(0.5, "rgba(235,248,255,0.6)"); g.addColorStop(0.58, "rgba(170,220,255,0.15)"); g.addColorStop(1, "rgba(255,255,255,0)");
        }
        x.fillStyle = g; x.fillRect(0, 0, W, CARD_H); b.baseTexture.update();
        return (SHINE[lv] = b);
    };
    const shineMask = (cb, key) => {
        const hit = SMASK[key]; if (hit && hit.baseTexture && !hit.baseTexture.destroyed) return hit;
        const b = new Bitmap(CARD_W, CARD_H), x = b.context;
        x.drawImage(cb.canvas || cb._canvas, 0, 0, CARD_W, CARD_H); x.globalCompositeOperation = "source-in"; x.fillStyle = "#ffffff"; x.fillRect(0, 0, CARD_W, CARD_H); x.globalCompositeOperation = "source-over";
        b.baseTexture.update(); return (SMASK[key] = b);
    };

    class Sprite_TTCard extends Sprite {
        constructor(id, owner, faceUp = true) {
            super(); this.anchor.set(0.5, 0.5); this.scale.set(SCALE, SCALE);
            this.id = id; this.owner = owner; this.faceUp = faceUp; this._base = SCALE;
            this._lv = owner === 1 ? LR_TT.level(id) : 1;   // v1.9.0 เลเวลติดตัวการ์ด (ถูกยึดก็ยังเป็นเลเวลเดิม)
            this._move = null; this._flip = null; this.refreshFace();
        }
        refreshFace() {
            this.bitmap = this.faceUp ? cardBitmap(this.id, this.owner, this._lv) : IMG.back;
            this.refreshShine();
        }
        // v1.9.0 แสงวิ่งผ่านการ์ดเลเวล 2–3 (ตัดตามรูปการ์ด)
        refreshShine() {
            const lv = this.faceUp ? this._lv : 1;
            if (this._shine) { this.removeChild(this._shine); this.removeChild(this._shineMask); this._shine = this._shineMask = null; }
            if (lv < 2 || !this.bitmap || !this.bitmap.width) return;
            const mk = shineMask(this.bitmap, this.id + ":" + this.owner + ":" + lv);
            const m = new Sprite(mk); m.anchor.set(0.5, 0.5); this.addChild(m);
            const s = new Sprite(shineBand(lv)); s.anchor.set(0.5, 0.5); s.blendMode = 1; s.mask = m; this.addChild(s);
            s.setFrame(0, 0, CARD_W, CARD_H); this._shine = s; this._shineMask = m; this._shineT = Math.random() * 200;
        }
        updateShine() {
            const s = this._shine; if (!s) return;
            const per = this._lv >= 3 ? 150 : 210, t = (this._shineT = (this._shineT + 1) % per);
            const ox = Math.round((t / per) * CARD_W * 2);
            s.setFrame(ox, 0, CARD_W, CARD_H);
            s.opacity = this._lv >= 3 ? 220 : 150;
        }
        moveTo(x, y, dur = 16, sc) { this._move = { x0: this.x, y0: this.y, x1: x, y1: y, t: 0, d: dur, s0: this._base, s1: sc == null ? this._base : sc }; }
        flipTo(owner, dur = 18) { this._flip = { t: 0, d: dur, owner, sw: false }; }
        isBusy() { return !!(this._move || this._flip); }
        update() {
            super.update();
            this.updateShine();
            const m = this._move;
            if (m) {
                m.t++; const k = Math.min(1, m.t / m.d), e = 1 - Math.pow(1 - k, 3);
                this.x = m.x0 + (m.x1 - m.x0) * e; this.y = m.y0 + (m.y1 - m.y0) * e;
                if (m.s1 !== m.s0) { this._base = m.s0 + (m.s1 - m.s0) * e; if (!this._flip) this.scale.set(this._base, this._base); }
                if (k >= 1) this._move = null;
            }
            const f = this._flip;
            if (f) {
                f.t++; const k = f.t / f.d;
                if (k >= 0.5 && !f.sw) { f.sw = true; this.owner = f.owner; this.refreshFace(); }
                this.scale.x = this._base * Math.abs(Math.cos(Math.PI * Math.min(1, k)));
                this.scale.y = this._base * (1 + 0.12 * Math.sin(Math.PI * Math.min(1, k)));
                if (k >= 1) { this._flip = null; this.scale.set(this._base, this._base); }
            }
        }
    }

    // ---- ฉากเล่น ----
    const CW = CARD_W * SCALE, CH = CARD_H * SCALE, GAP = 4;
    const BW = CW * 3 + GAP * 2, BH = CH * 3 + GAP * 2;
    let BX = 0, BY = 0;
    const DK_X = 556, DK_Y = 300, DK_S = 0.74;   // v1.6.6 จุดกลางเสื่อบนโต๊ะ (หน้าเลือกการ์ด)
    const HS = 0.38, HW = CARD_W * HS, HH = CARD_H * HS;   // v1.5 การ์ดในมือเล็กลง (ขยายดูได้)
    const PW = 226;                                          // v1.5 แผงข้าง: หน้า/ชื่อ/คะแนน/ตัวละคร
    const cellPos = i => [BX + (i % 3) * (CW + GAP) + CW / 2, BY + Math.floor(i / 3) * (CH + GAP) + CH / 2];

    class Scene_LRTriad extends Scene_MenuBase {
        prepare(opt) { this._opt = opt; }
        needsCancelButton() { return false; }
        isMenuButtonAssistEnabled() { return false; }
        create() {
            super.create();
            BX = Math.round((Graphics.width - BW) / 2); BY = Math.round((Graphics.height - BH) / 2);
            loadAll();
            this._state = "loading"; this._t = 0;
            this._board = Array(9).fill(null); this._boardSpr = Array(9).fill(null);
            if (TABLE_BG) {   // v1.6.3 พื้นหลังโต๊ะแทนภาพแผนที่เบลอ
                this._tableBg = new Sprite(IMG.table); const wi = this.children.indexOf(this._windowLayer); if (wi >= 0) this.addChildAt(this._tableBg, wi); else this.addChildAt(this._tableBg, 0);   // ใต้หน้าต่าง (หน้าเลือกการ์ดต้องเห็นรายการ)
                const fit = () => { const b = IMG.table; if (b.width) { this._tableBg.scale.set(Graphics.width / b.width, Graphics.height / b.height); } };
                IMG.table.addLoadListener(fit); fit();
            }
            this._bg = new Sprite(new Bitmap(Graphics.width, Graphics.height)); this.addChild(this._bg);   // v1.3 พื้นกระดานอยู่ใต้การ์ด (การ์ดบนกระดานไม่มืด)
            this._lrFx = new Sprite(); this._lrFx._parts = []; this.addChild(this._lrFx);   // v1.7.1 อนุภาคช่องธาตุ (ใต้การ์ด)
            this._layer = new Sprite(); this.addChild(this._layer);
            this._ui = new Sprite(new Bitmap(Graphics.width, Graphics.height)); this.addChild(this._ui);
            this._banner = new Sprite(new Bitmap(Graphics.width, 90)); this._banner.y = Graphics.height / 2 - 45; this._banner.opacity = 0; this.addChild(this._banner);
            this._cursor = new Sprite(this.cursorBitmap()); this._cursor.anchor.set(0.5, 0.5); this._cursor.visible = false;
            if (BGM) { this._savedBgm = AudioManager.saveBgm(); AudioManager.playBgm({ name: BGM, volume: 85, pitch: 100, pan: 0 }); }
        }
        cursorBitmap() {
            const b = new Bitmap(CW + 12, CH + 12), x = b.context;
            x.strokeStyle = "#ffe27a"; x.lineWidth = 4; x.shadowColor = "#ffb000"; x.shadowBlur = 10;
            x.strokeRect(5, 5, CW + 2, CH + 2); b.baseTexture.update(); return b;
        }
        drawBoardBg() {
            const b = this._ui.bitmap; b.clear();
            const gb = this._bg.bitmap; gb.clear();
            const x = gb.context;
            x.save(); x.fillStyle = "rgba(10,6,2,0.55)"; x.fillRect(BX - 12, BY - 10, BW + 24, BH + 20);
            x.strokeStyle = "rgba(230,190,110,0.8)"; x.lineWidth = 2; x.strokeRect(BX - 12, BY - 10, BW + 24, BH + 20);
            for (let i = 0; i < 9; i++) {
                const [cx, cy] = cellPos(i);
                x.fillStyle = "rgba(255,240,210,0.07)"; x.fillRect(cx - CW / 2, cy - CH / 2, CW, CH);
                x.strokeStyle = "rgba(230,190,110,0.35)"; x.lineWidth = 1; x.strokeRect(cx - CW / 2 + 0.5, cy - CH / 2 + 0.5, CW - 1, CH - 1);
            }
            x.restore(); gb.baseTexture.update();
            // v1.3 ช่องธาตุ: ช่องว่าง = ไอคอนธาตุ ; มีการ์ด = ป้าย +1/-1
            for (let i = 0; i < 9; i++) {
                const e = this._cellEl ? this._cellEl[i] : 0, bd = this._board[i];
                const [cx, cy] = cellPos(i);
                if (bd) this.drawCellBadges(b, bd, cx, cy, e);
                if (!e) continue;
                if (!bd) {
                    x.save(); const gl = x.createRadialGradient(cx, cy, 4, cx, cy, 44);
                    gl.addColorStop(0, "rgba(255,240,180,0.35)"); gl.addColorStop(1, "rgba(255,240,180,0)");
                    x.fillStyle = gl; x.beginPath(); x.arc(cx, cy, 44, 0, Math.PI * 2); x.fill(); x.restore();
                    gb.paintOpacity = 230; drawEl(gb, e, cx, cy, 48); gb.paintOpacity = 255;
                }
            }
            b.baseTexture.update(); gb.baseTexture.update();
            // ป้ายชื่อ + คะแนน
            b.fontFace = $gameSystem.mainFontFace();
            const [s1, s2] = this.scores();
            this.drawSidePanel(b, 1, s1); this.drawSidePanel(b, 2, s2);
            const rl = [this._opt.same && "Same", this._opt.plus && "Plus", this._opt.open && "Open", this._opt.elemental && "Elemental"].filter(Boolean).join(" · ");
            if (rl) { b.fontSize = 16; b.outlineWidth = 4; b.textColor = "#ffe9b0"; b.drawText("กติกา: " + rl, BX, BY + BH + 2, BW, 22, "center"); }
        }
        // v1.5 แผงข้าง: หน้า → ชื่อ → คะแนน → (ล่าง) ช่องแสดงตัวละคร
        panelX(side) { return side === 1 ? 8 : Graphics.width - 8 - PW; }
        drawSidePanel(b, side, score) {
            const x0 = this.panelX(side), cx = x0 + PW / 2, ctx = b.context;
            const col = side === 1 ? "#9cc4ff" : "#ff9c90", glow = side === 1 ? "rgba(70,120,255,0.35)" : "rgba(230,70,60,0.35)";
            ctx.save();
            const PH = ORB ? 196 : 290;   // v1.8.1 คะแนนย้ายไปลูกแก้ว → แผงบนเตี้ยลง
            ctx.fillStyle = "rgba(10,6,2,0.55)"; ctx.fillRect(x0, 8, PW, PH);
            ctx.strokeStyle = "rgba(230,190,110,0.7)"; ctx.lineWidth = 2; ctx.strokeRect(x0 + 0.5, 8.5, PW - 1, PH - 1);
            // กรอบหน้า
            const fx = cx - 66, fy = 20;
            ctx.fillStyle = glow; ctx.fillRect(fx - 4, fy - 4, 140, 140);
            ctx.strokeStyle = "#e6be6e"; ctx.lineWidth = 3; ctx.strokeRect(fx - 4, fy - 4, 140, 140);
            ctx.restore();
            const fc = this._lrFace && this._lrFace[side];
            if (fc && fc.bmp && fc.bmp.isReady() && fc.bmp.width) {
                const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
                b.blt(fc.bmp, (fc.index % 4) * pw, Math.floor(fc.index / 4) * ph, pw, ph, fx, fy, 132, 132);
            } else { b.fontSize = 72; b.outlineWidth = 6; b.textColor = col; b.drawText("?", fx, fy + 20, 132, 90, "center"); }
            // ชื่อ
            b.fontSize = 22; b.outlineWidth = 5; b.textColor = col;
            b.drawText(side === 1 ? (this._lrPName || "คุณ") : (this._opt.name || "คู่ต่อสู้"), x0 + 6, 160, PW - 12, 30, "center");
            if (ORB) {   // v1.8.1 ลูกแก้วคะแนน (แทนวงกลมล่าง + ตัวการ์ตูน)
                const sy = Graphics.height - 120, ob = IMG["orb" + side], D = 196;
                if (ob && ob.isReady() && ob.width) b.blt(ob, 0, 0, ob.width, ob.height, cx - D / 2, sy - D / 2, D, D);
                b.fontSize = 18; b.outlineWidth = 5; b.outlineColor = "rgba(0,0,0,0.75)"; b.textColor = "#ffffff";
                b.drawText("คะแนน", cx - 80, sy - 62, 160, 24, "center");
                b.fontSize = 88; b.outlineWidth = 9; b.outlineColor = side === 1 ? "#14306e" : "#6e1420"; b.textColor = "#ffffff";
                b.drawText(String(score), cx - 90, sy - 44, 180, 100, "center");
                b.outlineColor = "rgba(0,0,0,0.5)";
                b.baseTexture.update();
                return;
            }
            // คะแนน
            b.fontSize = 16; b.outlineWidth = 4; b.textColor = "#ffe9b0"; b.drawText("คะแนน", x0 + 6, 196, PW - 12, 22, "center");
            b.fontSize = 64; b.outlineWidth = 8; b.textColor = side === 1 ? "#cfe0ff" : "#ffd0c8";
            b.drawText(String(score), x0 + 6, 214, PW - 12, 76, "center");
            // ช่องตัวละคร (วงกลมล่าง)
            const sy = Graphics.height - 120;
            ctx.save();
            const g = ctx.createRadialGradient(cx, sy, 10, cx, sy, 96);
            g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0.55)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, sy, 92, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#e6be6e"; ctx.lineWidth = 3; ctx.stroke();
            ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(cx, sy + 52, 44, 11, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            b.baseTexture.update();
        }
        lrSetupSides() {
            const o = this._opt, L = $gameParty.leader();
            const parse = v => { const m = String(v || "").split(","); return m[0] ? { name: m[0].trim(), index: Number(m[1] || 0) } : null; };
            this._lrPName = L ? L.name() : "คุณ";
            const pf = L ? { name: L.faceName(), index: L.faceIndex() } : null, ef = parse(o.face);
            const pc = L ? { name: L.characterName(), index: L.characterIndex() } : null, ec = parse(o.char) || (o.charName ? { name: o.charName, index: o.charIndex || 0 } : null);
            this._lrFace = { 1: pf && pf.name ? { bmp: ImageManager.loadFace(pf.name), index: pf.index } : null, 2: ef ? { bmp: ImageManager.loadFace(ef.name), index: ef.index } : null };
            this._lrChar = {};
            [[1, pc], [2, ec]].forEach(([side, c]) => {
                if (ORB || !c || !c.name) return;   // v1.8.1 ลูกแก้วคะแนน = ไม่มีตัวเดินในวงกลม
                const bmp = ImageManager.loadCharacter(c.name); bmp.smooth = false;
                const sp = new Sprite(bmp); sp.anchor.set(0.5, 1); sp.scale.set(2.6, 2.6);
                sp.x = this.panelX(side) + PW / 2; sp.y = Graphics.height - 120 + 58;
                sp._lrC = { name: c.name, index: c.index, big: ImageManager.isBigCharacter(c.name) };
                this._lrChar[side] = sp; this.addChildAt(sp, this.children.indexOf(this._ui) + 1);
            });
        }
        lrSetupChibi() {
            this._lrFocus = { 1: -1, 2: -1 };
            if (ORB) { this._lrChibi = null; return; }   // v1.8.1 ไม่มีตัวการ์ตูนในวงกลม
            this._lrChibi = {};
            // ตัวการ์ตูนประจำผู้เล่น = ของหัวหน้าทีม (id 1000+actorId) เช่น 1001 = พญาคันคาก
            const L = $gameParty.leader();
            this._lrDefChibi = { 1: L && CHIBI[1000 + L.actorId()] ? 1000 + L.actorId() : 0, 2: this._opt.chibi ? Number(this._opt.chibi) : 0 };
            const pre = id => { if (!id || !CHIBI[id]) return; ImageManager.loadPicture(chibiFile(id)).smooth = false; if (chibiFile(id, 1)) ImageManager.loadPicture(chibiFile(id, 1)).smooth = false; };
            Object.values(this._lrDefChibi).forEach(pre);
            [...(this._hand1 || []), ...(this._hand2 || [])].forEach(id => { if (id && CHIBI[id]) { const bm = ImageManager.loadPicture(chibiFile(id)); bm.smooth = false; } });
            [1, 2].forEach(side => {
                const sp = new Sprite(); sp.anchor.set(0.5, 1); sp.visible = false;
                sp.x = this.panelX(side) + PW / 2; sp._baseY = Graphics.height - 120 + 60; sp.y = sp._baseY;
                sp._anim = "idle"; sp._at = 0; sp._dir = side === 1 ? 1 : -1;
                this._lrChibi[side] = sp; this.addChildAt(sp, this.children.indexOf(this._ui) + 1);
            });
            this.lrChibi(1, 0); this.lrChibi(2, 0);
        }
        // เปลี่ยนตัวการ์ตูนในวงกลม (anim: enter / attack / hurt)
        lrChibi(side, id, anim) {
            if (!this._lrChibi) return;
            const sp = this._lrChibi[side];
            if (id != null) {
                const use = CHIBI[id] ? id : this._lrDefChibi[side];   // การ์ดไม่มีตัวการ์ตูน → ใช้ของผู้เล่น/คู่ต่อสู้
                if (use !== this._lrFocus[side]) {
                    this._lrFocus[side] = use;
                    sp._frames = use ? chibiFrames(use) : 1;
                    if (use && CHIBI[use]) { sp.bitmap = ImageManager.loadPicture(chibiFile(use)); sp.bitmap.smooth = false; sp.visible = true; if (!anim) anim = "enter"; }
                    else sp.visible = false;
                    sp._idleBmp = sp.bitmap; sp._atkBmp = use && chibiFile(use, 1) ? ImageManager.loadPicture(chibiFile(use, 1)) : null;
                    if (sp._atkBmp) sp._atkBmp.smooth = false;
                    sp._atkN = use ? chibiFrames(use, 1) : 1;
                }
            }
            if (this._lrChar && this._lrChar[side]) this._lrChar[side].visible = !sp.visible;
            if (anim && sp.visible) { sp._anim = anim; sp._at = 0; }
        }
        lrUpdateChibi() {
            if (!this._lrChibi) return;
            for (const side in this._lrChibi) {
                const sp = this._lrChibi[side]; if (!sp.visible) continue;
                sp._at++; const t = sp._at, d = sp._dir;
                let sx = 1, sy = 1, ox = 0, oy = 0, tone = null;
                const br = Math.sin(this._t * 0.08);
                if (sp._anim === "enter") {          // เด้งออกมา
                    const k = Math.min(1, t / 16), e = 1 + 0.25 * Math.sin(k * Math.PI) * (1 - k);
                    sx = sy = k * e; if (t >= 16) sp._anim = "idle";
                } else if (sp._anim === "attack" && sp._atkBmp && sp._atkBmp.isReady()) {   // มีภาพท่าโจมตี: เล่นเฟรม
                    if (sp.bitmap !== sp._atkBmp) sp.bitmap = sp._atkBmp;
                    ox = d * Math.sin(Math.min(1, t / 30) * Math.PI) * 14;
                    if (t >= 32) { sp._anim = "idle"; sp.bitmap = sp._idleBmp; }
                } else if (sp._anim === "attack") {  // ย่อ → กระโดดพุ่งเข้ากระดาน → ลงพื้น
                    if (t < 6) { sy = 1 - 0.18 * t / 6; sx = 1 + 0.12 * t / 6; }
                    else if (t < 20) { const k = (t - 6) / 14; oy = -Math.sin(k * Math.PI) * 46; ox = d * Math.sin(k * Math.PI) * 30; sy = 1.08; sx = 0.94; }
                    else if (t < 28) { const k = (t - 20) / 8; sy = 0.85 + 0.15 * k; sx = 1.12 - 0.12 * k; }
                    else sp._anim = "idle";
                } else if (sp._anim === "hurt") {    // สะดุ้ง สั่น แดง
                    if (t < 24) { ox = Math.sin(t * 1.9) * 7 * (1 - t / 24); sy = 0.94; tone = [120, -40, -40, 0]; }
                    else sp._anim = "idle";
                } else if ((sp._frames || 1) > 1) {  // มีแถวเฟรม: เฟรมทำท่าหายใจเอง
                    oy = 0;
                } else {                              // หายใจ
                    sy = 1 + 0.03 * br; sx = 1 - 0.015 * br; oy = -2 - 2 * br;
                }
                if (sp._anim !== "attack" && sp._idleBmp && sp.bitmap !== sp._idleBmp) sp.bitmap = sp._idleBmp;
                const atk = sp._anim === "attack" && sp._atkBmp && sp.bitmap === sp._atkBmp;
                const nf = atk ? sp._atkN : (sp._frames || 1);
                if (sp.bitmap && sp.bitmap.isReady() && sp.bitmap.width) {
                    const fw = Math.floor(sp.bitmap.width / nf);
                    const fi = atk ? Math.min(nf - 1, Math.floor(t / (30 / nf))) : sp._anim === "idle" ? Math.floor(this._t / 10) % nf : 0;
                    sp.setFrame(fi * fw, 0, fw, sp.bitmap.height);
                }
                sp.scale.set(sx * (Number(side) === 1 ? -1 : 1), sy); sp.x = this.panelX(Number(side)) + PW / 2 + ox; sp.y = sp._baseY + oy;   // ฝั่งเรากลับด้านให้หันเข้ากระดาน
                sp.setColorTone(tone || [0, 0, 0, 0]);
            }
        }
        lrSidesReady() {
            const all = [];
            if (this._lrFace) Object.values(this._lrFace).forEach(f => f && all.push(f.bmp));
            if (this._lrChar) Object.values(this._lrChar).forEach(c => all.push(c.bitmap));
            if (ORB) [IMG.orb1, IMG.orb2].forEach(bm => bm && all.push(bm));
            return all.every(bm => bm.isReady() || bm.isError());
        }
        lrUpdateChars() {
            if (!this._lrChar) return;
            const pat = [0, 1, 2, 1][Math.floor(this._t / 14) % 4];
            for (const side in this._lrChar) {
                const sp = this._lrChar[side], c = sp._lrC, bm = sp.bitmap;
                if (!bm.isReady() || !bm.width) continue;
                const pw = bm.width / (c.big ? 3 : 12), ph = bm.height / (c.big ? 4 : 8);
                const bx = c.big ? 0 : (c.index % 4) * 3, by = c.big ? 0 : Math.floor(c.index / 4) * 4;
                sp.setFrame((bx + pat) * pw, by * ph, pw, ph);   // หันหน้าลง
                sp.y = Graphics.height - 120 + 58 + Math.round(Math.sin(this._t * 0.06) * 2);
            }
        }
        // v1.5 ขยายดูการ์ด: เมาส์ชี้ / กดค้าง (มือถือ) / กด Shift ค้างตอนเลือกการ์ดในมือ
        lrZoomTarget() {
            const hits = [];
            const test = (s, side) => {
                if (!s || !s.faceUp || !s.visible) return;
                const w = CARD_W * Math.abs(s.scale.x) / 2, h = CARD_H * Math.abs(s.scale.y) / 2;
                if (Math.abs(TouchInput.x - s.x) < w && Math.abs(TouchInput.y - s.y) < h) hits.push({ s, side });
            };
            if (Input.isPressed("shift") && this._state === "player" && this._phase === "hand" && this._spr1 && this._spr1[this._sel]) return { s: this._spr1[this._sel], side: 1 };
            const pointing = TouchInput.isHovered && (this._lrMouseT || 0) > 0 || TouchInput.isLongPressed();
            if (!pointing) return null;
            (this._spr1 || []).forEach(s => test(s, 1)); (this._spr2 || []).forEach(s => test(s, 2));
            this._boardSpr.forEach((s, i) => test(s, this._board[i] ? this._board[i].o : 1));
            return hits.length ? hits[hits.length - 1] : null;
        }
        lrUpdateZoom() {
            if (!this._zoom) {
                this._zoom = new Sprite(); this._zoomCard = new Sprite_TTCard(allIds()[0], 1, true); this._zoomCard._base = 0.62; this._zoomCard.scale.set(0.62, 0.62);
                this._zoomText = new Sprite(new Bitmap(PW, 150));
                this._zoom.addChild(this._zoomCard); this._zoom.addChild(this._zoomText); this._zoom.visible = false; this.addChild(this._zoom);
            }
            if (TouchInput.isMoved && TouchInput.isMoved() || TouchInput.isHovered && TouchInput.isHovered()) this._lrMouseT = 90; else if (this._lrMouseT > 0) this._lrMouseT--;
            const busy = !["player", "ai", "intro"].includes(this._state);
            const t = busy ? null : this.lrZoomTarget();
            if (!t) { this._zoom.visible = false; this._zoomKey = ""; return; }
            const owner = t.s.owner, key = t.s.id + ":" + owner + ":" + t.side;
            this._zoom.visible = true;
            if (key === this._zoomKey) return;
            this._zoomKey = key;
            const zc = this._zoomCard; zc.id = t.s.id; zc.owner = owner; zc._lv = t.s._lv || 1; zc.refreshFace();
            const x0 = this.panelX(t.side);
            zc.x = x0 + PW / 2; zc.y = 8 + CARD_H * 0.62 / 2;
            const tb = this._zoomText.bitmap; tb.clear(); this._zoomText.x = x0; this._zoomText.y = 8 + CARD_H * 0.62 + 4;
            const c = card(t.s.id), ctx = tb.context;
            ctx.save(); ctx.fillStyle = "rgba(10,6,2,0.88)"; ctx.fillRect(0, 0, PW, 150); ctx.strokeStyle = "#e6be6e"; ctx.lineWidth = 2; ctx.strokeRect(1, 1, PW - 2, 148); ctx.restore();
            tb.fontFace = $gameSystem.mainFontFace(); tb.outlineWidth = 4;
            tb.fontSize = 20; tb.textColor = "#ffffff"; tb.drawText(c.name, 8, 4, PW - 16, 28, "center");
            let y = 34;
            if (c.el) { drawEl(tb, c.el, 20, y + 12, 22); tb.fontSize = 16; tb.textColor = "#cfe0ff"; tb.drawText("ธาตุ" + String(($dataSystem.elements || [])[c.el] || "").replace(/^ธาตุ/, ""), 36, y, PW - 44, 24, "left"); y += 26; }
            const sk = c.skill && SKILLS[c.skill];
            if (sk) {
                tb.fontSize = 17; tb.textColor = "#ffe27a"; tb.drawText("✦ " + sk.name, 8, y, PW - 16, 24, "left"); y += 24;
                tb.fontSize = 15; tb.textColor = "#f0e6d0";
                // ตัดบรรทัดที่ช่องว่างก่อน ถ้าคำยาวเกินค่อยตัดทีละตัว
                const lines = []; let line = "";
                for (const w of String(sk.desc).split(" ")) {
                    const t = line ? line + " " + w : w;
                    if (tb.measureTextWidth(t) <= PW - 20) { line = t; continue; }
                    if (line) lines.push(line);
                    line = "";
                    for (const ch of Array.from(w)) { if (tb.measureTextWidth(line + ch) > PW - 20) { lines.push(line); line = ""; } line += ch; }
                }
                if (line) lines.push(line);
                lines.slice(0, 4).forEach(l => { tb.drawText(l, 10, y, PW - 20, 20, "left"); y += 20; });
            } else { tb.fontSize = 15; tb.textColor = "#bdb3a0"; tb.drawText("ไม่มีความสามารถพิเศษ", 10, y, PW - 20, 22, "left"); }
            tb.baseTexture.update();
        }
        drawCellBadges(b, bd, cx, cy, e) {
            const ux = b.context, bx = cx - CW / 2 + 16, by = cy + CH / 2 - 18;
            if (bd.boost) {   // เกราะแข็ง/ตั้งโล่: เขียนเลขใหม่สีเขียวทับเลขด้านที่เพิ่ม
                const w = WIN[card(bd.id).tier] || WIN[1], ncx = w[2] - 40, ncy = w[1] + 50, D = 27;
                const pos = [[ncx, ncy - D], [ncx + D, ncy], [ncx, ncy + D], [ncx - D, ncy]][bd.boost.k];
                const px = cx - CW / 2 + pos[0] * SCALE, py = cy - CH / 2 + pos[1] * SCALE;
                ux.save(); ux.fillStyle = "rgba(10,60,20,0.95)"; ux.strokeStyle = "#7dff9a"; ux.lineWidth = 1.5;
                ux.beginPath(); ux.arc(px, py, 11, 0, Math.PI * 2); ux.fill(); ux.stroke(); ux.restore();
                b.fontSize = 18; b.outlineWidth = 3; b.textColor = "#9dffb0"; b.drawText(numText(bd.v[bd.boost.k]), px - 12, py - 12, 24, 24, "center");
            }
            if (bd.mod) {
                ux.save(); ux.fillStyle = bd.mod > 0 ? "rgba(40,150,60,0.92)" : "rgba(170,40,40,0.92)";
                ux.beginPath(); ux.arc(bx, by, 15, 0, Math.PI * 2); ux.fill(); ux.strokeStyle = "#fff"; ux.lineWidth = 2; ux.stroke(); ux.restore();
                b.fontSize = 18; b.outlineWidth = 3; b.textColor = "#ffffff"; b.drawText((bd.mod > 0 ? "+" : "") + bd.mod, bx - 15, by - 13, 30, 26, "center");
            }
            if (e) drawEl(b, e, bx + (bd.mod ? 26 : 0), by, 22);
            if (bd.shield || bd.guard) {
                const sx = cx + CW / 2 - 16, sy = cy + CH / 2 - 20;
                ux.save(); ux.fillStyle = bd.shield ? "rgba(90,170,255,0.95)" : "rgba(230,190,90,0.95)"; ux.strokeStyle = "#fff"; ux.lineWidth = 2;
                ux.beginPath(); ux.moveTo(sx - 11, sy - 12); ux.lineTo(sx + 11, sy - 12); ux.lineTo(sx + 11, sy + 1); ux.quadraticCurveTo(sx + 9, sy + 11, sx, sy + 15); ux.quadraticCurveTo(sx - 9, sy + 11, sx - 11, sy + 1); ux.closePath(); ux.fill(); ux.stroke(); ux.restore();
            }
        }
        scores() {
            let a = 0, c = 0;
            this._board.forEach(x => { if (x) x.o === 1 ? a++ : c++; });
            a += (this._hand1 || []).filter(v => v != null).length; c += (this._hand2 || []).filter(v => v != null).length;
            return [a, c];
        }
        banner(text, color = "#ffffff", dur = 60) {
            const b = this._banner.bitmap; b.clear();
            const x = b.context; x.save();
            const g = x.createLinearGradient(0, 0, Graphics.width, 0);
            g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(0,0,0,0.75)"); g.addColorStop(1, "rgba(0,0,0,0)");
            x.fillStyle = g; x.fillRect(0, 10, Graphics.width, 70); x.restore();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 40; b.outlineWidth = 7; b.textColor = color;
            b.drawText(text, 0, 15, Graphics.width, 60, "center");
            this._bannerT = dur; this._banner.opacity = 255;
        }
        start() { super.start(); }
        handPos(owner, i) { return [owner === 1 ? BX - 66 : BX + BW + 66, 80 + i * 116]; }
        setupGame() {
            const o = this._opt;
            this._hand1 = this._deck.slice(); this._hand2 = o.deck.slice(0, 5);
            // v1.8.0 การ์ดมาเป็นสำรับ (คว่ำ) แล้วค่อยคลี่ออก 5 ใบหลังโยนหัวก้อย
            const mkStack = (ids, owner) => ids.map((id, i) => {
                const s = new Sprite_TTCard(id, owner, false); s._base = HS; s.scale.set(HS, HS);
                const [hx] = this.handPos(owner, 2), sy = this.stackY();
                s.x = hx + (owner === 1 ? -260 : 260); s.y = sy - i * 3;
                s.moveTo(hx, sy - i * 3, 24 + i * 2); s._lrOpen = owner === 1 || !!o.open;
                this._layer.addChild(s); return s;
            });
            this._spr1 = mkStack(this._hand1, 1);
            this._spr2 = mkStack(this._hand2, 2);
            this._layer.addChild(this._cursor);
            this._sel = 0; this._cell = 4;
            // v1.3 Elemental: ช่องธาตุ 1-4 ช่อง (ครึ่งหนึ่งสุ่มจากธาตุของการ์ดในมือ)
            this._cellEl = null;
            if (o.elemental) {
                const pool = [...this._hand1, ...this._hand2].map(id => card(id).el).filter(e => e);
                const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5).slice(0, 1 + Math.floor(Math.random() * 4));
                this._cellEl = Array(9).fill(0);
                cells.forEach(i => { this._cellEl[i] = pool.length && Math.random() < 0.5 ? pool[Math.floor(Math.random() * pool.length)] : 2 + Math.floor(Math.random() * 8); });
            }
            o.cellEl = this._cellEl;
            this._handMod = { 1: [0, 0, 0, 0, 0], 2: [0, 0, 0, 0, 0] }; o.handMod = this._handMod;
            this._turn = Math.random() < 0.5 ? 1 : 2;
            this.drawBoardBg();
            this._lrRedrawWhenReady = true;
            AudioManager.playSe({ name: "Book1", volume: 80, pitch: 90, pan: 0 });
            this.lrSetupCoin();
            this._state = "coinPick"; this._t = 0;
        }
        stackY() { return 80 + 2 * 116; }
        // ---- v1.8.0 โยนหัวก้อย ----
        lrCoinBitmap(head) {
            const R = 64, b = new Bitmap(R * 2 + 8, R * 2 + 8), x = b.context, c = R + 4;
            x.save();
            const g = x.createRadialGradient(c - 18, c - 22, 6, c, c, R);
            g.addColorStop(0, head ? "#fff4c0" : "#f2f2f2"); g.addColorStop(0.55, head ? "#e8b440" : "#b8b8c0"); g.addColorStop(1, head ? "#8a5a14" : "#5c5c68");
            x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, Math.PI * 2); x.fill();
            x.lineWidth = 5; x.strokeStyle = head ? "#5a3608" : "#3a3a44"; x.stroke();
            x.lineWidth = 2; x.strokeStyle = head ? "rgba(255,240,180,0.9)" : "rgba(255,255,255,0.8)";
            x.beginPath(); x.arc(c, c, R - 10, 0, Math.PI * 2); x.stroke();
            for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; x.beginPath(); x.arc(c + Math.cos(a) * (R - 5), c + Math.sin(a) * (R - 5), 2, 0, Math.PI * 2); x.fillStyle = x.strokeStyle; x.fill(); }
            x.restore();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 38; b.outlineWidth = 6; b.outlineColor = head ? "#5a3608" : "#30303a"; b.textColor = "#ffffff";
            b.drawText(head ? "หัว" : "ก้อย", 0, c - 26, R * 2 + 8, 52, "center");
            return b;
        }
        lrBtnBitmap(text, on) {
            const b = new Bitmap(170, 62), x = b.context;
            x.save(); x.fillStyle = on ? "rgba(120,70,10,0.95)" : "rgba(20,12,6,0.85)"; x.strokeStyle = on ? "#ffe08a" : "#9a7a44"; x.lineWidth = on ? 4 : 2;
            x.beginPath(); if (x.roundRect) x.roundRect(3, 3, 164, 56, 14); else x.rect(3, 3, 164, 56); x.fill(); x.stroke(); x.restore();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 30; b.outlineWidth = 5; b.textColor = on ? "#fff3c0" : "#d8c8a0";
            b.drawText(text, 0, 6, 170, 50, "center"); return b;
        }
        lrSetupCoin() {
            this._coinBm = [this.lrCoinBitmap(true), this.lrCoinBitmap(false)];
            const cs = new Sprite(this._coinBm[0]); cs.anchor.set(0.5, 0.5); cs.x = Graphics.width / 2; cs.y = this.lrCoinY(); cs.scale.set(0, 0);
            this._coin = cs; this.addChild(cs);
            this._coinBtns = [0, 1].map(i => { const s = new Sprite(); s.anchor.set(0.5, 0.5); s.x = Graphics.width / 2 + (i ? 110 : -110); s.y = Graphics.height / 2 + 90; s.opacity = 0; this.addChild(s); return s; });
            this._coinSel = 0; this._coinPick = -1; this.lrRefreshCoinBtns();
            this.banner("เลือก หัว หรือ ก้อย — ทายถูกได้เล่นก่อน", "#ffe9a0", 9999);
        }
        lrCoinY() { return Graphics.height / 2 - 140; }
        lrRefreshCoinBtns() { this._coinBtns.forEach((s, i) => { s.bitmap = this.lrBtnBitmap(i ? "ก้อย" : "หัว", i === this._coinSel); s.scale.set(i === this._coinSel ? 1.08 : 1); }); }
        lrUpdateCoinPick() {
            const cs = this._coin, k = Math.min(1, this._t / 18);
            cs.scale.set(k, k); cs.rotation = Math.sin(this._t * 0.05) * 0.06;
            this._coinBtns.forEach(s => { s.opacity = Math.min(255, this._t * 16); });
            if (this._t < 14) return;
            let sel = this._coinSel;
            if (Input.isRepeated("left")) sel = 0; else if (Input.isRepeated("right")) sel = 1;
            if (TouchInput.isMoved && TouchInput.isMoved() || TouchInput.isTriggered()) {
                this._coinBtns.forEach((s, i) => { if (Math.abs(TouchInput.x - s.x) < 85 && Math.abs(TouchInput.y - s.y) < 31) sel = i; });
            }
            if (sel !== this._coinSel) { this._coinSel = sel; SoundManager.playCursor(); this.lrRefreshCoinBtns(); }
            const hit = TouchInput.isTriggered() && this._coinBtns.some(s => Math.abs(TouchInput.x - s.x) < 85 && Math.abs(TouchInput.y - s.y) < 31);
            if (Input.isTriggered("ok") || hit) {
                this._coinPick = this._coinSel; SoundManager.playOk();
                // ผลเหรียญ: ทายถูก = ผู้เล่นเริ่มก่อน (สุ่ม 50/50)
                this._coinResult = Math.random() < 0.5 ? 0 : 1;
                this._turn = this._coinResult === this._coinPick ? 1 : 2;
                this._coinBtns.forEach((s, i) => { if (i !== this._coinPick) s.opacity = 90; });
                this._bannerT = 20;
                AudioManager.playSe({ name: "Coin", volume: 90, pitch: 100, pan: 0 });
                this._state = "coinFlip"; this._t = 0;
            }
        }
        lrUpdateCoinFlip() {
            const cs = this._coin, D = 74, t = this._t, k = Math.min(1, t / D);
            if (t < D) {
            const spins = 7, ang = (1 - Math.pow(1 - k, 2)) * spins * Math.PI * 2 + (this._coinResult ? Math.PI : 0);
            const face = Math.cos(ang) >= 0 ? 0 : 1;
            if (cs.bitmap !== this._coinBm[face]) cs.bitmap = this._coinBm[face];
            const h = Math.sin(Math.PI * k) * 70;
            cs.y = this.lrCoinY() - h; cs.scale.set(1 + h / 140, Math.max(0.06, Math.abs(Math.cos(ang))) * (1 + h / 140)); cs.rotation = 0;
            }
            if (t === D) {
                cs.bitmap = this._coinBm[this._coinResult]; cs.y = this.lrCoinY(); cs.scale.set(1.15, 1.15);
                AudioManager.playSe({ name: "Coin", volume: 90, pitch: 70, pan: 0 });
                const nm = this._opt.name || "คู่ต่อสู้", r = this._coinResult ? "ก้อย" : "หัว";
                this.banner(r + "! " + (this._turn === 1 ? "คุณเริ่มก่อน" : nm + " เริ่มก่อน"), this._turn === 1 ? "#9fe4ff" : "#ffb0c0", 80);
                if (this._turn === 1) SoundManager.playOk(); else SoundManager.playBuzzer();
            }
            if (t > D && t < D + 10) { const e = (t - D) / 10; cs.scale.set(1.15 - 0.15 * e, 1.15 - 0.15 * e); }
            if (t > D + 50) {
                cs.opacity -= 25; this._coinBtns.forEach(s => s.opacity -= 25);
                if (cs.opacity <= 0) { this.lrCoinCleanup(); this.lrStartDeal(); }
            }
        }
        lrCoinCleanup() {
            if (this._coin) { this.removeChild(this._coin); this._coin = null; }
            (this._coinBtns || []).forEach(s => this.removeChild(s)); this._coinBtns = null;
        }
        // ---- v1.8.0 คลี่สำรับออกเป็น 5 ใบ ----
        lrStartDeal() {
            this._dealQ = [];
            for (let i = 0; i < 5; i++) {
                const a = this._turn === 1 ? 1 : 2, b2 = 3 - a;
                this._dealQ.push({ o: a, i, at: i * 14 }, { o: b2, i, at: i * 14 + 7 });
            }
            this._state = "deal"; this._t = 0;
        }
        lrUpdateDeal() {
            const t = this._t;
            this._dealQ.forEach(q => {
                if (q.done || t < q.at) return;
                q.done = true;
                const s = (q.o === 1 ? this._spr1 : this._spr2)[q.i]; if (!s) return;
                const [x, y] = this.handPos(q.o, q.i);
                this._layer.removeChild(s); this._layer.addChild(s);
                s.moveTo(x, y, 18);
                if (s._lrOpen) { s.faceUp = true; s.flipTo(s.owner, 18); }
                AudioManager.playSe({ name: "Book1", volume: 70, pitch: 120 + q.i * 6, pan: q.o === 1 ? -40 : 40 });
            });
            if (this._dealQ.every(q => q.done) && ![...this._spr1, ...this._spr2].some(s => s && s.isBusy())) {
                this._layer.removeChild(this._cursor); this._layer.addChild(this._cursor);
                this._state = "intro"; this._t = 40;
            }
        }
        // ---- เลือกการ์ด 5 ใบ ----
        setupDeckSelect() {
            if (LR_TT.total() < 5) STARTER.forEach(id => LR_TT.gain(id, 1));
            const ids = allIds().filter(id => LR_TT.count(id) > 0);
            this._deck = [];
            const r = new Rectangle(40, 70, 520, Graphics.height - 220);
            const w = new Window_TTDeck(r, ids, this); w.setHandler("ok", this.onDeckOk.bind(this)); w.setHandler("cancel", this.onDeckCancel.bind(this));
            this._deckWin = w; this.addWindow(w); w.activate(); w.select(ids.length ? 2 : 0);
            // v1.6.6 ซ่อนรายการ: การ์ดใบเดียวกลางเสื่อ + ลูกศรขึ้นลง (ยังใช้หน้าต่างรับปุ่มอยู่เบื้องหลัง)
            w.alpha = 0; w.processTouch = function() {};   // ซ่อนด้วย alpha (visible=false จะรับปุ่มไม่ได้)
            this._preview = new Sprite_TTCard(ids[0] || allIds()[0], 1, true); this._preview.scale.set(DK_S, DK_S); this._preview._base = DK_S;
            this._preview.x = DK_X; this._preview.y = DK_Y; this.addChild(this._preview);
            this._deckUi = new Sprite(new Bitmap(Graphics.width, Graphics.height)); this.addChild(this._deckUi);
            this._arrUp = this.lrArrowSprite(-1); this._arrDn = this.lrArrowSprite(1); this.addChild(this._arrUp); this.addChild(this._arrDn);
            this._deckKey = "";
            this._deckRow = new Sprite(new Bitmap(Graphics.width, 140)); this._deckRow.y = Graphics.height - 145; this.addChild(this._deckRow);
            this._help = new Sprite(new Bitmap(Graphics.width, 60)); this.addChild(this._help);
            const h = this._help.bitmap; h.fontFace = $gameSystem.mainFontFace(); h.fontSize = 24; h.outlineWidth = 5;
            h.drawText("เลือกการ์ด 5 ใบ  เจอ: " + (this._opt.name || "คู่ต่อสู้"), 40, 12, Graphics.width - 80, 36, "left");
            h.fontSize = 17; h.outlineWidth = 4; h.textColor = "#ffe9b0";
            h.drawText("↑↓ เลือกการ์ด   ยืนยัน = ใส่เด็ค   ยกเลิก = เอาใบล่าสุดออก", 40, 40, Graphics.width - 80, 22, "left");
            this.refreshDeckRow(); this._state = "deck";
        }
        refreshDeckRow() {
            const b = this._deckRow.bitmap; b.clear();
            for (let i = 0; i < 5; i++) {
                const x = 60 + i * 96;
                b.fillRect(x, 6, 86, 128, "rgba(0,0,0,0.35)");
                const id = this._deck[i];
                if (id) { const cb = cardBitmap(id, 1); b.blt(cb, 0, 0, CARD_W, CARD_H, x, 6, 86, 128); }
            }
            if (this._deckWin) this._deckWin.refresh();
        }
        onDeckOk() {
            const w = this._deckWin, item = w.item();
            if (item === "auto") {
                const pool = []; allIds().forEach(id => { for (let k = 0; k < LR_TT.count(id); k++) pool.push(id); });
                pool.sort((a, b) => valsOf(b, 1).reduce((p, q) => p + q) - valsOf(a, 1).reduce((p, q) => p + q));
                this._deck = pool.slice(0, 5);
            } else if (item === "go") {
                if (this._deck.length < 5) { SoundManager.playBuzzer(); w.activate(); return; }
            } else if (item != null) {
                const used = this._deck.filter(x => x === item).length;
                if (this._deck.length < 5 && used < LR_TT.count(item)) this._deck.push(item); else SoundManager.playBuzzer();
            }
            this.refreshDeckRow();
            if (this._deck.length === 5 && (item === "go" || item === "auto")) { this.endDeckSelect(); return; }
            w.activate();
        }
        onDeckCancel() {
            if (this._deck.length) { this._deck.pop(); this.refreshDeckRow(); this._deckWin.activate(); return; }
            this.finish(0);
        }
        lrArrowSprite(dir) {   // ลูกศรคู่ ^^ / vv
            const b = new Bitmap(64, 44), x = b.context;
            x.save(); x.strokeStyle = "#ffd34d"; x.lineWidth = 6; x.lineJoin = "round"; x.lineCap = "round"; x.shadowColor = "#000"; x.shadowBlur = 6;
            for (const o of [0, 16]) { x.beginPath(); const y0 = dir < 0 ? 30 - o : 14 + o; x.moveTo(10, y0); x.lineTo(32, y0 + 14 * dir); x.lineTo(54, y0); x.stroke(); }
            x.restore(); b.baseTexture.update();
            const sp = new Sprite(b); sp.anchor.set(0.5, 0.5); sp.x = DK_X; sp._baseY = DK_Y + dir * (CARD_H * DK_S / 2 + 30); sp.y = sp._baseY; sp._dir = dir; return sp;
        }
        lrUpdateDeckUi() {
            const w = this._deckWin; if (!w) return;
            const it = w.item(), n = w.maxItems(), idx = w.index();
            const bob = Math.sin(this._t * 0.12) * 4;
            this._arrUp.y = this._arrUp._baseY - bob; this._arrDn.y = this._arrDn._baseY + bob;
            this._arrUp.opacity = 255; this._arrDn.opacity = 255;
            // แตะ/คลิก/ล้อเมาส์
            if (w.active) {
                const hit = (sp, r) => Math.abs(TouchInput.x - sp.x) < r && Math.abs(TouchInput.y - sp.y) < r;
                if (TouchInput.isTriggered()) {
                    if (hit(this._arrUp, 34)) { w.cursorUp(true); SoundManager.playCursor(); }
                    else if (hit(this._arrDn, 34)) { w.cursorDown(true); SoundManager.playCursor(); }
                    else if (Math.abs(TouchInput.x - DK_X) < CARD_W * DK_S / 2 && Math.abs(TouchInput.y - DK_Y) < CARD_H * DK_S / 2) { w.processOk(); }
                } else if (TouchInput.wheelY > 0) { w.cursorDown(true); SoundManager.playCursor(); }
                else if (TouchInput.wheelY < 0) { w.cursorUp(true); SoundManager.playCursor(); }
            }
            const key = idx + ":" + this._deck.length + ":" + this._deck.join(",");
            if (key === this._deckKey) return;
            this._deckKey = key;
            const b = this._deckUi.bitmap; b.clear(); b.fontFace = $gameSystem.mainFontFace();
            const cw = CARD_W * DK_S, ch = CARD_H * DK_S;
            if (typeof it === "number") {
                this._preview.visible = true;
                if (this._preview.id !== it) { this._preview.id = it; this._preview._lv = LR_TT.level(it); this._preview.refreshFace(); }
                const left = LR_TT.count(it) - this._deck.filter(x => x === it).length;
                this.lrDeckLabel(b, (idx - 1) + " / " + (n - 2) + "     คงเหลือ ×" + left, left > 0 ? "#ffffff" : "#9a8f80");
                this._preview.setColorTone(left > 0 ? [0, 0, 0, 0] : [-40, -40, -40, 180]);
            } else {
                this._preview.visible = false;
                const ctx = b.context; ctx.save();
                ctx.fillStyle = "rgba(20,12,4,0.88)"; ctx.strokeStyle = "#e6be6e"; ctx.lineWidth = 3;
                ctx.fillRect(DK_X - cw / 2, DK_Y - ch / 2, cw, ch); ctx.strokeRect(DK_X - cw / 2, DK_Y - ch / 2, cw, ch); ctx.restore();
                b.fontSize = 26; b.outlineWidth = 6; b.textColor = "#ffe27a";
                if (it === "auto") {
                    b.drawText("จัดเด็คอัตโนมัติ", DK_X - cw / 2, DK_Y - 40, cw, 36, "center");
                    b.fontSize = 18; b.textColor = "#f0e6d0"; b.drawText("เลือกใบแรงสุด 5 ใบ แล้วเริ่มเลย", DK_X - cw / 2, DK_Y + 4, cw, 26, "center");
                } else {
                    const d = this._deck.length;
                    b.textColor = d === 5 ? "#9dffb0" : "#ffe27a"; b.drawText("เริ่มเล่น", DK_X - cw / 2, DK_Y - 40, cw, 36, "center");
                    b.fontSize = 20; b.textColor = "#f0e6d0"; b.drawText("เด็ค " + d + " / 5" + (d < 5 ? "  (ยังไม่ครบ)" : ""), DK_X - cw / 2, DK_Y + 4, cw, 28, "center");
                }
                this.lrDeckLabel(b, it === "auto" ? "ตัวเลือก 1 / 2" : "ตัวเลือก 2 / 2", "#ffffff");
            }
            b.baseTexture.update();
        }
        lrDeckLabel(b, text, color) {
            const y = DK_Y + CARD_H * DK_S / 2 + 58, ctx = b.context;
            ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(DK_X - 130, y - 2, 260, 28); ctx.restore();
            b.fontSize = 18; b.outlineWidth = 4; b.textColor = color; b.drawText(text, DK_X - 130, y, 260, 24, "center");
        }
        endDeckSelect() {
            this._deckWin.close(); this._deckWin.deactivate(); this._preview.visible = false; this._deckRow.visible = false; this._help.visible = false;
            if (this._deckUi) this._deckUi.visible = false; if (this._arrUp) { this._arrUp.visible = false; this._arrDn.visible = false; }
            this.setupGame();
        }
        // ---- ลูปหลัก ----
        update() {
            super.update();
            this._t++;
            if (["coinPick", "coinFlip", "deal", "intro", "player", "ai", "anim", "result"].includes(this._state)) {
                if (!this._lrFace) { this.lrSetupSides(); this.lrSetupChibi(); }
                if (this._lrRedrawWhenReady && this.lrSidesReady()) { this._lrRedrawWhenReady = false; this.drawBoardBg(); }
                this.lrUpdateChars(); this.lrUpdateZoom(); this.lrUpdateChibi(); this.lrUpdateCellFx();
                if (this._state === "player" && this._hand1[this._sel] != null) this.lrChibi(1, this._hand1[this._sel]);
            } else if (this._zoom) this._zoom.visible = false;
            if (this._bannerT > 0 && --this._bannerT < 20) this._banner.opacity = this._bannerT * 12;
            if (this._cursor.visible) this._cursor.opacity = 170 + 85 * Math.sin(this._t * 0.15);
            switch (this._state) {
                case "loading": if (allReady()) { if (this._opt.playerDeck) { this._deck = this._opt.playerDeck.slice(0, 5); this.setupGame(); } else this.setupDeckSelect(); } break;
                case "deck": this.lrUpdateDeckUi(); break;
                case "coinPick": this.lrUpdateCoinPick(); break;
                case "coinFlip": this.lrUpdateCoinFlip(); break;
                case "deal": this.lrUpdateDeal(); break;
                case "intro": if (this._t > 70) this.nextTurn(); break;
                case "player": this.updatePlayer(); break;
                case "ai": if (this._t > 36) this.doAi(); break;
                case "anim": this.updateAnim(); break;
                case "result": if (this._t > 100 || (this._t > 30 && (Input.isTriggered("ok") || TouchInput.isTriggered()))) this.afterResult(); break;
                case "reward": this.updateReward(); break;
                case "end": if (this._t > 50 || (this._t > 15 && (Input.isTriggered("ok") || TouchInput.isTriggered()))) this.finish(this._result); break;
            }
        }
        nextTurn() {
            this.drawBoardBg();
            if (this._board.every(Boolean)) return this.gameOver();
            this._t = 0;
            if (this._turn === 1) { this._state = "player"; this._phase = "hand"; this.fixSel(0); this.layoutHand(); }
            else { this._state = "ai"; this._cursor.visible = false; }
        }
        fixSel(dir) {
            const h = this._hand1; if (h[this._sel] != null && dir === 0) return;
            for (let k = 0; k < 5; k++) { this._sel = (this._sel + (dir || 1) + 5) % 5; if (h[this._sel] != null) return; }
        }
        layoutHand() {
            this._spr1.forEach((s, i) => { if (!s || this._hand1[i] == null) return; const [x, y] = this.handPos(1, i); s.moveTo(x + (this._state === "player" && i === this._sel ? 18 : 0), y, 6); });
        }
        updatePlayer() {
            const h = this._hand1;
            // แตะจอ
            if (TouchInput.isTriggered()) {
                const tx = TouchInput.x, ty = TouchInput.y;
                for (let i = 0; i < 5; i++) {
                    if (h[i] == null) continue; const s = this._spr1[i];
                    if (Math.abs(tx - s.x) < HW / 2 && Math.abs(ty - s.y) < 58) { this._sel = i; this._phase = "cell"; SoundManager.playCursor(); this.layoutHand(); this.showCursor(); return; }
                }
                for (let i = 0; i < 9; i++) {
                    const [cx, cy] = cellPos(i);
                    if (Math.abs(tx - cx) < CW / 2 && Math.abs(ty - cy) < CH / 2) { this._cell = i; if (!this._board[i]) return this.place(1, this._sel, i); SoundManager.playBuzzer(); return; }
                }
            }
            if (this._phase === "hand") {
                if (Input.isRepeated("down")) { this.fixSel(1); SoundManager.playCursor(); this.layoutHand(); }
                else if (Input.isRepeated("up")) { this.fixSel(-1); SoundManager.playCursor(); this.layoutHand(); }
                else if (Input.isTriggered("ok")) { this._phase = "cell"; SoundManager.playOk(); if (this._board[this._cell]) this._cell = this._board.findIndex(c => !c); this.showCursor(); }
            } else {
                let r = Math.floor(this._cell / 3), c = this._cell % 3, mv = false;
                if (Input.isRepeated("up") && r > 0) { r--; mv = true; } else if (Input.isRepeated("down") && r < 2) { r++; mv = true; }
                else if (Input.isRepeated("left") && c > 0) { c--; mv = true; } else if (Input.isRepeated("right") && c < 2) { c++; mv = true; }
                if (mv) { this._cell = r * 3 + c; SoundManager.playCursor(); this.showCursor(); }
                else if (Input.isTriggered("ok")) { if (this._board[this._cell]) SoundManager.playBuzzer(); else this.place(1, this._sel, this._cell); }
                else if (Input.isTriggered("cancel")) { SoundManager.playCancel(); this._phase = "hand"; this._cursor.visible = false; }
            }
        }
        showCursor() { const [x, y] = cellPos(this._cell); this._cursor.x = x; this._cursor.y = y; this._cursor.visible = true; }
        doAi() {
            const mv = aiMove(this._board, this._hand2, 2, this._opt);
            if (!mv) return this.gameOver();
            this.place(2, mv.hi, mv.cell);
        }
        place(owner, hi, cell) {
            const hand = owner === 1 ? this._hand1 : this._hand2, sprs = owner === 1 ? this._spr1 : this._spr2;
            const id = hand[hi]; hand[hi] = null;
            const s = sprs[hi]; sprs[hi] = null;
            this.lrChibi(owner, id); this.lrChibi(owner, null, "attack");
            if (!s.faceUp) { s.faceUp = true; s.refreshFace(); }
            const [x, y] = cellPos(cell); s.moveTo(x, y, 14, SCALE);
            this._layer.removeChild(s); this._layer.addChild(s);
            const hm = this._handMod ? this._handMod[owner][hi] || 0 : 0;
            if (hm) s.setColorTone([0, 0, 0, 0]);
            this._board[cell] = makeCell(id, cell, owner, this._cellEl, hm); this._boardSpr[cell] = s;
            if (this._cellEl && this._cellEl[cell]) {
                const up = card(id).el === this._cellEl[cell];
                AudioManager.playSe({ name: up ? "Saint5" : "Down2", volume: 70, pitch: up ? 120 : 100, pan: 0 });
            }
            // v1.4 ความสามารถตอนลงการ์ด
            const fx = placeEffects(this._board, cell);
            const sk = card(id).skill;
            if (sk === "curse") {
                const opp = 3 - owner, oh = opp === 1 ? this._hand1 : this._hand2, os = opp === 1 ? this._spr1 : this._spr2;
                const left = oh.map((x, i) => x != null ? i : -1).filter(i => i >= 0);
                if (left.length) { const k = left[Math.floor(Math.random() * left.length)]; this._handMod[opp][k] -= 1; if (os[k]) os[k].setColorTone([40, -40, 60, 60]); fx.push({ hand: opp, idx: k, d: -1 }); }
            }
            this._cursor.visible = false;
            AudioManager.playSe({ name: "Book1", volume: 80, pitch: 110, pan: 0 });
            const before = this._board.map(c => c && c.o);
            const waves = resolve(this._board, cell, this._opt);
            // ป้าย Same/Plus/Combo
            this._tasks = [{ wait: 16 }];
            if (HOLO || sk) this._tasks.push({ holo: cell, id, owner, skill: sk, fx });
            if (waves.blocked && waves.blocked.length) this._tasks.push({ banner: "เกราะกันไว้!" , blocked: waves.blocked });
            waves.forEach((w, k) => {
                if (k === 0) {
                    const sp = this.specialName(before, cell, w);
                    if (sp) this._tasks.push({ banner: sp });
                } else this._tasks.push({ banner: "Combo!" });
                this._tasks.push({ flip: w, owner }, { wait: 22 });
            });
            this._state = "anim"; this._t = 0;
            this.layoutHand();
        }
        specialName(before, cell, wave) {
            if (!this._opt.same && !this._opt.plus) return "";
            const me = this._board[cell], ns = neighbors(cell).filter(([, j]) => this._board[j] && j !== cell);
            if (this._opt.same && ns.filter(([d, j]) => me.v[d] === this._board[j].v[(d + 2) % 4]).length >= 2 && wave.some(j => ns.some(([d, k]) => k === j && me.v[d] === this._board[j].v[(d + 2) % 4]))) return "Same!";
            if (this._opt.plus) {
                const sums = {}; ns.forEach(([d, j]) => { const s = me.v[d] + this._board[j].v[(d + 2) % 4]; sums[s] = (sums[s] || 0) + 1; });
                if (Object.values(sums).some(n => n >= 2)) return "Plus!";
            }
            return "";
        }
        updateAnim() {
            if (this._layer.children.some(s => s.isBusy && s.isBusy())) return;
            const t = this._tasks[0];
            if (!t) { this._turn = 3 - this._turn; this.nextTurn(); return; }
            if (t.wait != null) { if (--t.wait <= 0) this._tasks.shift(); return; }
            if (t.holo != null) { if (this.updateHolo(t)) this._tasks.shift(); return; }
            if (t.banner) { this.banner(t.banner, "#ffd34d", 50); AudioManager.playSe({ name: "Skill2", volume: 80, pitch: 120, pan: 0 }); this._tasks.shift(); this._tasks.unshift({ wait: 30 }); return; }
            if (t.flip) {
                t.flip.forEach(j => this._boardSpr[j].flipTo(t.owner));
                if (t.flip.length) { this.lrChibi(t.owner, null, "attack"); this.lrChibi(3 - t.owner, null, "hurt"); }
                AudioManager.playSe({ name: "Flash1", volume: 70, pitch: t.owner === 1 ? 130 : 95, pan: 0 });
                this._tasks.shift(); this.drawBoardBg();
            }
        }
        // v1.4 โฮโลแกรมมอนสเตอร์โผล่จากการ์ด
        holoBitmaps() {
            if (this._holoScan) return;
            const sc = new Bitmap(256, 256), x = sc.context;
            for (let y = 0; y < 256; y += 4) { x.fillStyle = "rgba(255,255,255,0.55)"; x.fillRect(0, y, 256, 1.5); }
            sc.baseTexture.update(); this._holoScan = sc;
            const bm = new Bitmap(120, 260), y = bm.context, g = y.createLinearGradient(0, 260, 0, 0);
            g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
            y.fillStyle = g; y.beginPath(); y.moveTo(38, 260); y.lineTo(82, 260); y.lineTo(120, 0); y.lineTo(0, 0); y.closePath(); y.fill();
            bm.baseTexture.update(); this._holoBeam = bm;
        }
        updateHolo(t) {
            const H = t.h;
            if (!H) {
                const hk = HOLOIMG[t.id], art = (hk && IMG["h" + t.id]) || IMG["a" + t.id], [cx, cy] = cellPos(t.holo);
                const fwh = hk && String(hk).includes("@") ? String(hk).split("@")[1].split("x").map(Number) : [0, 0];
                const col = t.owner === 1 ? [70, 200, 255] : [255, 90, 120];
                const H2 = t.h = { k: 0, cx, cy, col, fired: false };
                if (!HOLO || !art || !art.width) { H2.skip = true; return false; }
                this.holoBitmaps();
                const c = new Sprite(); c.x = cx; c.y = cy + CH * 0.18; this.addChild(c); H2.c = c;
                const beam = new Sprite(this._holoBeam); beam.anchor.set(0.5, 1); beam.blendMode = 1; beam.setBlendColor([...col, 255]); beam.opacity = 0; c.addChild(beam); H2.beam = beam;
                const ring = new Sprite(new Bitmap(140, 50)); ring.anchor.set(0.5, 0.5);
                const rx = ring.bitmap.context, rg = rx.createRadialGradient(70, 25, 4, 70, 25, 68);
                rg.addColorStop(0, "rgba(255,255,255,0.9)"); rg.addColorStop(0.5, "rgba(255,255,255,0.35)"); rg.addColorStop(1, "rgba(255,255,255,0)");
                rx.save(); rx.scale(1, 0.35); rx.fillStyle = rg; rx.beginPath(); rx.arc(70, 71, 68, 0, Math.PI * 2); rx.fill(); rx.restore(); ring.bitmap.baseTexture.update();
                ring.blendMode = 1; ring.setBlendColor([...col, 255]); ring.opacity = 0; c.addChild(ring); H2.ring = ring;
                const bx = holoBox((hk ? "h" : "a") + t.id, art, fwh[0], fwh[1]);
                const mkS = () => { const sp = new Sprite(art); sp.setFrame(bx.x, bx.y, bx.w, bx.h); sp.anchor.set(0.5, 1); return sp; };
                const fig = mkS(); H2.size = (hk ? 170 : 150) / Math.max(bx.h, bx.w * 0.8);
                fig.blendMode = 1; fig.setBlendColor([...col, 150]); fig.opacity = 0; c.addChild(fig); H2.fig = fig;
                const fig2 = mkS(); fig2.setBlendColor([...col, 90]); fig2.opacity = 0; c.addChildAt(fig2, 2); H2.fig2 = fig2;
                const scan = new TilingSprite(this._holoScan); scan.move(-bx.w / 2, -bx.h, bx.w, bx.h); scan.blendMode = 1; scan.opacity = 90;
                const mk = mkS(); fig.addChild(mk); scan.mask = mk; fig.addChild(scan); H2.scan = scan;
                AudioManager.playSe({ name: "Magic4", volume: 60, pitch: 150, pan: 0 });
                return false;
            }
            if (H.skip) { this.applyFxVisual(t); return true; }
            H.k++;
            const k = H.k, up = Math.min(1, k / 16), e = 1 - Math.pow(1 - up, 3), out = k > 52 ? Math.min(1, (k - 52) / 14) : 0;
            const s = H.size * (0.25 + 0.75 * e) * (1 - 0.6 * out);
            [H.fig, H.fig2].forEach(f => { f.scale.set(s, s); f.y = -6 - 22 * e + Math.sin(k * 0.12) * 3 + out * 20; });
            H.fig2.x = Math.sin(k * 0.7) * 2.5;
            const flick = (Math.random() < 0.08 ? 0.55 : 1);
            H.fig.opacity = 255 * e * (1 - out) * flick; H.fig2.opacity = 150 * e * (1 - out);
            H.beam.opacity = 150 * Math.min(1, k / 8) * (1 - out); H.beam.scale.set(0.6 + 0.4 * e, (0.3 + 0.9 * e) * (1 - out * 0.8));
            H.ring.opacity = 230 * Math.min(1, k / 6) * (1 - out); H.ring.scale.set(0.6 + 0.4 * e + 0.05 * Math.sin(k * 0.3));
            H.scan.origin.y -= 0.7;
            if (k === 18 && t.skill) { this.banner("✦ " + SKILLS[t.skill].name, t.owner === 1 ? "#9fe4ff" : "#ffb0c0", 46); AudioManager.playSe({ name: "Skill2", volume: 80, pitch: 120, pan: 0 }); }
            if (k === 30 && !H.fired) { H.fired = true; this.applyFxVisual(t); }
            if (k >= 66) { this.removeChild(H.c); return true; }
            return false;
        }
        applyFxVisual(t) {
            (t.fx || []).forEach(f => {
                if (f.hand) return;
                f.cells.forEach(j => { const sp = this._boardSpr[j]; if (sp) { sp.setBlendColor(f.d > 0 || f.kind === "shield" ? [120, 255, 160, 160] : [255, 80, 80, 170]); setTimeout(() => sp && sp.setBlendColor([0, 0, 0, 0]), 260); } });
            });
            if ((t.fx || []).length) AudioManager.playSe({ name: (t.fx[0].d || 0) < 0 ? (t.skill === "thunder" ? "Thunder3" : "Down4") : "Up1", volume: 70, pitch: 110, pan: 0 });
            this.drawBoardBg();
        }
        gameOver() {
            const [a, b] = this.scores();
            this._result = a > b ? 1 : a === b ? 2 : 3;
            this.drawBoardBg();
            const txt = this._result === 1 ? "ชนะ!" : this._result === 2 ? "เสมอ" : "แพ้...";
            this.banner(txt, this._result === 1 ? "#ffe066" : this._result === 2 ? "#ffffff" : "#ff8a80", 999);
            if (this._result === 1) AudioManager.playMe({ name: "Victory1", volume: 80, pitch: 100, pan: 0 });
            else if (this._result === 3) AudioManager.playMe({ name: "Defeat1", volume: 80, pitch: 100, pan: 0 });
            this._state = "result"; this._t = 0;
        }
        afterResult() {
            this._banner.opacity = 0; this._bannerT = 0;
            if (this._result === 1 && this._opt.reward) return this.setupReward();
            if (this._result === 3 && this._opt.loseCard) {
                const id = this._deck[Math.randomInt(this._deck.length)];
                LR_TT.gain(id, -1);
                this.banner("เสียการ์ด " + card(id).name, "#ff8a80", 999);
            }
            this._state = "end"; this._t = 0;
        }
        setupReward() {
            this._layer.children.slice().forEach(s => { if (s !== this._cursor) s.visible = false; });
            this._rew = this._opt.deck.slice(0, 5).map((id, i) => { const s = new Sprite_TTCard(id, 2, true); s.x = Graphics.width / 2 + (i - 2) * 150; s.y = Graphics.height / 2 + 10; this._layer.addChild(s); return s; });
            this._rsel = 2; this._state = "reward"; this._t = 0;
            const b = this._ui.bitmap; b.clear(); b.fontSize = 30; b.outlineWidth = 6; b.textColor = "#ffe9a0";
            b.drawText("เลือกการ์ด 1 ใบเป็นรางวัล", 0, 70, Graphics.width, 40, "center");
        }
        updateReward() {
            const n = this._rew.length;
            let ch = false;
            if (Input.isRepeated("left")) { this._rsel = (this._rsel + n - 1) % n; ch = true; }
            if (Input.isRepeated("right")) { this._rsel = (this._rsel + 1) % n; ch = true; }
            if (TouchInput.isTriggered()) this._rew.forEach((s, i) => { if (Math.abs(TouchInput.x - s.x) < CW / 2 && Math.abs(TouchInput.y - s.y) < CH / 2) { if (i === this._rsel) this.takeReward(); else { this._rsel = i; ch = true; } } });
            if (ch) SoundManager.playCursor();
            this._rew.forEach((s, i) => { const k = i === this._rsel ? 0.62 : 0.5; s.scale.set(k, k); s._base = k; s.y = Graphics.height / 2 + 10 - (i === this._rsel ? 18 : 0); });
            if (this._state === "reward" && Input.isTriggered("ok")) this.takeReward();
        }
        takeReward() {
            const id = this._rew[this._rsel].id; LR_TT.gain(id, 1);
            AudioManager.playSe({ name: "Item3", volume: 90, pitch: 100, pan: 0 });
            this._rew[this._rsel].flipTo(1, 20);
            this.banner("ได้การ์ด " + card(id).name + "!", "#9cc4ff", 999);
            this._state = "end"; this._t = 0;
        }
        finish(result) {
            const v = Number(this._opt.resultVar || 0);
            if (v > 0) $gameVariables.setValue(v, result);
            $gameSystem._ttStats = $gameSystem._ttStats || [0, 0, 0];
            if (result >= 1 && result <= 3) $gameSystem._ttStats[result - 1]++;
            $gameTemp._ttBusy = false;
            if (this._savedBgm) AudioManager.replayBgm(this._savedBgm);
            this.popScene();
        }
    }
    // ---- v1.7.1 อนุภาคบนช่องธาตุ ----
    const CELL_FX = String(P.CellFx === undefined ? "true" : P.CellFx) !== "false";
    let FXTEX = null;
    const fxTex = () => {
        if (FXTEX) return FXTEX;
        const mk = (draw) => { const c = document.createElement("canvas"); c.width = c.height = 32; draw(c.getContext("2d")); return PIXI.Texture.from(c); };
        FXTEX = {
            dot: mk(x => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }),
            ring: mk(x => { x.strokeStyle = "rgba(255,255,255,0.95)"; x.lineWidth = 2.5; x.beginPath(); x.arc(16, 16, 12, 0, Math.PI * 2); x.stroke(); x.fillStyle = "rgba(255,255,255,0.9)"; x.beginPath(); x.arc(11, 11, 3, 0, Math.PI * 2); x.fill(); }),
            star: mk(x => { x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 3 : 15, a = i * Math.PI / 4; x.lineTo(16 + Math.cos(a) * r, 16 + Math.sin(a) * r); } x.closePath(); x.fill(); }),
            streak: mk(x => { const g = x.createLinearGradient(0, 16, 32, 16); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.7, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 13, 32, 6); }),
            flake: mk(x => { x.strokeStyle = "#fff"; x.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; x.beginPath(); x.moveTo(16 - Math.cos(a) * 13, 16 - Math.sin(a) * 13); x.lineTo(16 + Math.cos(a) * 13, 16 + Math.sin(a) * 13); x.stroke(); } })
        };
        return FXTEX;
    };
    const FR = (a, b) => a + Math.random() * (b - a);
    // ธาตุ: 2 ไฟ 3 น้ำแข็ง 4 สายฟ้า 5 น้ำ 6 ดิน 7 ลม 8 แสง 9 มืด
    const FXCFG = {
        2: { tex: "dot", col: [0xffb040, 0xff5a1a, 0xffe080], rate: 0.55, add: true, life: [35, 70], size: [0.25, 0.55], spawn: "base", vx: [-0.25, 0.25], vy: [-1.3, -0.5] },
        3: { tex: "flake", col: [0xe8f8ff, 0xb0e6ff], rate: 0.18, add: true, life: [70, 110], size: [0.22, 0.38], spawn: "top", vx: [-0.25, 0.25], vy: [0.25, 0.6], spin: true },
        4: { tex: "streak", col: [0xfff27a, 0xffffff, 0x9fdcff], rate: 0.3, add: true, life: [6, 12], size: [0.6, 1.1], spawn: "any", vx: [0, 0], vy: [0, 0], jolt: true },
        5: { tex: "ring", col: [0x9fe0ff, 0x5ab4ff], rate: 0.22, add: true, life: [50, 90], size: [0.2, 0.42], spawn: "base", vx: [-0.15, 0.15], vy: [-0.9, -0.35], wobble: true },
        6: { tex: "dot", col: [0xd0a060, 0x9a7040, 0xe8c890], rate: 0.3, add: false, life: [40, 70], size: [0.15, 0.32], spawn: "base", vx: [-0.5, 0.5], vy: [-0.7, -0.2], grav: 0.03 },
        7: { tex: "streak", col: [0xb8ffc8, 0x60f080], rate: 0.32, add: true, life: [50, 80], size: [0.45, 0.8], spawn: "orbit", orbit: true },
        8: { tex: "star", col: [0xfff6c0, 0xffffff, 0xffe070], rate: 0.25, add: true, life: [30, 55], size: [0.2, 0.45], spawn: "any", vx: [-0.1, 0.1], vy: [-0.3, -0.05], twinkle: true },
        9: { tex: "dot", col: [0x9a50ff, 0x5a1a9a, 0xc090ff], rate: 0.3, add: false, life: [50, 90], size: [0.25, 0.5], spawn: "base", vx: [-0.2, 0.2], vy: [-0.6, -0.2], wobble: true }
    };
    Scene_LRTriad.prototype.lrUpdateCellFx = function() {
        const L = this._lrFx;
        if (!L || !CELL_FX) return;
        const T = fxTex(), parts = L._parts;
        if (this._cellEl) {
            for (let i = 0; i < 9; i++) {
                const e = this._cellEl[i], cf = FXCFG[e];
                if (!cf || this._board[i]) continue;
                if (parts.length > 260 || Math.random() > cf.rate) continue;
                const [cx, cy] = cellPos(i);
                const sp = new PIXI.Sprite(T[cf.tex]); sp.anchor.set(0.5);
                sp.tint = cf.col[Math.floor(Math.random() * cf.col.length)];
                if (cf.add) sp.blendMode = PIXI.BLEND_MODES.ADD;
                const p = { sp, cell: i, cx, cy, age: 0, life: FR(cf.life[0], cf.life[1]), cf, s: FR(cf.size[0], cf.size[1]) };
                const hw = CW * 0.38, hh = CH * 0.38;
                if (cf.spawn === "base") { sp.x = cx + FR(-hw, hw) * 0.8; sp.y = cy + FR(hh * 0.2, hh); }
                else if (cf.spawn === "top") { sp.x = cx + FR(-hw, hw); sp.y = cy - FR(hh * 0.5, hh); }
                else if (cf.spawn === "orbit") { p.ang = FR(0, Math.PI * 2); p.rad = FR(16, Math.min(hw, hh)); p.w = FR(0.05, 0.09); sp.x = cx; sp.y = cy; }
                else { sp.x = cx + FR(-hw, hw); sp.y = cy + FR(-hh, hh); }
                p.vx = cf.vx ? FR(cf.vx[0], cf.vx[1]) : 0; p.vy = cf.vy ? FR(cf.vy[0], cf.vy[1]) : 0;
                if (cf.jolt) sp.rotation = FR(0, Math.PI);
                L.addChild(sp); parts.push(p);
            }
        }
        for (let k = parts.length - 1; k >= 0; k--) {
            const p = parts[k], sp = p.sp, cf = p.cf;
            p.age++;
            // ช่องที่วางการ์ดแล้ว: อนุภาคที่ค้างจางเร็วขึ้น
            if (this._board[p.cell]) p.age += 2;
            const t = p.age / p.life;
            if (t >= 1) { L.removeChild(sp); sp.destroy(); parts.splice(k, 1); continue; }
            if (cf.orbit) {
                p.ang += p.w; p.rad *= 0.995;
                sp.x = p.cx + Math.cos(p.ang) * p.rad; sp.y = p.cy + Math.sin(p.ang) * p.rad * 0.55 - t * 10;
                sp.rotation = p.ang + Math.PI / 2;
            } else {
                if (cf.wobble) p.vx += Math.sin(p.age * 0.15 + p.cell) * 0.02;
                if (cf.grav) p.vy += cf.grav;
                sp.x += p.vx; sp.y += p.vy;
                if (cf.spin) sp.rotation += 0.03;
            }
            let a = Math.sin(Math.PI * Math.min(1, t)), sc = p.s;
            if (cf.twinkle) { a *= 0.6 + 0.4 * Math.sin(p.age * 0.5); sc *= 0.7 + 0.5 * Math.sin(Math.PI * t); }
            if (cf.jolt) { a = t < 0.5 ? 1 : (1 - t) * 2; sp.x += FR(-1.5, 1.5); sp.y += FR(-1.5, 1.5); }
            sp.alpha = Math.max(0, a); sp.scale.set(sc, cf.jolt ? sc * 0.6 : sc);
        }
    };
    const _ttTerm = Scene_LRTriad.prototype.terminate;
    Scene_LRTriad.prototype.terminate = function() {
        if (this._lrFx) { for (const p of this._lrFx._parts) p.sp.destroy(); this._lrFx._parts.length = 0; }
        if (_ttTerm) _ttTerm.call(this);
    };
    window.Scene_LRTriad = Scene_LRTriad;
    LR_TT._resolve = resolve; LR_TT._ai = aiMove;

    // ---- หน้าต่างเลือกเด็ค ----
    class Window_TTDeck extends Window_Selectable {
        constructor(rect, ids, scene) { super(rect); this._ids = ids; this._scene = scene; this.refresh(); }
        maxItems() { return this._ids.length + 2; }
        item() { const i = this.index(); return i === 0 ? "auto" : i === 1 ? "go" : this._ids[i - 2]; }
        drawItem(i) {
            const r = this.itemLineRect(i);
            if (i === 0) { this.changeTextColor(ColorManager.textColor(6)); this.drawText("▶ จัดอัตโนมัติ (ใบแรงสุด) แล้วเริ่ม", r.x, r.y, r.width); this.resetTextColor(); return; }
            if (i === 1) { const d = this._scene._deck.length; this.changeTextColor(ColorManager.textColor(d === 5 ? 24 : 7)); this.drawText("▶ เริ่มเล่น (" + d + "/5)", r.x, r.y, r.width); this.resetTextColor(); return; }
            const id = this._ids[i - 2], c = card(id), used = this._scene._deck.filter(x => x === id).length, left = LR_TT.count(id) - used;
            this.changePaintOpacity(left > 0);
            this.drawText("★".repeat(c.tier) + " " + c.name + (c.skill ? " ✦" + SKILLS[c.skill].name : ""), r.x, r.y, r.width - 170);
            this.drawText(valsOf(id, 1).map(numText).join(" "), r.x + r.width - 170, r.y, 100, "center");
            this.drawText("×" + left, r.x + r.width - 60, r.y, 60, "right");
            this.changePaintOpacity(true);
        }
    }

    // ---- อัลบั้ม ----
    class Scene_LRTriadAlbum extends Scene_MenuBase {
        isMenuButtonAssistEnabled() { return false; }
        create() {
            super.create(); loadAll(); this._ready = false; this._sel = 0;
            this._layer = new Sprite(); this.addChild(this._layer);
            this._info = new Window_Base(new Rectangle(40, Graphics.height - 124, Graphics.width - 80, 112)); this.addWindow(this._info);
        }
        update() {
            super.update();
            if (!this._ready) { if (allReady()) this.build(); return; }
            const n = this._cards.length, cols = 6;
            let s = this._sel;
            if (Input.isRepeated("right")) s = Math.min(n - 1, s + 1);
            if (Input.isRepeated("left")) s = Math.max(0, s - 1);
            if (Input.isRepeated("down")) s = Math.min(n - 1, s + cols);
            if (Input.isRepeated("up")) s = Math.max(0, s - cols);
            if (TouchInput.isTriggered()) this._cards.forEach((sp, i) => { if (Math.abs(TouchInput.x - sp.x) < 58 && Math.abs(TouchInput.y - sp.y) < 86) s = i; });
            const tapSel = TouchInput.isTriggered() && s === this._sel && this._cards[s] && Math.abs(TouchInput.x - this._cards[s].x) < 58 && Math.abs(TouchInput.y - this._cards[s].y) < 86;
            if (s !== this._sel) { this._sel = s; SoundManager.playCursor(); this.refreshInfo(); }
            else if ((Input.isTriggered("ok") || tapSel) && !this._peek) this.tryMerge();   // v1.9.0 รวมการ์ด
            // v1.2.1 Debug: ทดสอบเล่น กด Shift = ดูการ์ดทั้งหมด (ไม่ได้ให้การ์ดจริง)
            if ($gameTemp.isPlaytest() && Input.isTriggered("shift")) { this._peek = !this._peek; SoundManager.playOk(); this._layer.removeChildren(); this.build(); }
            this._cards.forEach((sp, i) => { const k = i === this._sel ? 0.5 : 0.44; sp.scale.set(k, k); });
            if (this._flashSp && this._flashT > 0) { this._flashT--; this._flashSp.setBlendColor([255, 255, 255, Math.round(200 * this._flashT / 24)]); }
            if (Input.isTriggered("cancel") || TouchInput.isCancelled()) { SoundManager.playCancel(); this.popScene(); }
        }
        tryMerge() {
            const id = allIds()[this._sel];
            if (!LR_TT.merge(id)) { SoundManager.playBuzzer(); return; }
            AudioManager.playSe({ name: "Saint5", volume: 85, pitch: 110, pan: 0 });
            const sp = this._cards[this._sel]; sp._lv = LR_TT.level(id); sp.refreshFace(); sp.setBlendColor([255, 255, 255, 200]);
            this._flashSp = sp; this._flashT = 24; this.refreshInfo();
        }
        build() {
            this._ready = true;
            const ids = allIds(), cols = 6;
            this._cards = ids.map((id, i) => {
                const own = LR_TT.count(id) > 0 || !!this._peek, sp = new Sprite_TTCard(id, 1, own);
                sp.scale.set(0.44, 0.44); sp.x = 130 + (i % cols) * 140; sp.y = 120 + Math.floor(i / cols) * 190;
                if (!own) sp.setColorTone([-60, -60, -60, 120]);
                this._layer.addChild(sp); return sp;
            });
            this.refreshInfo();
        }
        refreshInfo() {
            const w = this._info, id = allIds()[this._sel]; w.contents.clear(); if (!id) return;
            const c = card(id), n = LR_TT.count(id);
            const lv = LR_TT.level(id), lvName = ["", "", " เลเวล ๒", " เลเวล ๓"][lv] || "";
            w.drawText(n > 0 || this._peek ? ("★".repeat(c.tier) + "  " + c.name + lvName + "   [" + valsOf(id, 1).map(numText).join(" ") + "]" + (c.el ? "   " + elText(c.el) : "")) : "???", 0, 0, w.innerWidth - 200);
            if (n > 0 && !this._peek) { w.contents.fontSize = 16; w.changeTextColor(ColorManager.textColor(LR_TT.canMerge(id) ? 24 : 8)); w.drawText(lv >= MAXLV ? "เลเวลสูงสุดแล้ว" : (LR_TT.canMerge(id) ? "Z / แตะอีกครั้ง = รวม 3 ใบ → เลเวล " + "๒๓"[lv - 1] : "รวมได้เมื่อมี 3 ใบ"), w.innerWidth - 260, 30, 260, "right"); w.resetTextColor(); w.resetFontSettings(); }
            w.drawText("มี ×" + n, w.innerWidth - 200, 0, 200, "right");
            const own = allIds().filter(i => LR_TT.count(i) > 0).length;
 if (n > 0 || this._peek) { w.contents.fontSize = 18; if (c.skill) w.drawText("✦ " + SKILLS[c.skill].name + ": " + SKILLS[c.skill].desc, 0, 30, w.innerWidth - 200); w.resetFontSettings(); }
            w.contents.fontSize = 18; w.drawText("สะสมแล้ว " + own + " / " + allIds().length + " ชนิด" + (this._peek ? "   [DEBUG: ดูทั้งหมด — Shift ปิด]" : ($gameTemp.isPlaytest() ? "   (ทดสอบเล่น: Shift = ดูทั้งหมด)" : "")), 0, 56, w.innerWidth); w.resetFontSettings();
        }
    }
    window.Scene_LRTriadAlbum = Scene_LRTriadAlbum;

    // ---- คำสั่ง ----
    const b = v => String(v) === "true";
    LR_TT.duel = opt => {
        const o = Object.assign({ name: "คู่ต่อสู้", deck: [7, 8, 7, 9, 8], same: false, plus: false, open: true, reward: true, loseCard: false, resultVar: 0, elemental: ELEM_DEF }, opt || {});
        if (o.elemental === undefined || o.elemental === "" || o.elemental === null) o.elemental = ELEM_DEF;
        o.deck = (Array.isArray(o.deck) ? o.deck : String(o.deck).split(",")).map(Number).filter(id => card(id));
        while (o.deck.length < 5 && o.deck.length) o.deck.push(o.deck[0]);
        if (o.deck.length < 5) return false;
        $gameTemp._ttBusy = true;
        SceneManager.push(Scene_LRTriad); SceneManager.prepareNextScene(o);
        return true;
    };
    PluginManager.registerCommand(NAME, "Duel", function(a) {
        const ev = $gameMap && this.eventId && this.eventId() > 0 ? $gameMap.event(this.eventId()) : null;
        if (LR_TT.duel({ face: a.face, char: a.char, charName: ev ? ev.characterName() : "", charIndex: ev ? ev.characterIndex() : 0, name: a.name, deck: a.deck, same: b(a.same), plus: b(a.plus), open: a.open === undefined ? true : b(a.open), reward: a.reward === undefined ? true : b(a.reward), loseCard: b(a.loseCard), resultVar: Number(a.resultVar || 0), elemental: a.elemental === "true" ? true : a.elemental === "false" ? false : ELEM_DEF }))
            this.setWaitMode("lrTriad");
    });
    PluginManager.registerCommand(NAME, "GainCard", a => LR_TT.gain(Number(a.id), Number(a.count || 1)));
    PluginManager.registerCommand(NAME, "Album", function() { LR_TT.album(); });
    PluginManager.registerCommand(NAME, "DebugAllCards", function() { LR_TT.debugAll(1); });
    const _wait = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrTriad") { if ($gameTemp._ttBusy) return true; this._waitMode = ""; return false; }
        return _wait.call(this);
    };

    // ---- ดรอปการ์ดจากศัตรู ----
    const _gain = BattleManager.gainRewards;
    BattleManager.gainRewards = function() {
        _gain.call(this);
        for (const e of $gameTroop.deadMembers()) {
            const c = card(e.enemyId());
            if (c && c.drop > 0 && c.tier < NODROP_TIER && Math.random() * 100 < c.drop) {   // v1.9.0 ทองขึ้นไปไม่ดรอป
                LR_TT.gain(c.id, 1);
                ($gameTemp._ttDrops = $gameTemp._ttDrops || []).push(c.id);
            }
        }
    };
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smUpdate.call(this);
        const q = $gameTemp._ttDrops;
        if (this._ttPop) {
            const p = this._ttPop; p._t++;
            p.opacity = p._t < 15 ? p._t * 17 : p._t > 150 ? 255 - (p._t - 150) * 12 : 255;
            p.y = 70 - Math.max(0, 15 - p._t);
            if (p._t > 172) { this.removeChild(p); this._ttPop = null; }
        } else if (q && q.length && this.isActive() && !$gameMessage.isBusy()
            && !(window.LR_Guide && LR_Guide.isBusy()) && !(window.LR_JoinScene && LR_JoinScene.isBusy && LR_JoinScene.isBusy())) {   // v1.9.1 รอคู่มือ/คัตซีนเข้าทีมปิดก่อน
            const id = q.shift(), c = card(id); if (!c) return;
            const b2 = new Bitmap(420, 56), x = b2.context;
            x.fillStyle = "rgba(0,0,0,0.65)"; x.fillRect(0, 0, 420, 56);
            x.strokeStyle = "rgba(255,215,120,0.9)"; x.strokeRect(1, 1, 418, 54);
            b2.fontFace = $gameSystem.mainFontFace(); b2.fontSize = 24; b2.textColor = "#ffe9a0";
            b2.drawText("ได้การ์ด: " + "★".repeat(c.tier) + " " + c.name, 0, 8, 420, 40, "center");
            const p = new Sprite(b2); p.anchor.set(0.5, 0); p.x = Graphics.width / 2; p.y = 70; p.opacity = 0; p._t = 0;
            this._ttPop = p; this.addChild(p);
            AudioManager.playSe({ name: "Item3", volume: 80, pitch: 110, pan: 0 });
        }
    };
})();
