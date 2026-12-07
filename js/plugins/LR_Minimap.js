/*:
 * @target MZ
 * @plugindesc v1.6 มินิแมปทรงหกเหลี่ยม/วงรี โปร่งแสง (วาดกำแพงจาก Region) — Project6
 * @author LR (Claude)
 *
 * @param Shape
 * @text รูปทรง
 * @type select
 * @option หกเหลี่ยม (hex)
 * @value hex
 * @option วงรี (ellipse)
 * @value ellipse
 * @option สี่เหลี่ยมมุมมน (round)
 * @value round
 * @default hex
 *
 * @param X
 * @text ตำแหน่ง X (ขอบซ้าย)
 * @desc ใส่สูตรได้ เช่น Graphics.width - 228
 * @default Graphics.width - 228
 *
 * @param Y
 * @text ตำแหน่ง Y (ขอบบน)
 * @default 8
 *
 * @param Width
 * @text ความกว้าง
 * @type number
 * @default 164
 *
 * @param Height
 * @text ความสูง
 * @type number
 * @default 140
 *
 * @param Grid
 * @text ขนาด 1 ช่อง (px)
 * @type number
 * @min 2
 * @default 6
 *
 * @param WallRegions
 * @text Region กำแพง
 * @desc เลข Region ที่ถือว่าเป็นกำแพง คั่นด้วย ,
 * @default 11
 *
 * @param UseTilePassage
 * @text ใช้ทางผ่านของไทล์ด้วย
 * @desc true = ไทล์ที่เดินไม่ได้ทุกทิศก็นับเป็นกำแพง
 * @type boolean
 * @default true
 *
 * @param BackColor
 * @text สีพื้นหลัง (กำแพง/นอกแผนที่)
 * @default rgba(10, 30, 120, 0.55)
 *
 * @param FloorColor
 * @text สีทางเดิน
 * @default rgba(200, 215, 255, 0.55)
 *
 * @param BorderColor
 * @text สีขอบ
 * @default rgba(170, 200, 255, 0.9)
 *
 * @param PlayerColor
 * @text สีผู้เล่น
 * @default #ffe066
 *
 * @param NpcColor
 * @text สีตัวละคร/อีเวนต์
 * @default #ffffff
 *
 * @param EnemyColor
 * @text สีศัตรู (อีเวนต์ที่มีคำสั่งต่อสู้)
 * @default #ff3b3b
 *
 * @param CalmColor
 * @text สีตัวไม่โจมตี (ภาพชื่อมี Worker)
 * @default #ffd84a
 *
 * @param HideObjects
 * @text ไม่แสดงวัตถุ (!ไฟล์)
 * @desc true = อีเวนต์ที่ใช้ภาพขึ้นต้นด้วย ! (คบเพลิง ประตู หีบ) หรือภาพไทล์ จะไม่ขึ้นเป็นจุด
 * @type boolean
 * @default true
 *
 * @param ExitColor
 * @text สีทางออก/ประตูวาร์ป
 * @desc v1.1 อีเวนต์ที่มีคำสั่ง Transfer Player = เครื่องหมายทางออก (ว่าง = ปิด)
 * @default #4dff88
 *
 * @param LockedExitColor
 * @text สีทางออกที่ยังไปไม่ได้
 * @desc v1.2 ประตู/ทางออกที่ยังล็อก (เงื่อนไขยังไม่ผ่าน) เป็นสีนี้ — พอผ่านเงื่อนไขจะเปลี่ยนเป็นสีทางออกปกติเอง
 * @default #ff4d4d
 *
 * @param ExitEdgeArrow
 * @text ลูกศรชี้ทางออกที่อยู่นอกมินิแมป
 * @type boolean
 * @default true
 *
 * @param HideOnMessage
 * @text ซ่อนตอนมีข้อความ/คัตซีน
 * @type boolean
 * @default true
 *
 * @help
 * มินิแมปมุมจอ หมุนตามผู้เล่น ไม่ต้องใช้ภาพ
 *
 * แสดงจุดอีเวนต์:
 *   - อีเวนต์ที่มีภาพตัวละคร (characterName) จะขึ้นเป็นจุดอัตโนมัติ
 *     (ยกเว้นภาพวัตถุที่ชื่อไฟล์ขึ้นต้นด้วย ! เช่น คบเพลิง — ปิดได้ที่ HideObjects)
 *   - Comment ในหน้าอีเวนต์:
 *       <Minimap: #33ccff>   ใช้สีที่กำหนด (แสดงแม้ไม่มีภาพ เช่น ประตู)
 *       <Minimap: none>      ไม่แสดงอีเวนต์นี้
 *
 * อัตโนมัติ: อีเวนต์ที่มี Battle Processing = จุดแดง, ภาพ *Worker* = จุดเหลือง
 *   ภาพ *King* (บอส) จุดใหญ่ 1.9 เท่า, *Armored* (มินิบอส) 1.35 เท่า
 *   Note อีเวนต์ <Minimap Size: 1.5> กำหนดขนาดจุดเอง
 *
 * v1.1 ทางออก: อีเวนต์ที่มีคำสั่ง Transfer Player (ย้ายแมพ) ขึ้นเป็นเครื่องหมายสีเขียว
 *   ถ้าอยู่นอกกรอบมินิแมป จะมีลูกศรเขียวที่ขอบชี้ไปทางนั้น
 *   Comment <Minimap Exit> = บังคับให้เป็นทางออก   <Minimap: none> = ไม่แสดง
 *   v1.2 ทางออกที่ "ยังไปไม่ได้" (Transfer/แผนที่โลกอยู่หน้าอื่นของอีเวนต์ที่เงื่อนไขยังไม่ผ่าน)
 *        = สีแดง (LockedExitColor) พอเงื่อนไขผ่านเปลี่ยนเป็นสีเขียวเอง ใช้ได้ทุกแมพอัตโนมัติ
 *        นับคำสั่ง Transfer Player และ "เปิดแผนที่โลก" (LR_WorldMap) เป็นทางออก
 *        เฉพาะอีเวนต์ที่ไม่มีภาพ หรือภาพวัตถุ ! — NPC ที่พาวาร์ปไม่นับ
 *        Comment <Minimap Exit Locked> = บังคับเป็นสีแดง
 * v1.3 จุดเซฟ / จุดฮีล (อัตโนมัติ):
 *        อีเวนต์ที่มีคำสั่ง "เปิดหน้าบันทึก" = คริสตัลสีทอง
 *        อีเวนต์ที่มีคำสั่ง "ฟื้นฟูทั้งหมด" (หรือเรียก Common Event ที่มี) = กากบาทสีเขียว
 *        Comment <Minimap Save> / <Minimap Heal> = บังคับ   <Minimap Mark: none> = ไม่แสดงเครื่องหมาย
 *        (แสดงแม้อีเวนต์มี <Minimap: none> — เช่นกองไฟ)
 *        ประตู/ทางออกที่พาไปแมพที่มีจุดเซฟหรือจุดฮีล (เช่น ห้องพักกลางรัง) = เครื่องหมายเดียวกัน
 *        (มีทั้งสองอย่าง = คริสตัลทองมีกากบาทเขียวมุมขวาล่าง)
 * v1.6 เควส (นำทาง):
 *        Comment ในหน้าอีเวนต์ <Minimap Quest> = เป้าหมายเควส ("!" สีทอง กะพริบ) ; <Minimap Quest: turnin> = ส่งเควส ("?" สีทอง)
 *        <Minimap Quest: give> = คนให้เควส ("!") — นำทางไปหาเฉพาะตอนไม่มีเควสค้าง (เป้าหมาย/ส่งเควสมาก่อน)
 *        ขึ้นเฉพาะตอนหน้านั้นทำงาน (ตั้งเงื่อนไขด้วยสวิตช์/Self Switch ของหน้าอีเวนต์ตามปกติ) ; อยู่นอกกรอบ = ลูกศรทองที่ขอบ
 *        ข้ามแมพอัตโนมัติ: อ่านทุกแมพหาหน้าที่มี <Minimap Quest> ที่เงื่อนไขผ่านอยู่ แล้วหาทางสั้นสุดจากประตู (Transfer Player)
 *        → ประตู/ทางออกที่พาไปทางนั้นเปลี่ยนเป็นสีทอง + ลูกศรทองที่ขอบ ; ไปทางตรงไม่ได้ = ทางออกแผนที่โลกเป็นสีทอง
 *        ปิดนำทาง: $gameSystem._lrQuestNavOff = true
 * v1.5 ทำงานร่วม LR_EnemySense: จุดศัตรูขึ้นเฉพาะในรัศมีสัมผัส + วงรัศมี ; ผีขึ้นเฉพาะมีบุญมา
 *   (ไม่มี LR_EnemySense = แสดงศัตรูทุกตัวแบบเดิม)
 * v1.4 ร้านค้า (อัตโนมัติ):
 *        อีเวนต์ที่มีคำสั่ง "ร้านค้า" (Shop Processing หรือเรียก Common Event ที่มี)
 *          ขายอาวุธ = ดาบไขว้สีแดงส้ม , ขายเกราะ = โล่สีฟ้า , ขายไอเทมอย่างเดียว = ถุงสีทอง
 *        ประตู/ทางออกที่พาไปแมพที่มีร้าน = เครื่องหมายร้านเดียวกัน (แทนจุดทางออกสีเขียว)
 *        Comment <Minimap Shop: weapon> / armor / item = บังคับชนิด
 * Note แผนที่:  <NoMinimap>  = ไม่แสดงมินิแมปในแผนที่นี้
 *
 * Script:
 *   $gameSystem._lrMinimapOff = true;   // ซ่อน
 *   $gameSystem._lrMinimapOff = false;  // แสดง
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Minimap");
    const SHAPE = String(P.Shape || "hex");
    const evalNum = (s, d) => { if (s === undefined || s === "") return d; try { const v = Number(eval(String(s))); return isNaN(v) ? d : v; } catch (e) { return d; } };
    const W = Number(P.Width || 164), H = Number(P.Height || 140);
    const G = Math.max(2, Number(P.Grid || 6));
    const WALLS = String(P.WallRegions || "11").split(",").map(Number).filter(n => n > 0);
    const TILE_PASS = String(P.UseTilePassage || "true") === "true";
    const BACK = String(P.BackColor || "rgba(10, 30, 120, 0.55)");
    const FLOOR = String(P.FloorColor || "rgba(200, 215, 255, 0.55)");
    const BORDER = String(P.BorderColor || "rgba(170, 200, 255, 0.9)");
    const PCOL = String(P.PlayerColor || "#ffe066");
    const NCOL = String(P.NpcColor || "#ffffff");
    const HIDE_MSG = String(P.HideOnMessage || "true") === "true";
    const HIDE_OBJ = String(P.HideObjects || "true") === "true";

    // แปลงสี CSS → เลขฐานสิบหก : จำผลไว้ (เดิมสร้าง canvas ใหม่ทุกครั้งที่เรียก = ทุกจุดบนแผนที่ย่อ ทุกเฟรม → กินเวลาและสร้างขยะหน่วยความจำ)
    const _cssHexCache = new Map(); let _cssCtx = null;
    const cssToHex = css => {
        const k = String(css); let v = _cssHexCache.get(k);
        if (v !== undefined) return v;
        if (!_cssCtx) _cssCtx = document.createElement("canvas").getContext("2d");
        const c = _cssCtx; c.fillStyle = "#000000"; c.fillStyle = k; const s = c.fillStyle;
        if (s[0] === "#") v = parseInt(s.slice(1), 16);
        else { const m = s.match(/\d+(\.\d+)?/g) || [0, 0, 0]; v = (Number(m[0]) << 16) | (Number(m[1]) << 8) | Number(m[2]); }
        if (_cssHexCache.size < 256) _cssHexCache.set(k, v);
        return v;
    };
    const cssAlpha = css => { const m = String(css).match(/rgba\([^)]*,\s*([\d.]+)\s*\)/); return m ? Number(m[1]) : 1; };

    const shapePoints = (w, h) => {
        const cx = w / 2, cy = h / 2, pts = [];
        if (SHAPE === "hex") {
            for (let i = 0; i < 6; i++) {
                const a = Math.PI / 3 * i; // จุดยอดซ้าย-ขวา (หกเหลี่ยมแนวนอน)
                pts.push(cx + Math.cos(a) * w / 2, cy + Math.sin(a) * h / 2);
            }
        }
        return pts;
    };
    const drawShape = (g, w, h) => {
        if (SHAPE === "hex") g.drawPolygon(shapePoints(w, h));
        else if (SHAPE === "ellipse") g.drawEllipse(w / 2, h / 2, w / 2, h / 2);
        else g.drawRoundedRect(0, 0, w, h, 18);
    };

    const isWall = (x, y) => {
        if (WALLS.includes($gameMap.regionId(x, y))) return true;
        if (TILE_PASS) {
            return ![2, 4, 6, 8].some(d => $gameMap.isPassable(x, y, d));
        }
        return false;
    };

    const eventColor = ev => {
        if (!ev || ev._erased || !ev.page()) return null;
        const list = ev.list() || [];
        for (const c of list) {
            if (c.code !== 108 && c.code !== 408) continue;
            const m = String(c.parameters[0]).match(/<Minimap:\s*([^>]+)>/i);
            if (m) { const v = m[1].trim(); return v.toLowerCase() === "none" ? null : v; }
        }
        const cn = ev.characterName();
        // ภาพวัตถุ (ชื่อไฟล์ขึ้นต้นด้วย ! เช่น คบเพลิง ประตู) และอีเวนต์ที่เป็นไทล์ ไม่แสดง
        if (HIDE_OBJ && (cn.startsWith("!") || cn.startsWith("$!") || ev.tileId() > 0)) return null;
        if (cn && !ev.isTransparent()) {
            // ศัตรู (มีคำสั่งต่อสู้) = แดง, ปลวกงาน/ตัวไม่โจมตี = เหลือง
            if (list.some(c => c.code === 301)) return ENEMY_COL;
            if (/Worker/i.test(cn)) return CALM_COL;
            return NCOL;
        }
        return null;
    };
    const ENEMY_COL = String(P.EnemyColor || "#ff3b3b");
    const EXIT_COL = String(P.ExitColor === undefined ? "#4dff88" : P.ExitColor).trim();
    const EXIT_EDGE = String(P.ExitEdgeArrow || "true") !== "false";
    const LOCK_COL = String(P.LockedExitColor === undefined ? "#ff4d4d" : P.LockedExitColor).trim();
    const isExitCmd = c => c.code === 201 ||
        (c.code === 357 && /WorldMap/i.test(String(c.parameters[0]))) ||
        (c.code === 355 && /LR_WorldMap\.open/.test(String(c.parameters[0])));
    const playerTrig = pg => pg && (pg.trigger === 0 || pg.trigger === 1 || pg.trigger === 2);
    // สถานะทางออก: "open" ไปได้ (เขียว) / "locked" ยังไปไม่ได้ (แดง) / null ไม่ใช่ทางออก
    const exitState = ev => {
        if (!EXIT_COL || !ev || ev._erased) return null;
        const pg = ev.page(), list = pg ? (ev.list() || []) : [];
        for (const c of list) {
            if (c.code !== 108 && c.code !== 408) continue;
            const t = String(c.parameters[0]);
            if (/<Minimap:\s*none\s*>/i.test(t)) return null;
            if (/<Minimap Exit>/i.test(t)) return "open";
            if (/<Minimap Exit Locked>/i.test(t)) return "locked";
        }
        if (playerTrig(pg) && list.some(isExitCmd)) return "open";
        // หน้าอื่นของอีเวนต์มีทางออก (ประตูที่ยังล็อก) — เฉพาะอีเวนต์ไม่มีภาพ/ภาพวัตถุ ไม่นับ NPC
        const cn = pg ? ev.characterName() : "";
        if (cn && !cn.startsWith("!") && !cn.startsWith("$!") && ev.tileId() === 0) return null;
        if (ev._lrExitAny === undefined) {
            ev._lrExitAny = ev.event().pages.some(p => playerTrig(p) && p.list.some(isExitCmd));
        }
        return ev._lrExitAny ? "locked" : null;
    };
    const isExit = ev => !!exitState(ev);
    window.LR_Minimap = Object.assign(window.LR_Minimap || {}, { exitState });

    // v1.3 จุดเซฟ/จุดฮีล
    const listHas = (list, codes, depth) => (list || []).some(c => codes.includes(c.code) ||
        (c.code === 117 && depth < 2 && $dataCommonEvents[c.parameters[0]] && listHas($dataCommonEvents[c.parameters[0]].list, codes, depth + 1)));
    const markOf = ev => {
        if (!ev || ev._erased || !ev.page()) return null;
        const list = ev.list() || [];
        for (const c of list) {
            if (c.code !== 108 && c.code !== 408) continue;
            const t = String(c.parameters[0]);
            if (/<Minimap Mark:\s*none\s*>/i.test(t)) return null;
            if (/<Minimap Save>/i.test(t)) return "save";
            if (/<Minimap Heal>/i.test(t)) return "heal";
            const sm = t.match(/<Minimap Shop:\s*(weapon|armor|item)\s*>/i);
            if (sm) return sm[1].toLowerCase();
        }
        if (ev._lrMarkPage !== ev._pageIndex) {
            ev._lrMarkPage = ev._pageIndex;
            ev._lrMark = listHas(list, [352], 0) ? "save" : listHas(list, [314], 0) ? "heal" : shopKind(list, 0);
            if (!ev._lrMark) {
                const tr = list.find(c => c.code === 201 && c.parameters[0] === 0);
                if (tr && tr.parameters[1] !== $gameMap.mapId()) {
                    const k = destKind(tr.parameters[1]);
                    ev._lrMark = k.save && k.heal ? "rest" : k.save ? "save" : k.heal ? "heal" : (k.shop || null);
                }
            }
        }
        return ev._lrMark;
    };
    // v1.4 ชนิดร้าน: ดูจากสินค้าส่วนใหญ่ (เท่ากัน: weapon > armor > item)
    const SHOP_RANK = { item: 1, armor: 2, weapon: 3 };
    const shopMax = (a, b) => !a ? b : !b ? a : (SHOP_RANK[b] > SHOP_RANK[a] ? b : a);
    function shopCount(list, depth, cnt) {
        for (const c of list || []) {
            if (c.code === 302 || c.code === 605) {
                const t = Number(c.parameters[0]);
                const k = t === 1 ? "weapon" : t === 2 ? "armor" : "item";
                cnt[k] = (cnt[k] || 0) + 1;
            } else if (c.code === 117 && depth < 2) {
                const ce = $dataCommonEvents && $dataCommonEvents[c.parameters[0]];
                if (ce) shopCount(ce.list, depth + 1, cnt);
            }
        }
        return cnt;
    }
    function shopKind(list, depth) {
        const cnt = shopCount(list, depth, {});
        let best = null;
        for (const k of ["item", "armor", "weapon"]) if (cnt[k] && (!best || cnt[k] >= cnt[best])) best = k;
        return best;
    }
    // แมพปลายทางมีจุดเซฟ/ฮีลไหม (อ่านไฟล์แมพครั้งเดียวแล้วจำไว้)
    const DEST = {};
    function destKind(mapId) {
        if (DEST[mapId]) return DEST[mapId];
        const r = { save: false, heal: false, shop: null };
        try {
            const x = new XMLHttpRequest();
            x.open("GET", "data/Map" + String(mapId).padStart(3, "0") + ".json", false);
            x.overrideMimeType("application/json"); x.send();
            if ((x.status === 200 || x.status === 0) && x.responseText) {
                const m = JSON.parse(x.responseText);
                for (const e of m.events || []) if (e) for (const pg of e.pages) {
                    if (listHas(pg.list, [352], 0)) r.save = true;
                    if (listHas(pg.list, [314], 0)) r.heal = true;
                    r.shop = shopMax(r.shop, shopKind(pg.list, 0));
                }
            }
        } catch (e) { /* ไม่มีไฟล์ = ไม่ใช่จุดพัก */ }
        return (DEST[mapId] = r);
    }
    window.LR_Minimap.markOf = markOf;
    const drawMark = (g, kind, x, y, a, t) => {
        const r = G * 1.25;
        if (kind === "weapon" || kind === "armor" || kind === "item") {
            const col = kind === "weapon" ? 0xe0603a : kind === "armor" ? 0x4a90e0 : 0xd4a43a;
            g.beginFill(col, 0.2 + 0.18 * a); g.drawCircle(x, y, r * 1.55); g.endFill();
            g.lineStyle(1.5, 0x2a1206, 0.95); g.beginFill(col, 1); g.drawCircle(x, y, r * 1.05); g.endFill(); g.lineStyle(0);
            const R = r * 0.95;
            if (kind === "weapon") {
                // ดาบไขว้
                const sword = (ang) => {
                    const c = Math.cos(ang), s = Math.sin(ang);
                    const P = (u, v) => [x + u * c - v * s, y + u * s + v * c];
                    g.beginFill(0xffffff, 1);
                    g.drawPolygon([...P(-R * 0.15, -R * 0.09), ...P(R * 0.85, 0), ...P(-R * 0.15, R * 0.09)]);      // ใบดาบ
                    g.drawPolygon([...P(-R * 0.22, -R * 0.32), ...P(-R * 0.12, -R * 0.32), ...P(-R * 0.12, R * 0.32), ...P(-R * 0.22, R * 0.32)]); // โกร่ง
                    g.endFill();
                    g.beginFill(0x5a3010, 1);
                    g.drawPolygon([...P(-R * 0.22, -R * 0.07), ...P(-R * 0.62, -R * 0.07), ...P(-R * 0.62, R * 0.07), ...P(-R * 0.22, R * 0.07)]); // ด้าม
                    g.endFill();
                };
                sword(-Math.PI / 4 - Math.PI / 2 + Math.PI); sword(-Math.PI / 4);
            } else if (kind === "armor") {
                g.beginFill(0xffffff, 1);
                g.drawPolygon([x - R * 0.55, y - R * 0.6, x + R * 0.55, y - R * 0.6, x + R * 0.5, y + R * 0.05, x, y + R * 0.7, x - R * 0.5, y + R * 0.05]);
                g.endFill();
                g.beginFill(col, 1); g.drawRect(x - R * 0.07, y - R * 0.45, R * 0.14, R * 0.95); g.drawRect(x - R * 0.38, y - R * 0.2, R * 0.76, R * 0.14); g.endFill();
            } else {
                g.beginFill(0xffffff, 1);
                g.drawEllipse(x, y + R * 0.15, R * 0.55, R * 0.48);
                g.drawPolygon([x - R * 0.22, y - R * 0.3, x + R * 0.22, y - R * 0.3, x + R * 0.35, y - R * 0.62, x - R * 0.35, y - R * 0.62]);
                g.endFill();
                g.beginFill(col, 1); g.drawRect(x - R * 0.28, y - R * 0.34, R * 0.56, R * 0.1); g.endFill();
            }
            return;
        }
        if (kind === "rest") {
            drawMark(g, "save", x - r * 0.25, y, a, t);
            const hx = x + r * 0.75, hy = y + r * 0.55, hr = r * 0.62;
            g.lineStyle(1.2, 0x0c3a1c, 0.95); g.beginFill(0x3fbf6a, 1); g.drawCircle(hx, hy, hr); g.endFill(); g.lineStyle(0);
            const w2 = hr * 0.34, l2 = hr * 0.7;
            g.beginFill(0xffffff, 1); g.drawRect(hx - w2 / 2, hy - l2, w2, l2 * 2); g.drawRect(hx - l2, hy - w2 / 2, l2 * 2, w2); g.endFill();
            return;
        }
        if (kind === "save") {
            g.beginFill(0xffc94a, 0.22 + 0.18 * a); g.drawCircle(x, y, r * 1.55); g.endFill();
            g.lineStyle(1.5, 0x3a2400, 0.95);
            g.beginFill(0xffd76a, 1); g.drawPolygon([x, y - r * 1.25, x + r * 0.7, y, x, y + r * 1.05, x - r * 0.7, y]); g.endFill();
            g.lineStyle(0);
            g.beginFill(0xfff6d0, 0.9); g.drawPolygon([x, y - r * 1.0, x + r * 0.25, y - r * 0.1, x, y + r * 0.6, x - r * 0.15, y - r * 0.1]); g.endFill();
        } else {
            g.beginFill(0x5dde8a, 0.2 + 0.18 * a); g.drawCircle(x, y, r * 1.5); g.endFill();
            g.lineStyle(1.5, 0x0c3a1c, 0.95); g.beginFill(0x3fbf6a, 1); g.drawCircle(x, y, r); g.endFill(); g.lineStyle(0);
            const w = r * 0.32, l = r * 0.72;
            g.beginFill(0xffffff, 1); g.drawRect(x - w / 2, y - l, w, l * 2); g.drawRect(x - l, y - w / 2, l * 2, w); g.endFill();
        }
    };


    // ---- v1.6 เควส: เครื่องหมาย + นำทางข้ามแมพ ----
    const QUEST_COL = cssToHex(String(P.QuestColor || "#ffcc33"));
    const questKindOfList = list => {
        for (const c of list || []) {
            if (c.code !== 108 && c.code !== 408) continue;
            const m = String(c.parameters[0]).match(/<Minimap Quest(?::\s*(\w+))?\s*>/i);
            if (m) { const k = (m[1] || "target").toLowerCase(); return k === "turnin" || k === "give" ? k : "target"; }
        }
        return null;
    };
    const questKind = ev => (!ev || ev._erased || !ev.page()) ? null : questKindOfList(ev.list());
    const QW = { started: false, left: 0, maps: {}, cache: null, cacheAt: -999 };
    const digestMap = (id, m) => {
        const d = { dests: new Set(), world: false, quest: [] };
        for (const e of m.events || []) {
            if (!e) continue;
            for (const p of e.pages) for (const c of p.list) {
                if (c.code === 201 && c.parameters[0] === 0 && c.parameters[1] !== id) d.dests.add(c.parameters[1]);
                else if (isExitCmd(c) && c.code !== 201) d.world = true;
            }
            const kinds = e.pages.map(p => questKindOfList(p.list));
            if (kinds.some(Boolean)) d.quest.push({ id: e.id, pages: e.pages.map((p, i) => ({ c: p.conditions, k: kinds[i] })) });
        }
        return d;
    };
    const questScan = () => {
        if (QW.started || !$dataMapInfos) return;
        QW.started = true;
        const ids = $dataMapInfos.filter(Boolean).map(m => m.id);
        QW.left = ids.length;
        for (const id of ids) {
            const x = new XMLHttpRequest();
            x.open("GET", "data/Map" + String(id).padStart(3, "0") + ".json");
            x.overrideMimeType("application/json");
            x.onload = () => { try { if (x.status < 400 && x.responseText) QW.maps[id] = digestMap(id, JSON.parse(x.responseText)); } catch (e) { /* ข้าม */ } QW.left--; };
            x.onerror = () => { QW.left--; };
            x.send();
        }
    };
    const pageOk = (mapId, evId, c) => {
        if (c.switch1Valid && !$gameSwitches.value(c.switch1Id)) return false;
        if (c.switch2Valid && !$gameSwitches.value(c.switch2Id)) return false;
        if (c.variableValid && $gameVariables.value(c.variableId) < c.variableValue) return false;
        if (c.selfSwitchValid && !$gameSelfSwitches.value([mapId, evId, c.selfSwitchCh])) return false;
        if (c.itemValid && !$gameParty.hasItem($dataItems[c.itemId])) return false;
        if (c.actorValid && !$gameParty.members().includes($gameActors.actor(c.actorId))) return false;
        return true;
    };
    // คืน { here, hops:Set(แมพถัดไป), world } — คำนวณใหม่ทุก ~0.5 วิ
    const questRoute = () => {
        const fc = Graphics.frameCount;
        if (QW.cache && fc - QW.cacheAt < 30 && QW.cache.mapId === $gameMap.mapId()) return QW.cache;
        const cur = $gameMap.mapId(), r = { mapId: cur, here: false, hops: new Set(), world: false, any: false };
        QW.cache = r; QW.cacheAt = fc;
        if ($gameSystem._lrQuestNavOff) return r;
        questScan();
        if (QW.left > 0) return r;
        let targets = [];
        const gives = [];
        for (const k in QW.maps) {
            const id = Number(k);
            for (const q of QW.maps[k].quest) {
                for (let i = q.pages.length - 1; i >= 0; i--) {
                    if (pageOk(id, q.id, q.pages[i].c)) { const kk = q.pages[i].k; if (kk === "give") gives.push(id); else if (kk) targets.push(id); break; }
                }
            }
        }
        const onlyGive = !targets.length;
        if (onlyGive) targets = gives;   // ไม่มีเควสค้าง → พาไปหาคนให้เควส (เฉพาะทางเดินถึง ไม่ชี้แผนที่โลก)
        if (!targets.length) return r;
        r.any = true;
        if (targets.includes(cur)) { r.here = true; return r; }
        const rev = {};
        for (const k in QW.maps) for (const to of QW.maps[k].dests) (rev[to] = rev[to] || []).push(Number(k));
        const dist = {}, q = [];
        for (const t of targets) { dist[t] = 0; q.push(t); }
        while (q.length) { const u = q.shift(); for (const v of rev[u] || []) if (dist[v] === undefined) { dist[v] = dist[u] + 1; q.push(v); } }
        const me = QW.maps[cur];
        if (dist[cur] !== undefined && me) { for (const to of me.dests) if (dist[to] === dist[cur] - 1) r.hops.add(to); }
        else r.world = !onlyGive;
        return r;
    };
    const exitDest = ev => { const c = (ev.list() || []).find(c => c.code === 201 && c.parameters[0] === 0); return c ? c.parameters[1] : 0; };
    const isWorldExit = ev => (ev.list() || []).some(c => isExitCmd(c) && c.code !== 201);
    const drawQuestMark = (g, kind, x, y, a, blink) => {
        const r = G * 1.45;
        g.lineStyle(1.5, QUEST_COL, 0.55 * (1 - blink % 60 / 60)); g.drawCircle(x, y, r + 2 + (blink % 60) / 60 * G * 1.6); g.lineStyle(0);
        g.beginFill(QUEST_COL, 0.25 + 0.2 * a); g.drawCircle(x, y, r * 1.5); g.endFill();
        g.lineStyle(1.5, 0x3a2400, 0.95); g.beginFill(QUEST_COL, 1); g.drawCircle(x, y, r); g.endFill(); g.lineStyle(0);
        g.beginFill(0x3a2400, 1);
        if (kind === "turnin") {   // ?
            g.endFill(); g.lineStyle(r * 0.26, 0x3a2400, 1);
            g.arc(x, y - r * 0.28, r * 0.33, Math.PI * 1.05, Math.PI * 2.35); g.lineTo(x, y + r * 0.18);
            g.lineStyle(0); g.beginFill(0x3a2400, 1); g.drawCircle(x, y + r * 0.55, r * 0.14); g.endFill();
        } else {   // !
            g.drawPolygon([x - r * 0.17, y - r * 0.68, x + r * 0.17, y - r * 0.68, x + r * 0.1, y + r * 0.22, x - r * 0.1, y + r * 0.22]);
            g.drawCircle(x, y + r * 0.52, r * 0.15); g.endFill();
        }
    };
    window.LR_Minimap.questRoute = questRoute;

    const CALM_COL = String(P.CalmColor || "#ffd84a");
    // ขนาดจุด: บอส (King) ใหญ่, มินิบอส (Armored) ใหญ่ขึ้นนิดหนึ่ง, <Minimap Size: 1.5> ใน Note กำหนดเองได้
    const eventSize = ev => {
        const n = ev.event() && ev.event().note || "";
        const m = n.match(/<Minimap Size:\s*([\d.]+)>/i);
        if (m) return Number(m[1]);
        const cn = ev.characterName();
        if (/King/i.test(cn)) return 1.9;
        if (/Armored/i.test(cn)) return 1.35;
        return 1;
    };

    //-------------------------------------------------------------------------
    class Sprite_LRMinimap extends Sprite {
        initialize() {
            super.initialize();
            this.x = evalNum(P.X, Graphics.width - W - 8);
            this.y = evalNum(P.Y, 8);
            this._mapId = -1;
            this._fade = 0;
            this.opacity = 0;
            // พื้นหลัง
            this._back = new PIXI.Graphics();
            this._back.beginFill(cssToHex(BACK), cssAlpha(BACK)); drawShape(this._back, W, H); this._back.endFill();
            this.addChild(this._back);
            // แผนที่ (เลื่อนตามผู้เล่น)
            this._mapSprite = new Sprite();
            this._dots = new Sprite();
            this._dotG = new PIXI.Graphics();
            this._dots.addChild(this._dotG);
            this._inner = new Sprite();
            this._inner.addChild(this._mapSprite);
            this._inner.addChild(this._dots);
            this.addChild(this._inner);
            const mask = new PIXI.Graphics();
            mask.beginFill(0xffffff); drawShape(mask, W, H); mask.endFill();
            this.addChild(mask);
            this._inner.mask = mask;
            // ผู้เล่น (สามเหลี่ยมชี้ทิศ) กลางจอมินิแมป
            this._player = new PIXI.Graphics();
            this._player.x = W / 2; this._player.y = H / 2;
            this.addChild(this._player);
            this._playerDir = -1;
            this._edgeG = new PIXI.Graphics();   // v1.1 ลูกศรชี้ทางออกนอกกรอบ
            this.addChild(this._edgeG);
            // ขอบ
            const border = new PIXI.Graphics();
            border.lineStyle(2, cssToHex(BORDER), cssAlpha(BORDER)); drawShape(border, W, H);
            border.lineStyle(1, 0x0a1e60, 0.8); drawShape(border, W, H);
            this.addChild(border);
            this._blink = 0;
        }
        refreshMap() {
            this._mapId = $gameMap.mapId();
            const mw = $gameMap.width(), mh = $gameMap.height();
            const bmp = new Bitmap(mw * G, mh * G);
            for (let y = 0; y < mh; y++) {
                for (let x = 0; x < mw; x++) {
                    if (!isWall(x, y)) bmp.fillRect(x * G, y * G, G, G, FLOOR);
                }
            }
            this._mapSprite.bitmap = bmp;
        }
        isWanted() {
            if (!$dataMap || $gameSystem._lrMinimapOff) return false;
            if ($dataMap.meta && $dataMap.meta.NoMinimap) return false;
            if (window.LR_HudHidden && window.LR_HudHidden()) return false;
            if (HIDE_MSG && ($gameMessage.isBusy() || (Video && Video.isPlaying && Video.isPlaying()))) return false;
            return true;
        }
        update() {
            super.update();
            if (!$gameMap || !$dataMap) return;
            if (this._mapId !== $gameMap.mapId()) this.refreshMap();
            const want = this.isWanted();
            this.opacity = Math.max(0, Math.min(255, this.opacity + (want ? 24 : -32)));
            this.visible = this.opacity > 0;
            if (!this.visible) return;
            // เลื่อนแผนที่ให้ผู้เล่นอยู่กลาง (ใช้ตำแหน่งจริงแบบลื่น)
            const px = ($gamePlayer._realX + 0.5) * G, py = ($gamePlayer._realY + 0.5) * G;
            const ox = Math.round(W / 2 - px), oy = Math.round(H / 2 - py);
            this._mapSprite.x = ox; this._mapSprite.y = oy;
            this._dots.x = ox; this._dots.y = oy;
            // จุดอีเวนต์
            this._blink = (this._blink + 1) % 120;
            const a = 0.65 + 0.35 * Math.cos(this._blink / 120 * Math.PI * 2);
            const g = this._dotG; g.clear();
            const eg = this._edgeG; eg.clear();
            const openHex = EXIT_COL ? cssToHex(EXIT_COL) : 0, lockHex = LOCK_COL ? cssToHex(LOCK_COL) : 0xff4d4d;
            const marks = [];
            const SENSE = window.LR_EnemySense;   // v1.5
            if (SENSE && SENSE.drawMinimap) SENSE.drawMinimap(g, px, py, G);
            const QR = questRoute(), qmarks = [];   // v1.6
            for (const ev of $gameMap.events()) {
                const qk = questKind(ev);
                if (qk) { qmarks.push([qk, (ev._realX + 0.5) * G, (ev._realY + 0.5) * G]); continue; }
                const qhop = (QR.hops.size || QR.world) && exitState(ev) === "open" && ((QR.hops.size && QR.hops.has(exitDest(ev))) || (QR.world && isWorldExit(ev)));
                const mk = qhop ? null : markOf(ev);   // v1.6 ทางไปเควสมาก่อนเครื่องหมายเซฟ/ร้าน
                if (mk) {
                    const mx = (ev._realX + 0.5) * G, my = (ev._realY + 0.5) * G;
                    if (Math.abs(mx - px) <= W && Math.abs(my - py) <= H) marks.push([mk, mx, my]);
                    continue;
                }
                const xs = exitState(ev);
                if (xs) {
                    const qx = xs === "open" && ((QR.hops.size && QR.hops.has(exitDest(ev))) || (QR.world && isWorldExit(ev)));   // v1.6 ทางไปเควส
                    const exitHex = qx ? QUEST_COL : xs === "open" ? openHex : lockHex;
                    const ex = (ev._realX + 0.5) * G, ey = (ev._realY + 0.5) * G;
                    const rx = ex - px, ry = ey - py;
                    const inside = (rx * rx) / ((W / 2 - 8) ** 2) + (ry * ry) / ((H / 2 - 8) ** 2) <= 1;
                    if (inside) {
                        const r = G * (qx ? 1.35 : 1.05);
                        g.lineStyle(2, 0x062b14, 0.9);
                        g.beginFill(exitHex, 0.55 + 0.45 * a);
                        g.drawPolygon([ex, ey - r, ex + r, ey, ex, ey + r, ex - r, ey]);
                        g.endFill(); g.lineStyle(0);
                        g.lineStyle(1.5, exitHex, 0.5 * (1 - this._blink % 60 / 60));
                        g.drawCircle(ex, ey, r + 2 + (this._blink % 60) / 60 * G * 1.4);
                        g.lineStyle(0);
                    } else if (EXIT_EDGE || qx) {
                        const ang = Math.atan2(ry, rx);
                        const k = 1 / Math.sqrt((Math.cos(ang) ** 2) / ((W / 2 - 12) ** 2) + (Math.sin(ang) ** 2) / ((H / 2 - 12) ** 2));
                        const cx = W / 2 + Math.cos(ang) * k, cy = H / 2 + Math.sin(ang) * k, s = qx ? 9 : 7;
                        const pt = (dx, dy) => [cx + dx * Math.cos(ang) - dy * Math.sin(ang), cy + dx * Math.sin(ang) + dy * Math.cos(ang)];
                        eg.lineStyle(2, 0x062b14, 0.9);
                        eg.beginFill(exitHex, 0.6 + 0.4 * a);
                        eg.drawPolygon([...pt(s, 0), ...pt(-s * 0.7, -s * 0.75), ...pt(-s * 0.3, 0), ...pt(-s * 0.7, s * 0.75)]);
                        eg.endFill(); eg.lineStyle(0);
                    }
                    continue;
                }
                if (SENSE && SENSE.minimapVisible && !SENSE.minimapVisible(ev)) continue;   // v1.5 นอกรัศมีสัมผัส / ผีที่มองไม่เห็น
                const col = eventColor(ev);
                if (!col) continue;
                const ex = (ev._realX + 0.5) * G, ey = (ev._realY + 0.5) * G;
                if (Math.abs(ex - px) > W || Math.abs(ey - py) > H) continue;
                const r = G * 0.6 * eventSize(ev);
                g.beginFill(0x000000, 0.45); g.drawCircle(ex, ey + 1, r + 1); g.endFill();
                g.beginFill(cssToHex(col), a); g.drawCircle(ex, ey, r); g.endFill();
            }
            // รวมเครื่องหมายชนิดเดียวกันที่อยู่ติดกัน (เช่น ประตู 2 ช่อง) เป็นอันเดียว
            const merged = [];
            for (const m of marks) {
                const o = merged.find(q => q[0] === m[0] && Math.abs(q[1] / q[3] - m[1]) <= G * 1.6 && Math.abs(q[2] / q[3] - m[2]) <= G * 1.6);
                if (o) { o[1] += m[1]; o[2] += m[2]; o[3]++; } else merged.push([m[0], m[1], m[2], 1]);
            }
            for (const [mk, sx, sy, n] of merged) drawMark(g, mk, sx / n, sy / n, a, this._blink);
            for (const [qk, qx, qy] of qmarks) {   // v1.6 เป้าหมายเควส (บนสุด) ; นอกกรอบ = ลูกศรทองที่ขอบ
                const rx = qx - px, ry = qy - py;
                if ((rx * rx) / ((W / 2 - 8) ** 2) + (ry * ry) / ((H / 2 - 8) ** 2) <= 1) { drawQuestMark(g, qk, qx, qy, a, this._blink); continue; }
                const ang = Math.atan2(ry, rx);
                const k = 1 / Math.sqrt((Math.cos(ang) ** 2) / ((W / 2 - 13) ** 2) + (Math.sin(ang) ** 2) / ((H / 2 - 13) ** 2));
                const cx = W / 2 + Math.cos(ang) * k, cy = H / 2 + Math.sin(ang) * k, s = 9;
                const pt = (dx, dy) => [cx + dx * Math.cos(ang) - dy * Math.sin(ang), cy + dx * Math.sin(ang) + dy * Math.cos(ang)];
                eg.lineStyle(2, 0x3a2400, 0.95); eg.beginFill(QUEST_COL, 0.65 + 0.35 * a);
                eg.drawPolygon([...pt(s, 0), ...pt(-s * 0.7, -s * 0.75), ...pt(-s * 0.3, 0), ...pt(-s * 0.7, s * 0.75)]);
                eg.endFill(); eg.lineStyle(0);
            }
            // ผู้เล่น
            const d = $gamePlayer.direction();
            if (d !== this._playerDir) {
                this._playerDir = d;
                const p = this._player; p.clear();
                const s = G * 1.3;
                const pts = { 2: [0, s, -s * 0.8, -s * 0.6, s * 0.8, -s * 0.6], 8: [0, -s, -s * 0.8, s * 0.6, s * 0.8, s * 0.6],
                              4: [-s, 0, s * 0.6, -s * 0.8, s * 0.6, s * 0.8], 6: [s, 0, -s * 0.6, -s * 0.8, -s * 0.6, s * 0.8] }[d] || [0, -s, -s, s, s, s];
                p.lineStyle(2, 0x2a1a00, 0.9); p.beginFill(cssToHex(PCOL), 1); p.drawPolygon(pts); p.endFill();
            }
        }
    }
    window.Sprite_LRMinimap = Sprite_LRMinimap;

    // วางใต้ชั้นหน้าต่าง (ข้อความ/เมนูอยู่บนมินิแมป)
    const _createAll = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        this._lrMinimap = new Sprite_LRMinimap();
        const idx = this.children.indexOf(this._windowLayer);
        if (idx >= 0) this.addChildAt(this._lrMinimap, idx); else this.addChild(this._lrMinimap);
        _createAll.call(this);
    };

    // วาดใหม่เมื่อเปลี่ยนแผนที่ระหว่างอยู่ในฉากเดิม
    const _setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _setup.call(this, mapId);
        const sc = SceneManager._scene;
        if (sc && sc._lrMinimap) sc._lrMinimap._mapId = -1;
    };
})();
