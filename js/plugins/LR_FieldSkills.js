/*:
 * @target MZ
 * @plugindesc v1.5.2 สกิลใช้ในแมพ: คำแพงหาสมบัติที่ซ่อน (ขุด) / บุญมาปลุกพรายจากโครงกระดูก + กล่องเลือกหน้าตัวละคร
 * @author LR
 * @orderAfter LR_ItemPop
 *
 * @param Range
 * @text ระยะค้นหา (ช่อง)
 * @desc นับเดิน บน/ล่าง/ซ้าย/ขวา (ระยะ 4 = รูปข้าวหลามตัดรอบตัว)
 * @type number
 * @default 4
 *
 * @param TreasureSkill
 * @text สกิลหาสมบัติ (ID)
 * @type skill
 * @default 9
 *
 * @param TreasureActor
 * @text ผู้ใช้สกิลหาสมบัติ (Actor)
 * @type actor
 * @default 3
 *
 * @param SpiritSkill
 * @text สกิลปลุกพราย (ID)
 * @type skill
 * @default 10
 *
 * @param SpiritActor
 * @text ผู้ใช้สกิลปลุกพราย (Actor)
 * @type actor
 * @default 4
 *
 * @param HotKey
 * @text ปุ่มลัดบนแมพ (keyCode)
 * @desc 70 = ปุ่ม F (A/S/D/W ใช้เดินอยู่แล้ว)   0 = ไม่มีปุ่มลัด
 * @type number
 * @default 70
 *
 * @param SelfSwitch
 * @text Self Switch เมื่อเจอแล้ว
 * @desc Event ที่ขุด/ปลุกแล้ว จะเปิด Self Switch นี้ (ทำหน้า 2 เป็นหลุม/กระดูกว่างได้)
 * @default A
 *
 * @param DigAnim
 * @text Animation ขุด
 * @type animation
 * @default 86
 *
 * @param SpiritAnim
 * @text Animation ปลุกพราย
 * @type animation
 * @default 101
 *
 * @param DigFxAnim
 * @text Animation ตอนพลั่วกระทบดิน (v1.4)
 * @desc เล่นที่เท้าทุกครั้งที่ขุด (614 = MGC_AoE_Earth_LV1 ย่อเล็ก)  0 = ใช้ DigAnim แบบเดิม
 * @type animation
 * @default 614
 *
 * @param SpiritFxAnim
 * @text Animation ที่มือบุญมา (v1.5)
 * @desc ตอนร่ายปลุกพราย (615 = MGC_DeathBall_Projectile ย่อเล็ก)  0 = ใช้ SpiritAnim แบบเดิม
 * @type animation
 * @default 615
 *
 * @param FoundME
 * @text เสียงตอนขุดเจอของ (v1.5.2)
 * @desc ME จิงเกิลสั้นตอนขุดเจอสมบัติ (เพลงพื้นหลังหยุดชั่วครู่แล้วเล่นต่อเอง)  ว่าง = เสียง Chest1 แบบเดิม
 * @type file
 * @dir audio/me/
 * @default TreasureChest1_mes
 *
 * @param DigSE
 * @text เสียงขุด (v1.4)
 * @desc เล่นครั้งเดียวตอนเริ่มขุด ท่าขุด 4 จังหวะตรงกับเสียง  ว่าง = เสียง Sand แบบเดิม
 * @type file
 * @dir audio/se/
 * @default Digging-with-shovel-63069
 *
 * @param DigDirt
 * @text จำนวนเศษดินกระจาย (v1.4)
 * @desc ต่อการขุด 1 ครั้ง  0 = ปิด
 * @type number
 * @default 14
 *
 * @param ActionSprites
 * @text ภาพท่าตอนใช้สกิล (v1.3)
 * @desc type=ภาพใน img/characters (แผ่น $ 3x4 : ช่อง 0 เตรียม / 1 ลงมือ / 2 สำเร็จ) คั่นด้วย ,  ว่าง = กระโดดแบบเดิม
 * @default treasure=$Kampang_Dig,spirit=$Boonma_Cast
 *
 * @command RandomLoot
 * @text สุ่มของ (หีบสมบัติ)
 * @desc ให้ของแบบสุ่มตามน้ำหนัก ใช้ใน Event หีบได้เลย
 * @arg list
 * @text รายการ
 * @desc เช่น  i7@5 | i8@3 | g20-50@2   (i=ไอเทม w=อาวุธ a=เกราะ g=เงิน, x2=จำนวน, @=น้ำหนัก)
 * @default i7@5 | i8@3 | g20-50@2
 *
 * @command Run
 * @text ใช้สกิลในแมพ
 * @desc ใส่ใน Common Event ของสกิล (ปลั๊กอินเรียกเอง)
 * @arg type
 * @type select
 * @option treasure
 * @option spirit
 * @default treasure
 *
 * @help
 * ============================================================================
 *  วางของซ่อน (Event บนแมพ)  ใส่ใน Note ของ Event หรือ Comment หน้า Event
 * ============================================================================
 *   <Hidden Treasure: i7>          ไอเทม ID 7
 *   <Hidden Treasure: i7 x2, g50>  ไอเทม 7 สองชิ้น + เงิน 50
 *   <Hidden Treasure: w3>  อาวุธ 3      <Hidden Treasure: a2>  เกราะ 2
 *   หน้า 1 ไม่ต้องมีรูป (มองไม่เห็น)  ขุดเจอแล้ว Self Switch A เปิด
 *
 *   สุ่ม (เลือก 1 อย่างตามน้ำหนัก @):  คั่นด้วย |
 *   <Hidden Treasure: i7@5 | i8@3 | g20-50@2>   ยาสมุนไพร 50% / ยาชั้นดี 30% / เงิน 20-50 20%
 *
 *   <Bone Spirit: i2>              โครงกระดูก: บุญมาปลุกพรายได้ไอเทม 2 (น้ำมันพราย)
 *   หน้า 1 ใส่รูปโครงกระดูกได้เลย  ปลุกแล้ว Self Switch A เปิด
 *
 * หีบสมบัติสุ่มของ (ไม่ต้องใช้สกิล): Plugin Command "สุ่มของ"
 *   ใส่รายการแบบเดียวกัน เช่น  i7@5 | i8@3 | g20-50@2  ของจะเด้งจาก Event นั้น (LR_ItemPop)
 *
 * v1.1 ใครก็ใช้ได้ (รองรับตัวละครในอนาคต):
 *   Note ของสกิล  <Field Skill: treasure>  หรือ  <Field Skill: spirit>
 *   ตัวละครที่เรียนสกิลนั้น = ใช้ในแมพได้ (Gab จะเป็นหน้าคนที่ใช้)
 *   กด F: ถ้ามีคนใช้ได้ 2 คนขึ้นไป จะขึ้นกล่องหน้าตัวละครเล็ก ๆ ให้เลือก
 *     ← → เลือก  Z/Enter ใช้  X/Esc ปิด   คนที่มีเป้าหมายใกล้ ๆ จะถูกเลือกไว้ก่อน
 *     TP ไม่พอ / ไอเทมไม่มี = ตัวเลขเป็นสีแดง
 *
 * v1.2 ใช้ไอเทมแทน TP:
 *   Note ของสกิล  <Field Item: 20>  = ต้องมีไอเทม 20 (ธูปเทียน) ถึงจะใช้ได้
 *   หักไอเทม 1 ชิ้นเฉพาะตอนสำเร็จ (เจอของ / ปลุกพรายได้) ใช้ตรงที่ไม่มีอะไร = ไม่เสีย
 *   ไม่มี <Field Item> และ TP 0 = ใช้ฟรี (กล่องเลือกหน้าขึ้นคำว่า "ฟรี")
 *
 * v1.3 ท่าทางตอนใช้สกิล (ActionSprites):
 *   ตัวเอกเปลี่ยนเป็นภาพท่าของคนที่ใช้สกิลชั่วคราว (ผู้ติดตามซ่อนระหว่างทำ) แล้วกลับเป็นปกติ
 *   คำแพงขุด = $Kampang_Dig (ง้างพลั่ว → ขุด → ตักดิน ×3)  บุญมาปลุกพราย = $Boonma_Cast (ตั้งท่า → ร่าย → ปล่อยพลัง)
 *
 * v1.4 เอฟเฟกต์ขุด: เสียง DigSE + Animation DigFxAnim ที่เท้า + เศษดินกระจาย (สไปรต์เล็ก ๆ มีแรงโน้มถ่วง)
 *   เรียกเองใน Event ได้: Script  LR_FieldSkills.dirt(14)  = ดินกระจายที่เท้าตัวเอก
 * v1.5 ปลุกพราย: Animation เล็กที่มือ (SpiritFxAnim) + โครงกระดูกแตกเป็นชิ้น ๆ กระจาย (ไม่ใช้ปลั๊กอินเสริม)
 *   เรียกเองได้: Script  LR_FieldSkills.shatter(eventId)  = ภาพของ Event นั้นแตกกระจาย
 *   v1.5.1 ถ้าเปิด MOG_CharShatterEffect (Moghunter) จะใช้ของ Mog (โหมด Gravity) แทน + ฝุ่นกระดูกของเรา
 *
 * ใช้งาน:
 *   - เมนูสกิล → คำแพง → หาสมบัติ  /  บุญมา → ปลุกพราย  (กลับมาแมพแล้วทำเลย)
 *   - ปุ่มลัด F บนแมพ: มีโครงกระดูกใกล้ ๆ + บุญมาอยู่ในทีม = ปลุกพราย
 *     ไม่งั้นถ้ามีคำแพง = หาสมบัติ
 *   - ค่าใช้ของสกิล: ตาม TP ใน Database (หักทุกครั้ง) และ/หรือ <Field Item> (หักเมื่อสำเร็จ)
 *     ค่าเริ่มต้นเกมนี้: หาสมบัติ = ฟรี / ปลุกพราย = ธูปเทียน 1 ชิ้น
 *   - ระยะ: ห่างจากตัวเอกไม่เกิน Range ช่อง (นับเดิน)  เจอหลายจุด = เลือกจุดที่ใกล้สุด
 */
