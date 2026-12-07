/*:
 * @target MZ
 * @plugindesc v1.9 หน้าจอแผนที่โลก เลือกสถานที่ที่จะเดินทาง (แบบ Stage Select) + ภาพคัทอินตอนมาถึง + ไอคอนชนิดสถานที่
 * @author LR
 *
 * @param Picture
 * @text ภาพแผนที่ (img/pictures)
 * @default WorldMap
 *
 * @param Bgm
 * @text เพลงแผนที่โลก (audio/bgm)
 * @type file
 * @dir audio/bgm
 * @default Song_of_the_Isan_Plains
 *
 * @command Open
 * @text เปิดแผนที่โลก
 *
 * @help
 * เปิดด้วย Plugin Command "เปิดแผนที่โลก" หรือ Script: LR_WorldMap.open()
 * ปุ่มลูกศร = เลื่อนไปจุดที่อยู่ทิศนั้น, OK = เดินทาง, ยกเลิก = ปิด
 * คลิก/แตะที่จุดก็ได้
 *
 * แก้รายการสถานที่ได้ที่ NODES ด้านล่าง
 *   x, y    : ตำแหน่งบนภาพ 1104x624
 *   sw      : Switch ที่ต้อง ON ถึงจะไปได้ (0 = ไปได้เสมอ, -1 = ยังล็อก)
 *   type    : (v1.8) town / castle / dungeon / shrine / field — ไอคอนบนแผนที่
 *   map,tx,ty,dir : จุดที่จะไป (map 0 = ยังไม่ได้สร้างฉาก)
 *   cutin   : (v1.1) ภาพใน img/pictures แสดงแบบคัทอิน Showcase ตอนมาถึง (ต้องเปิด VisuMZ_3_VisualCutinEffect)
 *             ภาพขนาด 832x384 มีป้ายชื่อในภาพ ; กด OK/แตะเพื่อปิดเร็ว ไม่งั้นปิดเองใน ~2 วินาที
 *
 * v1.2 เอฟเฟกต์บรรยากาศบนแผนที่ (แก้ที่ AMBIENT ด้านล่าง)
 *   spores : ละอองแสงลอยขึ้นในวงรี (x,y,rx,ry) สีตาม colors
 *   bees   : จุดเล็กบินวนรอบ (x,y) รัศมี rx,ry จำนวน count
 *   fog    : ปุยหมอกจางๆ ลอยเอื่อยในวงรี (x,y,rx,ry) จำนวน count
 *
 * v1.3 น้ำ/ไอร้อน/ต่อแตน/พิษ
 *   ภาพ img/pictures/WorldMap_FxMask.png (ขนาดเท่าแผนที่) R = ทะเล+บึง  G = น้ำตก  B = ไอร้อน
 *   ส่วนที่ระบายในมาสก์จะถูกบิดด้วย Displacement ให้เป็นคลื่น/น้ำไหล/ไอร้อน (ไม่มีภาพ = ข้าม)
 *   glints : ประกายแสงบนผิวน้ำ (สุ่มจากช่อง R ของมาสก์) จำนวน max
 *   spray  : ละอองน้ำกระเซ็นที่ก้นน้ำตก (x,y,rx)
 *   wasps  : ต่อ/แตนบินพุ่งวนรอบรัง (เหมือน bees แต่ตัวยาว ลายเหลืองดำ บินกระตุก)
 *            v1.9 kind: "hornet" = ต่อ (ตัวใหญ่ล่ำ หัวส้ม ท้องลายส้ม-น้ำตาลเข้ม บินหนัก พุ่งแล้วลอยค้าง ปีกสีอำพัน)
 *                   "paper"  = แตน (ตัวเพรียว เอวคอด ท้องดำลายเหลืองเส้นเล็ก ขาห้อยยาว บินเบา ส่ายเร็ว ปีกควันเทา)
 *   bubbles: ฟองพิษลอยขึ้นแล้วแตก (x,y,rx,ry) สีตาม colors
 *
 * v1.8 อ่านง่ายขึ้น
 *   - จุดบนแผนที่เป็นเหรียญไอคอนตามชนิด (type): town เมือง/หมู่บ้าน, castle ปราสาท/นคร, dungeon รังศัตรู/ดันเจี้ยน,
 *     shrine ศาล/วัง/บ่อศักดิ์สิทธิ์, field ป่า/หุบเขา (ไม่ใส่ type = เดาจากชื่อ)
 *   - ที่อยู่ตอนนี้มีวงแสงกะพริบ ; ยังล็อก = สีเทา + แม่กุญแจ ; ยังไม่เคยไป = จุด "!" สีแดง
 *     (นับว่าเคยไปเมื่อเข้าแมพนั้นแล้ว หรือแมพนั้นมี Self Switch ที่เปิดอยู่)
 *   - ป้ายชื่อขึ้นข้างจุดที่เลือก (และจุดที่เอาเมาส์ชี้)
 *   - กล่องรายละเอียดอยู่บนสุด (เดิมถูกภาพแผนที่ทับ) และย้ายขึ้นบน/ลงล่างไม่บังจุดที่เลือก
 *   - เรือกลับฝั่งตะวันออก (หน้า 2) ใช้สวิตช์ 5 เหมือนเรือขาไป (ไป-กลับได้)
 * v1.7 ลงเรือข้ามฟากครั้งแรก (สวิตช์ 41 ปิด) → กลับแมพเล่น CE 37 ฉากนางเอกเผยตัว แล้ว CE เรียก LR_WorldMap.openAt(2)
 * v1.6 หน้า 2 มีน้ำกระเพื่อม/ประกายน้ำ (img/pictures/WorldMap2_FxMask.png R = น้ำ, B = ไอมารบิดภาพ)
 *   จุดข้ามหน้าแสดงเป็นลูกศร ◀ ▶ ; (v1.8) เรือกลับฝั่งตะวันออก (หน้า 2) ใช้สวิตช์ 5 (เดิม 40 ที่ไม่มีใครเปิด)
 *   ละอองหน้า 2: หิ่งห้อยในป่า กลีบบัว ประกายไอมารปราสาท เมฆภูเขา ควันหมู่บ้าน ประกายยอดบั้งไฟ
 * v1.5 แผนที่โลก 2 หน้า: ภาพหน้า 2 = img/pictures/WorldMap2.png (1104x624)
 *   page: 2 = จุดอยู่หน้า 2 (ไม่ใส่ = หน้า 1) ; AMBIENT ใส่ page ได้เหมือนกัน
 *   toPage: 2 = จุดข้ามหน้า (ข้ามแม่น้ำ) กด OK แล้วเปลี่ยนภาพ เคอร์เซอร์ไปอยู่ที่จุดข้ามฝั่งตรงข้าม
 */
