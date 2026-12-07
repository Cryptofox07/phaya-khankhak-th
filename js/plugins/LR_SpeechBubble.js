/*:
 * @target MZ
 * @plugindesc v1.4.2 บอกว่าใครกำลังพูด: หางชี้ตัวที่พูด + ลูกศรเหนือหัว + บับเบิลวาดเอง (ตัวประกอบ) + แถบบรรยายแบบภาพยนตร์ (ข้อความไม่มีหน้า/ชื่อ)
 * @author LR
 * @orderAfter VisuMZ_1_MessageCore
 * @orderAfter LR_MessageFrame
 * @orderAfter LvMZ_AnimatedFaces
 * @orderAfter LR_TalkZoom
 *
 * @param Auto
 * @text หาคนพูดอัตโนมัติ
 * @desc หน้า (Face) ตรงกับตัวละครในทีม = ชี้ที่ผู้เล่น/ผู้ติดตาม ; ไม่ตรง = ชี้ที่อีเวนต์ที่กำลังทำงาน
 * @type boolean
 * @default true
 *
 * @param NoFace
 * @text ข้อความที่ไม่มีหน้า ก็ชี้ที่อีเวนต์
 * @desc false = ข้อความไม่มีหน้า (บรรยาย) ไม่ชี้ใคร
 * @type boolean
 * @default false
 *
 * @param Tail
 * @text หางกล่องข้อความ
 * @type boolean
 * @default true
 *
 * @param TailOnBox
 * @text หางบนกล่องใหญ่ล่างจอ (v1.3.1)
 * @desc false = กล่องลายไทยล่างจอไม่มีหางชี้คนพูด (ยังมีลูกศรเหนือหัวคนพูดตาม Marker) ; บับเบิลมีหางในตัวเสมอ
 * @type boolean
 * @default false
 *
 * @param TailColor
 * @text สีหาง
 * @default #efe2c3
 *
 * @param TailOutline
 * @text สีขอบหาง
 * @default #5a3a18
 *
 * @param TailMax
 * @text ความยาวหางสูงสุด (px)
 * @desc คนพูดอยู่ไกลกว่านี้ = ไม่วาดหาง (เหลือลูกศรเหนือหัว)
 * @type number
 * @default 330
 *
 * @param Marker
 * @text ลูกศรเหนือหัวคนพูด
 * @type boolean
 * @default true
 *
 * @param MarkerColor
 * @text สีลูกศร
 * @default #ffd34d
 *
 * @param BubbleMode
 * @text โหมดกล่องลอยเหนือหัว (แบบ FFT)
 * @desc ใช้ VisuMZ <Auto Player>/<Auto Event> ย่อกล่องให้พอดีข้อความแล้วลอยเหนือหัวคนพูด (ปิดภาพครึ่งตัว)
 * @type boolean
 * @default false
 *
 * @param SpeechSkin
 * @text windowskin กล่องคำพูด
 * @desc ใช้ตอนกล่องลอยเหนือหัว (img/system)
 * @type file
 * @dir img/system
 * @default Window_Speech
 *
 * @param ThinkSkin
 * @text windowskin กล่องความคิด
 * @type file
 * @dir img/system
 * @default Window_Think
 *
 * @param SpeechTail
 * @text ภาพหางคำพูด
 * @type file
 * @dir img/system
 * @default Tail_Speech
 *
 * @param ThinkTail
 * @text ภาพหางความคิด (วงกลม)
 * @type file
 * @dir img/system
 * @default Tail_Think
 *
 * @param TailScale
 * @text ขนาดภาพหาง
 * @type number
 * @decimals 2
 * @default 1.80
 *
 * @param SkinTextColor
 * @text สีตัวอักษรในกล่องคำพูด/ความคิด
 * @default #3a2a18
 *
 * @param SkinAlways
 * @text ใช้กล่องคำพูดกับกล่องล่างจอด้วย
 * @desc false = ใช้เฉพาะกล่องลอยเหนือหัว (และข้อความที่มี <Think>/<Speech>)
 * @type boolean
 * @default false
 *
 * @param DrawnBubble
 * @text บับเบิลวาดเอง (v1.2)
 * @desc true = วาดบับเบิลทรงเมฆเองด้วยโค้ด (หน้าในกล่อง ไม่ใช้ windowskin) ; false = แบบ v1.1 (windowskin + VisuMZ Auto Event)
 * @type boolean
 * @default true
 *
 * @param AutoBubbleFaces
 * @text หน้าที่ใช้บับเบิลอัตโนมัติ
 * @desc ชื่อไฟล์หน้า (img/faces) ที่ขึ้นต้นด้วยคำนี้ ใช้บับเบิลเองเมื่อหาคนพูดเจอ (คั่นด้วย , ; ว่าง = ปิด)
 * @default NPC_
 *
 * @param AutoNpcBubble
 * @text ชาวบ้าน/ตัวประกอบเป็นบับเบิลอัตโนมัติ (v1.4)
 * @desc true = ข้อความจากอีเวนต์ที่ผู้เล่นเดินไปคุย (กดคุย/เดินชน) เป็นบับเบิลลอยเหนือหัวคนพูดเสมอ ยกเว้นหน้าที่อยู่ใน StoryFaces
 * @type boolean
 * @default true
 *
 * @param StoryFaces
 * @text หน้าตัวเอก/ตัวสำคัญ ใช้กล่องลายไทยเหมือนเดิม (v1.4)
 * @desc ชื่อไฟล์หน้าที่ขึ้นต้นด้วยคำเหล่านี้ไม่เป็นบับเบิลอัตโนมัติ (คั่นด้วย ,)
 * @default anim_,PhayaKhankhak,Villagers,ShieldGuard,Royals,Court_,Lampoei,Thaen_Shaman,ThaenHero,NagaPrince,Ghost_Chan,Fortuneteller,HerbDoctor,Villager_Elder
 *
 * @param BubbleShape
 * @text ทรงบับเบิล
 * @type select
 * @option cloud
 * @option round
 * @option pill
 * @option leaf
 * @default cloud
 *
 * @param BubbleFaceSize
 * @text ขนาดหน้าในบับเบิล (px)
 * @type number
 * @default 100
 *
 * @param BubbleFontSize
 * @text ขนาดตัวอักษรในบับเบิล
 * @type number
 * @default 20
 *
 * @param BubbleLineHeight
 * @text ความสูงบรรทัดในบับเบิล
 * @type number
 * @default 30
 *
 * @param BubbleMaxLines
 * @text บรรทัดสูงสุดต่อหน้า
 * @desc เกินนี้ขึ้นหน้าใหม่ (กดต่อ) อัตโนมัติ
 * @type number
 * @min 1
 * @default 2
 *
 * @param BubbleMinWidth
 * @text ความกว้างบับเบิลต่ำสุด
 * @type number
 * @default 320
 *
 * @param BubbleMaxWidth
 * @text ความกว้างบับเบิลสูงสุด
 * @type number
 * @default 720
 *
 * @param BubbleTop
 * @text สีพื้นบน
 * @default #fff7e2
 *
 * @param BubbleBottom
 * @text สีพื้นล่าง
 * @default #f3dfb2
 *
 * @param BubbleBorder
 * @text สีเส้นขอบ (3px)
 * @default #6b4320
 *
 * @param BubbleInnerLine
 * @text สีเส้นทองด้านใน
 * @desc ว่าง = ไม่วาด
 * @default #c9963e
 *
 * @param ShadowOpacity
 * @text ความเข้มเงาหลังกล่อง (0-255)
 * @type number
 * @max 255
 * @default 166
 *
 * @param ShadowOffsetY
 * @text เงาเลื่อนลง (px)
 * @type number
 * @default 6
 *
 * @param ShadowBlur
 * @text เงาเบลอ (px)
 * @type number
 * @default 9
 *
 * @param FaceShadow
 * @text เงาหลังรูปหน้า
 * @desc เงาตามโครงรูป: เงาแข็งน้ำตาล + เงานุ่มดำ
 * @type boolean
 * @default true
 *
 * @param NamePlateColor
 * @text สีป้ายชื่อ (แคปซูล)
 * @default #4a2a12
 *
 * @param NamePlateBorder
 * @text สีขอบป้ายชื่อ
 * @default #c9963e
 *
 * @param NamePlateText
 * @text สีตัวอักษรป้ายชื่อ
 * @default #ffe9b0
 *
 * @param ScreenMargin
 * @text ระยะห่างขอบจอ (px)
 * @type number
 * @default 8
 *
 * @param Narration
 * @text แถบบรรยาย (v1.3)
 * @desc ข้อความที่ไม่มีหน้าและไม่มีชื่อ = แถบมืดแบบภาพยนตร์ + เส้นทอง + ประกายลอย (ใส่ <Box> ในข้อความ = ใช้กรอบเดิม)
 * @type boolean
 * @default true
 *
 * @param NarrationIncludeDim
 * @text รวมข้อความที่ตั้ง Dim ไว้แล้ว
 * @type boolean
 * @default true
 *
 * @param NarrationCenter
 * @text จัดข้อความบรรยายกึ่งกลาง
 * @type boolean
 * @default true
 *
 * @param NarrationMotes
 * @text ประกายทองลอยในแถบ
 * @type boolean
 * @default true
 *
 * @param NarrationInBattle
 * @text ใช้แถบบรรยายในฉากต่อสู้ด้วย
 * @type boolean
 * @default false
 *
 * @param NarrationTextColor
 * @text สีตัวอักษรบรรยาย
 * @default #f6e9cc
 *
 * @param NarrationFontSize
 * @text ขนาดตัวอักษรบรรยาย (0 = เท่ากล่องปกติ)
 * @type number
 * @default 24
 *
 * @help
 * ในข้อความ (Show Text) ใส่แท็กเพื่อกำหนดคนพูดเอง (แท็กจะไม่แสดงในเกม):
 *   <Speaker: player>   ผู้เล่น
 *   <Speaker: this>     อีเวนต์นี้
 *   <Speaker: 12>       อีเวนต์ ID 12
 *   <Speaker: f1>       ผู้ติดตามคนที่ 1
 *   <Speaker: off>      ไม่ชี้ใคร
 *   <Bubble> / <No Bubble>   เปิด/ปิดกล่องลอยเหนือหัว เฉพาะข้อความนี้
 *   <Think>    กล่องความคิด (ขาว + หางวงกลม) ลอยเหนือหัว
 *   <Speech>   กล่องคำพูด (ครีม + หางแหลม) ลอยเหนือหัว
 * เครดิตภาพกล่อง/หาง: Galv (galvs-scripts.com)
 * ไม่ใส่แท็ก = หาเองตามหน้า (พารามิเตอร์ Auto)
 * ใช้เฉพาะบนแผนที่ (ฉากต่อสู้ไม่ทำงาน)
 *
 * ---- v1.2 บับเบิลวาดเอง (DrawnBubble = true) ----
 * - ข้อความที่หน้าขึ้นต้นด้วย AutoBubbleFaces (ค่าเริ่ม NPC_) จะเป็นบับเบิลลอยเหนือหัวคนพูดเอง
 *   (หรือใส่ <Bubble> / BubbleMode = true) ; ใส่ <No Bubble> = กลับเป็นกล่องลายไทยล่างจอ
 * - ทรงเมฆขอบโค้งนุ่ม (BubbleShape) พื้นครีมไล่สี ขอบน้ำตาล + เส้นทองด้านใน เงาหลังกล่อง
 *   หางโค้งต่อกับขอบ ชี้หัวคนพูด ; หน้า (BubbleFaceSize) อยู่ในกล่องชิดซ้าย ไม่มีกรอบ มีเงาตามโครงรูป
 * - ป้ายชื่อแคปซูลที่มุมบนซ้าย (ใช้ชื่อจากช่อง Name ของ Show Text)
 * - ไม่เกิน BubbleMaxLines บรรทัดต่อหน้า เกินแล้วขึ้นหน้าใหม่เอง
 * - ไม่ใช้บับเบิลเมื่อ: มีตัวเลือก / ใส่ตัวเลข / เลือกไอเทม, พื้นหลังไม่ใช่ Window,
 *   หน้าแบบเคลื่อนไหว anim_, หาคนพูดไม่เจอหรือคนพูดอยู่นอกจอ → ใช้กล่องลายไทยปกติ
 * - กล่องจะเลื่อนตามคนพูด (รวมตอน LR_TalkZoom ซูม) และไม่ล้นขอบจอ
 *   (ชิดขอบบนเกินไป = ย้ายไปอยู่ใต้ตัวคนพูด หางชี้ขึ้น)
 * - <Think> = บับเบิลความคิดสีขาว หางเป็นวงกลม 3 วง
 *
 * ---- v1.4 ----
 * - AutoNpcBubble: คุยกับชาวบ้าน/ทหาร/พ่อค้า (อีเวนต์แบบกดคุยหรือเดินชน) = บับเบิลเหนือหัวอัตโนมัติ
 *   ไม่ต้องแก้อีเวนต์ ; ยกเว้นหน้าใน StoryFaces, มีตัวเลือก, คัตซีน (Autorun/Parallel) ; ใส่ <No Bubble> เพื่อบังคับเป็นกล่อง
 * - แก้: ตอนบับเบิลกำลังปิด กรอบลายไทยโผล่เป็นแถบเปล่ากลางบับเบิล (คืนค่ากรอบหลังหน้าต่างปิดสนิทแล้วเท่านั้น)
 *
 * ---- v1.3 แถบบรรยาย (Narration = true) ----
 * - Show Text ที่ไม่มีหน้าและไม่มีชื่อ (พื้นหลัง Window หรือ Dim) → แถบมืดไล่เฉดเต็มความกว้างจอ
 *   เส้นทองบน/ล่างค่อย ๆ ลากออกจากกลาง + ดอกประดับกลางเส้น + ประกายทองลอยช้า ๆ
 *   ตัวอักษรสีครีม จัดกึ่งกลาง (ข้อความที่มี <WordWrap>/<left>/<right> คงการจัดเดิม)
 * - ใส่ <Box> ในข้อความ = ใช้กรอบลายไทยเดิมเฉพาะข้อความนั้น
 * - ไม่ใช้กับ: ตัวเลือก/ใส่ตัวเลข/เลือกไอเทม, พื้นหลังโปร่งใส, ฉากต่อสู้ (เว้นแต่ NarrationInBattle)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_SpeechBubble");
    const B = (k, d) => P[k] === undefined || P[k] === "" ? d : String(P[k]) !== "false";
    const S = (k, d) => P[k] === undefined || P[k] === "" ? d : String(P[k]);
    const N = (k, d) => { const v = Number(S(k, String(d))); return isNaN(v) ? d : v; };
    const AUTO = B("Auto", true), NOFACE = B("NoFace", false), TAIL = B("Tail", true) && B("TailOnBox", false), MARK = B("Marker", true), BUBBLE = B("BubbleMode", false);
    const TCOL = S("TailColor", "#efe2c3"), TOUT = S("TailOutline", "#5a3a18"), MCOL = S("MarkerColor", "#ffd34d");
    const TMAX = Number(S("TailMax", "330")) || 330;
    const SK_SPEECH = S("SpeechSkin", "Window_Speech"), SK_THINK = S("ThinkSkin", "Window_Think");
    const TL_SPEECH = S("SpeechTail", "Tail_Speech"), TL_THINK = S("ThinkTail", "Tail_Think");
    const TL_SCALE = Number(S("TailScale", "1.8")) || 1.8, SK_TCOL = S("SkinTextColor", "#3a2a18"), SK_ALWAYS = B("SkinAlways", false);
    // v1.2 บับเบิลวาดเอง
    const DRAWN = B("DrawnBubble", true);
    const AUTO_FACES = (P.AutoBubbleFaces === undefined ? "NPC_" : String(P.AutoBubbleFaces)).split(",").map(t => t.trim()).filter(Boolean);
    const SHAPE = S("BubbleShape", "cloud");
    const FSZ = N("BubbleFaceSize", 100), BFONT = N("BubbleFontSize", 20), BLH = N("BubbleLineHeight", 30);
    const BMAXL = Math.max(1, N("BubbleMaxLines", 2)), BMINW = N("BubbleMinWidth", 320), BMAXW = N("BubbleMaxWidth", 720);
    const C_TOP = S("BubbleTop", "#fff7e2"), C_BOT = S("BubbleBottom", "#f3dfb2"), C_BRD = S("BubbleBorder", "#6b4320");
    const C_IN = P.BubbleInnerLine === undefined ? "#c9963e" : String(P.BubbleInnerLine);
    const SH_OP = N("ShadowOpacity", 166), SH_Y = N("ShadowOffsetY", 6), SH_BLUR = N("ShadowBlur", 9), FACE_SH = B("FaceShadow", true);
    const NP_BG = S("NamePlateColor", "#4a2a12"), NP_BRD = S("NamePlateBorder", "#c9963e"), NP_TX = S("NamePlateText", "#ffe9b0");
    const MARGIN = N("ScreenMargin", 8);
    const BPAD = 14, FACE_X = 20, MX = 34, MT = 46, MB = 54;   // ระยะในกล่อง + ขอบภาพเผื่อเงา/หาง/ป้ายชื่อ
    const THINK = { top: "#ffffff", bot: "#e8eef3", brd: "#56606c", inn: "#a9b6c2" };
    let skinDark = false;   // v1.1 ตัวอักษรเข้มบนกล่องสีอ่อน
    const hex = c => { const m = String(c).replace("#", ""); return parseInt(m.length === 3 ? m.split("").map(x => x + x).join("") : m, 16) || 0; };
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    // ---------- หาคนพูด ----------
    const findSpeaker = (tag, faceName) => {
        if (!$gameMap || !(SceneManager._scene instanceof Scene_Map)) return null;
        if (tag) {
            const t = tag.trim().toLowerCase();
            if (t === "off" || t === "none") return null;
            if (t === "player") return $gamePlayer;
            if (/^f\d+$/.test(t)) return $gamePlayer.followers().follower(Number(t.slice(1)) - 1) || null;
            if (t === "this") { const id = $gameMap._interpreter.eventId(); return id > 0 ? $gameMap.event(id) : null; }
            if (/^\d+$/.test(t)) return $gameMap.event(Number(t)) || null;
            return null;
        }
        if (!AUTO) return null;
        if (faceName) {
            const mem = $gameParty.members();
            for (let i = 0; i < mem.length; i++) {
                if (mem[i] && mem[i].faceName() === faceName) {
                    if (i === 0) return $gamePlayer;
                    const f = $gamePlayer.followers().follower(i - 1);
                    return f && f.isVisible() ? f : $gamePlayer;
                }
            }
        } else if (!NOFACE) return null;
        const id = $gameMap._interpreter.eventId();
        const ev = id > 0 ? $gameMap.event(id) : null;
        if (!ev || ev.isTransparent() || (!ev.characterName() && !ev.tileId())) return null;
        return ev;
    };
    const spriteOf = ch => {
        const sc = SceneManager._scene, ss = sc && sc._spriteset;
        const csp = ch && ss && ss._characterSprites && ss._characterSprites.find(s => s._character === ch);
        return csp && csp.visible && csp.parent ? csp : null;
    };
    // คนพูดอยู่ในจอไหม (ใช้ตัดสินว่าจะเป็นบับเบิลได้)
    const onScreen = csp => {
        const p = csp.toGlobal(new PIXI.Point(0, -24));
        return p.x > -8 && p.x < Graphics.width + 8 && p.y > 0 && p.y < Graphics.height + 24;
    };
    const autoFace = face => !!face && AUTO_FACES.some(pf => face.startsWith(pf));
    // v1.4 ชาวบ้าน/ตัวประกอบ: อีเวนต์ที่ผู้เล่นเดินไปคุย (trigger 0-2) และหน้าไม่ใช่ตัวสำคัญ
    const AUTO_NPC = B("AutoNpcBubble", true);
    const STORY_FACES = S("StoryFaces", "anim_,PhayaKhankhak,Villagers,ShieldGuard,Royals,Court_,Lampoei,Thaen_Shaman,ThaenHero,NagaPrince,Ghost_Chan,Fortuneteller,HerbDoctor,Villager_Elder").split(",").map(t => t.trim()).filter(Boolean);
    const storyFace = face => !!face && STORY_FACES.some(pf => face.startsWith(pf));
    const autoNpc = (sp, face) => {
        if (!AUTO_NPC || !sp || !(sp instanceof Game_Event) || storyFace(face)) return false;
        const id = $gameMap._interpreter.eventId();
        if (id !== sp.eventId()) return false;
        const pg = sp.page && sp.page();
        return !!pg && pg.trigger <= 2;
    };
    const inputMsg = () => $gameMessage.isChoice() || $gameMessage.isNumberInput() || $gameMessage.isItemChoice();

    // ดึงแท็กออกจากข้อความก่อนแสดง
    const _start = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        let tag = null, bub = null, style = null;
        const tx = $gameMessage._texts;
        for (let i = 0; i < tx.length; i++) {
            tx[i] = tx[i].replace(/<Speaker:\s*([^>]+)>/i, (m, a) => { tag = a; return ""; })
                .replace(/<Bubble>/i, () => { bub = true; return ""; }).replace(/<No Bubble>/i, () => { bub = false; return ""; })
                .replace(/<Think>/i, () => { style = "think"; return ""; }).replace(/<Speech>/i, () => { style = style || "speech"; return ""; });
        }
        const face = $gameMessage.faceName();
        // v1.1 มี <Think>/<Speech> แต่ไม่บอกคนพูดและไม่มีหน้า = อีเวนต์นี้
        const sp = findSpeaker(tag || (style && !face ? "this" : null), face);
        this._lrSpeaker = sp;
        const want = bub !== null ? bub : (style ? true : (BUBBLE || autoFace(face) || autoNpc(sp, face)));
        // v1.2 บับเบิลวาดเอง
        const csp = sp && spriteOf(sp);
        const cloud = DRAWN && want && !!csp && onScreen(csp) && !inputMsg() && $gameMessage.background() === 0 &&
            !face.startsWith("anim_") && !$gameParty.inBattle();
        if (!cloud && this._lrCloudRect) this.lrCloudRestore();
        this._lrCloud = cloud;
        this._lrCloudGeo = null;   // ขนาดของข้อความก่อนหน้าใช้ไม่ได้ (คำนวณใหม่หลังเริ่มข้อความ)
        if (cloud) {
            this._lrBubble = false;
            this._lrStyle = style || "speech";
        } else {
            const useBubble = !DRAWN && sp && want && Imported.VisuMZ_1_MessageCore;
            if (useBubble && tx.length) {
                const code = sp === $gamePlayer ? "<Auto Player>" : sp instanceof Game_Event ? "<Auto Event: " + sp.eventId() + ">" : "";
                if (code && !/<Auto /i.test(tx[0])) tx[0] = code + tx[0];
                this._lrBubble = !!code;
            } else this._lrBubble = false;
            // v1.1 รูปแบบกล่อง: คำพูด/ความคิด (ใช้ windowskin แทนกรอบลาย LR_MessageFrame)
            this._lrStyle = sp && (this._lrBubble || SK_ALWAYS || style) ? (style || "speech") : null;
        }
        const offFrame = !!(this._lrStyle || cloud);
        if (offFrame) { if (this._lrFrameSaved === undefined) this._lrFrameSaved = !!$gameSystem._lrMsgFrameOff; $gameSystem._lrMsgFrameOff = true; }
        else if (this._lrFrameSaved !== undefined) { $gameSystem._lrMsgFrameOff = this._lrFrameSaved; this._lrFrameSaved = undefined; }
        // กล่องลอย: ใช้หน้าในกล่องแทนภาพครึ่งตัว (LR_MessageFrame)
        if (this._lrBubble || cloud) { if (this._lrBustSaved === undefined) this._lrBustSaved = !!$gameSystem._lrBustOff; $gameSystem._lrBustOff = true; }
        else if (this._lrBustSaved !== undefined) { $gameSystem._lrBustOff = this._lrBustSaved; this._lrBustSaved = undefined; }
        if (this._lrStyle && !cloud) { this.windowskin = ImageManager.loadSystem(this._lrStyle === "think" ? SK_THINK : SK_SPEECH); this._lrSkinOn = true; }
        else if (this._lrSkinOn) { this._lrSkinOn = false; this.loadWindowskin(); }
        skinDark = !!this._lrStyle;
        try {
            _start.call(this);
            if (cloud) this.lrCloudLayout();
        } finally { skinDark = false; }
    };
    const _wmUpd = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        skinDark = !!(this._lrStyle && (this._lrSkinOn || this._lrCloud));
        try { _wmUpd.call(this); } finally { skinDark = false; }
        if (this._lrSkinOn) this.backOpacity = 255;
        this.lrCloudUpdate();
        lrRestoreClosed(this);
    };
    const _normal = ColorManager.normalColor, _outline = ColorManager.outlineColor;
    ColorManager.normalColor = function() { return skinDark ? SK_TCOL : _normal.call(this); };
    ColorManager.outlineColor = function() { return skinDark ? "rgba(255,255,255,0.55)" : _outline.call(this); };
    // v1.4.1 บนบับเบิลครีม: \C[0] = สีตัวหนังสือเข้ม (เดิมเป็นขาว อ่านไม่ออก) ; สีอ่อนอื่น ๆ (ขาว/เหลือง/เขียวอ่อน) ทำให้เข้มลง
    const _sbTC = ColorManager.textColor, _sbDark = {};
    const sbDarken = hex => {
        if (_sbDark[hex]) return _sbDark[hex];
        const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex));
        if (!m) return hex;
        const r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
        const lum = (R, G, B) => 0.2126 * R + 0.7152 * G + 0.0722 * B;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        let h = 0, sat = 0, l = (mx + mn) / 2;
        if (mx !== mn) {
            const d = mx - mn; sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
            h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
        }
        if (l <= 0.42 && lum(r, g, b) <= 0.40) return (_sbDark[hex] = hex);
        if (sat <= 0.15) return (_sbDark[hex] = SK_TCOL);   // ขาว/เทาอ่อน → สีตัวหนังสือปกติ
        sat = 1; if (h > 35 / 360 && h < 75 / 360) h = 36 / 360;   // เหลือง → ทองอำพัน
        const hue = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
        const rgb = L => { const q = L < 0.5 ? L * (1 + sat) : L + sat - L * sat, p = 2 * L - q; return [hue(p, q, h + 1 / 3), hue(p, q, h), hue(p, q, h - 1 / 3)]; };
        l = Math.min(l, 0.42); let c = rgb(l);
        while (lum(c[0], c[1], c[2]) > 0.40 && l > 0.12) { l -= 0.01; c = rgb(l); }
        const to = v => ("0" + Math.round(v * 255).toString(16)).slice(-2);
        return (_sbDark[hex] = "#" + to(c[0]) + to(c[1]) + to(c[2]));
    };
    ColorManager.textColor = function(n) {
        if (!skinDark) return _sbTC.call(this, n);
        if (Number(n) === 0) return SK_TCOL;
        return sbDarken(_sbTC.call(this, n));
    };
    const _nbRef = Window_NameBox.prototype.refresh;
    Window_NameBox.prototype.refresh = function() { const k = skinDark; skinDark = false; try { _nbRef.call(this); } finally { skinDark = k; } };
    for (const fn of ["refresh", "drawItem", "start"]) {
        const _f = Window_ChoiceList.prototype[fn];
        if (_f) Window_ChoiceList.prototype[fn] = function() { const k = skinDark; skinDark = false; try { return _f.apply(this, arguments); } finally { skinDark = k; } };
    }
    const _term = Window_Message.prototype.terminateMessage;
    Window_Message.prototype.terminateMessage = function() {
        _term.call(this);
        // v1.4 ไม่คืนค่าตอนนี้ (หน้าต่างยังเล่นอนิเมชันปิดอยู่) — ไปคืนใน update เมื่อปิดสนิท
    };
    const lrRestoreClosed = win => {
        if ($gameMessage.isBusy() || !win.isClosed()) return;
        if (win._lrBustSaved !== undefined) { $gameSystem._lrBustOff = win._lrBustSaved; win._lrBustSaved = undefined; }
        if (win._lrFrameSaved !== undefined) { $gameSystem._lrMsgFrameOff = win._lrFrameSaved; win._lrFrameSaved = undefined; }
    };

    //=========================================================================
    // v1.2 บับเบิลวาดเอง: ขนาด/ตำแหน่ง/ข้อความ
    //=========================================================================
    const _rfs = Window_Message.prototype.resetFontSettings;
    Window_Message.prototype.resetFontSettings = function() {
        _rfs.call(this);
        if (this._lrCloud && this.contents) this.contents.fontSize = BFONT;
    };
    const _lh = Window_Message.prototype.lineHeight;
    Window_Message.prototype.lineHeight = function() { return this._lrCloud ? BLH : _lh.call(this); };
    const _nlx = Window_Message.prototype.newLineX;
    Window_Message.prototype.newLineX = function(textState) {
        if (!this._lrCloud) return _nlx.call(this, textState);
        const m = this._lrCloudGeo ? this._lrCloudGeo.textX : ($gameMessage.faceName() ? FACE_X - BPAD + FSZ + 14 : 6);
        return textState && textState.rtl ? this.innerWidth - m : m;
    };
    const _newPage = Window_Message.prototype.newPage;
    Window_Message.prototype.newPage = function(textState) {
        _newPage.call(this, textState);
        if (this._lrCloud) {
            // ปลั๊กอินอื่น (VisuMZ MessageCore) อาจคืนขนาดกล่องตอนขึ้นหน้าใหม่ → ใส่ขนาดบับเบิลกลับ
            const g = this._lrCloudGeo;
            if (g && (this.width !== g.w || this.height !== g.h || this.padding !== BPAD)) {
                if (this.padding !== BPAD) this.padding = BPAD;
                this.move(this.x, this.y, g.w, g.h);
                this.createContents();
                this.resetFontSettings();
            }
            this.lrCloudTop(textState);
        }
    };
    const _dmf = Window_Message.prototype.drawMessageFace;
    Window_Message.prototype.drawMessageFace = function() {
        if (this._lrCloud) { this._lrCloudFaceOk = true; this._lrCloudKey = null; return; }   // หน้าวาดลงบับเบิลเอง
        _dmf.call(this);
    };
    // จัดข้อความให้อยู่กลางกล่องตามจำนวนบรรทัดของหน้านี้ (ไม่เกิน BMAXL บรรทัด)
    Window_Message.prototype.lrCloudTop = function(ts) {
        if (!ts || !this.contents) return;
        const rest = String(ts.text || "").slice(ts.index || 0).replace(/\n+$/, "");
        const n = clamp(rest.split("\n").length, 1, BMAXL);
        const off = Math.max(0, Math.floor((this.contents.height - n * BLH) / 2));
        ts.y = off;
        // ต้องขึ้นหน้าใหม่หลังบรรทัดที่ BMAXL เสมอ
        this._lrCloudLimit = off + n * BLH;
    };
    const _needs = Window_Message.prototype.needsNewPage;
    Window_Message.prototype.needsNewPage = function(textState) {
        if (this._lrCloud && this._lrCloudLimit && !this.isEndOfText(textState) && textState.y + textState.height > this._lrCloudLimit + 2) return true;
        return _needs.call(this, textState);
    };
    Window_Message.prototype.lrCloudLayout = function() {
        const face = $gameMessage.faceName(), hasFace = face !== "";
        const lines = $gameMessage.allText().split("\n");
        let maxW = 0;
        this.resetFontSettings();
        for (const ln of lines) { if (ln) maxW = Math.max(maxW, this.textSizeEx(ln).width); }
        const textX = hasFace ? FACE_X - BPAD + FSZ + 14 : 6;
        const w = Math.round(clamp(textX + maxW + 24 + BPAD * 2, BMINW, Math.min(BMAXW, Graphics.boxWidth - MARGIN * 2 - 24)));
        const h = Math.round(Math.max(hasFace ? FSZ + 18 : 0, BMAXL * BLH + BPAD * 2 + 4));
        if (!this._lrCloudRect) this._lrCloudRect = { x: this.x, y: this.y, w: this.width, h: this.height, pad: this.padding };
        this._lrCloudGeo = { w, h, textX, hasFace, face, idx: $gameMessage.faceIndex(), name: this.lrCloudName() };
        this._lrCloudFaceOk = !hasFace || ImageManager.loadFace(face).isReady();
        this._lrCloudKey = null;
        if (this.padding !== BPAD) this.padding = BPAD;
        this.move(this.x, this.y, w, h);
        this.createContents();
        this.resetFontSettings();
        const ts = this._textState;
        if (ts) {
            ts.x = ts.startX = this.newLineX(ts);
            this.lrCloudTop(ts);
            ts.height = this.calcTextHeight(ts);
        }
        this.lrCloudPlace();
    };
    Window_Message.prototype.lrCloudName = function() {
        const nm = $gameMessage.speakerName ? $gameMessage.speakerName() : "";
        if (!nm) return "";
        return this.convertEscapeCharacters(nm).replace(/\x1b[A-Za-z]+(\[[^\]]*\]|<[^>]*>)?/g, "").replace(/\x1b./g, "").trim();
    };
    Window_Message.prototype.lrCloudRestore = function() {
        const r = this._lrCloudRect; this._lrCloudRect = null; this._lrCloud = false; this._lrCloudLimit = 0; this._lrCloudGeo = null;
        if (this._lrCloudSpr) this._lrCloudSpr.visible = false;
        if (!r) return;
        this.updatePadding();
        this.move(r.x, r.y, r.w, r.h);
        this.createContents();
        this.opacity = 255;
        if (this._nameBoxWindow && this._nameBoxWindow._lrHid) { this._nameBoxWindow.visible = true; this._nameBoxWindow._lrHid = false; }
    };
    // ตำแหน่งกล่อง (ตามคนพูดทุกเฟรม) + ข้อมูลหาง
    Window_Message.prototype.lrCloudPlace = function() {
        const g = this._lrCloudGeo; if (!g) return;
        const csp = spriteOf(this._lrSpeaker);
        if (!csp) return;
        const par = this.parent;
        const ph = (csp.patternHeight ? csp.patternHeight() : 48) * Math.abs(csp.scale.y || 1);
        const toL = pt => par ? par.toLocal(pt) : pt;
        const head = toL(csp.toGlobal(new PIXI.Point(0, -ph * 0.92)));
        const feet = toL(csp.toGlobal(new PIXI.Point(0, -2)));
        const W = Graphics.boxWidth, H = Graphics.boxHeight;
        let L = Math.round(head.x - g.w / 2 - 10);
        L = clamp(L, MARGIN + 12, W - g.w - MARGIN - 12);
        let T = Math.round(head.y - 26 - g.h), below = false;
        const topMin = MARGIN + (g.name ? 26 : 12);
        if (T < topMin) { below = true; T = Math.round(feet.y + 24); }
        T = clamp(T, topMin, H - g.h - MARGIN - 10);
        this.x = L; this.y = T;
        const tipX = (below ? feet.x : head.x) - L + (below ? 0 : 6);
        const tipY = below ? feet.y - T + 4 : head.y - T - 6;
        const baseX = clamp(Math.round(head.x - L), 40, g.w - 40);
        // ไม่วาดหางถ้าคนพูดไปไกล (เช่น กล่องถูกดันชิดขอบ)
        const far = Math.hypot(tipX - baseX, tipY - (below ? 0 : g.h)) > 140;
        const key = [Math.round(baseX), Math.round(tipX), Math.round(tipY), below, far, this._lrCloudFaceOk].join("|");
        if (key !== this._lrCloudKey) { this._lrCloudKey = key; this.lrCloudDraw(baseX, tipX, tipY, below, far); }
    };
    Window_Message.prototype.lrCloudUpdate = function() {
        const spr = this._lrCloudSpr, nb = this._nameBoxWindow;
        if (!this._lrCloud) {
            if (spr) spr.visible = false;
            if (nb && nb._lrHid) { nb.visible = true; nb._lrHid = false; }
            return;
        }
        if (this.isClosed() && !$gameMessage.isBusy()) { this.lrCloudRestore(); return; }
        this.lrCloudPlace();
        this.opacity = 0;   // ซ่อน windowskin (กรอบ/พื้น) ใช้บับเบิลที่วาดเองแทน
        if (nb) { nb.visible = false; nb._lrHid = true; }
        const ps = this._pauseSignSprite;
        if (ps) { ps.x = this.width - 40; ps.y = this.height - 8; }
        if (spr && spr.bitmap) {
            const o = this.openness / 255, e = 1 - Math.pow(1 - o, 3), sc = 0.82 + 0.18 * e;
            const g = this._lrCloudGeo;
            spr.visible = o > 0;
            spr.opacity = 255 * Math.min(1, o * 1.4);
            spr.scale.set(sc, sc);
            spr.x = g.w / 2 - (MX + g.w / 2) * sc;
            spr.y = g.h / 2 - (MT + g.h / 2) * sc;
        }
    };

    //=========================================================================
    // v1.2 วาดบับเบิล (canvas path) ลง Bitmap — วาดใหม่เมื่อขนาด/หางเปลี่ยน
    //=========================================================================
    // ทรงกล่องเป็นชุดคำสั่ง path: [M x y] [C x1 y1 x2 y2 x y] [Q x1 y1 x y] [L x y] [Z]
    const shapeCmds = (kind, L, T, R, Bo) => {
        const bw = R - L, bh = Bo - T;
        if (kind === "round" || kind === "pill") {
            const r = kind === "pill" ? bh / 2 : Math.min(30, bh / 2), k = 0.5523 * r;
            return [["M", L + r, T], ["L", R - r, T], ["C", R - r + k, T, R, T + r - k, R, T + r], ["L", R, Bo - r],
                ["C", R, Bo - r + k, R - r + k, Bo, R - r, Bo], ["L", L + r, Bo], ["C", L + r - k, Bo, L, Bo - r + k, L, Bo - r],
                ["L", L, T + r], ["C", L, T + r - k, L + r - k, T, L + r, T], ["Z"]];
        }
        if (kind === "leaf") {
            return [["M", L + 34, T + 6], ["Q", (L + R) / 2, T - 10, R - 34, T + 6], ["Q", R + 10, (T + Bo) / 2, R - 34, Bo - 6],
                ["Q", (L + R) / 2, Bo + 10, L + 34, Bo - 6], ["Q", L - 10, (T + Bo) / 2, L + 34, T + 6], ["Z"]];
        }
        // cloud: ทุกด้านป่องเล็กน้อย ไม่มีเส้นตรง
        return [["M", L + 26, T + 8], ["C", L + bw * 0.28, T - 10, R - bw * 0.28, T - 10, R - 26, T + 8],
            ["C", R + 12, T + 26, R + 12, Bo - 26, R - 26, Bo - 8], ["C", R - bw * 0.28, Bo + 10, L + bw * 0.28, Bo + 10, L + 26, Bo - 8],
            ["C", L - 12, Bo - 26, L - 12, T + 26, L + 26, T + 8], ["Z"]];
    };
    const tracePath = (ctx, cmds, tf) => {
        const f = tf || ((x, y) => [x, y]);
        ctx.beginPath();
        for (const c of cmds) {
            if (c[0] === "M") ctx.moveTo(...f(c[1], c[2]));
            else if (c[0] === "L") ctx.lineTo(...f(c[1], c[2]));
            else if (c[0] === "C") ctx.bezierCurveTo(...f(c[1], c[2]), ...f(c[3], c[4]), ...f(c[5], c[6]));
            else if (c[0] === "Q") ctx.quadraticCurveTo(...f(c[1], c[2]), ...f(c[3], c[4]));
            else if (c[0] === "Z") ctx.closePath();
        }
    };
    // หาขอบล่าง/บนของทรงที่ตำแหน่ง x (สุ่มจุดจากเส้นโค้ง)
    const edgeAt = (cmds, x, bottom) => {
        const pts = []; let cx = 0, cy = 0, sx = 0, sy = 0;
        for (const c of cmds) {
            if (c[0] === "M") { cx = sx = c[1]; cy = sy = c[2]; pts.push([cx, cy]); }
            else if (c[0] === "L") { cx = c[1]; cy = c[2]; pts.push([cx, cy]); }
            else if (c[0] === "C" || c[0] === "Q") {
                for (let i = 1; i <= 16; i++) {
                    const t = i / 16, u = 1 - t;
                    let x2, y2;
                    if (c[0] === "C") { x2 = u * u * u * cx + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t * t * t * c[5]; y2 = u * u * u * cy + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t * t * t * c[6]; }
                    else { x2 = u * u * cx + 2 * u * t * c[1] + t * t * c[3]; y2 = u * u * cy + 2 * u * t * c[2] + t * t * c[4]; }
                    pts.push([x2, y2]);
                }
                cx = c[c.length - 2]; cy = c[c.length - 1];
            } else if (c[0] === "Z") pts.push([sx, sy]);
        }
        let best = null;
        for (let i = 1; i < pts.length; i++) {
            const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
            if ((x - x1) * (x - x2) > 0 || x1 === x2) continue;
            const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1);
            if (best === null || (bottom ? y > best : y < best)) best = y;
        }
        return best;
    };
    const rrect = (ctx, x, y, w, h, r) => {
        ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
        ctx.lineTo(x + w, y + h - r); ctx.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); ctx.lineTo(x + r, y + h);
        ctx.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); ctx.lineTo(x, y + r); ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5); ctx.closePath();
    };
    Window_Message.prototype.lrCloudDraw = function(baseX, tipX, tipY, below, far) {
        const g = this._lrCloudGeo, think = this._lrStyle === "think";
        const col = think ? THINK : { top: C_TOP, bot: C_BOT, brd: C_BRD, inn: C_IN };
        const BW = g.w + MX * 2, BH = g.h + MT + MB;
        if (!this._lrCloudSpr) { this._lrCloudSpr = new Sprite(); this.addChildToBack(this._lrCloudSpr); }
        let bmp = this._lrCloudSpr.bitmap;
        if (!bmp || bmp.width !== BW || bmp.height !== BH) { bmp = new Bitmap(BW, BH); this._lrCloudSpr.bitmap = bmp; }
        bmp.clear();
        const ctx = bmp.context;
        const L = MX, T = MT, R = L + g.w, Bo = T + g.h;
        const kind = think ? "cloud" : SHAPE;
        const cmds = shapeCmds(kind, L, T, R, Bo);
        const grad = ctx.createLinearGradient(0, T, 0, Bo);
        grad.addColorStop(0, col.top); grad.addColorStop(1, col.bot);
        // หาง: โค้งต่อกับขอบ ชี้หัวคนพูด
        const bx = L + baseX, tx = L + tipX, ty = T + tipY;
        const ey = edgeAt(cmds, bx, !below) || (below ? T : Bo);
        const dir = below ? -1 : 1, hw = 16;
        const vx = tx - bx, vy = ty - ey;
        const tailOpen = cv => {   // เส้นข้างหาง (ไม่ปิด)
            cv.beginPath();
            cv.moveTo(bx - hw, ey - dir * 2);
            cv.quadraticCurveTo(bx - 2 + vx * 0.35, ey + vy * 0.8, tx, ty);
            cv.quadraticCurveTo(bx + 6 + vx * 0.55, ey + vy * 0.6, bx + hw, ey - dir * 2);
        };
        const showTail = !far && !think;
        const thinkDots = !far && think;
        // 1) เงาหลังกล่อง
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0," + (SH_OP / 255).toFixed(3) + ")"; ctx.shadowBlur = SH_BLUR; ctx.shadowOffsetY = SH_Y;
        ctx.fillStyle = col.bot;
        tracePath(ctx, cmds); ctx.fill();
        if (showTail) { tailOpen(ctx); ctx.closePath(); ctx.fill(); }
        ctx.restore();
        // 2) พื้นไล่สี
        ctx.fillStyle = grad;
        tracePath(ctx, cmds); ctx.fill();
        if (showTail) { tailOpen(ctx); ctx.closePath(); ctx.fill(); }
        // 3) เส้นทองด้านใน
        if (col.inn && kind !== "leaf") {
            const cx0 = (L + R) / 2, cy0 = (T + Bo) / 2, sx = (g.w - 12) / g.w, sy = (g.h - 12) / g.h;
            ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = col.inn; ctx.lineWidth = 1.2;
            tracePath(ctx, cmds, (x, y) => [cx0 + (x - cx0) * sx, cy0 + (y - cy0) * sy]); ctx.stroke(); ctx.restore();
        } else if (kind === "leaf") {
            ctx.save(); ctx.strokeStyle = "rgba(150,105,50,.18)"; ctx.lineWidth = 1.2;
            for (const f of [0.32, 0.5, 0.68]) { ctx.beginPath(); ctx.moveTo(L + 40, T + g.h * f); ctx.quadraticCurveTo((L + R) / 2, T + g.h * f + 3, R - 40, T + g.h * f); ctx.stroke(); }
            ctx.restore();
        }
        // 4) เส้นขอบ
        ctx.lineJoin = "round"; ctx.lineCap = "round";
        ctx.strokeStyle = col.brd; ctx.lineWidth = 3;
        tracePath(ctx, cmds); ctx.stroke();
        // 5) ปิดรอยต่อหาง-กล่อง แล้ววาดขอบหางทับ
        if (showTail) {
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(bx - hw + 1, ey - dir * 8); ctx.lineTo(bx - hw, ey - dir * 2);
            ctx.quadraticCurveTo(bx - 2 + vx * 0.35, ey + vy * 0.8, tx, ty);
            ctx.quadraticCurveTo(bx + 6 + vx * 0.55, ey + vy * 0.6, bx + hw, ey - dir * 2);
            ctx.lineTo(bx + hw - 1, ey - dir * 8); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = col.brd; ctx.lineWidth = 3;
            tailOpen(ctx); ctx.stroke();
        }
        if (thinkDots) {   // หางความคิด: วงกลม 3 วง
            for (const [k, r] of [[0.25, 8], [0.58, 5.5], [0.88, 3.5]]) {
                const x = bx + vx * k, y = ey + vy * k + dir * 4;
                ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 2;
                ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
                ctx.strokeStyle = col.brd; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
            }
        }
        // 6) หน้า (ไม่มีกรอบ) + เงาตามโครงรูป
        if (g.hasFace && this._lrCloudFaceOk) {
            const fb = ImageManager.loadFace(g.face);
            const src = fb && (fb._canvas || fb._image);
            if (src && fb.isReady()) {
                const pw = ImageManager.faceWidth, phh = ImageManager.faceHeight;
                const sx = (g.idx % 4) * pw, sy = Math.floor(g.idx / 4) * phh;
                const fx = L + FACE_X, fy = Bo - FSZ - 6, OFF = 4000;
                if (FACE_SH) {
                    ctx.save();   // เงานุ่มดำ (วาดภาพไว้นอกจอ ให้เหลือแต่เงา)
                    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 5; ctx.shadowOffsetX = 2 + OFF; ctx.shadowOffsetY = 4;
                    ctx.drawImage(src, sx, sy, pw, phh, fx - OFF, fy, FSZ, FSZ); ctx.restore();
                    ctx.save();   // เงาโครงแข็งน้ำตาล
                    ctx.shadowColor = "rgba(74,42,18,0.38)"; ctx.shadowBlur = 0; ctx.shadowOffsetX = 7 + OFF; ctx.shadowOffsetY = 5;
                    ctx.drawImage(src, sx, sy, pw, phh, fx - OFF, fy, FSZ, FSZ); ctx.restore();
                }
                ctx.drawImage(src, sx, sy, pw, phh, fx, fy, FSZ, FSZ);
            }
        }
        // 7) ป้ายชื่อแคปซูล
        if (g.name) {
            const fs = Math.max(12, BFONT - 4);
            ctx.save();
            ctx.font = fs + "px " + $gameSystem.mainFontFace();
            const tw = Math.ceil(ctx.measureText(g.name).width), pw = tw + 30, ph = fs + 10;
            let px = L + (g.hasFace ? FACE_X + 6 : 18);
            const py = T - Math.round(ph * 0.62);
            if (below && showTail && bx + hw + 6 > px && bx - hw - 6 < px + pw) px = Math.min(R - pw - 16, bx + hw + 14);   // หางชี้ขึ้น: หลบป้ายชื่อไปขวา
            ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 3;
            ctx.fillStyle = NP_BG; rrect(ctx, px, py, pw, ph, ph / 2); ctx.fill();
            ctx.shadowColor = "transparent";
            ctx.strokeStyle = NP_BRD; ctx.lineWidth = 2; rrect(ctx, px, py, pw, ph, ph / 2); ctx.stroke();
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1;
            ctx.fillStyle = NP_TX; ctx.fillText(g.name, px + pw / 2, py + ph / 2 + 1);
            ctx.restore();
        }
        bmp._baseTexture.update();
    };

    // ---------- วาดหาง + ลูกศร (กล่องล่างจอ / v1.1) ----------
    class Sprite_LRSpeech extends PIXI.Container {
        constructor() {
            super();
            this._g = new PIXI.Graphics(); this.addChild(this._g);
            this._m = new PIXI.Graphics(); this.addChild(this._m);
            this._ts = new Sprite(); this._ts.anchor.set(0.5, 0); this.addChild(this._ts);   // v1.1 ภาพหาง
            this._t = 0; this._a = 0;
        }
        update(win) {
            this._t++;
            const sp = win && win._lrSpeaker, on = !!(sp && !win._lrCloud && win.isOpen() && win.visible && $gameMessage.isBusy() && win.openness >= 255);
            this._a += ((on ? 1 : 0) - this._a) * 0.25;
            const g = this._g, m = this._m; g.clear(); m.clear(); this._ts.visible = false;
            if (this._a < 0.03 || !sp || win._lrCloud) return;   // v1.2 บับเบิลวาดเองมีหางในตัว
            // v1.4.2 แมพ 3D (MZ3D): ตำแหน่งหัวคำนวณจากสไปรต์ 2D ที่ถูกซ่อน → ลูกศร/หางไปตกผิดที่ (เช่น กลางหน้าพญาปลวก) ; ในฉาก 3D มีภาพหน้าคนพูดบอกอยู่แล้ว จึงไม่วาด
            if (window.mz3d && typeof mz3d.is3D === "function" && mz3d.is3D()) return;
            const csp = spriteOf(sp);
            if (!csp) return;
            const h = (csp.patternHeight ? csp.patternHeight() : 48) * Math.abs(csp.scale.y || 1);
            const head = csp.toGlobal(new PIXI.Point(0, -h * 0.92));
            const mouth = csp.toGlobal(new PIXI.Point(0, -h * 0.62));
            const sc = Math.abs(csp.worldTransform.a) || 1;
            // v1.1 หางแบบภาพ (คำพูด/ความคิด)
            if (win._lrStyle) {
                const ts = this._ts, nm = win._lrStyle === "think" ? TL_THINK : TL_SPEECH;
                if (ts._nm !== nm) { ts._nm = nm; ts.bitmap = ImageManager.loadSystem(nm); }
                const wx = win.x, wy = win.y, ww = win.width, wh = win.height;
                const above = mouth.y < wy;
                const bx = Math.max(wx + 30, Math.min(wx + ww - 30, mouth.x));
                ts.x = bx; ts.y = above ? wy + 4 : wy + wh - 4;
                ts.scale.set((mouth.x > wx + ww / 2 ? -1 : 1) * TL_SCALE, (above ? -1 : 1) * TL_SCALE);
                ts.opacity = 255 * this._a; ts.visible = true;
                return;   // กล่องลอยเหนือหัวอยู่แล้ว ไม่ต้องมีลูกศร
            }
            // หาง
            if (TAIL) {
                const wx = win.x, wy = win.y, ww = win.width, wh = win.height;
                const above = mouth.y < wy;   // คนพูดอยู่เหนือกล่อง
                const below = mouth.y > wy + wh;
                if (above || below) {
                    const ey = above ? wy + 6 : wy + wh - 6;
                    const bx = Math.max(wx + 70, Math.min(wx + ww - 70, mouth.x));
                    const ty = above ? Math.min(mouth.y + 14 * sc, ey - 8) : Math.max(head.y - 10 * sc, ey + 8);
                    const tx = mouth.x;
                    const len = Math.hypot(tx - bx, ty - ey);
                    if (len < TMAX) {
                        const half = Math.min(22, 10 + len * 0.06), dir = above ? -1 : 1;
                        const k = Math.min(1, this._a * 1.4);
                        const tipX = bx + (tx - bx) * k, tipY = ey + (ty - ey) * k;
                        const cx = (bx + tipX) / 2 + (tipX - bx) * 0.15, cy = (ey + tipY) / 2 + dir * 6;
                        g.lineStyle(3, hex(TOUT), this._a);
                        g.beginFill(hex(TCOL), this._a);
                        g.moveTo(bx - half, ey); g.quadraticCurveTo(cx - half * 0.3, cy, tipX, tipY); g.quadraticCurveTo(cx + half * 0.3, cy, bx + half, ey);
                        g.endFill();
                        // ปิดรอยต่อกับกล่อง
                        g.lineStyle(0); g.beginFill(hex(TCOL), this._a); g.drawRect(bx - half + 2, above ? ey : ey - 5, half * 2 - 4, 5); g.endFill();
                    }
                }
            }
            // ลูกศรเหนือหัว
            if (MARK) {
                const bob = Math.sin(this._t * 0.15) * 4, x = head.x, y = head.y - 12 + bob;
                m.lineStyle(2, 0x2a1a08, this._a); m.beginFill(hex(MCOL), this._a);
                m.moveTo(x - 9, y - 10); m.lineTo(x + 9, y - 10); m.lineTo(x, y); m.closePath(); m.endFill();
            }
        }
    }

    const _create = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _create.call(this);
        this._lrSpeech = new Sprite_LRSpeech();
        // อยู่ใต้กล่องข้อความ (ทับแผนที่) — ใส่ก่อน windowLayer
        const idx = this.children.indexOf(this._windowLayer);
        if (idx >= 0) this.addChildAt(this._lrSpeech, idx); else this.addChild(this._lrSpeech);
    };
    const _update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _update.call(this);
        if (this._lrSpeech) this._lrSpeech.update(this._messageWindow);
    };
    // ออกจากแผนที่ระหว่างบับเบิล = คืนขนาดกล่องเดิม
    const _smTerm = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        const w = this._messageWindow;
        if (w && w._lrCloud && !$gameMessage.isBusy()) w.lrCloudRestore();
        _smTerm.call(this);
    };

    //=========================================================================
    // v1.3 แถบบรรยาย: ข้อความไม่มีหน้า ไม่มีชื่อ → แถบมืดแบบภาพยนตร์ + เส้นทอง + ประกายลอย
    //=========================================================================
    const NARR = B("Narration", true), NARR_DIM = B("NarrationIncludeDim", true), NARR_CENTER = B("NarrationCenter", true);
    const NARR_MOTES = B("NarrationMotes", true), NARR_BATTLE = B("NarrationInBattle", false), NARR_COL = S("NarrationTextColor", "#f6e9cc");
    const NARR_FS = N("NarrationFontSize", 24);
    const narrWanted = () => {
        if (!NARR) return false;
        if ($gameMessage.faceName()) return false;
        if ($gameMessage.speakerName && $gameMessage.speakerName()) return false;
        if (inputMsg()) return false;
        if (!NARR_BATTLE && $gameParty.inBattle()) return false;
        const bg = $gameMessage.background();
        return bg === 0 || (bg === 1 && NARR_DIM);
    };
    const _startN = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        const tx = $gameMessage._texts;
        let force = false;
        for (let i = 0; i < tx.length; i++) tx[i] = tx[i].replace(/<Box>/i, () => { force = true; return ""; });
        const narr = !force && narrWanted();
        this._lrNarr = narr;
        if (narr) {
            $gameMessage.setBackground(1);
            const all = tx.join("\n");
            if (NARR_CENTER && tx.length && !/<WordWrap>|<center>|<left>|<right>/i.test(all)) tx[0] = "<center>" + tx[0];
            this._lrNarrT = 0;
        }
        _startN.call(this);
        this.lrNarrSetup();
    };
    const _rfsN = Window_Message.prototype.resetFontSettings;
    Window_Message.prototype.resetFontSettings = function() {
        _rfsN.call(this);
        if (this._lrNarr && NARR_FS > 0 && this.contents) this.contents.fontSize = NARR_FS;
    };
    // จัดข้อความให้อยู่กลางแถบในแนวตั้ง (นับบรรทัดของหน้านี้)
    const _npN = Window_Message.prototype.newPage;
    Window_Message.prototype.newPage = function(textState) {
        _npN.call(this, textState);
        if (!this._lrNarr || !textState) return;
        const rest = String(textState.text || "").slice(textState.index || 0);
        const lines = Math.max(1, Math.min(4, rest.split("\n").filter((l, i) => i === 0 || l.replace(/\x1b[A-Z]+(\[[^\]]*\])?|<[^>]*>/gi, "").trim() !== "").length));
        const lh = this.lineHeight();
        const free = this.contentsHeight() - lines * lh;
        if (free > 0) textState.y = Math.floor(free / 2);
    };
    const _rtcN = Window_Message.prototype.resetTextColor;
    Window_Message.prototype.resetTextColor = function() {
        _rtcN.call(this);
        if (this._lrNarr) { this.changeTextColor(NARR_COL); this.changeOutlineColor("rgba(24,10,2,0.9)"); }
    };
    const _rdbN = Window_Message.prototype.refreshDimmerBitmap;
    Window_Message.prototype.refreshDimmerBitmap = function() {
        if (!this._lrNarr || !this._dimmerSprite) {
            if (this._dimmerSprite) this._dimmerSprite.x = -4;
            return _rdbN.call(this);
        }
        const W = Graphics.width, h = Math.max(1, this.height);
        const bmp = this._dimmerSprite.bitmap;
        bmp.resize(W, h);
        bmp.clear();
        const c = bmp.context;
        c.save();
        const gv = c.createLinearGradient(0, 0, 0, h);
        gv.addColorStop(0, "rgba(10,5,1,0)"); gv.addColorStop(0.2, "rgba(10,5,1,0.7)");
        gv.addColorStop(0.5, "rgba(8,4,1,0.84)"); gv.addColorStop(0.8, "rgba(10,5,1,0.7)"); gv.addColorStop(1, "rgba(10,5,1,0)");
        c.fillStyle = gv; c.fillRect(0, 0, W, h);
        // ขอบซ้าย/ขวาจางลงเล็กน้อย
        c.globalCompositeOperation = "destination-in";
        const gh = c.createLinearGradient(0, 0, W, 0);
        gh.addColorStop(0, "rgba(0,0,0,0.55)"); gh.addColorStop(0.18, "rgba(0,0,0,1)"); gh.addColorStop(0.82, "rgba(0,0,0,1)"); gh.addColorStop(1, "rgba(0,0,0,0.55)");
        c.fillStyle = gh; c.fillRect(0, 0, W, h);
        c.restore();
        bmp._baseTexture.update();
        this._dimmerSprite.x = -this.x;
        this._dimmerSprite.setFrame(0, 0, W, h);
    };
    // ---- ชิ้นเอฟเฟกต์ ----
    const narrLine = W => {
        const b = new Bitmap(W, 4), c = b.context;
        const g = c.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, "rgba(227,176,75,0)"); g.addColorStop(0.2, "rgba(227,176,75,0.55)"); g.addColorStop(0.5, "rgba(255,222,140,1)");
        g.addColorStop(0.8, "rgba(227,176,75,0.55)"); g.addColorStop(1, "rgba(227,176,75,0)");
        c.fillStyle = g; c.fillRect(0, 1, W, 2);
        c.fillStyle = "rgba(255,240,200,0.35)"; c.fillRect(W * 0.3, 0, W * 0.4, 1);
        b._baseTexture.update(); return b;
    };
    const narrOrn = () => {
        const b = new Bitmap(84, 24), c = b.context, cx = 42, cy = 12;
        c.fillStyle = "#e3b04b"; c.strokeStyle = "rgba(40,18,4,0.9)"; c.lineWidth = 1.5;
        // กลีบบัวซ้าย/ขวา + เพชรกลาง
        for (const d of [-1, 1]) {
            c.beginPath(); c.moveTo(cx + d * 8, cy); c.quadraticCurveTo(cx + d * 22, cy - 9, cx + d * 34, cy); c.quadraticCurveTo(cx + d * 22, cy + 5, cx + d * 8, cy); c.closePath(); c.fill(); c.stroke();
        }
        c.beginPath(); c.moveTo(cx, cy - 9); c.lineTo(cx + 7, cy); c.lineTo(cx, cy + 9); c.lineTo(cx - 7, cy); c.closePath();
        c.fillStyle = "#ffd98a"; c.fill(); c.stroke();
        c.beginPath(); c.arc(cx, cy, 2.2, 0, Math.PI * 2); c.fillStyle = "#8a3a12"; c.fill();
        b._baseTexture.update(); return b;
    };
    let MOTE = null;
    const moteBmp = () => {
        if (MOTE) return MOTE;
        MOTE = new Bitmap(12, 12); const c = MOTE.context;
        const g = c.createRadialGradient(6, 6, 0, 6, 6, 6);
        g.addColorStop(0, "rgba(255,236,170,1)"); g.addColorStop(0.4, "rgba(255,200,90,0.6)"); g.addColorStop(1, "rgba(255,180,60,0)");
        c.fillStyle = g; c.fillRect(0, 0, 12, 12); MOTE._baseTexture.update(); return MOTE;
    };
    Window_Message.prototype.lrNarrSetup = function() {
        if (!this._lrNarr) { if (this._lrNarrFx) this._lrNarrFx.visible = false; return; }
        const W = Graphics.width;
        let fx = this._lrNarrFx;
        if (!fx) {
            fx = this._lrNarrFx = new Sprite();
            fx._top = new Sprite(narrLine(W)); fx._bot = new Sprite(narrLine(W));
            fx._top.anchor.set(0.5, 0.5); fx._bot.anchor.set(0.5, 0.5);
            fx._orn = new Sprite(narrOrn()); fx._orn.anchor.set(0.5, 0.5);
            fx._motes = [];
            fx.addChild(fx._top); fx.addChild(fx._bot);
            if (NARR_MOTES) for (let i = 0; i < 14; i++) {
                const m = new Sprite(moteBmp()); m.anchor.set(0.5, 0.5); m.blendMode = PIXI.BLEND_MODES.ADD;
                m._seed = Math.random() * 1000; fx._motes.push(m); fx.addChild(m);
            }
            fx.addChild(fx._orn);
        }
        // วางเหนือแถบมืด ใต้ตัวอักษร
        if (fx.parent !== this) {
            const di = this._dimmerSprite ? this.children.indexOf(this._dimmerSprite) : -1;
            if (di >= 0) this.addChildAt(fx, di + 1); else this.addChildToBack(fx);
        } else if (this._dimmerSprite) {
            const di = this.children.indexOf(this._dimmerSprite), fi = this.children.indexOf(fx);
            if (di >= 0 && fi < di) this.setChildIndex(fx, Math.min(this.children.length - 1, di));
        }
        fx.visible = true;
        const h = this.height;
        fx._h = h; fx._w = W;
        fx._top.x = fx._bot.x = W / 2 - this.x; fx._orn.x = W / 2 - this.x;
        fx._top.y = Math.round(h * 0.14); fx._bot.y = Math.round(h * 0.86); fx._orn.y = fx._top.y;
        fx._motes.forEach(m => this.lrNarrMote(m, true));
        this._lrNarrT = 0;
    };
    Window_Message.prototype.lrNarrMote = function(m, init) {
        const fx = this._lrNarrFx, W = fx._w, h = fx._h;
        m.x = Math.random() * W - this.x;
        m.y = init ? h * (0.2 + Math.random() * 0.62) : h * 0.84;
        m._vy = -(0.12 + Math.random() * 0.3); m._vx = (Math.random() - 0.5) * 0.18;
        m._life = 0; m._max = 160 + Math.random() * 220;
        m.scale.set(0.35 + Math.random() * 0.6);
    };
    Window_Message.prototype.lrNarrUpdate = function() {
        const fx = this._lrNarrFx;
        if (!fx || !fx.visible) return;
        if (!this._lrNarr) { fx.visible = false; return; }
        const t = ++this._lrNarrT, op = this.openness / 255;
        const e = x => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
        const k = e((t - 2) / 22);
        fx._top.scale.x = fx._bot.scale.x = k;
        fx._top.opacity = fx._bot.opacity = 255 * op;
        const ko = e((t - 14) / 16);
        fx._orn.opacity = 255 * op * ko;
        fx._orn.scale.set(0.6 + 0.4 * ko);
        const tw = 0.5 + 0.5 * Math.sin(t / 22);
        fx._orn.alpha = 0.85 + 0.15 * tw;
        for (const m of fx._motes) {
            m._life++;
            m.x += m._vx + Math.sin((t + m._seed) / 40) * 0.12;
            m.y += m._vy;
            const lf = m._life / m._max;
            const fade = lf < 0.15 ? lf / 0.15 : lf > 0.8 ? (1 - lf) / 0.2 : 1;
            m.opacity = 200 * op * Math.max(0, fade) * (0.6 + 0.4 * Math.sin((t + m._seed) / 9)) * e((t - 8) / 30);
            if (m._life >= m._max || m.y < fx._h * 0.16) this.lrNarrMote(m, false);
        }
    };
    const _updN = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        _updN.call(this);
        this.lrNarrUpdate();
    };
    const _termN = Window_Message.prototype.terminateMessage;
    Window_Message.prototype.terminateMessage = function() {
        _termN.call(this);
        // ปิดแถบเมื่อไม่มีข้อความต่อ (ปล่อยให้จางตาม openness ระหว่างปิด)
        if (!$gameMessage.isBusy()) this._lrNarrEnding = true;
    };
})();