(() => {
    "use strict";
    const NAME = "LR_FieldSkills";
    const P = PluginManager.parameters(NAME);
    const RANGE = Number(P.Range || 4);
    const T_SKILL = Number(P.TreasureSkill || 9), T_ACTOR = Number(P.TreasureActor || 3);
    const S_SKILL = Number(P.SpiritSkill || 10), S_ACTOR = Number(P.SpiritActor || 4);
    const KEY = Number(P.HotKey === undefined ? 70 : P.HotKey);
    const SELF = String(P.SelfSwitch || "A");
    const DIG_ANIM = Number(P.DigAnim || 86), SPIRIT_ANIM = Number(P.SpiritAnim || 101);
    const DIG_FX = Number(P.DigFxAnim === undefined ? 614 : P.DigFxAnim) || 0;
    const DIG_SE = String(P.DigSE === undefined ? "Digging-with-shovel-63069" : P.DigSE);
    const FOUND_ME = String(P.FoundME === undefined ? "TreasureChest1_mes" : P.FoundME);   // v1.5.2
    const DIRT_N = Number(P.DigDirt === undefined ? 14 : P.DigDirt);
    const SPIRIT_FX = Number(P.SpiritFxAnim === undefined ? 615 : P.SpiritFxAnim) || 0;
    // v1.3 ภาพท่าตอนใช้สกิล
    const ACT = {};
    String(P.ActionSprites === undefined ? "treasure=$Kampang_Dig,spirit=$Boonma_Cast" : P.ActionSprites).split(",").forEach(t => {
        const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v) ACT[k] = v;
    });
    const actStart = name => {
        const p = $gamePlayer;
        p._lrActSave = { dirFix: p.isDirectionFixed(), walk: p.hasWalkAnime(), step: p.hasStepAnime(), fol: p.followers().isVisible() };
        p.setImage(name, 0); p.setWalkAnime(false); p.setStepAnime(false); p.setDirectionFix(true);
        p._pattern = p._originalPattern = 0;
        if (p._lrActSave.fol) { p.hideFollowers(); p.refresh(); p.setImage(name, 0); }
    };
    const actPose = n => { const p = $gamePlayer; p._pattern = p._originalPattern = n; p._animationCount = 0; };
    const actEnd = () => {
        const p = $gamePlayer, s = p._lrActSave; if (!s) return;
        p._lrActSave = null;
        p.setDirectionFix(s.dirFix); p.setWalkAnime(s.walk); p.setStepAnime(s.step);
        p._originalPattern = 1; p._pattern = 1;
        if (s.fol) p.showFollowers();
        p.refresh();
    };

    // ---- ชนิดสกิลในแมพ ----
    const fieldType = skill => {
        if (!skill) return null;
        const m = (skill.note || "").match(/<Field Skill:\s*(\w+)\s*>/i);
        if (m) return m[1].toLowerCase();
        if (skill.id === T_SKILL) return "treasure";
        if (skill.id === S_SKILL) return "spirit";
        return null;
    };
    const TAG = { treasure: "Hidden Treasure", spirit: "Bone Spirit" };
    // v1.2: <Field Item: id> = ต้องมีไอเทมนี้ หักเมื่อสำเร็จ
    const fieldItem = skill => {
        const m = skill && (skill.note || "").match(/<Field Item:\s*(\d+)\s*>/i);
        return m && $dataItems[Number(m[1])] ? $dataItems[Number(m[1])] : null;
    };
    const hasFieldItem = skill => { const it = fieldItem(skill); return !it || $gameParty.numItems(it) > 0; };
    const skillOfType = type => ($gameTemp && $gameTemp._lrFieldSkill && $dataSkills[$gameTemp._lrFieldSkill]) || $dataSkills[type === "spirit" ? S_SKILL : T_SKILL];
    const userId = type => ($gameTemp && $gameTemp._lrFieldUser) || (type === "spirit" ? S_ACTOR : T_ACTOR);
    const _useItem = Game_Actor.prototype.useItem;
    Game_Actor.prototype.useItem = function(item) {
        if (DataManager.isSkill(item) && fieldType(item)) { $gameTemp._lrFieldUser = this.actorId(); $gameTemp._lrFieldSkill = item.id; }
        _useItem.call(this, item);
    };

    // ---- อ่าน tag จาก Event ----
    const tagOf = (ev, tag) => {
        const re = new RegExp("<" + tag + ":\\s*([^>]+)>", "i");
        const m = (ev.event().note || "").match(re);
        if (m) return m[1];
        const page = ev.page();
        if (page) for (const c of page.list) {
            if (c.code !== 108 && c.code !== 408) continue;
            const mm = String(c.parameters[0]).match(re);
            if (mm) return mm[1];
        }
        return null;
    };
    const parseOne = t => {
        const m = t.trim().match(/^([iwag])\s*(\d+)(?:\s*-\s*(\d+))?(?:\s*x\s*(\d+))?(?:\s*@\s*([\d.]+))?$/i);
        if (!m) return null;
        const k = m[1].toLowerCase(), lo = Number(m[2]), hi = Number(m[3] || lo);
        const v = lo + Math.randomInt(Math.max(1, hi - lo + 1));
        return { k, id: k === "g" ? v : lo, n: Number(m[4] || 1), w: Number(m[5] || 1) };
    };
    // "a, b" = ได้ทุกอย่าง / "a | b" = สุ่ม 1 อย่างตามน้ำหนัก @
    const parseLoot = s => String(s).split(",").map(group => {
        const opts = group.split("|").map(parseOne).filter(Boolean);
        if (opts.length <= 1) return opts[0];
        let r = Math.random() * opts.reduce((a, o) => a + o.w, 0);
        for (const o of opts) { r -= o.w; if (r <= 0) return o; }
        return opts[opts.length - 1];
    }).filter(Boolean);
    const isDone = ev => $gameSelfSwitches.value([$gameMap.mapId(), ev.eventId(), SELF]);
    const findTarget = tag => {
        const px = $gamePlayer.x, py = $gamePlayer.y;
        let best = null;
        for (const ev of $gameMap._events) {
            if (!ev || isDone(ev)) continue;
            const t = tagOf(ev, tag);
            if (!t) continue;
            const d = Math.abs($gameMap.deltaX(ev.x, px)) + Math.abs($gameMap.deltaY(ev.y, py));
            if (d <= RANGE && (!best || d < best.d)) best = { ev, d, loot: parseLoot(t) };
        }
        return best;
    };

    // ---- สร้างลำดับคำสั่ง (รันเป็น child interpreter) ----
    const C = (code, params, indent = 0) => ({ code, indent, parameters: params });
    const se = (name, vol = 70, pitch = 100) => C(250, [{ name, volume: vol, pitch, pan: 0 }]);
    const route = list => [C(205, [-1, { list: list.concat([{ code: 0 }]), repeat: false, skippable: true, wait: true }])]
        .concat(list.map(c => C(505, [c])));
    const turnToward = ev => {
        const dx = $gameMap.deltaX(ev.x, $gamePlayer.x), dy = $gameMap.deltaY(ev.y, $gamePlayer.y);
        if (dx === 0 && dy === 0) return [];
        const code = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 18 : 17) : (dy > 0 ? 16 : 19);
        return route([{ code, indent: null }]);
    };
    const gab = (text, actorId) => {
        const a = $dataActors[actorId];
        return C(357, ["VisuMZ_4_GabWindow", "GabTextFaceAny", "Gab: Text + Face (Any)", {
            "Text:json": JSON.stringify(text), "Filename:str": a ? a.faceName : "", "ID:num": String(a ? a.faceIndex : 0),
            "ForceGab:eval": "true", "Override:struct": ""
        }]);
    };
    const lootCmds = loot => loot.map(l => {
        if (l.k === "i") return C(126, [l.id, 0, 0, l.n]);
        if (l.k === "w") return C(127, [l.id, 0, 0, l.n, false]);
        if (l.k === "a") return C(128, [l.id, 0, 0, l.n, false]);
        return C(125, [0, 0, l.id]);
    });
    const lootName = loot => loot.map(l => {
        const o = l.k === "i" ? $dataItems[l.id] : l.k === "w" ? $dataWeapons[l.id] : l.k === "a" ? $dataArmors[l.id] : null;
        return o ? o.name + (l.n > 1 ? " x" + l.n : "") : l.id + " " + TextManager.currencyUnit;
    }).join(", ");

    // v1.2: เจอเป้าหมายแต่ไม่มีไอเทม = ไม่ทำ / มี = หัก 1 ชิ้น
    const itemGate = (type, t) => {
        const it = fieldItem(skillOfType(type));
        if (!t || !it) return { ok: true, cmds: [] };
        if ($gameParty.numItems(it) <= 0) return { ok: false, item: it };
        return { ok: true, cmds: [C(355, [`$gameParty.loseItem($dataItems[${it.id}], 1);`])] };
    };
    const noItemGab = (gate, type) => [se("Buzzer1", 60, 100), gab("ต้องมี\\C[14]" + gate.item.name + "\\C[0] ก่อนถึงจะทำได้...", userId(type))];
    const digSequence = t => {
        // ท่าขุด: หันหาจุด → ก้มขุด 3 จังหวะ (กระโดดเล็ก + ฝุ่นดิน) → เจอ/ไม่เจอ
        let L = [];
        const gate = itemGate("treasure", t);
        if (!gate.ok) return { list: turnToward(t.ev).concat(noItemGab(gate, "treasure")), eventId: 0 };
        if (t) L = L.concat(turnToward(t.ev));
        const spr = ACT.treasure, S = c => C(355, ["LR_FieldSkills." + c]);
        if (spr) L.push(S(`actStart(${JSON.stringify(spr)})`));
        // v1.4: เสียงขุดเล่นครั้งเดียว ท่าขุดกระทบดินตรงจังหวะเสียง (0.45 / 0.97 / 1.6 / 2.75 วิ)
        const fxAnim = DIG_FX && $dataAnimations[DIG_FX] ? DIG_FX : DIG_ANIM;
        const hit = (big) => {
            if (!spr) L = L.concat(route([{ code: 14, parameters: [0, 0], indent: null }]));
            else L.push(S("actPose(1)"));
            if (big) L.push(C(212, [-1, fxAnim, false]));
            if (DIRT_N > 0) L.push(S(`dirt(${big ? DIRT_N : Math.ceil(DIRT_N / 2)})`));
        };
        if (DIG_SE) {
            if (spr) L.push(S("actPose(0)"));
            L.push(se(DIG_SE, 90, 100));
            const beat = [[25, 12, 13, 1], [8, 12, 20, 1], [6, 12, 50, 0], [7, 14, 18, 1]]; // รอก่อนกระทบ, ค้างท่าขุด, ค้างท่าตักดิน, ใหญ่?
            for (const [w0, w1, w2, big] of beat) {
                if (spr) L.push(S("actPose(0)"));
                L.push(C(230, [w0])); hit(big); L.push(C(230, [w1]));
                if (spr) L.push(S("actPose(2)"));
                L.push(C(230, [w2]));
            }
        } else for (let i = 0; i < 3; i++) {
            if (spr) { L.push(S("actPose(0)")); L.push(C(230, [7])); }
            L.push(se("Sand", 80, 90 + i * 8));
            hit(1);
            L.push(C(230, [spr ? 8 : 10]));
            if (spr) { L.push(S("actPose(2)")); L.push(C(230, [10])); }
        }
        if (spr) L.push(S("actEnd()"));
        if (!t) {
            L.push(se("Down1", 50, 110));
            L.push(gab("แถวนี้ไม่มีอะไรเลย...", userId("treasure")));
            return { list: L, eventId: 0 };
        }
        L.push(C(212, [t.ev.eventId(), fxAnim, true]));   // v1.4.1 ไม่ใช้ Animation หินตก (86) แล้ว
        L = L.concat(gate.cmds);
        if (FOUND_ME) L.push(C(249, [{ name: FOUND_ME, volume: 90, pitch: 100, pan: 0 }]));   // v1.5.2 จิงเกิลขุดเจอของ
        else L.push(se("Chest1", 80, 110));
        L = L.concat(lootCmds(t.loot));
        L.push(C(355, [`$gameSelfSwitches.setValue([${$gameMap.mapId()}, ${t.ev.eventId()}, "${SELF}"], true);`]));
        L.push(gab("\\C[14]เจอแล้ว!\\C[0] " + lootName(t.loot), userId("treasure")));
        return { list: L, eventId: t.ev.eventId() };
    };
    const spiritSequence = t => {
        let L = [];
        const gate = itemGate("spirit", t);
        if (!gate.ok) return { list: turnToward(t.ev).concat(noItemGab(gate, "spirit")), eventId: 0 };
        if (t) L = L.concat(turnToward(t.ev));
        L = L.concat(gate.cmds);
        const spr = ACT.spirit, S = c => C(355, ["LR_FieldSkills." + c]);
        if (spr) { L.push(S(`actStart(${JSON.stringify(spr)})`)); L.push(C(230, [14])); L.push(S("actPose(1)")); }
        L.push(se("Darkness3", 70, 80));
        const handAnim = SPIRIT_FX && $dataAnimations[SPIRIT_FX] ? SPIRIT_FX : SPIRIT_ANIM;   // v1.5
        L.push(C(212, [-1, handAnim, false]));
        L.push(C(230, spr ? [24] : [30]));
        if (spr) { L.push(S("actPose(2)")); L.push(se("Saint5", 60, 120)); L.push(C(230, [20])); }
        if (!t) {
            if (spr) L.push(S("actEnd()"));
            L.push(gab("ไม่มีวิญญาณอยู่แถวนี้...", userId("spirit")));
            return { list: L, eventId: 0 };
        }
        L.push(gab("วิญญาณเอ๋ย... ขอแบ่งพลังให้ข้าด้วยเถิด", userId("spirit")));
        // v1.5 โครงกระดูกแตกกระจาย (แทน Animation บนกระดูก)
        L.push(se("Break", 75, 115)); L.push(se("Saint7", 60, 120));
        L.push(C(355, [`LR_FieldSkills.shatter(${t.ev.eventId()});`]));
        L.push(C(230, [60]));   // รอชิ้นส่วนแตกก่อน แล้วค่อยเปิด Self Switch (หน้า 2 ไม่มีภาพ)
        if (spr) L.push(S("actEnd()"));
        L = L.concat(lootCmds(t.loot));
        L.push(C(355, [`$gameSelfSwitches.setValue([${$gameMap.mapId()}, ${t.ev.eventId()}, "${SELF}"], true);`]));
        L.push(gab("\\C[14]ได้\\C[0] " + lootName(t.loot), userId("spirit")));
        return { list: L, eventId: t.ev.eventId() };
    };
    const build = type => type === "spirit" ? spiritSequence(findTarget("Bone Spirit")) : digSequence(findTarget("Hidden Treasure"));

    PluginManager.registerCommand(NAME, "RandomLoot", function(a) {
        const loot = parseLoot(String(a.list || ""));
        this.setupChild(lootCmds(loot).concat([C(0, [])]), this.eventId());
    });
    // ---- v1.4 เศษดินกระจาย ----
    let dirtBmp = null;
    const dirtBitmap = () => {
        if (dirtBmp) return dirtBmp;
        const b = new Bitmap(40, 8);
        b.drawCircle(4, 4, 3, "#2e1d0e"); b.drawCircle(4, 3, 2, "#6b4826");
        b.drawCircle(12, 4, 3, "#3a2612"); b.drawCircle(12, 3, 2, "#8a6238");
        b.fillRect(16, 1, 7, 6, "#2e1d0e"); b.fillRect(17, 2, 5, 3, "#a07a4c");
        b.fillRect(25, 2, 6, 5, "#24160a"); b.fillRect(26, 3, 4, 2, "#5e3f22");
        b.drawCircle(36, 4, 2, "#3a2612");
        return (dirtBmp = b);
    };
    class Sprite_LRDirt extends Sprite {
        constructor(mx, my, dir) {
            super(dirtBitmap());
            const f = Math.randomInt(5); this.setFrame(f * 8, 0, 8, 8);
            this.anchor.x = this.anchor.y = 0.5; this.z = 5;
            const dx = dir === 6 ? 1 : dir === 4 ? -1 : 0, dy = dir === 2 ? 1 : dir === 8 ? -1 : 0;
            this._mx = mx; this._my = my;
            this._ox = dx * 12 + (Math.random() - 0.5) * 8; this._oy = dy * 6 + (Math.random() - 0.5) * 4;
            this._gy = this._oy + (Math.random() - 0.3) * 10;          // จุดตกถึงพื้น
            this._vx = (Math.random() - 0.5) * 3.2 - dx * 0.8;        // สาดไปด้านข้าง/หลังพลั่ว
            this._vy = -(2.2 + Math.random() * 2.8);
            this._spin = (Math.random() - 0.5) * 0.4;
            this.scale.x = this.scale.y = 1.0 + Math.random() * 0.9;
            this._life = 0; this._landed = 0;
            this.lrStep();
        }
        lrStep() {
            this._life++;
            if (!this._landed) {
                this._vy += 0.22; this._ox += this._vx; this._oy += this._vy; this.rotation += this._spin;
                if (this._vy > 0 && this._oy >= this._gy) { this._oy = this._gy; this._landed = 1; }
            } else this.opacity -= 9;
            if (this._life > 90) this.opacity -= 12;
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this.x = Math.round($gameMap.adjustX(this._mx) * tw + tw / 2 + this._ox);
            this.y = Math.round($gameMap.adjustY(this._my) * th + th - 6 + this._oy);
        }
        isDead() { return this.opacity <= 0; }
    }
    const dirt = (n = DIRT_N, ch = $gamePlayer) => {
        if (!$gameTemp._lrDirt) $gameTemp._lrDirt = [];
        $gameTemp._lrDirt.push({ x: ch._realX, y: ch._realY, d: ch.direction(), n: Number(n) || 0 });
    };
    const _lrDirtSmUpdate = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _lrDirtSmUpdate.call(this);
        if (!this._lrDirt) this._lrDirt = [];
        const q = $gameTemp._lrDirt;
        if (q && q.length) {
            for (const r of q) for (let i = 0; i < r.n; i++) {
                const s = new Sprite_LRDirt(r.x, r.y, r.d); this._lrDirt.push(s); this._tilemap.addChild(s);
            }
            q.length = 0;
        }
        if (this._lrDirt.length) {
            for (const s of this._lrDirt) s.lrStep();
            for (const s of this._lrDirt.filter(s => s.isDead())) this._tilemap.removeChild(s);
            this._lrDirt = this._lrDirt.filter(s => !s.isDead());
        }
    };
    // ---- v1.5 ภาพ Event แตกกระจาย ----
    class Sprite_LRShard extends Sprite {
        constructor(bmp, fx, fy, fw, fh, mx, my, ox, oy, cx) {
            super(bmp); this.setFrame(fx, fy, fw, fh); this.anchor.set(0.5, 0.5); this.z = 5;
            this._mx = mx; this._my = my; this._ox = ox; this._oy = oy; this._gy = 0;
            const dx = ox - cx; this._vx = dx * 0.09 + (Math.random() - 0.5) * 2.4; this._vy = -(1.8 + Math.random() * 2.6);
            this._spin = (Math.random() - 0.5) * 0.35; this._life = 0; this._landed = 0; this.lrStep();
        }
        lrStep() {
            this._life++;
            if (!this._landed) {
                this._vy += 0.24; this._ox += this._vx; this._oy += this._vy; this.rotation += this._spin;
                if (this._vy > 0 && this._oy >= this._gy - Math.random() * 6) { this._landed = 1; this._vx *= 0.3; }
            } else { this._ox += this._vx; this._vx *= 0.85; this.opacity -= 8; }
            if (this._life > 70) this.opacity -= 10;
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this.x = Math.round($gameMap.adjustX(this._mx) * tw + tw / 2 + this._ox);
            this.y = Math.round($gameMap.adjustY(this._my) * th + th + this._oy);
        }
        isDead() { return this.opacity <= 0; }
    }
    const boneDust = (ev, ss) => {
        if (!ss._lrDirt) ss._lrDirt = [];
        for (let k = 0; k < 10; k++) {
            const s = new Sprite_LRDirt(ev._realX, ev._realY, 2); s.setColorTone([90, 90, 80, 255]); s._oy -= 10 + Math.random() * 14;
            ss._lrDirt.push(s); ss._tilemap.addChild(s);
        }
    };
    const shatter = (eventId, cols = 5, rows = 5) => {
        const ev = $gameMap.event(eventId), sc = SceneManager._scene, ss = sc && sc._spriteset;
        if (!ev || !ss) return;
        if (Imported.MOG_CharShatterEffect && $gameMap.charShatterEffect) {   // v1.5.1 ใช้ของ Mog
            $gameMap.charShatterEffect({ mode: "Gravity", x: 1.6, y: 1.8 }, ev);
            boneDust(ev, ss); return;
        }
        const sp = ss._characterSprites.find(s => s._character === ev);
        if (!sp || !sp.bitmap || !sp.bitmap.isReady()) return;
        const f = sp._frame, fw = f.width / cols, fh = f.height / rows;
        if (!ss._lrDirt) ss._lrDirt = [];
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
            const ox = -f.width / 2 + (i + 0.5) * fw, oy = -f.height + (j + 0.5) * fh - (ev.shiftY ? ev.shiftY() : 0);
            const s = new Sprite_LRShard(sp.bitmap, f.x + i * fw, f.y + j * fh, Math.ceil(fw), Math.ceil(fh), ev._realX, ev._realY, ox, oy, 0);
            ss._lrDirt.push(s); ss._tilemap.addChild(s);
        }
        boneDust(ev, ss);   // ฝุ่นกระดูกสีขาวหม่น
    };
    window.LR_FieldSkills = { parseLoot, lootName, actStart, actPose, actEnd, dirt, shatter };

    PluginManager.registerCommand(NAME, "Run", function(a) {
        const seq = build(String(a.type || "treasure"));
        this.setupChild(seq.list.concat([C(355, ["$gameTemp._lrFieldUser = 0; $gameTemp._lrFieldSkill = 0;"]), C(0, [])]), seq.eventId);
    });

    // ---- ปุ่มลัดบนแมพ + กล่องเลือกหน้าตัวละคร ----
    const commonEventOf = skillId => {
        const s = $dataSkills[skillId];
        const e = s && s.effects.find(x => x.code === Game_Action.EFFECT_COMMON_EVENT);
        return e ? e.dataId : 0;
    };
    const candidates = () => {
        const out = [];
        for (const a of $gameParty.members()) {
            if (!a.isAlive()) continue;
            for (const sk of a.skills()) {
                const type = fieldType(sk);
                if (!type || !commonEventOf(sk.id)) continue;
                out.push({ actor: a, skill: sk, type, ready: a.canPaySkillCost(sk) && hasFieldItem(sk), near: !!findTarget(TAG[type] || "") });
            }
        }
        return out;
    };
    const gabText = m => {
        if (PluginManager._scripts.includes("VisuMZ_4_GabWindow"))
            PluginManager.callCommand($gameMap._interpreter, "VisuMZ_4_GabWindow", "GabTextOnly", { "Text:json": JSON.stringify(m), "ForceGab:eval": "true", "Override:struct": "" });
    };
    const useCandidate = c => {
        if (!c.ready) {
            SoundManager.playBuzzer();
            const it = fieldItem(c.skill);
            if (it && !hasFieldItem(c.skill)) gabText(c.actor.name() + ": ไม่มี" + it.name + " (ต้องใช้ 1 ชิ้น)");
            else gabText(c.actor.name() + ": TP ไม่พอ (ต้องใช้ " + c.skill.tpCost + ")");
            return false;
        }
        c.actor.paySkillCost(c.skill);
        $gameTemp._lrFieldUser = c.actor.actorId();
        $gameTemp._lrFieldSkill = c.skill.id;
        $gameTemp.reserveCommonEvent(commonEventOf(c.skill.id));
        SoundManager.playOk();
        return true;
    };

    class Window_LRFieldPick extends Window_Selectable {
        initialize() {
            super.initialize(new Rectangle(0, 0, 200, this.fittingHeight(0) + 132));
            this.openness = 0; this._list = []; this.deactivate();
        }
        maxCols() { return Math.max(1, (this._list || []).length); }
        maxItems() { return (this._list || []).length; }
        itemWidth() { return 104; }
        itemHeight() { return 128; }
        colSpacing() { return 6; }
        setup(list) {
            this._list = list;
            this.width = Math.min(Graphics.boxWidth - 40, list.length * (this.itemWidth() + this.colSpacing()) + this.padding * 2);
            this.x = (Graphics.boxWidth - this.width) / 2;
            this.y = Graphics.boxHeight - this.height - 90;
            this.createContents();
            for (const c of list) ImageManager.loadFace(c.actor.faceName()).addLoadListener(() => this.refresh());
            this.refresh();
            const pick = list.findIndex(c => c.near && c.ready);
            this.select(pick >= 0 ? pick : Math.max(0, list.findIndex(c => c.ready)));
            this.open(); this.activate();
        }
        itemRect(index) {
            const w = this.itemWidth(), h = this.itemHeight();
            return new Rectangle(index * (w + this.colSpacing()), 0, w, h);
        }
        drawItem(i) {
            const c = this._list[i], r = this.itemRect(i);
            const fb = ImageManager.loadFace(c.actor.faceName()), fi = c.actor.faceIndex();
            const fw = ImageManager.faceWidth, fh = ImageManager.faceHeight, sz = 76;
            this.changePaintOpacity(c.ready);
            if (fb.isReady()) this.contents.blt(fb, (fi % 4) * fw, Math.floor(fi / 4) * fh, fw, fh, r.x + (r.width - sz) / 2, r.y + 2, sz, sz);
            this.contents.fontSize = 15;
            this.drawText(c.actor.name(), r.x, r.y + sz + 2, r.width, "center");
            this.drawIcon(c.skill.iconIndex, r.x + 6, r.y + sz + 26);
            // v1.2: ค่าใช้ = ไอเทม (ไอคอน + จำนวนที่มี) / TP / ฟรี
            const it = fieldItem(c.skill), cx = r.x + 40, cw = r.width - 44, cy = r.y + sz + 26;
            if (it) {
                const n = $gameParty.numItems(it);
                this.changePaintOpacity(true);
                this.drawIcon(it.iconIndex, cx - 2, cy);
                this.changeTextColor(n > 0 ? ColorManager.normalColor() : ColorManager.deathColor());
                this.drawText("x" + n, cx + 32, cy, cw - 32, "left");
                this.changePaintOpacity(c.ready);
            } else if (c.skill.tpCost > 0) {
                this.changeTextColor(c.ready ? ColorManager.tpCostColor() : ColorManager.deathColor());
                this.drawText("TP " + c.skill.tpCost, cx, cy, cw, "left");
            } else {
                this.changeTextColor(ColorManager.powerUpColor());
                this.drawText("ฟรี", cx, cy, cw, "left");
            }
            this.resetTextColor();
            if (c.near) { this.contents.fontSize = 13; this.changeTextColor(ColorManager.textColor(14)); this.drawText("● ใกล้ ๆ", r.x, r.y, r.width - 4, "right"); this.resetTextColor(); }
            this.resetFontSettings();
            this.changePaintOpacity(true);
        }
        isOkEnabled() { return true; }
        isCancelEnabled() { return true; }
        processCancel() { SoundManager.playCancel(); this.close(); this.deactivate(); }
        processOk() {
            const c = this._list[this.index()];
            if (!c) return;
            if (useCandidate(c)) { this.close(); this.deactivate(); }
        }
        updateHelp() {}
    }
    const _caw = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _caw.call(this);
        this._lrFieldPick = new Window_LRFieldPick();
        this.addWindow(this._lrFieldPick);
    };
    const pickOpen = () => { const w = SceneManager._scene && SceneManager._scene._lrFieldPick; return !!(w && (w.active || w.isOpening())); };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() { return !pickOpen() && _canMove.call(this); };
    const _menuCalled = Scene_Map.prototype.isMenuCalled;
    Scene_Map.prototype.isMenuCalled = function() { return !pickOpen() && _menuCalled.call(this); };

    let SYM = null;
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smUpdate.call(this);
        if (!KEY || pickOpen() || !this.isActive() || $gameMap.isEventRunning() || $gameMessage.isBusy() || $gamePlayer.isMoving()) return;
        if (SYM === null) { SYM = Input.keyMapper[KEY] || "lrField"; if (!Input.keyMapper[KEY]) Input.keyMapper[KEY] = SYM; }
        if (!Input.isTriggered(SYM)) return;
        const list = candidates();
        if (!list.length) { SoundManager.playBuzzer(); return; }
        if (list.length === 1) { useCandidate(list[0]); return; }
        this._lrFieldPick.setup(list);
    };
    window.LR_FieldSkills.candidates = candidates;
})();