var LR_WorldMap = LR_WorldMap || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_WorldMap");
    const PIC = P.Picture || "WorldMap";
    const PIC2 = "WorldMap2";   // v1.5 หน้า 2 (ฝั่งตะวันตกของแม่น้ำ)
    const BGM = P.Bgm === undefined ? "Song_of_the_Isan_Plains" : P.Bgm;
    const NODES = [
        { name: "รังปลวกยักษ์", type: "dungeon",        x: 240, y: 140, sw: 5,  map: 2, tx: 13, ty: 26, dir: 2, desc: "รังของพญาปลวก ตอนนี้เป็นมิตรกับมนุษย์แล้ว", cutin: "Cutin_TermiteNest" },
        { name: "ปราสาทอินทปัตถ์", type: "castle",     x: 545, y: 232, sw: 5,  map: 16, tx: 24, ty: 46, dir: 8, desc: "ปราสาทหลวงใจกลางมหานคร" },
        { name: "ตลาดเมืองอินทปัตถ์", type: "town",  x: 520, y: 305, sw: 5,  map: 7, tx: 24, ty: 70, dir: 8, desc: "ตลาดคึกคัก มีโรงเตี๊ยมให้พักและหาเพื่อนร่วมทาง" },
        { name: "ค่ายทหาร", type: "town",            x: 285, y: 318, sw: 5,  map: 66, tx: 20, ty: 27, dir: 8, desc: "ค่ายฝึกของทหารเมือง" },
        { name: "รังผึ้งหลวง", type: "dungeon",          x: 110, y: 250, sw: 5,  map: 20, tx: 20, ty: 34, dir: 8, desc: "รังผึ้งทองคำบนหน้าผาดอกไม้" },
        { name: "รังแตน", type: "dungeon",              x: 765, y: 118, sw: 5,  map: 21, tx: 20, ty: 34, dir: 8, desc: "รังแตนยักษ์บนต้นไม้ตาย" },
        { name: "รังต่อ", type: "dungeon",              x: 945, y: 138, sw: 5,  map: 22, tx: 20, ty: 34, dir: 8, desc: "รังต่อใต้ชะง่อนหิน" },
        { name: "รังตะขาบ", type: "dungeon",            x: 820, y: 288, sw: 5, map: 48, tx: 23, ty: 30, dir: 8, desc: "บึงโคลนบ่อพิษ รังพญาตะขาบซ่อนอยู่ใต้รากไม้เน่า" },
        { name: "รังแมงป่อง", type: "dungeon",          x: 985, y: 288, sw: 5, map: 43, tx: 21, ty: 32, dir: 8, desc: "ทะเลทรายร้อนระอุ ถ้ำพญาแมงป่องอยู่ใต้ผืนทราย" },
        { name: "หุบเขาน้ำตก", type: "field",         x: 548, y: 100, sw: 5,  map: 65, tx: 20, ty: 27, dir: 8, desc: "หุบเขาลึกระหว่างภูเขาสูง" },
        { name: "วังพญานาค", type: "shrine",           x: 150, y: 452, sw: 5, map: 58, tx: 19, ty: 27, dir: 8, desc: "วิหารเล็กกลางลำน้ำ ทางลงเมืองบาดาลของพญานาค" },
        { name: "บ่อน้ำศักดิ์สิทธิ์", type: "shrine",    x: 370, y: 522, sw: 5,  map: 23, tx: 42, ty: 34, dir: 8, desc: "(เข้าทางป่าด้านขวา) บ่อน้ำใสข้างศาลเจ้าโบราณ" },
        { name: "ป่าไม้ทิพย์", type: "field",          x: 640, y: 482, sw: 5,  map: 67, tx: 21, ty: 27, dir: 8, desc: "ป่าต้นไม้เรืองแสง แหล่งวัตถุดิบคราฟของ" },
        { name: "หมู่บ้านริมนา", type: "town",        x: 880, y: 492, sw: 5,  map: 68, tx: 21, ty: 29, dir: 8, desc: "หมู่บ้านเล็กๆ ที่สงบสุข" },
        { name: "ท่าเรือข้ามฟาก",       x: 40,  y: 330, sw: 5,  toPage: 2, desc: "ลงเรือข้ามแม่น้ำใหญ่ ไปยังดินแดนฝั่งตะวันตก ◀" },
        // ---- หน้า 2 (ฝั่งตะวันตก) ----
        { page: 2, name: "ท่าเรือฝั่งตะวันตก",  x: 1062, y: 330, sw: 5, toPage: 1, desc: "ลงเรือข้ามแม่น้ำกลับฝั่งตะวันออก ▶" },
        { page: 2, name: "นครหนองคำ", type: "castle",         x: 297, y: 118, sw: 5, map: 62, tx: 25, ty: 33, dir: 8, desc: "เมืองริมบึงบัวของเจ้าหญิงสามองค์" },
        { page: 2, name: "หมู่บ้านบูชาแถน", type: "town",    x: 556, y: 262, sw: 5, map: 70, tx: 20, ty: 27, dir: 8, desc: "หมู่บ้านที่จุดบั้งไฟขอฝนจากพญาแถน" },
        { page: 2, name: "ซากปราสาทจอมมาร", type: "dungeon",   x: 203, y: 432, sw: 5, map: 69, tx: 19, ty: 29, dir: 8, desc: "ปราสาทที่พังทลาย ไอมารยังไม่จางหาย" },
        { page: 2, name: "เมืองฟ้า", type: "castle",           x: 700, y: 52,  sw: 5, map: 71, tx: 21, ty: 31, dir: 8, desc: "สะพานปลวกทอดขึ้นสู่วังของพญาแถนเหนือเมฆ" }
    ];
    const AMBIENT = [
        { type: "spores", x: 645, y: 450, rx: 110, ry: 78, max: 64, size: 1.15, glow: 0.45, colors: [0x38e8ff, 0x4dff9a, 0x7fd4ff] }, // ป่าไม้ทิพย์
        { type: "spores", x: 108, y: 240, rx: 70,  ry: 84, max: 40, size: 0.75, glow: 0.7, core: 0xfff2b0, colors: [0xffc020, 0xffa000, 0xffe060] }, // รังผึ้งหลวง
        { type: "bees",   x: 104, y: 236, rx: 40,  ry: 34, count: 5, size: 1.3 },                                         // รังผึ้งหลวง (ผึ้งวน)
        { type: "wasps",  kind: "paper",  x: 772, y: 116, rx: 50,  ry: 30, count: 6, size: 1.3 },                         // รังแตน (ต้นไม้ตาย) — v1.9 แตนเพรียว ขาห้อย
        { type: "wasps",  kind: "hornet", x: 932, y: 136, rx: 52,  ry: 24, count: 3, size: 1.9 },                         // รังต่อ (ชะง่อนหิน) — v1.9 ต่อหัวเสือตัวใหญ่
        { type: "fog",    x: 175, y: 478, rx: 150, ry: 70, count: 14, color: 0xe6e8f2, alpha: 0.30 },         // วังพญานาค (บึงหมอก)
        { type: "glints", max: 46 },                                                                              // ประกายน้ำทะเล/บึง
        { type: "fog",    x: 549, y: 104, rx: 12,  ry: 5,  count: 6, color: 0xffffff, alpha: 0.5, scale: 0.22 },          // ไอน้ำตก ชั้นบน
        { type: "fog",    x: 555, y: 148, rx: 20,  ry: 7,  count: 9, color: 0xffffff, alpha: 0.6, scale: 0.3 },           // ไอน้ำตก ก้นน้ำตก
        { type: "spray",  x: 549, y: 104, rx: 7,  max: 16 },
        { type: "spray",  x: 555, y: 149, rx: 10, max: 26 },
        { type: "bubbles", x: 828, y: 300, rx: 78, ry: 58, max: 22, colors: [0xb04dff, 0x9b30ff, 0xd28cff] },     // รังตะขาบ (ฟองพิษ)
        { page: 2, type: "fog", x: 205, y: 430, rx: 120, ry: 60, count: 12, color: 0x9b5cff, alpha: 0.32 },        // ซากปราสาทจอมมาร (ไอมาร)
        { page: 2, type: "spores", x: 297, y: 120, rx: 90, ry: 50, max: 26, size: 0.8, glow: 0.6, core: 0xfff2b0, colors: [0xffd060, 0xffb020, 0xffe9a0] }, // นครหนองคำ (ประกายทอง)
        { page: 2, type: "fog", x: 700, y: 40, rx: 140, ry: 30, count: 10, color: 0xffd8f0, alpha: 0.35 },         // ทางขึ้นเมืองฟ้า (เมฆชมพู)
        // v1.6 หน้า 2 จัดเต็ม
        { page: 2, type: "glints", max: 70 },                                                                      // ประกายแม่น้ำ/ทะเล/บึงบัว
        { page: 2, type: "spores", x: 200, y: 470, rx: 140, ry: 95, max: 44, size: 0.9, glow: 0.7, core: 0xf0d8ff, colors: [0xa060ff, 0x7a30ff, 0xd09cff] }, // ไอมารลอยขึ้น
        { page: 2, type: "fog", x: 215, y: 520, rx: 150, ry: 50, count: 10, color: 0x7d4bd8, alpha: 0.26 },        // หมอกม่วงชายฝั่งปราสาท
        { page: 2, type: "spores", x: 150, y: 165, rx: 120, ry: 85, max: 22, size: 0.7, glow: 0.5, core: 0xfff0f8, colors: [0xff9ad5, 0xffc0e4, 0xff7ab8] }, // กลีบบัว/ละอองบึงบัว
        { page: 2, type: "fog", x: 140, y: 170, rx: 120, ry: 70, count: 8, color: 0xeaf6ff, alpha: 0.2, scale: 0.8 },   // ไอน้ำบึงบัว
        { page: 2, type: "spores", x: 470, y: 95, rx: 130, ry: 45, max: 26, size: 0.6, glow: 0.6, core: 0xfffde0, colors: [0xd8ff6a, 0xa8ff40, 0xfff07a] },  // หิ่งห้อยป่าเหนือ
        { page: 2, type: "spores", x: 560, y: 470, rx: 110, ry: 55, max: 24, size: 0.6, glow: 0.6, core: 0xfffde0, colors: [0xd8ff6a, 0xa8ff40, 0xfff07a] },  // หิ่งห้อยป่าใต้
        { page: 2, type: "spores", x: 790, y: 470, rx: 120, ry: 60, max: 24, size: 0.6, glow: 0.6, core: 0xfffde0, colors: [0xd8ff6a, 0xa8ff40, 0xfff07a] },  // หิ่งห้อยป่าตะวันออก
        { page: 2, type: "spores", x: 1050, y: 420, rx: 45, ry: 130, max: 16, size: 0.6, glow: 0.6, core: 0xfffde0, colors: [0xd8ff6a, 0xa8ff40] },          // หิ่งห้อยฝั่งขวา
        { page: 2, type: "spores", x: 672, y: 205, rx: 14, ry: 26, max: 12, size: 0.7, glow: 0.8, core: 0xfff2b0, colors: [0xffd060, 0xffb020] },             // ประกายยอดบั้งไฟ
        { page: 2, type: "fog", x: 560, y: 255, rx: 90, ry: 32, count: 6, color: 0xfff1dc, alpha: 0.16, scale: 0.45 },  // ควันไฟหมู่บ้าน
        { page: 2, type: "fog", x: 990, y: 110, rx: 120, ry: 70, count: 10, color: 0xffffff, alpha: 0.26 },         // เมฆคลุมยอดเขา
        { page: 2, type: "fog", x: 700, y: 22, rx: 220, ry: 22, count: 8, color: 0xffffff, alpha: 0.22, scale: 0.7 }  // หมอกแนวเขาด้านบน
    ];
    const FX_MASK = "WorldMap_FxMask";
    const FX_MASK2 = "WorldMap2_FxMask";   // v1.6
    LR_WorldMap.nodes = NODES;
    LR_WorldMap.ambient = AMBIENT;
    LR_WorldMap.open = () => SceneManager.push(Scene_LRWorldMap);
    LR_WorldMap.openAt = page => { $gameTemp._lrWmPage = Number(page) || 1; SceneManager.push(Scene_LRWorldMap); };   // v1.7
    const REVEAL_CE = 37, REVEAL_SW = 41;   // v1.7 ลงเรือข้ามฟากครั้งแรก → ฉากนางเอกเผยตัว (CE 37) จนกว่าสวิตช์ 41 จะเปิด
    PluginManager.registerCommand("LR_WorldMap", "Open", () => LR_WorldMap.open());
    const unlocked = n => n.sw === 0 || (n.sw > 0 && $gameSwitches.value(n.sw));
    const pageOf = o => o.page || 1;   // v1.5
    // v1.8 ชนิดสถานที่ (ไอคอน) + เคยไปแล้วหรือยัง
    const typeOf = n => n.type || (/รัง|ถ้ำ|ซาก/.test(n.name) ? "dungeon" : /ปราสาท|นคร|เมืองฟ้า/.test(n.name) ? "castle" :
        /ศาล|วัด|วัง|บ่อ|วิหาร/.test(n.name) ? "shrine" : /ป่า|หุบเขา|ภู|บึง/.test(n.name) ? "field" : "town");
    const visitedMaps = () => ($gameSystem._lrWmVisited = $gameSystem._lrWmVisited || {});
    const isVisited = n => {
        if (!n.map || n.map === $gameMap.mapId() || visitedMaps()[n.map]) return true;
        const d = ($gameSelfSwitches && $gameSelfSwitches._data) || {}, pre = n.map + ",";
        for (const k in d) if (d[k] && k.startsWith(pre)) return true;   // เซฟเก่า: แมพที่มี Self Switch เปิด = เคยไปแล้ว
        return false;
    };
    const _gmSetup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _gmSetup.call(this, mapId);
        if ($gameSystem) visitedMaps()[mapId] = true;
    };
    const FONT = () => $gameSystem.mainFontFace();
    const rrect = (c, x, y, w, h, r) => {
        c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arc(x + w - r, y + r, r, -Math.PI / 2, 0); c.lineTo(x + w, y + h - r);
        c.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); c.lineTo(x + r, y + h); c.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
        c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5); c.closePath();
    };
    // ไอคอนในเหรียญ (วาดด้วย canvas ไม่ใช้ไฟล์ภาพ)
    const drawGlyph = (c, type, x, y, col, bg) => {
        c.save(); c.translate(x, y); c.fillStyle = col; c.strokeStyle = col; c.lineJoin = "round"; c.lineCap = "round";
        if (type === "town") {            // เรือนหลังคาทรงไทย มีช่อฟ้า
            c.beginPath(); c.moveTo(-8.5, -0.5); c.lineTo(0, -8); c.lineTo(8.5, -0.5); c.closePath(); c.fill();
            c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8.5, -0.5); c.lineTo(-10.5, -3); c.moveTo(8.5, -0.5); c.lineTo(10.5, -3); c.moveTo(0, -8); c.lineTo(0, -10.5); c.stroke();
            c.fillRect(-6, -0.5, 12, 7.5);
            c.fillStyle = bg; c.fillRect(-1.8, 2.2, 3.6, 4.8);
        } else if (type === "castle") {   // ปรางค์ 3 ยอด
            c.beginPath(); c.moveTo(-2.6, 6); c.lineTo(-2.6, -3); c.quadraticCurveTo(0, -12, 2.6, -3); c.lineTo(2.6, 6); c.closePath(); c.fill();
            for (const sx of [-6.8, 6.8]) { c.beginPath(); c.moveTo(sx - 2.4, 6); c.lineTo(sx - 2.4, 0); c.quadraticCurveTo(sx, -7, sx + 2.4, 0); c.lineTo(sx + 2.4, 6); c.closePath(); c.fill(); }
            c.fillRect(-10, 5, 20, 2.6);
        } else if (type === "dungeon") {  // ดาบไขว้ = มีศัตรู
            c.lineWidth = 2.2; c.beginPath(); c.moveTo(-7, -7); c.lineTo(5.5, 5.5); c.moveTo(7, -7); c.lineTo(-5.5, 5.5); c.stroke();
            c.lineWidth = 2.4; c.beginPath(); c.moveTo(1.5, 7.5); c.lineTo(7.5, 1.5); c.moveTo(-1.5, 7.5); c.lineTo(-7.5, 1.5); c.stroke();
        } else if (type === "shrine") {   // เจดีย์
            c.beginPath(); c.moveTo(0, -11); c.lineTo(1.5, -4.5); c.quadraticCurveTo(6.5, -2.5, 6.5, 2.5); c.lineTo(-6.5, 2.5); c.quadraticCurveTo(-6.5, -2.5, -1.5, -4.5); c.closePath(); c.fill();
            c.fillRect(-8.5, 3.2, 17, 2.3); c.fillRect(-6.5, 6.2, 13, 2.3);
        } else {                          // field: ภูเขา/ป่า
            c.beginPath(); c.moveTo(-10, 7); c.lineTo(-3.5, -5); c.lineTo(0.5, 1.5); c.lineTo(4, -2.5); c.lineTo(10, 7); c.closePath(); c.fill();
            c.fillStyle = bg; c.beginPath(); c.moveTo(-3.5, -5); c.lineTo(-1.6, -1.6); c.lineTo(-5.2, -1.8); c.closePath(); c.fill();
        }
        c.restore();
    };
    const drawLock = (c, x, y) => {
        c.save();
        c.lineWidth = 2; c.strokeStyle = "#2a2a2a"; c.beginPath(); c.arc(x, y - 3, 3.2, Math.PI, 0); c.stroke();
        c.fillStyle = "#d8d8d8"; c.strokeStyle = "#2a2a2a"; c.lineWidth = 1.2; c.fillRect(x - 5, y - 3, 10, 7.5); c.strokeRect(x - 5, y - 3, 10, 7.5);
        c.fillStyle = "#2a2a2a"; c.fillRect(x - 0.8, y - 0.5, 1.6, 3);
        c.restore();
    };
    const drawNewBadge = c => (x, y) => {
        c.save(); c.fillStyle = "#d8261c"; c.strokeStyle = "#fff2c8"; c.lineWidth = 1.5;
        c.beginPath(); c.arc(x, y, 5.6, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = "#ffffff"; c.font = "bold 10px " + FONT(); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("!", x, y + 0.5);
        c.restore();
    };

    let _fogTex = null;
    const fogTexture = () => {
        if (_fogTex && _fogTex.baseTexture && _fogTex.baseTexture.valid) return _fogTex;   // v1.2.1 ฉากเก่าถูกทำลายพร้อม texture → สร้างใหม่
        const c = document.createElement("canvas"); c.width = 128; c.height = 128;
        const x = c.getContext("2d");
        // ปุยหมอก: หลายวงไล่ระดับซ้อนกันให้ขอบไม่กลม
        for (let i = 0; i < 7; i++) {
            const cx = 64 + (Math.random() - 0.5) * 34, cy = 64 + (Math.random() - 0.5) * 22, r = 26 + Math.random() * 18;
            const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
            gr.addColorStop(0, "rgba(255,255,255,0.32)"); gr.addColorStop(1, "rgba(255,255,255,0)");
            x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
        }
        _fogTex = PIXI.Texture.from(c); return _fogTex;
    };
    const fogReset = (a, q, first) => {
        const r = Math.sqrt(Math.random()), th = Math.random() * 6.283;
        q.x = a.x + Math.cos(th) * a.rx * r; q.y = a.y + Math.sin(th) * a.ry * r;
        q.vx = (Math.random() < 0.5 ? -1 : 1) * (0.06 + Math.random() * 0.12); q.ph = Math.random() * 6.28;
        const sc = (1.1 + Math.random() * 1.2) * (a.scale || 1); q.sp.scale.set(sc * 1.6, sc);
        if (!first) { q.life = 0; q.max = 500 + Math.random() * 300; }
    };
    class Scene_LRWorldMap extends Scene_MenuBase {
        create() {
            super.create();
            this._bg = new Sprite(ImageManager.loadPicture(PIC));
            this.addChild(this._bg);
            this._bg2 = new Sprite(ImageManager.loadPicture(PIC2)); this._bg2.visible = false;   // v1.5
            this.addChild(this._bg2);
            this._fxMask = ImageManager.loadPicture(FX_MASK);                       // v1.3
            this._fxMask2 = ImageManager.loadPicture(FX_MASK2);                     // v1.6
            this._waterLayers = { 1: new PIXI.Container(), 2: new PIXI.Container() };
            this.addChild(this._waterLayers[1]); this.addChild(this._waterLayers[2]);
            this._waterLayer = this._waterLayers[1];
            this._fx = new PIXI.Graphics(); this._fxDark = new PIXI.Graphics();
            this._fx.blendMode = PIXI.BLEND_MODES.ADD;
            this._fogLayer = new PIXI.Container(); this.addChild(this._fogLayer);
            this.addChild(this._fxDark); this.addChild(this._fx);
            this._amb = AMBIENT.map(a => ({ a, p: [], bees: (a.type === "bees" || a.type === "wasps") ? [...Array(a.count || 3)].map((_, i) => ({
                ph: i * 2.1 + Math.random(), sp: 0.045 + Math.random() * 0.02, wob: Math.random() * 6.28, trail: [] })) : null }));
            for (const A of this._amb) if (A.a.type === "fog") {
                A.puffs = [...Array(A.a.count || 12)].map((_, i) => {
                    const sp = new PIXI.Sprite(fogTexture()); sp.anchor.set(0.5); sp.tint = A.a.color || 0xffffff;
                    this._fogLayer.addChild(sp);
                    const q = { sp, life: Math.random() * 600, max: 500 + Math.random() * 300 }; fogReset(A.a, q, true); return q;
                });
            }
            this._marks = new Sprite(new Bitmap(Graphics.width, Graphics.height));
            this._shadowC = new TilingSprite(ImageManager.loadPicture("WorldClouds"));
            this._shadowC.move(0, 0, Graphics.width, Graphics.height);
            this._shadowC.tint = 0x000000; this._shadowC.opacity = 60;
            this.addChild(this._shadowC);
            this._clouds = new TilingSprite(ImageManager.loadPicture("WorldClouds"));
            this._clouds.move(0, 0, Graphics.width, Graphics.height);
            this._clouds.opacity = 135;
            this.addChild(this._clouds);
            this._hl = new PIXI.Graphics(); this.addChild(this._hl);   // v1.8 วงแสงที่อยู่ปัจจุบัน/จุดที่เลือก
            this.addChild(this._marks);
            this._cursor = new Sprite(new Bitmap(64, 64));
            this.drawCursor(); this._cursor.anchor.set(0.5, 1);
            this.addChild(this._cursor);
            this._labels = new Sprite(new Bitmap(Graphics.width, Graphics.height)); this.addChild(this._labels);   // v1.8 ป้ายชื่อ
            this._labelKey = "";
            const r = new Rectangle(Graphics.width / 2 - 270, Graphics.height - 96, 540, 88);   // v1.8 เล็กลง ย้ายตำแหน่งได้
            this._info = new Window_Base(r);
            this.addWindow(this._info);
            this._index = Math.max(0, NODES.findIndex(n => n.map === $gameMap.mapId()));
            if ($gameTemp._lrWmPage) {   // v1.7 เปิดที่หน้าที่กำหนด (เคอร์เซอร์อยู่ท่าเรือของหน้านั้น)
                const p = $gameTemp._lrWmPage; $gameTemp._lrWmPage = 0;
                const j = NODES.findIndex(m => pageOf(m) === p && m.toPage);
                this._index = Math.max(0, j >= 0 ? j : NODES.findIndex(m => pageOf(m) === p));
            }
            this._t = 0;
            this._fadeSp = new Sprite(new Bitmap(Graphics.width, Graphics.height)); this._fadeSp.bitmap.fillAll("black"); this._fadeSp.opacity = 0;
            this.addChild(this._fadeSp);
            if (this._windowLayer) { this.addChild(this._windowLayer); this.addChild(this._fadeSp); }   // v1.8 กล่องรายละเอียดอยู่บนแผนที่ (เดิมถูกภาพทับ)
            this.setPage(pageOf(NODES[this._index]), true);
            if (BGM) { this._lrSavedBgm = AudioManager.saveBgm(); AudioManager.playBgm({ name: BGM, volume: 85, pitch: 100, pan: 0 }); }
        }
        start() {
            super.start();
            if (this._buttonAssistWindow) this._buttonAssistWindow.visible = false;   // v1.8 แถบปุ่มด้านบนบังจุดบนแผนที่
            try { this.buildWaterFx(); } catch (e) { console.warn("LR_WorldMap water fx", e); }
        }
        // v1.3 ชั้นบิดภาพ (คลื่นน้ำ / น้ำตกไหล / ไอร้อน) จากมาสก์ R G B
        buildWaterFx() {   // v1.6 ทำทั้ง 2 หน้า
            this._wfx = {};
            for (const p of [1, 2]) {
                const bg = p === 1 ? this._bg : this._bg2, msk = p === 1 ? this._fxMask : this._fxMask2;
                this._waterLayer = this._waterLayers[p]; this._glintPts = null; this._nWater = this._nFall = this._nHeat = null;
                try { this.buildWaterFxFor(bg.bitmap, msk); } catch (e) { console.warn("LR_WorldMap water fx page " + p, e); }
                this._wfx[p] = { nWater: this._nWater, nFall: this._nFall, nHeat: this._nHeat, glint: this._glintPts, W: bg.bitmap ? bg.bitmap.width : Graphics.width };
            }
            this._waterLayers[1].visible = this._page === 1; this._waterLayers[2].visible = this._page === 2;
        }
        buildWaterFxFor(src, msk) {
            if (!src || !src.isReady() || !msk || !msk.isReady() || !msk.width) return;
            const W = src.width, H = src.height;
            const md = msk.context.getImageData(0, 0, W, H).data;
            const sd = src.context.getImageData(0, 0, W, H).data;
            this._glintPts = [];
            for (let i = 0, n = W * H; i < n; i += 37) if (md[i * 4] > 220) this._glintPts.push(i);
            const noise = (seed, waves) => {
                const c = document.createElement("canvas"); c.width = c.height = 128;
                const x = c.getContext("2d"), im = x.createImageData(128, 128), d = im.data;
                const ws = [...Array(waves)].map((_, k) => [1 + ((seed * 7 + k * 3) % 4), (seed + k * 5) % 3, Math.random() * 6.28, Math.random() * 6.28]);
                for (let y = 0; y < 128; y++) for (let xx = 0; xx < 128; xx++) {
                    let r = 0, g = 0;
                    for (const [fx, fy, p1, p2] of ws) {
                        const u = 6.2832 * (fx * xx + fy * y) / 128, v = 6.2832 * (fy * xx + fx * y) / 128;
                        r += Math.sin(u + p1); g += Math.sin(v + p2);
                    }
                    const o = (y * 128 + xx) * 4;
                    d[o] = 128 + 127 * r / waves; d[o + 1] = 128 + 127 * g / waves; d[o + 2] = 128; d[o + 3] = 255;
                }
                x.putImageData(im, 0, 0);
                const t = PIXI.Texture.from(c); t.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT;
                const sp = new PIXI.Sprite(t); sp.renderable = false; this._waterLayer.addChild(sp); return sp;
            };
            const layer = (ch, map, sx, sy) => {
                const c = document.createElement("canvas"); c.width = W; c.height = H;
                const x = c.getContext("2d"), im = x.createImageData(W, H), d = im.data;
                let any = false;
                for (let i = 0; i < d.length; i += 4) {
                    const a = md[i + ch]; if (!a) continue; any = true;
                    d[i] = sd[i]; d[i + 1] = sd[i + 1]; d[i + 2] = sd[i + 2]; d[i + 3] = a;
                }
                if (!any) return null;
                x.putImageData(im, 0, 0);
                const sp = new PIXI.Sprite(PIXI.Texture.from(c));
                const f = new PIXI.filters.DisplacementFilter(map); f.scale.x = sx; f.scale.y = sy;
                sp.filters = [f]; this._waterLayer.addChild(sp); return sp;
            };
            this._nWater = noise(1, 3); this._nWater.scale.set(2.2, 1.4);
            this._nFall = noise(2, 2); this._nFall.scale.set(0.5, 1.6);
            this._nHeat = noise(3, 3); this._nHeat.scale.set(0.7, 0.7);
            this._lWater = layer(0, this._nWater, 3.2, 1.6);
            this._lFall = layer(1, this._nFall, 2.2, 5);
            this._lHeat = layer(2, this._nHeat, 2.4, 3.2);
        }
        updateWaterFx() {
            for (const k in (this._wfx || {})) {
                const w = this._wfx[k];
                if (w.nWater) { w.nWater.x -= 0.18; w.nWater.y += 0.07; }
                if (w.nFall) { w.nFall.y += 2.6; }
                if (w.nHeat) { w.nHeat.y -= 0.55; w.nHeat.x += Math.sin(this._t * 0.01) * 0.1; }
            }
        }
        popScene() {
            if (this._lrSavedBgm && (!this._busy || this._lrBackBgm)) AudioManager.replayBgm(this._lrSavedBgm);
            super.popScene();
        }
        createBackground() {}
        drawCursor() {
            const b = this._cursor.bitmap, c = b.context;
            c.fillStyle = "#ffd84a"; c.strokeStyle = "#5a2a00"; c.lineWidth = 3;
            c.beginPath(); c.moveTo(32, 62); c.lineTo(16, 30); c.lineTo(48, 30); c.closePath(); c.fill(); c.stroke();
            c.beginPath(); c.arc(32, 22, 16, 0, Math.PI * 2); c.fill(); c.stroke();
            c.fillStyle = "#ff4040"; c.beginPath(); c.arc(32, 22, 7, 0, Math.PI * 2); c.fill();
            b.baseTexture.update();
        }
        setPage(p, first) {   // v1.5
            this._page = p;
            this._bg.visible = p === 1; this._bg2.visible = p === 2;
            if (this._waterLayers) { this._waterLayers[1].visible = p === 1; this._waterLayers[2].visible = p === 2; }
            for (const A of this._amb) if (A.puffs) for (const q of A.puffs) q.sp.visible = pageOf(A.a) === p;
            if (!first) this._fadeSp.opacity = 255;
            this.drawMarks(); this.refreshInfo();
        }
        drawMarks() {
            const b = this._marks.bitmap; b.clear();
            const c = b.context, badge = drawNewBadge(c);
            for (const n of NODES) {
                if (pageOf(n) !== this._page) continue;
                const ok = unlocked(n);
                if (n.toPage) {   // v1.6 ลูกศรข้ามหน้า
                    const dir = n.x < Graphics.width / 2 ? -1 : 1, x0 = n.x - dir * 6, y0 = n.y;
                    c.save(); c.lineJoin = "round"; c.lineWidth = 4; c.strokeStyle = "rgba(0,0,0,0.65)"; c.fillStyle = ok ? "#ffd84a" : "#8a8a8a";
                    c.beginPath(); c.moveTo(x0 + dir * 22, y0); c.lineTo(x0 - dir * 4, y0 - 20); c.lineTo(x0 - dir * 4, y0 - 8); c.lineTo(x0 - dir * 20, y0 - 8);
                    c.lineTo(x0 - dir * 20, y0 + 8); c.lineTo(x0 - dir * 4, y0 + 8); c.lineTo(x0 - dir * 4, y0 + 20); c.closePath(); c.stroke(); c.fill(); c.restore();
                    if (!ok) drawLock(c, n.x - dir * 4, n.y - 26);
                    continue;
                }
                // v1.8 เหรียญไอคอนตามชนิด
                const x = n.x, y = n.y, r = 13, cur = n.map && n.map === $gameMap.mapId();
                c.save();
                c.fillStyle = "rgba(0,0,0,0.45)"; c.beginPath(); c.arc(x + 1, y + 2.5, r + 2.5, 0, Math.PI * 2); c.fill();
                const g = c.createLinearGradient(0, y - r, 0, y + r);
                if (ok) { g.addColorStop(0, "#fff0b8"); g.addColorStop(1, "#b0721e"); } else { g.addColorStop(0, "#c4c4c4"); g.addColorStop(1, "#666666"); }
                c.fillStyle = g; c.beginPath(); c.arc(x, y, r + 1.5, 0, Math.PI * 2); c.fill();
                const bg = ok ? (cur ? "#8a2c10" : "#3a2410") : "#3c3c3c";
                c.fillStyle = bg; c.beginPath(); c.arc(x, y, r - 1.6, 0, Math.PI * 2); c.fill();
                c.restore();
                drawGlyph(c, typeOf(n), x, y + 0.5, ok ? "#ffe2a0" : "#9a9a9a", bg);
                if (!ok) drawLock(c, x + 10, y + 9);
                else if (!isVisited(n)) badge(x + 10, y - 10);
            }
            b.baseTexture.update();
            this._labelKey = "";
        }
        // v1.8 ป้ายชื่อข้างจุดที่เลือก / จุดที่เมาส์ชี้
        drawLabels(hover) {
            const b = this._labels.bitmap; b.clear();
            const c = b.context, W = Graphics.width, H = Graphics.height;
            const one = (n, sel) => {
                const ok = unlocked(n), fs = sel ? 18 : 15;
                const cur = n.map && n.map === $gameMap.mapId();
                const text = n.name + (cur ? "  · อยู่ที่นี่" : "");
                c.save(); c.font = fs + "px " + FONT();
                const w = Math.ceil(c.measureText(text).width) + 26, h = fs + 12;
                let lx = n.x - w / 2, ly = n.y + 18;
                if (n.toPage) { lx = n.x < W / 2 ? n.x + 26 : n.x - 26 - w; ly = n.y - h / 2; }
                else if (ly + h > H - 6) ly = n.y - (sel ? 96 : 46) - h / 2;
                lx = Math.max(6, Math.min(W - w - 6, lx)); ly = Math.max(6, Math.min(H - h - 6, ly));
                const iw = this._info, over = (x, y) => iw && x < iw.x + iw.width && x + w > iw.x && y < iw.y + iw.height && y + h > iw.y;
                if (over(lx, ly)) { const alt = ly > n.y ? n.y - (sel ? 96 : 46) - h / 2 : n.y + 18; if (!over(lx, alt) && alt > 6 && alt + h < H - 6) ly = alt; }
                c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 4; c.shadowOffsetY = 2;
                c.fillStyle = sel ? "rgba(36,20,8,0.9)" : "rgba(36,20,8,0.72)"; rrect(c, lx, ly, w, h, h / 2); c.fill();
                c.shadowColor = "transparent";
                c.strokeStyle = ok ? (sel ? "#e2b04a" : "rgba(226,176,74,0.7)") : "#8a8a8a"; c.lineWidth = sel ? 2 : 1.5; rrect(c, lx, ly, w, h, h / 2); c.stroke();
                c.fillStyle = ok ? (sel ? "#ffe9a0" : "#f3e6c8") : "#bdbdbd"; c.textAlign = "center"; c.textBaseline = "middle";
                c.fillText(text, lx + w / 2, ly + h / 2 + 1);
                c.restore();
            };
            if (hover >= 0 && hover !== this._index) one(NODES[hover], false);
            one(NODES[this._index], true);
            b.baseTexture.update();
        }
        hoverIndex() {
            if (!TouchInput.x && !TouchInput.y) return -1;
            return NODES.findIndex(m => pageOf(m) === this._page && Math.hypot(m.x - TouchInput.x, m.y - TouchInput.y) < 22);
        }
        updateHighlight() {
            const g = this._hl, t = this._t; g.clear();
            const curN = NODES.find(m => m.map && m.map === $gameMap.mapId() && pageOf(m) === this._page);
            if (curN) {   // ที่อยู่ตอนนี้: วงแสงกะพริบ
                const k = (t % 70) / 70;
                g.lineStyle(3, 0xffd84a, 0.85 * (1 - k)); g.drawCircle(curN.x, curN.y, 16 + k * 16);
                g.lineStyle(2, 0xfff2b0, 0.9); g.drawCircle(curN.x, curN.y, 18);
                g.lineStyle(0);
            }
            const n = NODES[this._index];
            if (n && !n.toPage) { g.beginFill(0xffe08a, 0.22 + 0.1 * Math.sin(t / 9)); g.drawCircle(n.x, n.y, 22); g.endFill(); }
            const hv = this.hoverIndex(), key = this._page + "|" + this._index + "|" + hv;
            if (key !== this._labelKey) { this._labelKey = key; this.drawLabels(hv); }
        }
        refreshInfo() {
            const n = NODES[this._index], w = this._info, ok = unlocked(n);
            // v1.8 วางกล่องตรงที่ไม่บังจุดที่เลือก และบังจุดอื่นน้อยที่สุด (ถ้าที่เดิมยังดี ไม่ย้าย)
            const IW = w.width, IH = w.height, W = Graphics.width, H = Graphics.height, m = 8;
            const cands = [[w.x, w.y], [W / 2 - IW / 2, H - IH - m], [W - IW - m, H - IH - m], [m, H - IH - m], [W / 2 - IW / 2, m], [W - IW - m, m], [m, m]];
            let best = null, bs = 1e9;
            for (const [x, y] of cands) {
                const hit = q => q.x > x - 18 && q.x < x + IW + 18 && q.y > y - 18 && q.y < y + IH + 18;
                if (hit(n)) continue;
                const cnt = NODES.filter(q => q !== n && pageOf(q) === this._page && hit(q)).length;
                if (cnt < bs) { bs = cnt; best = [x, y]; }
            }
            if (best) { w.x = Math.round(best[0]); w.y = Math.round(best[1]); }
            this._labelKey = "";
            w.contents.clear();
            w.changeTextColor(ColorManager.textColor(ok ? 6 : 8));
            w.drawText(n.name, 0, 0, w.innerWidth, "center");
            w.resetTextColor();
            w.contents.fontSize = 18;
            w.drawText(ok ? n.desc : "ยังไม่สามารถเดินทางไปได้", 0, 30, w.innerWidth, "center");
            w.resetFontSettings();
        }
        updateAmbient() {
            const g = this._fx, d = this._fxDark, t = this._t; g.clear(); d.clear();
            for (const A of this._amb) {
                const a = A.a;
                if (pageOf(a) !== this._page) continue;   // v1.5
                if (a.type === "spores") {
                    if (A.p.length < a.max && Math.random() < 0.5) {
                        const r = Math.sqrt(Math.random()), th = Math.random() * 6.283;
                        A.p.push({ x: a.x + Math.cos(th) * a.rx * r, y: a.y + Math.sin(th) * a.ry * r, vy: -(0.12 + Math.random() * 0.3),
                            ph: Math.random() * 6.28, life: 0, max: 120 + Math.random() * 140, s: (0.8 + Math.random() * 1.4) * (a.size || 1),
                            c: a.colors[Math.floor(Math.random() * a.colors.length)] });
                    }
                    for (const p of A.p) {
                        p.life++; p.y += p.vy; p.x += Math.sin(p.ph + p.life * 0.04) * 0.25;
                        const k = p.life / p.max, tw = 0.5 + 0.5 * Math.sin(p.ph * 3 + p.life * 0.15);
                        const al = Math.min(1, k * 5) * (1 - k) * (0.45 + 0.55 * tw);
                        g.beginFill(p.c, al * (a.glow || 0.35)); g.drawCircle(p.x, p.y, p.s * 3.4); g.endFill();
                        g.beginFill(a.core || 0xffffff, al); g.drawCircle(p.x, p.y, p.s); g.endFill();
                    }
                    A.p = A.p.filter(p => p.life < p.max);
                } else if (a.type === "fog") {
                    for (const q of A.puffs) {
                        q.life++; if (q.life >= q.max) { fogReset(a, q, false); }
                        q.x += q.vx;
                        const k = q.life / q.max, fade = Math.sin(Math.PI * k);
                        // ห่างจากศูนย์กลางวงรีมาก = จางลง
                        const ex = (q.x - a.x) / a.rx, ey = (q.y - a.y) / a.ry, edge = Math.max(0, 1 - (ex * ex + ey * ey) * 0.55);
                        q.sp.x = q.x; q.sp.y = q.y + Math.sin(q.life * 0.012 + q.ph) * 3;
                        q.sp.alpha = (a.alpha || 0.3) * fade * edge;
                    }
                } else if (a.type === "glints") {
                    const wf = this._wfx && this._wfx[this._page], pts = wf && wf.glint;
                    if (pts && pts.length && A.p.length < a.max && Math.random() < 0.35) {
                        const i = pts[Math.floor(Math.random() * pts.length)], W = wf.W;
                        A.p.push({ x: i % W, y: Math.floor(i / W), life: 0, max: 30 + Math.random() * 40, s: 0.6 + Math.random() * 0.9 });
                    }
                    for (const p of A.p) {
                        p.life++; const k = p.life / p.max, al = Math.sin(Math.PI * k);
                        g.beginFill(0xffffff, 0.75 * al); g.drawEllipse(p.x, p.y, 2.6 * p.s * al + 0.4, 0.55 * p.s); g.endFill();
                        g.beginFill(0xcfefff, 0.25 * al); g.drawEllipse(p.x, p.y, 5 * p.s, 1.4 * p.s); g.endFill();
                    }
                    A.p = A.p.filter(p => p.life < p.max);
                } else if (a.type === "spray") {
                    if (A.p.length < a.max && Math.random() < 0.7) {
                        A.p.push({ x: a.x + (Math.random() - 0.5) * 2 * a.rx, y: a.y, vx: (Math.random() - 0.5) * 0.9, vy: -(0.5 + Math.random() * 1.3), life: 0, max: 26 + Math.random() * 20, s: 0.5 + Math.random() * 0.8 });
                    }
                    for (const p of A.p) {
                        p.life++; p.vy += 0.06; p.x += p.vx; p.y += p.vy;
                        const al = 1 - p.life / p.max;
                        g.beginFill(0xffffff, 0.55 * al); g.drawCircle(p.x, p.y, p.s); g.endFill();
                    }
                    A.p = A.p.filter(p => p.life < p.max && p.y < a.y + 4);
                } else if (a.type === "bubbles") {
                    if (A.p.length < a.max && Math.random() < 0.12) {
                        const r = Math.sqrt(Math.random()), th = Math.random() * 6.283;
                        A.p.push({ x: a.x + Math.cos(th) * a.rx * r, y: a.y + Math.sin(th) * a.ry * r, vy: -(0.18 + Math.random() * 0.25),
                            ph: Math.random() * 6.28, life: 0, max: 90 + Math.random() * 90, s: 1.2 + Math.random() * 1.6, pop: 0,
                            c: a.colors[Math.floor(Math.random() * a.colors.length)] });
                    }
                    for (const p of A.p) {
                        p.life++;
                        if (p.life < p.max) {
                            p.y += p.vy; p.x += Math.sin(p.ph + p.life * 0.07) * 0.3;
                            const k = p.life / p.max, r = p.s * (0.6 + k * 0.7), al = Math.min(1, p.life / 15);
                            d.beginFill(p.c, 0.35 * al); d.lineStyle(0.8, p.c, 0.85 * al); d.drawCircle(p.x, p.y, r); d.endFill(); d.lineStyle(0);
                            g.beginFill(0xf0d0ff, 0.7 * al); g.drawCircle(p.x - r * 0.35, p.y - r * 0.35, Math.max(0.5, r * 0.3)); g.endFill();
                            g.beginFill(p.c, 0.18 * al); g.drawCircle(p.x, p.y, r * 2.4); g.endFill();
                        } else {   // แตก: วงขยายแล้วหาย
                            p.pop++; const r = p.s * 1.3 + p.pop * 0.6, al = 1 - p.pop / 10;
                            g.lineStyle(0.8, 0xe2b0ff, 0.8 * al); g.drawCircle(p.x, p.y, r); g.lineStyle(0);
                        }
                    }
                    A.p = A.p.filter(p => p.pop < 10);
                } else if (a.type === "wasps" && (a.kind === "hornet" || a.kind === "paper")) {
                    // v1.9 ต่อ (hornet) กับ แตน (paper) หน้าตาและท่าบินต่างกัน
                    const H = a.kind === "hornet";
                    for (const b of A.bees) {
                        if (H) {   // ต่อ: พุ่งหนัก ๆ แล้วลอยค้างเฝ้ารัง
                            b.wob += 0.11; const mv = Math.max(0, Math.sin(b.wob * 0.23));
                            b.ph += b.sp * (0.15 + 1.35 * mv * mv);
                            if (Math.random() < 0.012) b.jx = (Math.random() - 0.5) * 10, b.jy = (Math.random() - 0.5) * 6;
                            b.ox = (b.ox || 0) + ((b.jx || 0) - (b.ox || 0)) * 0.05; b.oy = (b.oy || 0) + ((b.jy || 0) - (b.oy || 0)) * 0.05;
                        } else {   // แตน: บินเบา ส่ายเร็ว เปลี่ยนทิศบ่อย
                            b.wob += 0.27; b.ph += b.sp * 1.7 * (0.6 + 0.8 * Math.abs(Math.sin(b.wob * 0.5)));
                            if (Math.random() < 0.06) b.jx = (Math.random() - 0.5) * 14, b.jy = (Math.random() - 0.5) * 9;
                            b.ox = (b.ox || 0) + ((b.jx || 0) - (b.ox || 0)) * 0.16; b.oy = (b.oy || 0) + ((b.jy || 0) - (b.oy || 0)) * 0.16;
                        }
                        const x = a.x + Math.cos(b.ph) * a.rx + b.ox, y = a.y + Math.sin(b.ph * 2) * a.ry * 0.45 + Math.sin(b.ph) * a.ry * 0.6 + b.oy + (H ? Math.sin(b.wob * 2.1) * 0.8 : 0);
                        const last = b.trail.length ? b.trail[b.trail.length - 1] : [x - 1, y];
                        let ux = x - last[0], uy = y - last[1]; const L = Math.hypot(ux, uy);
                        if (L < 0.05) { ux = b.ux || 1; uy = b.uy || 0; } else { ux /= L; uy /= L; b.ux = ux; b.uy = uy; }
                        b.trail.push([x, y]); if (b.trail.length > 6) b.trail.shift();
                        const z = a.size || (H ? 1.9 : 1.3);
                        const P = k => [x - ux * k * z, y - uy * k * z];
                        const dot = (k, r, c) => { const p = P(k); d.beginFill(c, 1); d.drawCircle(p[0], p[1], r * z); d.endFill(); };
                        const fl = Math.sin(t * (H ? 1.6 : 2.8) + b.wob) > 0 ? 1 : 0.3;
                        if (H) {
                            d.beginFill(0x000000, 0.32); d.drawEllipse(x, y + 6 * z, 4.2 * z, 1.5 * z); d.endFill();
                            // ท้องใหญ่ลายส้ม-น้ำตาล (วาดจากปลายมาหาอก)
                            dot(5.0, 1.15, 0x2a1406); dot(4.3, 1.85, 0xf0a020); dot(3.6, 2.25, 0x3a1a06); dot(2.9, 2.35, 0xf6b82a); dot(2.1, 1.7, 0x3a1a06);
                            dot(0, 1.9, 0x4a2408);                                           // อกน้ำตาลเข้ม
                            dot(-2.3, 1.65, 0xf08a18);                                       // หัวส้ม (ต่อหัวเสือ)
                            const e = P(-2.7); d.beginFill(0x1a0a02, 1); d.drawCircle(e[0] - uy * 0.8 * z, e[1] + ux * 0.8 * z, 0.45 * z); d.drawCircle(e[0] + uy * 0.8 * z, e[1] - ux * 0.8 * z, 0.45 * z); d.endFill();
                            g.beginFill(0xffd27a, 0.45 * fl);                               // ปีกอำพัน กว้าง
                            g.drawEllipse(x - uy * 3.0 * z, y + ux * 3.0 * z - 1.4 * z, 3.3 * z, 1.4 * z);
                            g.drawEllipse(x + uy * 3.0 * z, y - ux * 3.0 * z - 1.4 * z, 3.3 * z, 1.4 * z); g.endFill();
                        } else {
                            d.beginFill(0x000000, 0.25); d.drawEllipse(x, y + 5 * z, 2.6 * z, 0.9 * z); d.endFill();
                            // ขาหลังห้อยยาว (เอกลักษณ์แตน)
                            d.lineStyle(0.55 * z, 0x2a1408, 0.95);
                            d.moveTo(x - ux * 0.6 * z, y - uy * 0.6 * z); d.lineTo(x - ux * 2.4 * z - uy * 0.8 * z, y + 3.8 * z);
                            d.moveTo(x - ux * 0.2 * z, y - uy * 0.2 * z); d.lineTo(x - ux * 1.2 * z + uy * 0.8 * z, y + 4.2 * z);
                            d.lineStyle(0);
                            // ท้องเพรียว ดำลายเหลืองเส้นเล็ก + เอวคอด
                            dot(6.0, 0.7, 0x140c04); dot(5.3, 1.0, 0xf0cc22); dot(4.7, 1.15, 0x140c04); dot(4.0, 1.2, 0xf0cc22); dot(3.4, 1.15, 0x140c04); dot(2.8, 0.85, 0x140c04);
                            dot(1.9, 0.38, 0x140c04);                                        // เอว
                            dot(0.6, 0.85, 0x6a2410); dot(0, 1.0, 0x7a2a10);                 // อกน้ำตาลแดง
                            dot(-1.7, 0.85, 0x140c04);                                       // หัวดำ
                            const fc = P(-2.1); d.beginFill(0xf0cc22, 1); d.drawCircle(fc[0], fc[1], 0.35 * z); d.endFill();
                            const an = P(-2.4); d.lineStyle(0.4 * z, 0x140c04, 0.9);       // หนวด
                            d.moveTo(an[0], an[1]); d.lineTo(an[0] - ux * 1.6 * z - uy * 1.0 * z, an[1] - uy * 1.6 * z + ux * 1.0 * z - 0.6 * z);
                            d.moveTo(an[0], an[1]); d.lineTo(an[0] - ux * 1.6 * z + uy * 1.0 * z, an[1] - uy * 1.6 * z - ux * 1.0 * z - 0.6 * z);
                            d.lineStyle(0);
                            g.beginFill(0xbfb6c8, 0.42 * fl);                               // ปีกแคบ สีควันเทา
                            g.drawEllipse(x - uy * 2.2 * z, y + ux * 2.2 * z - 1.0 * z, 2.9 * z, 0.75 * z);
                            g.drawEllipse(x + uy * 2.2 * z, y - ux * 2.2 * z - 1.0 * z, 2.9 * z, 0.75 * z); g.endFill();
                        }
                    }
                } else if (a.type === "wasps") {
                    for (const b of A.bees) {
                        // บินพุ่งเป็นช่วง ๆ (เร็ว-ช้า) + กระตุกเปลี่ยนทิศ
                        b.wob += 0.17; b.ph += b.sp * 1.5 * (0.55 + 0.9 * Math.max(0, Math.sin(b.wob * 0.37)));
                        if (Math.random() < 0.02) b.jx = (Math.random() - 0.5) * 18, b.jy = (Math.random() - 0.5) * 10;
                        b.ox = (b.ox || 0) + ((b.jx || 0) - (b.ox || 0)) * 0.08; b.oy = (b.oy || 0) + ((b.jy || 0) - (b.oy || 0)) * 0.08;
                        const x = a.x + Math.cos(b.ph) * a.rx + b.ox, y = a.y + Math.sin(b.ph * 2) * a.ry * 0.45 + Math.sin(b.ph) * a.ry * 0.6 + b.oy;
                        const last = b.trail.length ? b.trail[b.trail.length - 1] : [x - 1, y];
                        let ux = x - last[0], uy = y - last[1]; const L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
                        b.trail.push([x, y]); if (b.trail.length > 6) b.trail.shift();
                        const z = a.size || 1.5;
                        d.beginFill(0x000000, 0.3); d.drawEllipse(x, y + 5 * z, 3.2 * z, 1.2 * z); d.endFill();   // เงาบนพื้น
                        // ท้อง (ลายเหลืองดำ) → อก → หัว ตามทิศบิน
                        const P = k => [x - ux * k * z, y - uy * k * z];
                        const [ax, ay] = P(2.6), [bx, by] = P(3.6), [hx, hy] = P(-2.2);
                        d.beginFill(0x1a1004, 1); d.drawCircle(ax, ay, 2.1 * z); d.drawCircle(hx, hy, 1.2 * z); d.endFill();
                        d.beginFill(0xffc21a, 1); d.drawCircle(ax, ay, 1.6 * z); d.endFill();
                        d.beginFill(0x1a1004, 1); d.drawCircle(P(2.2)[0], P(2.2)[1], 0.7 * z); d.drawCircle(bx, by, 1.0 * z); d.endFill();
                        d.beginFill(0xd8620a, 1); d.drawCircle(x, y, 1.4 * z); d.endFill();   // อกส้มแดง
                        d.beginFill(0xff4020, 1); d.drawCircle(hx + ux * 0.4 * z, hy + uy * 0.4 * z, 0.5 * z); d.endFill();   // ตา
                        const fl = Math.sin(t * 2.3 + b.wob) > 0 ? 1 : 0.3;
                        g.beginFill(0xf0f6ff, 0.55 * fl);
                        g.drawEllipse(x - uy * 2.4 * z, y + ux * 2.4 * z - 1.2 * z, 2.4 * z, 1.1 * z);
                        g.drawEllipse(x + uy * 2.4 * z, y - ux * 2.4 * z - 1.2 * z, 2.4 * z, 1.1 * z); g.endFill();
                    }
                } else if (a.type === "bees") {
                    for (const b of A.bees) {
                        b.ph += b.sp; b.wob += 0.13;
                        // วงโคจรวงรี + ส่ายขึ้นลง (เลขแปดเล็กน้อย)
                        const x = a.x + Math.cos(b.ph) * a.rx + Math.sin(b.wob * 1.7) * 6;
                        const y = a.y + Math.sin(b.ph * 2) * a.ry * 0.5 + Math.sin(b.ph) * a.ry * 0.6 + Math.cos(b.wob) * 4;
                        b.trail.push([x, y]); if (b.trail.length > 7) b.trail.shift();
                        const z = a.size || 1;
                        b.trail.forEach((q, i) => { d.beginFill(0x1a1208, 0.12 * i / 7); d.drawCircle(q[0], q[1], 1.4 * z); d.endFill(); });
                        d.beginFill(0x000000, 0.35); d.drawCircle(x, y + 1, 3.4 * z); d.endFill();
                        d.beginFill(0x1e1406, 1); d.drawEllipse(x, y, 2.8 * z, 2.2 * z); d.endFill();
                        d.beginFill(0xffb820, 1); d.drawEllipse(x + 0.4 * z, y, 1.4 * z, 1.8 * z); d.endFill();
                        const fl = Math.sin(t * 1.9 + b.wob) > 0 ? 1 : 0.35; // ปีกกระพือ
                        g.beginFill(0xfff4d0, 0.6 * fl); g.drawEllipse(x - 1.3 * z, y - 2.6 * z, 2.2 * z, 1.2 * z); g.drawEllipse(x + 1.6 * z, y - 2.6 * z, 2.2 * z, 1.2 * z); g.endFill();
                    }
                }
            }
        }
        move(dx, dy) {
            const c = NODES[this._index]; let best = -1, bd = 1e9;
            NODES.forEach((n, i) => {
                if (i === this._index || pageOf(n) !== this._page) return;
                const vx = n.x - c.x, vy = n.y - c.y, d = Math.hypot(vx, vy);
                const dot = (vx * dx + vy * dy) / d;
                if (dot < 0.5) return;
                const score = d * (2 - dot);
                if (score < bd) { bd = score; best = i; }
            });
            if (best >= 0) { this._index = best; SoundManager.playCursor(); this.refreshInfo(); }
        }
        update() {
            super.update();
            this._t++;
            if (this._clouds) { this._clouds.origin.x -= 0.35; this._clouds.origin.y -= 0.08;
                this._shadowC.origin.x = this._clouds.origin.x - 28; this._shadowC.origin.y = this._clouds.origin.y - 34; }
            this.updateWaterFx();
            this.updateAmbient();
            this.updateHighlight();   // v1.8
            if (this._buttonAssistWindow && this._buttonAssistWindow.visible) this._buttonAssistWindow.visible = false;
            if (this._fadeSp.opacity > 0) this._fadeSp.opacity -= 14;   // v1.5
            const n = NODES[this._index];
            this._cursor.x = n.x; this._cursor.y = n.y - 4 - Math.abs(Math.sin(this._t / 12)) * 8;
            if (this._busy) return;
            if (Input.isRepeated("left")) this.move(-1, 0);
            else if (Input.isRepeated("right")) this.move(1, 0);
            else if (Input.isRepeated("up")) this.move(0, -1);
            else if (Input.isRepeated("down")) this.move(0, 1);
            else if (Input.isTriggered("ok")) this.go();
            else if (Input.isTriggered("cancel") || TouchInput.isCancelled()) { SoundManager.playCancel(); this.popScene(); }
            else if (TouchInput.isTriggered()) {
                const i = NODES.findIndex(m => pageOf(m) === this._page && Math.hypot(m.x - TouchInput.x, m.y - TouchInput.y) < 26);
                if (i >= 0) { if (i === this._index) this.go(); else { this._index = i; SoundManager.playCursor(); this.refreshInfo(); } }
            }
        }
        go() {
            const n = NODES[this._index];
            if (!unlocked(n)) { SoundManager.playBuzzer(); return; }
            if (n.toPage) {   // v1.5 ข้ามแม่น้ำ → เปลี่ยนหน้า
                SoundManager.playOk();
                if (pageOf(n) === 1 && REVEAL_CE > 0 && !$gameSwitches.value(REVEAL_SW) && $dataCommonEvents[REVEAL_CE] &&
                    $dataCommonEvents[REVEAL_CE].list.length > 1) {   // v1.7 ฉากเผยตัวก่อนข้ามครั้งแรก แล้ว CE เปิดแผนที่หน้า 2 ต่อเอง
                    this._busy = true; this._lrBackBgm = true; $gameTemp.reserveCommonEvent(REVEAL_CE); this.popScene(); return;
                }
                const j = NODES.findIndex(m => pageOf(m) === n.toPage && m.toPage === pageOf(n));
                this._index = j >= 0 ? j : NODES.findIndex(m => pageOf(m) === n.toPage);
                this.setPage(n.toPage); return;
            }
            if (!n.map) {
                SoundManager.playBuzzer();
                const w = this._info; w.contents.clear();
                w.drawText(n.name, 0, 0, w.innerWidth, "center");
                w.contents.fontSize = 18; w.drawText("(ฉากนี้ยังอยู่ระหว่างสร้าง)", 0, 30, w.innerWidth, "center"); w.resetFontSettings();
                return;
            }
            SoundManager.playOk(); this._busy = true;
            if (n.cutin) { $gameTemp._lrWmCutin = n.cutin; ImageManager.loadPicture(n.cutin); }
            $gamePlayer.reserveTransfer(n.map, n.tx, n.ty, 8, 0);
            this.popScene();
        }
    }
    window.Scene_LRWorldMap = Scene_LRWorldMap;
    // v1.1 มาถึงจากแผนที่โลก → คัทอินภาพสถานที่ (VisuMZ_3_VisualCutinEffect)
    const CUTIN_EXTRA = "{\"Transition\":\"\",\"enterDuration:num\":\"12\",\"exitDuration:num\":\"12\",\"Cutin\":\"\",\"bgShow:eval\":\"true\",\"outlineShow:eval\":\"true\",\"Portrait\":\"\",\"PortraitBase\":\"\",\"portraitAnchorX:num\":\"0.5\",\"portraitAnchorY:num\":\"0.5\",\"portraitHue:num\":\"0\",\"portraitOpacity:num\":\"255\",\"portraitOffsetX:num\":\"+0\",\"portraitOffsetY:num\":\"+0\",\"PortraitEnter\":\"\",\"portraitEnterX:num\":\"+0\",\"portraitEnterY:num\":\"+0\",\"portraitEnterEasingType:str\":\"InOutSine\",\"PortraitExit\":\"\",\"portraitExitX:num\":\"+0\",\"portraitExitY:num\":\"+0\",\"portraitExitEasingType:str\":\"InOutSine\",\"PortraitFlip\":\"\",\"portraitFlipHorz:eval\":\"false\",\"portraitFlipVert:eval\":\"false\",\"PortraitScale\":\"\",\"portraitForcedScale:num\":\"1.0\",\"portraitScaleToFit:eval\":\"false\",\"portraitScaleMax:eval\":\"false\",\"PortraitAni\":\"\",\"animatedPortraitLooping:eval\":\"true\",\"animatedPortraitWaitFrames:num\":\"4\",\"Parallax\":\"\",\"ParallaxBase\":\"\",\"parallaxBlendMode:num\":\"0\",\"parallaxHue:num\":\"0\",\"parallaxOpacity:num\":\"255\",\"ParallaxScroll\":\"\",\"parallaxOffsetX:num\":\"+0.0\",\"parallaxOffsetY:num\":\"+0.0\",\"parallaxScrollX:num\":\"+0.0\",\"parallaxScrollY:num\":\"+0.0\"}";
    const _smStart = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _smStart.call(this);
        const pic = $gameTemp._lrWmCutin;
        if (!pic) return;
        $gameTemp._lrWmCutin = null;
        if (!Imported.VisuMZ_3_VisualCutinEffect || $gameMap._interpreter.isRunning()) return;
        $gameMap._interpreter.setup([
            { code: 230, indent: 0, parameters: [20] },
            { code: 357, indent: 0, parameters: ["VisuMZ_3_VisualCutinEffect", "CutinStart_VisualCutinEffect", "", { "Basic": "", "type:str": "Showcase", "portraitFilename:str": pic, "parallaxFilename:str": "", "bgColor:str": "#000000", "ExtraSettings:struct": CUTIN_EXTRA, "WaitForEntrance:eval": "true" }] },
            { code: 355, indent: 0, parameters: ["this._lrWmHold = 110;"] },
            { code: 112, indent: 0, parameters: [] },
            { code: 111, indent: 1, parameters: [12, "--this._lrWmHold <= 0 || Input.isTriggered('ok') || Input.isTriggered('cancel') || TouchInput.isTriggered()"] },
            { code: 113, indent: 2, parameters: [] },
            { code: 0, indent: 2, parameters: [] },
            { code: 412, indent: 1, parameters: [] },
            { code: 230, indent: 1, parameters: [1] },
            { code: 0, indent: 1, parameters: [] },
            { code: 413, indent: 0, parameters: [] },
            { code: 357, indent: 0, parameters: ["VisuMZ_3_VisualCutinEffect", "CutinEnd_VisualCutinEffectAll", "", { "WaitForExit:eval": "true" }] },
            { code: 0, indent: 0, parameters: [] }
        ], 0);
    };
})();
