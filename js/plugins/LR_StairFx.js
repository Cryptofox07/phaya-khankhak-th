//=============================================================================
// LR_StairFx.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.3.4 บันได: ภาพตัวละครอยู่กลางขั้นบันได + มืดลงตามความสูง + เดินช้าลง + ช่องหลังบันได (ตั้งใน Note แผนที่)
 * @author LR
 * @orderAfter VisuMZ_1_EventsMoveCore
 * @orderAfter LR_ParallaxLayers
 *
 * @param SpeedDown
 * @text ลดความเร็วบนบันได
 * @desc ลดความเร็วเดินบนช่องบันได (0 = ไม่ลด, 0.5 = ช้าลงราว 30%)
 * @type number
 * @decimals 2
 * @default 0.5
 *
 * @param StepSe
 * @text เสียงก้าวบนบันได
 * @desc ชื่อไฟล์ใน audio/se (เว้นว่าง = ไม่มีเสียง) เล่นทุกก้าวของผู้เล่นบนบันได
 * @type file
 * @dir audio/se
 * @default
 *
 * @param StepSeVolume
 * @text ความดังเสียงก้าว
 * @type number
 * @default 40
 *
 * @param StairsZoom
 * @text ซูมกล้องบนบันได
 * @desc ขนาดซูมตอนผู้เล่นอยู่บนบันได (1 = ไม่ซูม) แผนที่ตั้งเองได้ด้วย <LR Stairs Zoom: x>
 * @type number
 * @decimals 2
 * @default 1.20
 *
 * @param ZoomInDuration
 * @text เวลาซูมเข้า (เฟรม)
 * @type number
 * @default 40
 *
 * @param ZoomOutDuration
 * @text เวลาซูมออก (เฟรม)
 * @type number
 * @default 50
 *
 * @param ZoomOutDelay
 * @text หน่วงก่อนซูมออก (เฟรม)
 * @desc ลงจากบันไดแล้วรอกี่เฟรมจึงซูมออก (กันกล้องกระพือตอนเดินเข้า-ออกหัวบันได)
 * @type number
 * @default 24
 *
 * @help
 * Note แผนที่ (Map Properties) — ใส่ได้หลายบรรทัด (หลายบันได):
 *
 *   <LR Stairs: x, yTop, yBottom, shiftX, dark>
 *
 *   x        คอลัมน์ของบันได (ช่อง)
 *   yTop     แถวบนสุดของบันได (มืดสุด)
 *   yBottom  แถวล่างสุดของบันได (สว่างปกติ)
 *   shiftX   ขยับภาพตัวละครแนวนอน (px) ให้อยู่กลางขั้น เมื่อภาพบันไดไม่ตรงช่อง (ค่าเริ่ม 0)
 *   dark     ความมืดที่หัวบันได 0–1 (ค่าเริ่ม 0.5)
 *
 *   ตัวอย่าง  <LR Stairs: 24, 6, 8, -13, 0.55>
 *
 * - ขยับ/มืด ค่อย ๆ เปลี่ยนตามตำแหน่งจริงระหว่างเดิน (ไม่กระตุก) ทั้งผู้เล่น ผู้ติดตาม และอีเวนต์
 * - ขยับเฉพาะภาพ ตำแหน่งจริงบนแผนที่ไม่เปลี่ยน
 * - การเดินขึ้น-ลงอย่างเดียว ใช้ Region ของ RegionBase (เช่น Region 12 = ห้ามซ้าย/ขวา)
 * - แผนที่ที่ไม่มี Note นี้ ปลั๊กอินไม่ทำอะไร
 *
 * v1.1 ช่องหลังบันได (เดินลอดหลังบันไดได้):
 *   <LR Under Stairs: x, yTop, yBottom, shiftX>
 *   ตัวอย่าง  <LR Under Stairs: 24, 9, 10, -13>
 *   - ขยับภาพตัวละครแนวนอนให้อยู่กลางภาพบันได (เหมือน shiftX ของ LR Stairs) ไม่มืด ไม่ช้าลง
 *   - การบังตัว + เงาร่างสีน้ำเงิน มาจาก LR_ParallaxLayers (ชิ้นบันไดในภาพ Upper + Map<เลข>_Upper.json)
 *   - ช่องบนสุดของหลังบันไดใส่ Region 14 (กำแพงขอบบน) กันเดินทะลุขึ้นขั้นบันได
 *
 * v1.2 ทางเดินกว้าง 2 ช่อง แต่ช่องประตู/ทางเข้าในภาพอยู่กึ่งกลาง → วาดตัวละครกลางทาง:
 *   <LR Lane: xLeft, yTop, yBottom>
 *   ตัวอย่าง  <LR Lane: 6, 6, 6>   (ทางเข้าห้อง Map015 คอลัมน์ 6–7 แถว 6)
 *   - ยืน/เดินช่องซ้าย (xLeft) ภาพขยับ +ครึ่งช่อง ; ช่องขวา (xLeft+1) ขยับ −ครึ่งช่อง → อยู่กลางทางพอดี
 *   - ค่อย ๆ เลื่อนตามตำแหน่งจริงตอนเดินเข้า-ออกแถว (ไม่กระตุก) ; ตำแหน่งจริงบนแผนที่ไม่เปลี่ยน
 *
 * v1.3 บันไดข้าง (แบบ Octopath) — กดซ้าย/ขวาอย่างเดียว ตัวละครเดินเฉียงขึ้น-ลงตามบันได:
 *   <LR Side Stairs: xล่าง, yล่าง, xบน, yบน, dark, shiftY>
 *   ตัวอย่าง  <LR Side Stairs: 8, 12, 14, 6>     (เฉียงขึ้นขวา 45°)
 *             <LR Side Stairs: 27, 12, 17, 6>    (เฉียงขึ้นซ้าย ชันน้อย 6 ช่องสูงต่อ 10 ช่องกว้าง)
 *   - ช่องบันได = 1 ช่องต่อคอลัมน์ตามเส้นจากหัวล่างถึงหัวบน (ชันได้ไม่เกิน 1 ช่องสูงต่อ 1 ช่องกว้าง)
 *   - บนบันได: ซ้าย/ขวา (และปุ่มเฉียง) = เดินตามบันได ; ขึ้น/ลง = ไม่ขยับ (ยกเว้นที่หัวบันไดสองข้าง)
 *   - ภาพตัวละครลอยตามเส้นบันไดแบบเนียน (ชันน้อยก็ไม่กระตุกเป็นขั้น) ทั้งผู้เล่น ผู้ติดตาม อีเวนต์
 *   - ช่องบันไดไม่ต้องเปิดผ่านใน Region (ปลั๊กอินพาเดินเอง) แต่อย่าทับด้วยอีเวนต์ที่กันทาง
 *   - เดินเข้า/ออกได้เฉพาะหัวบันได ; ข้างบันไดใส่ Region 11 ตามปกติ
 *   - แตะ/คลิกเดิน: บนบันไดจะเดินไปทางคอลัมน์ที่แตะ ; แตะบนบันไดจากพื้น จะพาไปหัวบันไดที่ใกล้ก่อน
 *   - dark = มืดลงตามความสูง 0–1 (ค่าเริ่ม 0)
 *   - shiftY = ขยับภาพตัวละครขึ้น/ลง (px) ให้เท้าอยู่กลางขั้นบันไดในภาพ (ลบ = ขึ้น, ค่าเริ่ม 0) — v1.3.1
 *   บันไดโค้ง (หลายช่วง ชันไม่เท่ากัน) — v1.3.1:
 *   <LR Side Stairs Path: shiftY; x0,y0; x1,y1; x2,y2; ...>
 *   ตัวอย่าง  <LR Side Stairs Path: 0; 10,27; 18,22.5; 30,14.4; 34,12.8; 37,12>
 *   - จุด (x, y) เป็นพิกัดช่อง เรียงจากซ้ายไปขวา ; y ใส่ทศนิยมได้ (= แถวที่เท้าตัวละครอยู่ลบ 0.875)
 *   - หัวบันได = จุดแรกและจุดสุดท้าย (ปัดเป็นช่อง) ; แต่ละช่วงชันได้ไม่เกิน 1 ช่องต่อ 1 ช่อง
 *   เลนของอีเวนต์บนบันไดข้าง — v1.3.2:
 *   Note ของอีเวนต์  <LR Stair Lane: -22>  = ขยับภาพขึ้น 22 px ขณะอยู่บนบันไดข้าง (ลบ = แถวหลัง/ไกล, บวก = แถวหน้า)
 *   ใช้กับคนเดินผ่าน ไม่ให้ทับเส้นเดินเดียวกับผู้เล่น ; เงา/บับเบิล/ลำดับหน้า-หลังตามไปด้วย
 * ยกภาพตามช่อง Region — v1.3.3 (ท่าเรือ/สะพาน/ชานยกพื้น ที่ภาพวาดตื้นกว่าช่อง):
 *   Note แผนที่  <LR Region Offset Y: 41, -12>   = ตัวละครที่ยืนบน Region 41 ภาพขยับขึ้น 12 px (บวก = ลง)
 *   ใส่ได้หลายบรรทัด ; เดินข้ามช่องจะค่อย ๆ เลื่อน (ไม่กระตุก) ; เงา/บับเบิล/ลำดับหน้า-หลังตามไปด้วย
 * v1.3.4 ผู้ติดตามบนบันไดข้างเดินตามเส้นบันไดทีละคอลัมน์ (เดิมเดินเฉียงลัดหลุดจากเส้น + หันหลัง)
 * เสียงเท้าตามช่อง Region — v1.3.4:  Note แผนที่  <LR Region Step: 41, fst_wood_light_walk_001, 45>
 *   (region, ไฟล์ใน audio/se, ความดัง) ใส่ได้หลายบรรทัด ; ผู้เล่นเสียงเต็ม ผู้ติดตามเบากว่า
 *   v1.3.2 เงาใต้ตัว (VisuMZ) ตามเส้นบันไดข้างด้วย (เดิมเงาอยู่ตามช่อง เลื่อนจากเท้าได้ถึงครึ่งช่อง)
 *
 * v1.3 ซูมกล้องบนบันได (ทั้ง LR Stairs และ LR Side Stairs):
 *   - ใช้ค่า "ซูมกล้องบนบันได" ; แผนที่ใส่ <LR Stairs Zoom: 1.3> เปลี่ยนเฉพาะแผนที่นั้น, <LR Stairs Zoom: 1> = ปิด
 *   - ซูมผ่าน VisuMZ_4_MapCameraZoom (กล้องตามผู้เล่น) ; ระหว่าง Event/ข้อความ/LR_TalkZoom ไม่ยุ่ง
 *   - ลงจากบันได → ซูมกลับค่าก่อนขึ้น (ถ้า Event เปลี่ยนซูมเองระหว่างนั้น จะไม่ซูมทับ)
 *   - ย้ายแมพตอนยังอยู่บนบันได → แมพใหม่คืนค่าซูมเดิมทันที (ยกเว้นแมพที่มี <Zoom: x%> ของ VisuMZ)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_StairFx");
    const SPEED_DOWN = Number(P.SpeedDown === undefined || P.SpeedDown === "" ? 0.5 : P.SpeedDown);
    const STEP_SE = String(P.StepSe || "");
    const STEP_VOL = Number(P.StepSeVolume || 40);
    const ZOOM = Number(P.StairsZoom === undefined || P.StairsZoom === "" ? 1.2 : P.StairsZoom);
    const ZIN = Math.max(1, Number(P.ZoomInDuration || 40));
    const ZOUT = Math.max(1, Number(P.ZoomOutDuration || 50));
    const ZDELAY = Math.max(0, Number(P.ZoomOutDelay === undefined || P.ZoomOutDelay === "" ? 24 : P.ZoomOutDelay));

    let cacheMap = null, cacheList = [];
    const stairs = () => {
        if ($dataMap !== cacheMap) {
            cacheMap = $dataMap; cacheList = [];
            const note = ($dataMap && $dataMap.note) || "";
            const re = /<LR Stairs:\s*([^>]+)>/gi;
            let m;
            while ((m = re.exec(note))) {
                const v = m[1].split(",").map(s => Number(s.trim()));
                if (v.length >= 3 && v.slice(0, 3).every(n => Number.isFinite(n))) {
                    const top = Math.min(v[1], v[2]), bottom = Math.max(v[1], v[2]);
                    cacheList.push({ x: v[0], top, bottom, shift: Number.isFinite(v[3]) ? v[3] : 0,
                        dark: Number.isFinite(v[4]) ? Math.max(0, Math.min(1, v[4])) : 0.5 });
                }
            }
        }
        return cacheList;
    };
    // น้ำหนักการอยู่บนบันได (0–1) + ความสูง (0 ล่าง – 1 บน) จากตำแหน่งจริงระหว่างเดิน
    const stairState = ch => {
        const list = stairs();
        if (!list.length || !ch) return null;
        const rx = ch._realX, ry = ch._realY;
        for (const s of list) {
            const wx = 1 - Math.abs(rx - s.x);
            if (wx <= 0) continue;
            const out = Math.max(0, s.top - ry, ry - s.bottom);
            const wy = 1 - out;
            if (wy <= 0) continue;
            const span = Math.max(1, s.bottom - s.top);
            const h = Math.max(0, Math.min(1, (s.bottom - ry) / span));
            return { s, w: Math.min(wx, wy), h };
        }
        return null;
    };
    // v1.1 ช่องหลังบันได
    let cacheMapU = null, cacheUnder = [];
    const unders = () => {
        if ($dataMap !== cacheMapU) {
            cacheMapU = $dataMap; cacheUnder = [];
            const note = ($dataMap && $dataMap.note) || "";
            const re = /<LR Under Stairs:\s*([^>]+)>/gi;
            let m;
            while ((m = re.exec(note))) {
                const v = m[1].split(",").map(s => Number(s.trim()));
                if (v.length >= 3 && v.slice(0, 3).every(n => Number.isFinite(n))) {
                    cacheUnder.push({ x: v[0], top: Math.min(v[1], v[2]), bottom: Math.max(v[1], v[2]),
                        shift: Number.isFinite(v[3]) ? v[3] : 0 });
                }
            }
        }
        return cacheUnder;
    };
    const underShift = ch => {
        const list = unders();
        if (!list.length || !ch) return 0;
        const rx = ch._realX, ry = ch._realY;
        for (const u of list) {
            const wx = 1 - Math.abs(rx - u.x);
            if (wx <= 0) continue;
            const wy = 1 - Math.max(0, u.top - ry, ry - u.bottom);
            if (wy <= 0) continue;
            return u.shift * Math.min(wx, wy);
        }
        return 0;
    };
    // v1.2 ทางเดินกว้าง 2 ช่อง → วาดกลางทาง
    let cacheMapL = null, cacheLane = [];
    const lanes = () => {
        if ($dataMap !== cacheMapL) {
            cacheMapL = $dataMap; cacheLane = [];
            const note = ($dataMap && $dataMap.note) || "";
            const re = /<LR Lane:\s*([^>]+)>/gi;
            let m;
            while ((m = re.exec(note))) {
                const v = m[1].split(",").map(s => Number(s.trim()));
                if (v.length >= 2 && Number.isFinite(v[0]) && Number.isFinite(v[1])) {
                    const b = Number.isFinite(v[2]) ? v[2] : v[1];
                    cacheLane.push({ x: v[0], top: Math.min(v[1], b), bottom: Math.max(v[1], b) });
                }
            }
        }
        return cacheLane;
    };
    const laneShift = ch => {
        const list = lanes();
        if (!list.length || !ch) return 0;
        const rx = ch._realX, ry = ch._realY, tw = $gameMap.tileWidth();
        for (const l of list) {
            const dx = rx - (l.x + 0.5);                       // −0.5 ช่องซ้าย … +0.5 ช่องขวา
            if (Math.abs(dx) > 1.5) continue;
            const wx = Math.max(0, Math.min(1, 1.5 - Math.abs(dx)));
            const wy = 1 - Math.max(0, l.top - ry, ry - l.bottom);
            if (wy <= 0) continue;
            return -Math.max(-0.5, Math.min(0.5, dx)) * tw * Math.min(wx, wy);
        }
        return 0;
    };

    // ---------------- v1.3 บันไดข้าง (Octopath) ----------------
    const lineY = (s, x) => {
        if (s.pts) {
            const P = s.pts;
            if (x <= P[0][0]) return P[0][1];
            for (let i = 1; i < P.length; i++) {
                const a = P[i - 1], b = P[i];
                if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
            }
            return P[P.length - 1][1];
        }
        return s.yb + s.slope * (x - s.xb);
    };
    // v1.3.1 ปัดครึ่งช่องขึ้นด้านบน: หัวล่างมีช่องเดียวในแถวของมัน (ต่อชานพัก/ทางเลี้ยวได้)
    const tileRow = (s, x) => Math.round(lineY(s, x) - 1e-9);
    let cacheMapS = null, cacheSide = [];
    const sides = () => {
        if ($dataMap !== cacheMapS) {
            cacheMapS = $dataMap; cacheSide = [];
            const note = ($dataMap && $dataMap.note) || "";
            const re = /<LR Side Stairs:\s*([^>]+)>/gi;
            let m;
            while ((m = re.exec(note))) {
                const v = m[1].split(",").map(s => Number(s.trim()));
                if (v.length < 4 || !v.slice(0, 4).every(n => Number.isFinite(n)) || v[0] === v[2]) continue;
                const s = { xb: v[0], yb: v[1], xt: v[2], yt: v[3],
                    dark: Number.isFinite(v[4]) ? Math.max(0, Math.min(1, v[4])) : 0,
                    oy: Number.isFinite(v[5]) ? v[5] : 0 };
                s.slope = (s.yt - s.yb) / (s.xt - s.xb);
                if (Math.abs(s.slope) > 1.0001) { console.warn("LR_StairFx: <LR Side Stairs> ชันเกิน 1 ช่องต่อ 1 ช่อง ข้าม:", m[0]); continue; }
                s.x0 = Math.min(s.xb, s.xt); s.x1 = Math.max(s.xb, s.xt);
                s.tiles = new Map();
                for (let x = s.x0; x <= s.x1; x++) s.tiles.set(x, tileRow(s, x));
                cacheSide.push(s);
            }
            // v1.3.1 บันไดหลายช่วง
            const re2 = /<LR Side Stairs Path:\s*([^>]+)>/gi;
            while ((m = re2.exec(note))) {
                const parts = m[1].split(";").map(t => t.trim()).filter(Boolean);
                const oy = Number(parts.shift());
                const pts = parts.map(t => t.split(",").map(n => Number(n.trim()))).filter(v => v.length >= 2 && v.every(n => Number.isFinite(n)));
                pts.sort((a, b) => a[0] - b[0]);
                if (pts.length < 2) continue;
                let bad = false;
                for (let i = 1; i < pts.length; i++) if (pts[i][0] === pts[i - 1][0] || Math.abs((pts[i][1] - pts[i - 1][1]) / (pts[i][0] - pts[i - 1][0])) > 1.0001) bad = true;
                if (bad) { console.warn("LR_StairFx: <LR Side Stairs Path> มีช่วงชันเกิน 1:1 หรือ x ซ้ำ ข้าม:", m[0]); continue; }
                const s = { pts, oy: Number.isFinite(oy) ? oy : 0, dark: 0 };
                s.xb = pts[0][0]; s.xt = pts[pts.length - 1][0];
                s.x0 = s.xb; s.x1 = s.xt; s.yb = Math.round(pts[0][1]); s.yt = Math.round(pts[pts.length - 1][1]);
                s.tiles = new Map();
                for (let x = s.x0; x <= s.x1; x++) s.tiles.set(x, tileRow(s, x));
                cacheSide.push(s);
            }
        }
        return cacheSide;
    };
    const sideAt = (x, y) => {
        for (const s of sides()) if (x >= s.x0 && x <= s.x1 && s.tiles.get(x) === y) return s;
        return null;
    };
    const isEnd = (s, x) => x === s.x0 || x === s.x1;
    const horzOf = d => (d === 4 || d === 1 || d === 7) ? 4 : (d === 6 || d === 3 || d === 9) ? 6 : 0;
    // ระยะเลื่อนภาพแนวตั้ง (px) ให้อยู่บนเส้นบันได + ความสูง 0–1
    const sideState = ch => {
        if (!ch || !sides().length) return null;
        const s = sideAt(ch.x, ch.y);
        if (!s) return null;
        const rx = ch._realX;
        if (rx < s.x0 || rx > s.x1) return null;
        // shiftY ค่อย ๆ เพิ่มจากหัวบันได (ไม่กระตุกตอนก้าวขึ้น-ลงจากหัวบันได)
        const edge = Math.min(1, Math.min(rx - s.x0, s.x1 - rx) * 2);
        return { s, dy: (lineY(s, rx) - ch._realY) * $gameMap.tileHeight() + s.oy * Math.max(0, edge),
            h: Math.max(0, Math.min(1, Math.abs(rx - s.xb) / Math.abs(s.xt - s.xb))) };
    };

    // ห่อเมธอดของทุกคลาสที่มีของตัวเอง (กันเรียกซ้ำ 2 ชั้น)
    const wrapOwn = (name, make) => {
        for (const C of [Game_CharacterBase, Game_Character, Game_Player, Game_Follower, Game_Event, Game_Vehicle]) {
            const proto = C.prototype;
            if (!Object.prototype.hasOwnProperty.call(proto, name)) continue;
            const orig = proto[name], key = "_lrSfIn_" + name, f = make(orig);
            proto[name] = function(...a) {
                if (this[key]) return orig.apply(this, a);
                this[key] = true;
                try { return f.apply(this, a); } finally { this[key] = false; }
            };
        }
    };
    // ภาพลอยตามเส้นบันได (เงา/บับเบิล/อนิเมชันตามไปด้วย)
    const laneOf = ch => {   // v1.3.2 <LR Stair Lane: n> ใน Note อีเวนต์
        if (!(ch instanceof Game_Event)) return 0;
        if (ch._lrLaneMap !== $gameMap.mapId()) {
            const ev = ch.event(), m = ev && /<LR Stair Lane:\s*([-+]?\d+(?:\.\d+)?)\s*>/i.exec(ev.note || "");
            ch._lrLane = m ? Number(m[1]) : 0; ch._lrLaneMap = $gameMap.mapId();
        }
        return ch._lrLane;
    };
    // v1.3.3 <LR Region Offset Y: region, px>
    let cacheMapR = null, cacheROff = new Map();
    const regionOffs = () => {
        if ($dataMap !== cacheMapR) {
            cacheMapR = $dataMap; cacheROff = new Map();
            const re = /<LR Region Offset Y:\s*(\d+)\s*,\s*([-+]?\d+(?:\.\d+)?)\s*>/gi;
            let m; while ((m = re.exec(($dataMap && $dataMap.note) || ""))) cacheROff.set(Number(m[1]), Number(m[2]));
        }
        return cacheROff;
    };
    const regionShift = ch => {
        const offs = regionOffs();
        if (!offs.size || !$gameMap) return 0;
        const at = (x, y) => offs.get($gameMap.regionId(x, y)) || 0;
        const rx = ch._realX, ry = ch._realY, x0 = Math.floor(rx), y0 = Math.floor(ry), fx = rx - x0, fy = ry - y0;
        const a = at(x0, y0), b = fx > 0 ? at(x0 + 1, y0) : a, c = fy > 0 ? at(x0, y0 + 1) : a, d = fx > 0 && fy > 0 ? at(x0 + 1, y0 + 1) : (fx > 0 ? b : c);
        return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
    };
    wrapOwn("screenY", orig => function() {
        const y = orig.call(this);
        const st = sideState(this);
        return st ? y + Math.round(st.dy + laneOf(this)) : y + Math.round(regionShift(this));
    });
    // v1.3.2 เงาใต้ตัว (VisuMZ shadowY คิดจากช่อง) ให้ตามเส้นบันได + เลน
    wrapOwn("shadowY", orig => function() {
        const y = orig.call(this);
        const st = sideState(this);
        return st ? y + Math.round(st.dy + laneOf(this)) : y + Math.round(regionShift(this));
    });
    // ห้ามเดินตรงเข้า/ออกกลางบันได (NPC และการเดินปกติ)
    wrapOwn("canPass", orig => function(x, y, d) {
        if (!this.isThrough() && !this.isDebugThrough() && sides().length) {
            const x2 = $gameMap.roundXWithDirection(x, d), y2 = $gameMap.roundYWithDirection(y, d);
            const a = sideAt(x, y), b = sideAt(x2, y2);
            if (a && b !== a && !isEnd(a, x)) return false;
            if (b && a !== b && !isEnd(b, x2)) return false;
            if (a && b === a && !this.isCollidedWithCharacters(x2, y2)) return true;   // ชันน้อย: ช่องติดกันแถวเดียวกัน
        }
        return orig.call(this, x, y, d);
    });

    // ผู้เล่นบนบันไดข้าง: ซ้าย/ขวา = เดินเฉียงตามบันได
    const _executeMove = Game_Player.prototype.executeMove;
    Game_Player.prototype.executeMove = function(d) {
        const s = sides().length ? sideAt(this.x, this.y) : null;
        if (s) {
            const h = horzOf(d);
            if (!h) {
                if (!isEnd(s, this.x)) return;            // กลางบันได: ขึ้น/ลงไม่ขยับ
                return _executeMove.call(this, d);
            }
            const nx = this.x + (h === 6 ? 1 : -1);
            if (nx >= s.x0 && nx <= s.x1) return this.lrSideStep(h, nx, s.tiles.get(nx));
            return _executeMove.call(this, h);           // พ้นหัวบันได → เดินตรงออก
        }
        return _executeMove.call(this, d);
    };
    Game_Player.prototype.lrSideStep = function(h, nx, ny) {
        this.setDirection(h);
        if (!$gameMap.isValid(nx, ny) || (!this.isThrough() && this.isCollidedWithCharacters(nx, ny))) {
            this.setMovementSuccess(false);
            this.checkEventTriggerTouch(nx, ny);
            return;
        }
        this._followers.updateMove();
        this._x = nx; this._y = ny;                        // _realX/_realY ไหลตามเอง
        this.setMovementSuccess(true);
        this.increaseSteps();
    };
    // แตะ/คลิกเดิน
    const _moveByInput = Game_Player.prototype.moveByInput;
    Game_Player.prototype.moveByInput = function() {
        if (sides().length && !this.isMoving() && this.canMove() && !(this.getInputDirection() > 0) && $gameTemp.isDestinationValid()) {
            const tx = $gameTemp.destinationX(), ty = $gameTemp.destinationY();
            const s = sideAt(this.x, this.y);
            if (s) {
                if (tx !== this.x) return this.executeMove(tx > this.x ? 6 : 4);
                if (!isEnd(s, this.x) || ty === this.y) { $gameTemp.clearDestination(); return; }
            } else {
                const ds = sideAt(tx, ty);
                if (ds) {
                    const dist = x => Math.abs(this.x - x) + Math.abs(this.y - ds.tiles.get(x));
                    const ex = dist(ds.x0) <= dist(ds.x1) ? ds.x0 : ds.x1;
                    if (this.x !== ex || this.y !== ds.tiles.get(ex)) {
                        const d = this.findDirectionTo(ex, ds.tiles.get(ex));
                        if (d > 0) return this.executeMove(d);
                    }
                }
            }
        }
        return _moveByInput.call(this);
    };
    // v1.3.4 ผู้ติดตาม: บนบันไดข้างเดินตามเส้นทีละคอลัมน์
    const sideMove = (ch, s, h) => {
        const nx = ch.x + (h === 6 ? 1 : -1);
        if (nx < s.x0 || nx > s.x1) return false;
        ch.setDirection(h);
        ch._x = nx; ch._y = s.tiles.get(nx);
        return true;
    };
    const _chase = Game_Follower.prototype.chaseCharacter;
    Game_Follower.prototype.chaseCharacter = function(character) {
        if (sides().length && character) {
            const me = sideAt(this.x, this.y), him = sideAt(character.x, character.y);
            if (me && him === me) {
                if (character.x !== this.x) { if (sideMove(this, me, character.x > this.x ? 6 : 4)) return; }
                else return;                                   // คอลัมน์เดียวกัน = รอ (ไม่เดินขึ้น-ลงตรง ๆ กลางบันได)
            } else if (me && !him) {                           // คนนำลงจากบันไดแล้ว: เดินตามเส้นไปหัวบันไดที่ใกล้ก่อน
                const ex = Math.abs(character.x - me.x0) + Math.abs(character.y - me.tiles.get(me.x0)) <= Math.abs(character.x - me.x1) + Math.abs(character.y - me.tiles.get(me.x1)) ? me.x0 : me.x1;
                if (this.x !== ex && sideMove(this, me, ex > this.x ? 6 : 4)) return;
            }
        }
        return _chase.call(this, character);
    };
    // v1.3.4 <LR Region Step: region, se, volume>
    let cacheMapS2 = null, cacheRStep = new Map();
    const regionSteps = () => {
        if ($dataMap !== cacheMapS2) {
            cacheMapS2 = $dataMap; cacheRStep = new Map();
            const re = /<LR Region Step:\s*(\d+)\s*,\s*([^,>]+?)\s*(?:,\s*(\d+))?\s*>/gi;
            let m; while ((m = re.exec(($dataMap && $dataMap.note) || ""))) cacheRStep.set(Number(m[1]), { name: m[2], volume: Number(m[3] || 45) });
        }
        return cacheRStep;
    };
    const playRegionStep = (ch, k) => {
        const st = regionSteps();
        if (!st.size) return;
        const se = st.get($gameMap.regionId(ch.x, ch.y));
        if (se) AudioManager.playSe({ name: se.name, volume: Math.round(se.volume * k), pitch: 90 + Math.randomInt(21), pan: 0 });
    };
    const _incSteps = Game_Player.prototype.increaseSteps;
    Game_Player.prototype.increaseSteps = function() {
        _incSteps.call(this);
        playRegionStep(this, 1);
    };
    const _folChase2 = Game_Follower.prototype.chaseCharacter;
    Game_Follower.prototype.chaseCharacter = function(character) {
        const x = this.x, y = this.y;
        _folChase2.call(this, character);
        if ((this.x !== x || this.y !== y) && this.isVisible()) playRegionStep(this, 0.55);
    };
    const onStairTile = ch => stairs().some(s => ch.x === s.x && ch.y >= s.top && ch.y <= s.bottom)
        || (sides().length > 0 && !!sideAt(ch.x, ch.y));

    // ภาพตัวละคร: ขยับ + มืด
    const _updatePosition = Sprite_Character.prototype.updatePosition;
    Sprite_Character.prototype.updatePosition = function() {
        _updatePosition.call(this);
        const ch = this._character;
        let k = 0;
        const st = stairState(ch);
        if (st) {
            this.x += st.s.shift * st.w;
            k = Math.round(-255 * st.s.dark * st.h * st.w);
        } else {
            const ss = sideState(ch);                    // v1.3 (ตำแหน่ง y มาจาก screenY แล้ว)
            if (ss) k = Math.round(-255 * ss.s.dark * ss.h);
            else this.x += underShift(ch);               // v1.1
        }
        if ((this._lrStairTone || 0) !== k) {
            this._lrStairTone = k;
            this.setColorTone([k, k, k, 0]);
        }
        this.x += laneShift(ch);                         // v1.2
    };

    // เดินช้าลงบนช่องบันได
    // (บางปลั๊กอินเขียน realMoveSpeed ของ Game_Player/Follower/Event ทับ → ห่อทุกคลาสที่มีของตัวเอง)
    for (const proto of [Game_CharacterBase.prototype, Game_Player.prototype, Game_Follower.prototype, Game_Event.prototype]) {
        if (!Object.prototype.hasOwnProperty.call(proto, "realMoveSpeed")) continue;
        const _realMoveSpeed = proto.realMoveSpeed;
        proto.realMoveSpeed = function() {
            const sp = _realMoveSpeed.call(this);
            return SPEED_DOWN > 0 && onStairTile(this) ? Math.max(1, sp - SPEED_DOWN) : sp;
        };
    }

    // ---------------- v1.3 ซูมกล้องบนบันได ----------------
    const VZ = "VisuMZ_4_MapCameraZoom";
    const zoomWant = () => {
        const m = $dataMap && $dataMap.note && $dataMap.note.match(/<LR Stairs Zoom:\s*([\d.]+)\s*>/i);
        return m ? Number(m[1]) : ZOOM;
    };
    const curZoom = () => $gameScreen.zoomScale();
    const zoomTo = (scale, dur) => {
        if (PluginManager._scripts.includes(VZ)) {
            PluginManager.callCommand($gameMap._interpreter, VZ, "ZoomChange", {
                "TargetScale:num": String(scale), "Duration:num": String(dur), "EasingType:str": "InOutSine" });
        } else {
            $gameScreen.startZoom($gamePlayer.screenX(), $gamePlayer.screenY() - 24, scale, dur);
        }
    };
    const is3D = () => !!(window.mz3d && typeof mz3d.is3D === "function" && mz3d.is3D());
    const talkBusy = () => { const t = $gameTemp && $gameTemp._lrTalkZoom; return !!(t && (t.on || t.phase)); };
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smUpdate.call(this);
        if (!$gameMap || !$gameScreen || $gameParty.inBattle() || !this.isStarted || !this.isStarted()) return;
        const st = $gameMap._lrStairZoom || ($gameMap._lrStairZoom = { on: false, base: 1, set: 1, mapId: 0, out: 0, leaveAt: 0 });
        if (st.mapId !== $gameMap.mapId()) {
            // ย้ายแมพทั้งที่ยังซูมบันไดอยู่ (ประตูหัวบันได) → ซูมของ VisuMZ ติดข้ามแมพ จึงคืนค่าเดิม
            // (เว้นแมพที่มี <Zoom: x%> ของ VisuMZ เอง)
            const was = st.on && st.mapId > 0;
            st.mapId = $gameMap.mapId(); st.on = false; st.out = 0; st.leaveAt = 0;
            const own = /<(?:Auto ?)?Zoom:\s*[\d.]+%?\s*>/i.test(($dataMap && $dataMap.note) || "");
            if (was && !own && Math.abs(curZoom() - st.base) > 0.001) zoomTo(st.base, 1);
        }
        if ($gameMap.isEventRunning() || $gameMessage.isBusy() || talkBusy() || SceneManager.isSceneChanging()) return;
        const want = zoomWant();
        const on = want > 1.001 && !is3D() && onStairTile($gamePlayer);
        if (on) {
            st.out = 0;
            if (!st.on) {
                // กลับขึ้นบันไดระหว่างกำลังซูมออก → ใช้ค่าพักเดิม (ไม่จับค่ากลางทาง)
                const leaving = st.leaveAt > 0 && Graphics.frameCount - st.leaveAt <= ZOUT + 5;
                st.on = true; st.leaveAt = 0;
                if (!leaving) st.base = curZoom();
                st.set = Math.max(st.base, want);
                if (Math.abs(st.set - curZoom()) > 0.001) zoomTo(st.set, ZIN);
            }
        } else if (st.on && ++st.out > ZDELAY) {
            st.on = false; st.out = 0;
            const c = curZoom(), lo = Math.min(st.base, st.set) - 0.02, hi = Math.max(st.base, st.set) + 0.02;
            if (c >= lo && c <= hi && Math.abs(c - st.base) > 0.001) { zoomTo(st.base, ZOUT); st.leaveAt = Graphics.frameCount; }
        }
    };

    // เสียงก้าวของผู้เล่นบนบันได
    if (STEP_SE) {
        const _increaseSteps = Game_Player.prototype.increaseSteps;
        Game_Player.prototype.increaseSteps = function() {
            _increaseSteps.call(this);
            if (onStairTile(this)) AudioManager.playSe({ name: STEP_SE, volume: STEP_VOL, pitch: 90 + Math.randomInt(20), pan: 0 });
        };
    }
})();
