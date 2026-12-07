//=============================================================================
// LR_BattleUI.js  v1.3.9  (2026-10-18)
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [LR] v1.4.1 UI ฉากต่อสู้ "ลายไทยอีสานหรูแต่เรียบ" (การ์ดสถานะ/เมนูคำสั่ง/สกิล-ไอเทม/แถบเทิร์น/ป้ายศัตรู)
 * @author LightRuk
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_BattleSystemATB
 * @orderAfter LR_TpRing
 * @orderAfter LR_BattleCompact
 * @orderAfter LR_AltGauge
 *
 * @param Enabled
 * @text เปิดใช้
 * @type boolean
 * @default true
 *
 * @param TurnBar
 * @text แถบลำดับเทิร์น (บนจอ)
 * @type boolean
 * @default true
 *
 * @param EnemyPlates
 * @text ป้ายชื่อ + HP ศัตรู
 * @type boolean
 * @default true
 *
 * @param EnemyHpNumbers
 * @text แสดงตัวเลข HP ศัตรู
 * @type boolean
 * @default false
 *
 * @param PlateMode
 * @parent EnemyPlates
 * @text การแสดงป้ายศัตรู
 * @type select
 * @option เฉพาะตอน HP เปลี่ยน / เลือกเป้า
 * @value change
 * @option ตลอดเวลา
 * @value always
 * @default change
 *
 * @param PlateHold
 * @parent EnemyPlates
 * @text ค้างไว้หลัง HP เปลี่ยน (วินาที)
 * @type number
 * @decimals 1
 * @default 2.5
 *
 * @param PlateBoss
 * @parent EnemyPlates
 * @text บอสแสดงตลอด
 * @desc บอส = ศัตรูที่มี Note <Boss> หรือ <Boss Pitch: ...> หรืออยู่ในรายการ BossIds
 * @type boolean
 * @default true
 *
 * @param BossIds
 * @parent EnemyPlates
 * @text รหัสศัตรูที่นับเป็นบอส (เพิ่มเติม)
 * @desc คั่นด้วย , เช่น 6,33
 * @default
 *
 * @param PlateLowHp
 * @parent EnemyPlates
 * @text แสดงค้างเมื่อ HP ต่ำกว่า 30%
 * @type boolean
 * @default true
 *
 * @param CommandStyle
 * @text สไตล์เมนูคำสั่ง
 * @type select
 * @option แบบเฉียง + ภาพตัวละครใหญ่ (Persona)
 * @value slant
 * @option แผงลายไทยเหนือการ์ด
 * @value panel
 * @default slant
 *
 * @param EmblemOpacity
 * @text ความทึบวงกลมลายไทย (0-255)
 * @desc ค่ากลางของความทึบ (กระพริบ ±22) ; กลางวงและด้านล่างจะจางลงเองให้ตัวละครเด่น
 * @type number
 * @min 0
 * @max 255
 * @default 140
 *
 * @param BustBreath
 * @text การหายใจของบัสต์ภาพนิ่ง (%)
 * @desc ขยายสูง-ต่ำกี่ % (0 = ปิด) ยึดฐานล่างของภาพ
 * @type number
 * @decimals 1
 * @default 1.4
 *
 * @param Busts
 * @text ภาพตัวละครใหญ่ (img/pictures)
 * @desc รหัสนักแสดง=ไฟล์@คอลัมน์xแถว:ช่อง คั่นด้วย ; ใส่ /sN = ใช้เมื่อสวิตช์ N เปิด ; ภาพเคลื่อนไหว: @6x6*36/18 (36 เฟรม 18 fps) ; ไม่มีในรายการ = ใช้รูปหน้าขยาย
 * @default 1=Bust2D_Khankhak;1/s1=Bust2D_Khankhak_Human;11=Bust2D_Khankhak_Human;3=Bust2D_Kampang;4=Bust2D_Boonma;9=Bust2D_HerbDoctor;10=Bust2D_ShieldGuard
 *
 * @param Emblems
 * @text วงกลมลายไทยหลังภาพตัวละคร (img/pictures)
 * @desc รหัสนักแสดง=ไฟล์ คั่นด้วย ; (ภาพพื้นดำ ใช้โหมดบวกแสง) ไม่มีในรายการ = วงแดงเดิม
 * @default 1=Emblem_Khankhak;11=Emblem_Khankhak;3=Emblem_Kampang;4=Emblem_Boonma;9=Emblem_HerbDoctor;10=Emblem_ShieldGuard
 *
 * @param HideAggro
 * @text ซ่อนหลอด Aggro ในการ์ด
 * @type boolean
 * @default true
 *
 * @param Layout
 * @text รูปแบบหน้าจอ
 * @type select
 * @option classy (ปาร์ตี้ซ้ายบน + หลอดบอส + เป้าล็อก)
 * @value classy
 * @option cards (การ์ด 4 ใบด้านล่าง แบบ v1.2)
 * @value cards
 * @default classy
 *
 * @param ClassyPosition
 * @parent Layout
 * @text ตำแหน่งรายชื่อปาร์ตี้ (classy)
 * @type select
 * @option แถวแนวนอนด้านล่าง
 * @value bottom
 * @option แนวตั้งซ้ายบน
 * @value top
 * @default bottom
 *
 * @param HideRepeat
 * @text ซ่อนคำสั่ง "ทำซ้ำ" (LR_BattleQuick)
 * @type boolean
 * @default true
 *
 * @param HandCursor
 * @text เคอร์เซอร์นิ้วชี้ในฉากต่อสู้ (แทนลูกศร MenuCursor)
 * @type boolean
 * @default true
 *
 * @param CommandRows
 * @text จำนวนแถวเมนูคำสั่งที่เห็น
 * @type number
 * @min 3
 * @default 7
 *
 * @help
 * วาดทุกอย่างด้วยโค้ด ไม่ใช้รูป:
 *  - แผงสีเข้มโปร่งแสง ขอบทอง 2 ชั้น มุมลายกนก กลางขอบบนลายขิด
 *  - การ์ดสถานะ 4 ใบ: รูปหน้ากรอบแปดเหลี่ยม / หลอด HP-MP แบบปลอกทองหัวแหลม
 *    (ลายขิดเลื่อน, ประกายวิ่ง, แถบครีมไหลตามเมื่อโดนตี, HP < 30% กะพริบแดง)
 *    วง TP ทองที่มุมรูปหน้า / แถบ ATB ขอบล่าง / การ์ดคนที่ถึงตาเรืองทอง
 *  - เมนูคำสั่งลอยเหนือการ์ดคนที่ถึงตา
 *  - หน้าต่างสกิล/ไอเทม/คำอธิบายกลางจอ + ป้ายค่าใช้ MP/TP
 *  - แถบลำดับเทิร์น ATB ด้านบน + ป้ายชื่อ/Lv/HP เหนือศัตรู + ลูกศรเลือกเป้าหมาย
 * ใช้กับ VisuMZ BattleCore layout "default" เท่านั้น
 * ปิด: ตั้ง Enabled = false (กลับเป็นหน้าตาเดิมทั้งหมด)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BattleUI");
    const bool = (v, d) => v === undefined || v === "" ? d : String(v) === "true";
    const ON = bool(P.Enabled, true);
    if (!ON) return;
    const TURNBAR = bool(P.TurnBar, true);
    const PLATES = bool(P.EnemyPlates, true);
    const PLATE_NUM = bool(P.EnemyHpNumbers, false);
    const HIDE_AGGRO = bool(P.HideAggro, true);
    const PLATE_MODE = String(P.PlateMode || "change");
    const PLATE_HOLD = Math.round(60 * (P.PlateHold === undefined || P.PlateHold === "" ? 2.5 : Number(P.PlateHold)));
    const PLATE_BOSS = bool(P.PlateBoss, true);
    const PLATE_LOW = bool(P.PlateLowHp, true);
    const BOSS_IDS = String(P.BossIds || "").split(",").map(Number).filter(n => n > 0);
    const isBoss = e => {
        const d = e && e.enemy && e.enemy();
        return !!d && (BOSS_IDS.includes(d.id) || /<Boss(?:\s*>|\s+Pitch\s*:)/i.test(d.note || ""));
    };
    const CMD_ROWS = Math.max(3, Number(P.CommandRows || 7));
    const CLASSY = String(P.Layout || "classy") === "classy";
    const CL_BOTTOM = CLASSY && String(P.ClassyPosition || "bottom") !== "top";   // v1.3.2

    //=========================================================================
    // สีและเครื่องมือวาด
    //=========================================================================
    const C = {
        gold: "#deba66", goldL: "#f7e2a0", goldD: "#806028", ink: "#0e0a07",
        text: "#f6ecd4", dim: "#968c7d",
        hp: ["#640e0e", "#c4281e", "#ee6830", "#ffa858"],
        hpLow: ["#460606", "#aa1414", "#e83c2c", "#ffa078"],
        mp: ["#0a2254", "#1c5cb0", "#3ca0dc", "#96e2f6"],
        mpLab: "#8cc8e6", hpLab: "#e8be78"
    };
    const rgba = (hex, a) => {
        const n = parseInt(hex.slice(1), 16);
        return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
    };
    const rrect = (ctx, x, y, w, h, r) => {
        r = Math.max(0, Math.min(r, w / 2, h / 2));
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    };
    const diamondPath = (ctx, cx, cy, r) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy);
        ctx.closePath();
    };
    const font = (px, num) => px + "px " + (num ? $gameSystem.numberFontFace() + "," : "") + $gameSystem.mainFontFace();

    const LRUI = {};
    window.LR_BattleUI = LRUI;

    // ลายกนกขดเล็กที่มุม
    LRUI.kanok = (ctx, x, y, sx, sy, col) => {
        ctx.save();
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y + sy * 14); ctx.lineTo(x, y); ctx.lineTo(x + sx * 14, y); ctx.stroke();
        const cx = x + sx * 14, cy = y + sy * 3.2;
        ctx.lineWidth = 1.3; ctx.beginPath();
        for (let i = 0; i <= 25; i++) {
            const t = i / 25 * Math.PI * 1.6, r = 3.2 * (1 - i / 32);
            const px = cx + sx * r * Math.sin(t), py = cy - sy * r * Math.cos(t);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        const fx = x + sx * 3, fy = y + sy * 16;
        ctx.globalAlpha = 0.86; ctx.beginPath();
        ctx.moveTo(fx - sx * 3, fy - sy * 2); ctx.lineTo(fx + sx * 1.5, fy - sy * 1); ctx.lineTo(fx - sx * 2, fy + sy * 5);
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1; ctx.fillStyle = C.goldL;
        ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    };
    // แถบลายขิด (ข้าวหลามตัดต่อกัน) วางทับเส้นขอบบน
    LRUI.laikhit = (ctx, cx, y, w, col) => {
        let n = Math.max(3, Math.floor(w / 13)); if (n % 2 === 0) n++;
        const step = w / n, x0 = cx - w / 2;
        ctx.save();
        ctx.fillStyle = C.ink; ctx.fillRect(x0 - 4, y - 1.5, w + 8, 3);
        for (let i = 0; i < n; i++) {
            const mx = x0 + step * (i + 0.5), r = i === (n >> 1) ? 4.6 : 3.2;
            diamondPath(ctx, mx, y, r);
            ctx.fillStyle = "#140e09"; ctx.fill();
            ctx.lineWidth = 1.1; ctx.strokeStyle = col; ctx.stroke();
            ctx.fillStyle = C.goldL; ctx.beginPath(); ctx.arc(mx, y, 0.9, 0, Math.PI * 2); ctx.fill();
            if (i < n - 1) {
                ctx.strokeStyle = rgba(C.gold, 0.8); ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(mx + r + 1, y); ctx.lineTo(mx + step - r - 1, y); ctx.stroke();
            }
        }
        ctx.restore();
    };
    // แผงหลัก
    LRUI.panel = (ctx, x, y, w, h, o = {}) => {
        const a = o.alpha === undefined ? 0.8 : o.alpha;
        const col = o.active ? C.goldL : C.gold;
        ctx.save();
        const g = ctx.createLinearGradient(0, y, 0, y + h);
        g.addColorStop(0, "rgba(32,22,15," + (a - 0.08) + ")");
        g.addColorStop(1, "rgba(11,7,5," + Math.min(1, a + 0.1) + ")");
        rrect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6); ctx.fillStyle = g; ctx.fill();
        // แสงอุ่นจาง ๆ ด้านบน
        const g2 = ctx.createLinearGradient(0, y, 0, y + Math.min(40, h * 0.5));
        g2.addColorStop(0, "rgba(255,214,140,0.07)"); g2.addColorStop(1, "rgba(255,214,140,0)");
        ctx.fillStyle = g2; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = o.active ? C.goldL : rgba(C.gold, 0.8); ctx.stroke();
        rrect(ctx, x + 3.5, y + 3.5, w - 7, h - 7, 4);
        ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.goldD, 0.45); ctx.stroke();
        ctx.restore();
        if (o.ornate !== false) {
            LRUI.kanok(ctx, x + 5, y + 5, 1, 1, col); LRUI.kanok(ctx, x + w - 5, y + 5, -1, 1, col);
            LRUI.kanok(ctx, x + 5, y + h - 5, 1, -1, col); LRUI.kanok(ctx, x + w - 5, y + h - 5, -1, -1, col);
            if (o.band !== false) LRUI.laikhit(ctx, x + w / 2, y + 0.5, Math.min(w * 0.42, 150), col);
        }
    };
    // ลายขิดสำหรับเติมในหลอด (สร้างครั้งเดียว)
    let _khitPat = null;
    LRUI.khitCanvas = () => {
        if (_khitPat) return _khitPat;
        const c = document.createElement("canvas"); c.width = 12; c.height = 12;
        const x = c.getContext("2d"); x.strokeStyle = "rgba(255,240,200,0.16)"; x.lineWidth = 1;
        diamondPath(x, 6, 6, 4.2); x.stroke();
        x.fillStyle = "rgba(255,240,200,0.12)"; x.fillRect(5.5, 5.5, 1, 1);
        return (_khitPat = c);
    };
    // หลอดแบบ A: ปลอกทองหัวแหลม
    //   o: {rate, lag, stops, t(เฟรม), sweep(0..1 หรือ -1), pulse(0..1), label, labelCol}
    LRUI.barA = (ctx, x, y, w, h, o) => {
        const tip = h * 0.75, e = 2.2;
        const inner = () => {
            ctx.beginPath();
            ctx.moveTo(x + tip, y); ctx.lineTo(x + w - tip, y); ctx.lineTo(x + w, y + h / 2);
            ctx.lineTo(x + w - tip, y + h); ctx.lineTo(x + tip, y + h); ctx.lineTo(x, y + h / 2); ctx.closePath();
        };
        ctx.save();
        // ปลอกนอก
        ctx.beginPath();
        ctx.moveTo(x + tip, y - e); ctx.lineTo(x + w - tip, y - e); ctx.lineTo(x + w + e * 1.6, y + h / 2);
        ctx.lineTo(x + w - tip, y + h + e); ctx.lineTo(x + tip, y + h + e); ctx.lineTo(x - e * 1.6, y + h / 2); ctx.closePath();
        ctx.fillStyle = "rgba(20,13,8,0.92)"; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = C.gold; ctx.stroke();
        inner(); ctx.fillStyle = "rgba(0,0,0,0.8)"; ctx.fill();
        inner(); ctx.clip();
        const rate = Math.max(0, Math.min(1, o.rate || 0));
        const lag = Math.max(rate, Math.min(1, o.lag || 0));
        if (lag > rate + 0.002) { ctx.fillStyle = "rgba(255,236,200,0.72)"; ctx.fillRect(x, y, w * lag, h); }
        if (rate > 0) {
            const fw = Math.max(h, w * rate), st = o.stops;
            const g = ctx.createLinearGradient(x, 0, x + fw, 0);
            st.forEach((c, i) => g.addColorStop(i / (st.length - 1), c));
            ctx.fillStyle = g; ctx.fillRect(x, y, w * rate, h);
            // ลายขิดเลื่อน
            const pat = ctx.createPattern(LRUI.khitCanvas(), "repeat");
            ctx.save(); ctx.translate(((o.t || 0) * 0.15) % 12, 0);
            ctx.fillStyle = pat; ctx.fillRect(x - 12, y, w * rate + 12, h); ctx.restore();
            // เงาแก้ว
            const gv = ctx.createLinearGradient(0, y, 0, y + h);
            gv.addColorStop(0, "rgba(255,255,255,0.34)"); gv.addColorStop(0.45, "rgba(255,255,255,0)");
            gv.addColorStop(1, "rgba(0,0,0,0.38)");
            ctx.fillStyle = gv; ctx.fillRect(x, y, w * rate, h);
            if (o.pulse > 0) { ctx.fillStyle = "rgba(255,70,50," + (0.35 * o.pulse) + ")"; ctx.fillRect(x, y, w * rate, h); }
            if (o.sweep >= 0) {
                const sx = x - 16 + (w * rate + 32) * o.sweep;
                const gs = ctx.createLinearGradient(sx - 10, 0, sx + 10, 0);
                gs.addColorStop(0, "rgba(255,250,230,0)"); gs.addColorStop(0.5, "rgba(255,250,230,0.6)"); gs.addColorStop(1, "rgba(255,250,230,0)");
                ctx.fillStyle = gs; ctx.fillRect(Math.max(x, sx - 10), y, Math.min(20, x + w * rate - (sx - 10)), h);
            }
            if (rate < 0.995) {
                ctx.strokeStyle = "rgba(255,250,230,0.9)"; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.moveTo(x + w * rate, y + 1); ctx.lineTo(x + w * rate, y + h - 1); ctx.stroke();
            }
        }
        ctx.restore();
        // ขีดทุก 25%
        ctx.save(); ctx.strokeStyle = "rgba(10,6,4,0.65)"; ctx.lineWidth = 1;
        for (const q of [0.25, 0.5, 0.75]) { const tx = Math.round(x + w * q) + 0.5; ctx.beginPath(); ctx.moveTo(tx, y + h - 3); ctx.lineTo(tx, y + h); ctx.stroke(); }
        ctx.restore();
        // ป้ายเพชร HP/MP
        if (o.label) {
            const cx = x - 12, cy = y + h / 2, r = 11;
            ctx.save();
            diamondPath(ctx, cx, cy, r); ctx.fillStyle = "#18100a"; ctx.fill();
            ctx.lineWidth = 1.2; ctx.strokeStyle = C.goldL; ctx.stroke();
            diamondPath(ctx, cx, cy, r - 3); ctx.fillStyle = o.stops[2]; ctx.fill();
            ctx.font = font(9); ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.lineWidth = 2.6; ctx.strokeStyle = "rgba(30,15,5,0.9)"; ctx.strokeText(o.label, cx, cy + 0.5);
            ctx.fillStyle = "#fffff5"; ctx.fillText(o.label, cx, cy + 0.5);
            ctx.restore();
        }
    };
    LRUI.text = (ctx, s, x, y, o = {}) => {
        ctx.save();
        ctx.font = font(o.size || 16, o.num); ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "middle";
        if (o.stroke !== 0) { ctx.lineJoin = "round"; ctx.lineWidth = o.stroke || 3.5; ctx.strokeStyle = o.sc || "rgba(10,6,4,0.9)"; ctx.strokeText(s, x, y); }
        ctx.fillStyle = o.color || C.text; ctx.fillText(s, x, y);
        ctx.restore();
    };
    const touch = bmp => { if (bmp && bmp._baseTexture) bmp._baseTexture.update(); };

    //=========================================================================
    // เงื่อนไข
    //=========================================================================
    const inScene = () => SceneManager._scene instanceof Scene_Battle;
    const layoutOk = w => !w.battleLayoutStyle || w.battleLayoutStyle() === "default";
    const isStatus = w => w instanceof Window_BattleStatus && !(w instanceof Window_BattleActor) && layoutOk(w);
    const isActorSel = w => w instanceof Window_BattleActor && layoutOk(w);

    //=========================================================================
    // ตำแหน่งหน้าต่าง
    //=========================================================================
    const SW = () => Graphics.boxWidth, SH = () => Graphics.boxHeight;
    const STATUS_H = 120, MARGIN = 8;
    const sceneOk = s => !s.battleLayoutStyle || s.battleLayoutStyle() === "default";
    const CL_ROW = 52;
    const CL_COLW = 272;
    const statusRect = () => CL_BOTTOM
        ? (() => { const n = Math.max(1, $gameParty.battleMembers().length || $gameParty.maxBattleMembers()); const w = n * CL_COLW + 12, h = CL_ROW + 12;
                   return new Rectangle(Math.round((SW() - w) / 2), SH() - h - 4, w, h); })()
        : CLASSY
        ? new Rectangle(4, 4, 300, Math.max(4, $gameParty.maxBattleMembers()) * CL_ROW + 12)
        : new Rectangle(MARGIN, SH() - STATUS_H - 2, SW() - MARGIN * 2, STATUS_H);
    const midX = () => Math.round(SW() * 0.136), midW = () => SW() - midX() * 2;

    const wrapRect = (name, fn) => {
        const _f = Scene_Battle.prototype[name];
        Scene_Battle.prototype[name] = function() {
            return sceneOk(this) ? fn.call(this, _f) : _f.call(this);
        };
    };
    wrapRect("statusWindowRect", () => statusRect());
    wrapRect("actorWindowRect", () => statusRect());
    wrapRect("helpWindowRect", function() { return new Rectangle(midX(), 62, midW(), this.calcWindowHeight ? this.calcWindowHeight(2, false) : 96); });
    const listRect = function() {
        const y = 62 + (this.calcWindowHeight ? this.calcWindowHeight(2, false) : 96) + 6;
        const h = Math.min(statusRect().y - 34 - y, 4 * 44 + 2 * 8 + 4);
        return new Rectangle(midX(), y, midW(), h);
    };
    wrapRect("skillWindowRect", listRect);
    wrapRect("itemWindowRect", listRect);
    wrapRect("actorCommandWindowRect", function() { return new Rectangle(MARGIN, statusRect().y - 260, 236, 250); });
    wrapRect("partyCommandWindowRect", function() { return new Rectangle(MARGIN, statusRect().y - 140, 236, 130); });
    wrapRect("logWindowRect", function(_f) { const r = _f.call(this); r.y += 52; return r; });

    // หน้าต่างสถานะไม่ต้องเลื่อนไปมา (VisuMZ default เลื่อนตามเมนูคำสั่ง)
    const _uswp = Scene_Battle.prototype.updateStatusWindowPosition;
    Scene_Battle.prototype.updateStatusWindowPosition = function() {
        if (sceneOk(this) && this._statusWindow) {
            const r = statusRect();
            this._statusWindow.x = r.x; this._statusWindow.y = r.y;
            return;
        }
        if (_uswp) _uswp.call(this);
    };

    // วางเมนูคำสั่งเหนือการ์ดคนที่ถึงตา
    Scene_Battle.prototype.lrPlaceCommand = function(win, index) {
        const sw = this._statusWindow;
        if (!sw) return;
        const rows = Math.max(1, Math.min(CMD_ROWS, win.maxItems()));
        const h = win.fittingHeight(rows);
        const r = sw.itemRect(Math.max(0, index));
        let x = sw.x + sw.padding + r.x;
        x = Math.max(MARGIN, Math.min(SW() - win.width - MARGIN, x));
        const y = sw.y - h - 6;
        if (win.height !== h) { win.move(x, y, win.width, h); win.createContents(); win.refresh(); }
        else { win.x = x; win.y = y; }
        if (win._lrPanel) win.lrSyncPanel(true);
    };
    const _sacs = Scene_Battle.prototype.startActorCommandSelection;
    Scene_Battle.prototype.startActorCommandSelection = function() {
        _sacs.call(this);
        if (sceneOk(this) && BattleManager.actor()) this.lrPlaceCommand(this._actorCommandWindow, BattleManager.actor().index());
    };
    const _spcs = Scene_Battle.prototype.startPartyCommandSelection;
    Scene_Battle.prototype.startPartyCommandSelection = function() {
        _spcs.call(this);
        if (sceneOk(this)) this.lrPlaceCommand(this._partyCommandWindow, 0);
    };

    //=========================================================================
    // กรอบหน้าต่าง: ซ่อน windowskin แล้ววาดแผงเอง (ย่อ/ขยายตาม openness)
    //=========================================================================
    const CHROME = [Window_BattleStatus, Window_ActorCommand, Window_PartyCommand, Window_BattleSkill, Window_BattleItem, Window_Help];
    const wantsChrome = w => {
        if (!inScene() || w._lrChromeOff) return false;
        if (w instanceof Window_BattleActor) return false; // ใช้การ์ดของหน้าต่างสถานะ
        if (w instanceof Window_Help) return w._lrBattleHelp;
        return CHROME.some(K => w instanceof K) && layoutOk(w);
    };
    Window_Base.prototype.lrSyncPanel = function(force) {
        if (!this._lrPanel) return;
        const w = this.width, h = this.height;
        if (!force && this._lrPanelW === w && this._lrPanelH === h) return;
        this._lrPanelW = w; this._lrPanelH = h;
        const sp = this._lrPanel;
        if (!sp.bitmap || sp.bitmap.width !== w || sp.bitmap.height !== h) sp.bitmap = new Bitmap(Math.max(1, w), Math.max(1, h));
        else sp.bitmap.clear();
        if (this.lrDrawPanel) this.lrDrawPanel(sp.bitmap.context, w, h);
        else LRUI.panel(sp.bitmap.context, 0, 0, w, h, { alpha: 0.84 });
        touch(sp.bitmap);
    };
    Window_Base.prototype.lrSetupChrome = function() {
        if (this._lrPanel || !wantsChrome(this)) return;
        this.frameVisible = false;
        this.backOpacity = 0;
        this._lrPanel = new Sprite();
        this._container.addChild(this._lrPanel);
        this._lrCursor = (this instanceof Window_BattleStatus) ? "card" : "row";
        this.lrSyncPanel(true);
        if (this._windowskin) this._refreshCursor();
    };
    // ช่วง Scene_Battle สร้างหน้าต่าง: ตั้งธง Help ของฉากต่อสู้
    const _chw = Scene_Battle.prototype.createHelpWindow;
    Scene_Battle.prototype.createHelpWindow = function() {
        _chw.call(this);
        if (sceneOk(this) && this._helpWindow) { this._helpWindow._lrBattleHelp = true; this._helpWindow.lrSetupChrome(); }
    };
    const _cwl = Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function() {
        _cwl.call(this);
        if (!sceneOk(this)) return;
        for (const w of [this._statusWindow, this._actorCommandWindow, this._partyCommandWindow, this._skillWindow, this._itemWindow, this._helpWindow]) {
            if (w) w.lrSetupChrome();
        }
        if (this._statusWindow) this._statusWindow.refresh();
        if (this._actorWindow) { this._actorWindow.frameVisible = false; this._actorWindow.backOpacity = 0; this._actorWindow._lrCursor = "card"; this._actorWindow.refresh(); }
    };
    const _wbUpd = Window_Base.prototype.update;
    Window_Base.prototype.update = function() {
        _wbUpd.call(this);
        if (this._lrPanel) this.lrSyncPanel(false);
    };
    // ให้ windowskin โหลดเสร็จก่อนค่อยตั้ง cursor ของเรา (ไม่งั้นโดนทับ)
    const _wsOnLoad = Window.prototype._onWindowskinLoad;
    Window.prototype._onWindowskinLoad = function() {
        _wsOnLoad.call(this);
        if (this._lrCursor) this._refreshCursor();
    };

    //---------------------------------------------------------------- เคอร์เซอร์
    const _refCur = Window.prototype._refreshCursor;
    Window.prototype._refreshCursor = function() {
        if (!this._lrCursor) return _refCur.call(this);
        const r = this._cursorRect, sp = this._cursorSprite;
        for (const ch of sp.children) ch.bitmap = null;
        const w = Math.round(r.width), h = Math.round(r.height);
        const key = this._lrCursor + ":" + w + "x" + h;
        if (w <= 0 || h <= 0) { sp.bitmap = null; sp._lrKey = ""; sp.setFrame(0, 0, 0, 0); return; }
        if (sp._lrKey !== key || !sp.bitmap) {
            sp._lrKey = key;
            const m = this._lrCursor === "card" ? 8 : 2;
            const bmp = new Bitmap(w + m * 2, h + m * 2), ctx = bmp.context;
            if (this._lrCursor === "card") {
                ctx.save();
                ctx.shadowColor = "rgba(255,214,120,1)"; ctx.shadowBlur = 12;
                rrect(ctx, m + 1, m + 1, w - 2, h - 2, 7); ctx.lineWidth = 2.6; ctx.strokeStyle = C.goldL; ctx.stroke(); ctx.stroke();
                ctx.restore();
                rrect(ctx, m + 1, m + 1, w - 2, h - 2, 7); ctx.lineWidth = 1.4; ctx.strokeStyle = "#fff6d8"; ctx.stroke();
                const g = ctx.createLinearGradient(0, m, 0, m + h);
                g.addColorStop(0, "rgba(255,220,140,0.24)"); g.addColorStop(0.55, "rgba(255,220,140,0.03)"); g.addColorStop(1, "rgba(255,220,140,0.10)");
                rrect(ctx, m + 1, m + 1, w - 2, h - 2, 7); ctx.fillStyle = g; ctx.fill();
            } else {
                const g = ctx.createLinearGradient(m, 0, m + w, 0);
                g.addColorStop(0, "rgba(232,190,96,0.92)"); g.addColorStop(0.55, "rgba(226,184,92,0.42)"); g.addColorStop(1, "rgba(226,184,92,0.05)");
                rrect(ctx, m, m, w, h, 5); ctx.fillStyle = g; ctx.fill();
                const gl = ctx.createLinearGradient(m, 0, m + w, 0);
                gl.addColorStop(0, rgba(C.goldL, 1)); gl.addColorStop(1, rgba(C.goldL, 0.15));
                rrect(ctx, m + 0.5, m + 0.5, w - 1, h - 1, 5); ctx.lineWidth = 1; ctx.strokeStyle = gl; ctx.stroke();
                diamondPath(ctx, m + 11, m + h / 2, 5); ctx.fillStyle = C.goldL; ctx.fill();
                ctx.lineWidth = 1; ctx.strokeStyle = "#462e10"; ctx.stroke();
            }
            touch(bmp);
            sp.bitmap = bmp; sp._lrM = m;
        }
        sp.setFrame(0, 0, sp.bitmap.width, sp.bitmap.height);
        sp.move(r.x - sp._lrM, r.y - sp._lrM);
    };
    const _updCur = Window.prototype._updateCursor;
    Window.prototype._updateCursor = function() {
        _updCur.call(this);
        if (this._lrCursor && this._cursorSprite._lrM !== undefined) {
            this._cursorSprite.x = this._cursorRect.x - this._cursorSprite._lrM;
            this._cursorSprite.y = this._cursorRect.y - this._cursorSprite._lrM;
            if (this._lrCursor === "card") this._cursorSprite.alpha = (this.contentsOpacity / 255) * (0.72 + 0.28 * Math.sin(this._animationCount * 0.09));
            else if (this.active) this._cursorSprite.alpha = (this.contentsOpacity / 255) * (0.82 + 0.18 * Math.sin(this._animationCount * 0.12));
        }
    };

    //=========================================================================
    // การ์ดสถานะ
    //=========================================================================
    const FACE = 76;
    const cardLayout = (w, index) => {
        const r = w.itemRect(index);
        if (CLASSY) {
            const fs = 40, fx = r.x + 2, fy = r.y + Math.floor((r.height - fs) / 2), tx = fx + fs + 8;
            return { r, fx, fy, fs, tx, tw: r.x + r.width - tx - 4 };
        }
        const fs = Math.min(FACE, r.height - 16);
        const fx = r.x + 9, fy = r.y + Math.floor((r.height - fs) / 2);
        const tx = fx + fs + 12;
        return { r, fx, fy, fs, tx, tw: r.x + r.width - tx - 9 };
    };
    // จำนวนคอลัมน์ = 4 เสมอ (การ์ดขนาดเท่ากัน)
    const _maxCols = Window_BattleStatus.prototype.maxCols;
    Window_BattleStatus.prototype.maxCols = function() {
        return (isStatus(this) || isActorSel(this)) && inScene() ? (CL_BOTTOM ? Math.max(1, $gameParty.battleMembers().length) : CLASSY ? 1 : Math.max(4, $gameParty.maxBattleMembers())) : _maxCols.call(this);
    };
    const _itemH = Window_BattleStatus.prototype.itemHeight;
    Window_BattleStatus.prototype.itemHeight = function() {
        return (isStatus(this) || isActorSel(this)) && inScene() ? (CLASSY ? CL_ROW : this.innerHeight) : _itemH.call(this);
    };
    const _upPad = Window_BattleStatus.prototype.updatePadding;
    Window_BattleStatus.prototype.updatePadding = function() {
        if ((isStatus(this) || isActorSel(this)) && inScene()) { this.padding = CLASSY ? 6 : 8; return; }
        _upPad.call(this);
    };
    // พื้นการ์ด
    const _dib = Window_BattleStatus.prototype.drawItemBackground;
    Window_BattleStatus.prototype.drawItemBackground = function(index) {
        if (!inScene() || !(isStatus(this) || isActorSel(this))) return _dib.call(this, index);
        if (isActorSel(this)) return;
        const r = this.itemRect(index), ctx = this.contentsBack.context;
        if (CL_BOTTOM) {
            if (index < this.maxItems() - 1) {
                const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.height);
                g.addColorStop(0, rgba(C.goldD, 0)); g.addColorStop(0.5, rgba(C.goldD, 0.7)); g.addColorStop(1, rgba(C.goldD, 0));
                ctx.fillStyle = g; ctx.fillRect(r.x + r.width - 1, r.y + 4, 1, r.height - 8);
            }
            touch(this.contentsBack); return;
        }
        if (CLASSY) {
            if (index < this.maxItems() - 1) {
                const g = ctx.createLinearGradient(r.x, 0, r.x + r.width, 0);
                g.addColorStop(0, rgba(C.goldD, 0.55)); g.addColorStop(1, rgba(C.goldD, 0));
                ctx.fillStyle = g; ctx.fillRect(r.x + 4, r.y + r.height - 1, r.width - 8, 1);
            }
            touch(this.contentsBack); return;
        }
        LRUI.panel(ctx, r.x, r.y, r.width, r.height, { alpha: 0.82 });
        touch(this.contentsBack);
    };
    // หน้าต่างเลือกเพื่อน: ไม่วาดซ้ำ ใช้แค่กรอบเคอร์เซอร์ทับการ์ด
    const _dItem = Window_BattleStatus.prototype.drawItem;
    Window_BattleStatus.prototype.drawItem = function(index) {
        if (inScene() && isActorSel(this)) return;
        _dItem.call(this, index);
    };
    // รูปหน้ากรอบแปดเหลี่ยม
    const _faceRect = Window_BattleStatus.prototype.faceRect;
    Window_BattleStatus.prototype.faceRect = function(index) {
        if (!inScene() || !isStatus(this)) return _faceRect.call(this, index);
        const L = cardLayout(this, index);
        return new Rectangle(L.fx, L.fy, L.fs, L.fs);
    };
    const octo = (ctx, x, y, s) => {
        const k = s * 0.18;
        ctx.beginPath();
        ctx.moveTo(x + k, y); ctx.lineTo(x + s - k, y); ctx.lineTo(x + s, y + k); ctx.lineTo(x + s, y + s - k);
        ctx.lineTo(x + s - k, y + s); ctx.lineTo(x + k, y + s); ctx.lineTo(x, y + s - k); ctx.lineTo(x, y + k); ctx.closePath();
    };
    const hexo = (ctx, x, y, s) => {
        const k = s * 0.24;
        ctx.beginPath();
        ctx.moveTo(x + k, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + s - k); ctx.lineTo(x + s - k, y + s);
        ctx.lineTo(x, y + s); ctx.lineTo(x, y + k); ctx.closePath();
    };
    const _drawFace = Window_BattleStatus.prototype.drawFace;
    Window_BattleStatus.prototype.drawFace = function(faceName, faceIndex, x, y, width, height) {
        if (!inScene() || !isStatus(this)) return _drawFace.apply(this, arguments);
        const bitmap = ImageManager.loadFace(faceName);
        if (!bitmap.isReady()) { bitmap.addLoadListener(() => this.refresh()); return; }
        const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
        const sx = (faceIndex % 4) * pw, sy = Math.floor(faceIndex / 4) * ph;
        const s = Math.min(width, height), ctx = this.contents.context;
        ctx.save();
        const shp = CLASSY ? hexo : octo;
        shp(ctx, x, y, s); ctx.fillStyle = "#281c12"; ctx.fill();
        shp(ctx, x, y, s); ctx.clip();
        const g = ctx.createRadialGradient(x + s / 2, y + s * 0.4, 2, x + s / 2, y + s / 2, s * 0.75);
        g.addColorStop(0, "rgba(120,86,40,0.55)"); g.addColorStop(1, "rgba(20,12,6,0.2)");
        ctx.fillStyle = g; ctx.fillRect(x, y, s, s);
        ctx.drawImage(bitmap.canvas || bitmap._canvas || bitmap._image, sx, sy, pw, ph, x, y, s, s);
        ctx.restore();
        ctx.save();
        shp(ctx, x + 0.5, y + 0.5, s - 1); ctx.lineWidth = 1.5; ctx.strokeStyle = C.gold; ctx.stroke();
        if (!CLASSY) { octo(ctx, x + 3, y + 3, s - 6); ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.goldD, 0.5); ctx.stroke(); }
        ctx.restore();
        touch(this.contents);
    };

    // ตั้งธงให้ sprite ที่ถูกสร้างระหว่างวาดการ์ด
    let MK = null;
    const _dis = Window_BattleStatus.prototype.drawItemStatus;
    Window_BattleStatus.prototype.drawItemStatus = function(index) {
        if (!inScene() || !isStatus(this)) return _dis.call(this, index);
        const L = cardLayout(this, index);
        MK = { w: L.tw, c: CLASSY };
        try { _dis.call(this, index); } finally { MK = null; }
        const actor = this.actor(index);
        if (!actor) return;
        const pre = "actor%1-".format(actor.actorId());
        // ATB ของเราเอง
        const atb = this.createInnerSprite(pre + "lrAtb", Sprite_LRAtb);
        atb.setup(actor, L.tw); atb.show();
        for (const [key, sp] of Object.entries(this._additionalSprites)) {
            if (!key.startsWith(pre) || !sp) continue;
            const k = key.slice(pre.length);
            if (CLASSY) {
                if (k === "name") { sp.x = L.tx - 2; sp.y = L.r.y - 1; continue; }
                if (k === "gauge-hp") { sp.x = L.tx; sp.y = L.r.y + 18; continue; }
                if (k === "gauge-mp") { sp.x = L.tx; sp.y = L.r.y + 29; continue; }
                if (k === "lrTpRing") { sp.scale.set(0.62, 0.62); sp.x = L.fx + L.fs - 18; sp.y = L.fy + L.fs - 18; continue; }
                if (k === "lrAtb") { sp.x = L.tx; sp.y = L.r.y + L.r.height - 11; continue; }
                if (k === "stateIcon") { sp.scale.set(0.62, 0.62); sp.x = L.tx + L.tw - (CL_BOTTOM ? 120 : 112); sp.y = L.r.y + 9; continue; }   // v1.3.5 ไม่บังหน้า
                if (k === "breakShieldIcon") { sp.scale.set(0.6, 0.6); sp.x = L.tx + L.tw - (CL_BOTTOM ? 100 : 92); sp.y = L.r.y + 9; continue; }
            }
            if (k === "name") { sp.x = L.tx - 2; sp.y = L.r.y + 3; }
            else if (k === "gauge-hp") { sp.x = L.tx; sp.y = L.r.y + 31; }
            else if (k === "gauge-mp") { sp.x = L.tx; sp.y = L.r.y + 55; }
            else if (k === "gauge-tp") { sp.visible = false; }
            else if (k.startsWith("gauge-") && sp._statusType === "aggro") { if (HIDE_AGGRO) sp.visible = false; }
            else if (k === "lrTpRing") { sp.x = L.fx + L.fs - 30; sp.y = L.fy + L.fs - 30; }
            else if (k === "lrAtb") { sp.x = L.tx; sp.y = L.r.y + L.r.height - 17; }
            else if (k === "boostPoints") {
                sp.visible = false;
                const gem = this.createInnerSprite(pre + "lrBoost", Sprite_LRBoost);
                gem.setup(actor, sp.children.length || 5); gem.show();
                gem.x = L.r.x + L.r.width - (CLASSY ? 4 : 9) - gem.bitmap.width; gem.y = L.r.y + (CLASSY ? 3 : 9);
            }
            else if (k === "stateIcon") { sp.x = L.fx + L.fs - 14; sp.y = L.fy + 14; }
            else if (k === "breakShieldIcon") { sp.x = L.fx + 12; sp.y = L.fy + 12; sp.scale.set(0.8, 0.8); }
        }
    };

    //---------------------------------------------------------------- หลอด HP/MP
    const _sgInit = Sprite_Gauge.prototype.initialize;
    Sprite_Gauge.prototype.initialize = function() {
        this._lrMk = MK ? MK.w : 0; this._lrC = !!(MK && MK.c);
        _sgInit.apply(this, arguments);
    };
    const isLrBar = sp => sp._lrMk > 0 && (sp._statusType === "hp" || sp._statusType === "mp") && !(window.Sprite_LRTpRing && sp instanceof window.Sprite_LRTpRing);
    const _sgBw = Sprite_Gauge.prototype.bitmapWidth;
    Sprite_Gauge.prototype.bitmapWidth = function() {
        return this._lrMk > 0 && !(window.Sprite_LRTpRing && this instanceof window.Sprite_LRTpRing) ? this._lrMk : _sgBw.call(this);
    };
    const _sgBh = Sprite_Gauge.prototype.bitmapHeight;
    Sprite_Gauge.prototype.bitmapHeight = function() {
        return this._lrMk > 0 && !(window.Sprite_LRTpRing && this instanceof window.Sprite_LRTpRing) ? (this._lrC ? 13 : 24) : _sgBh.call(this);
    };
    const _sgSetup = Sprite_Gauge.prototype.setup;
    Sprite_Gauge.prototype.setup = function(battler, type) {
        const changed = this._battler !== battler || this._statusType !== type;
        _sgSetup.call(this, battler, type);
        if (this._lrMk > 0) {
            const need = this.bitmapWidth();
            if (this.bitmap && this.bitmap.width !== need) { this.bitmap.destroy && this.bitmap.destroy(); this.createBitmap(); }
            if (changed) { this._lrLag = NaN; this._lrDelay = 0; }
            if (isLrBar(this)) this.redraw();
        }
    };
    const _sgUpdate = Sprite_Gauge.prototype.update;
    Sprite_Gauge.prototype.update = function() {
        _sgUpdate.call(this);
        if (!isLrBar(this) || !this._battler) return;
        this._lrT = (this._lrT || 0) + 1;
        const v = this._value, mx = this._maxValue || 1;
        let dirty = false;
        if (isNaN(this._lrLag) || this._lrLag < v) { this._lrLag = v; this._lrDelay = 0; dirty = true; }
        else if (this._lrLag > v + 0.01) {
            if (this._lrDelay < 26) this._lrDelay++;
            else { this._lrLag = Math.max(v, this._lrLag - Math.max(mx * 0.008, (this._lrLag - v) * 0.08)); dirty = true; }
        } else this._lrDelay = 0;
        // ประกายวิ่งทุก ~4 วินาที (สุ่มเฟรมเริ่มไม่ให้พร้อมกัน)
        if (this._lrSeed === undefined) this._lrSeed = Math.floor(Math.random() * 240);
        const cyc = (this._lrT + this._lrSeed) % 260;
        this._lrSweep = cyc < 36 ? cyc / 36 : -1;
        const low = this._statusType === "hp" && mx > 0 && v / mx <= 0.3 && v > 0;
        this._lrPulse = low ? 0.5 + 0.5 * Math.sin(this._lrT * 0.16) : 0;
        if (this._lrSweep >= 0 || low || this._lrT % 4 === 0) dirty = true;
        if (dirty) this.redraw();
    };
    const _sgRedraw = Sprite_Gauge.prototype.redraw;
    Sprite_Gauge.prototype.redraw = function() {
        if (!isLrBar(this)) return _sgRedraw.call(this);
        const b = this.bitmap; if (!b) return;
        b.clear();
        const val = this.currentValue();
        if (isNaN(val)) return;
        const ctx = b.context, W = b.width, H = b.height;
        const hp = this._statusType === "hp";
        const mx = this._maxValue || this.currentMaxValue() || 1;
        const rate = this._value / mx, lag = (isNaN(this._lrLag) ? this._value : this._lrLag) / mx;
        if (this._lrC) {
            const bh = hp ? 5 : 3, bw = W - (hp ? 44 : 40), by = Math.round((H - bh) / 2);
            ctx.save();
            ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(0, by - 1, bw, bh + 2);
            if (lag > rate) { ctx.fillStyle = "rgba(255,236,200,0.7)"; ctx.fillRect(0, by, bw * Math.min(1, lag), bh); }
            if (rate > 0) {
                const st = hp ? (rate <= 0.3 ? ["#8a1a14", "#ff5a3c"] : ["#3c9a4c", "#b6ec84"]) : ["#2c62c0", "#9ad0ff"];
                const g = ctx.createLinearGradient(0, 0, Math.max(2, bw * rate), 0); g.addColorStop(0, st[0]); g.addColorStop(1, st[1]);
                ctx.fillStyle = g; ctx.fillRect(0, by, bw * Math.min(1, rate), bh);
                ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(0, by, bw * Math.min(1, rate), 1);
                if (this._lrPulse > 0) { ctx.fillStyle = "rgba(255,70,50," + (0.4 * this._lrPulse) + ")"; ctx.fillRect(0, by, bw * rate, bh); }
                if (this._lrSweep >= 0) { const sx = bw * rate * this._lrSweep; ctx.fillStyle = "rgba(255,250,230,0.55)"; ctx.fillRect(Math.max(0, sx - 6), by, 12, bh); }
            }
            ctx.restore();
            const low = hp && rate <= 0.3;
            LRUI.text(ctx, String(val), W - 1, H / 2 + 0.5, { size: hp ? 14 : 11, align: "right", num: true, color: low ? "#ff9c80" : (hp ? C.text : "#bcdcff"), stroke: 3 });
            touch(b); return;
        }
        const bh = hp ? 10 : 8, bx = 24, bw = W - bx - 50;
        LRUI.barA(ctx, bx, Math.round((H - bh) / 2), bw, bh, {
            rate, lag, stops: hp ? (rate <= 0.3 ? C.hpLow : C.hp) : C.mp,
            t: this._lrT || 0, sweep: this._lrSweep === undefined ? -1 : this._lrSweep, pulse: this._lrPulse || 0,
            label: hp ? TextManager.hpA : TextManager.mpA
        });
        const low = hp && rate <= 0.3;
        LRUI.text(ctx, String(val), W - 2, H / 2 + 1, { size: 17, align: "right", num: true, color: low ? "#ff9c80" : C.text, stroke: 3.5 });
        touch(b);
    };

    //---------------------------------------------------------------- ชื่อ
    const _snInit = Sprite_Name.prototype.initialize;
    Sprite_Name.prototype.initialize = function() {
        this._lrMk = MK ? MK.w : 0;
        _snInit.apply(this, arguments);
    };
    const _snBw = Sprite_Name.prototype.bitmapWidth;
    Sprite_Name.prototype.bitmapWidth = function() { return this._lrMk > 0 ? this._lrMk : _snBw.call(this); };
    const _snFs = Sprite_Name.prototype.fontSize;
    Sprite_Name.prototype.fontSize = function() { return this._lrMk > 0 ? (CLASSY ? 15 : 18) : _snFs.call(this); };
    const _snNc = Sprite_Name.prototype.textColor;
    Sprite_Name.prototype.textColor = function() {
        if (this._lrMk > 0 && this._battler) {
            if (this._battler.isDead()) return "#8a8070";
            return BattleManager.actor() === this._battler ? C.goldL : C.text;
        }
        return _snNc.call(this);
    };
    const _snUpd = Sprite_Name.prototype.update;
    Sprite_Name.prototype.update = function() {
        _snUpd.call(this);
        if (this._lrMk > 0 && this._battler) {
            const act = BattleManager.actor() === this._battler;
            if (act !== this._lrAct) { this._lrAct = act; this.redraw(); }
        }
    };

    //---------------------------------------------------------------- วง TP สีทอง
    const restyleRing = () => {
        const K = window.Sprite_LRTpRing;
        if (!K || K._lrIsan) return;
        K._lrIsan = true;
        const S = 38, PAD = 3;
        const on = sp => inScene();
        const o = { bw: K.prototype.bitmapWidth, bh: K.prototype.bitmapHeight, dg: K.prototype.drawGauge, dl: K.prototype.drawLabel, dv: K.prototype.drawValue };
        K.prototype.bitmapWidth = function() { return on(this) ? S + PAD * 2 : o.bw.call(this); };
        K.prototype.bitmapHeight = function() { return on(this) ? S + PAD * 2 : o.bh.call(this); };
        K.prototype.drawGauge = function() {
            if (!on(this)) return o.dg.call(this);
            const ctx = this.bitmap.context, c = (S + PAD * 2) / 2, r = S / 2 - 3.5;
            const rate = Math.max(0, Math.min(1, this.gaugeRate())), full = rate >= 1;
            ctx.save();
            ctx.beginPath(); ctx.arc(c, c, r + 3.5, 0, Math.PI * 2); ctx.fillStyle = "rgba(14,9,6,0.95)"; ctx.fill();
            ctx.lineWidth = 1; ctx.strokeStyle = full ? C.goldL : rgba(C.gold, 0.85); ctx.stroke();
            ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2); ctx.lineWidth = 3.4; ctx.strokeStyle = "rgba(128,96,40,0.45)"; ctx.stroke();
            if (rate > 0) {
                const g = ctx.createLinearGradient(0, 0, S, S);
                g.addColorStop(0, "#b8802a"); g.addColorStop(0.5, "#f2c25a"); g.addColorStop(1, "#fff0b8");
                if (full) { const a = 0.5 + 0.5 * Math.sin((this._lrPulse || 0) * 0.12); ctx.shadowColor = "rgba(255,226,140,0.95)"; ctx.shadowBlur = 3 + 5 * a; }
                ctx.beginPath(); ctx.arc(c, c, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rate);
                ctx.lineWidth = 3.4; ctx.lineCap = full ? "butt" : "round"; ctx.strokeStyle = g; ctx.stroke();
            }
            ctx.restore();
            touch(this.bitmap);
        };
        K.prototype.drawLabel = function() {
            if (!on(this)) return o.dl.call(this);
            const c = (S + PAD * 2) / 2;
            LRUI.text(this.bitmap.context, "TP", c, c - 6.5, { size: 8, align: "center", color: "#dcbe78", stroke: 2 });
        };
        K.prototype.drawValue = function() {
            if (!on(this)) return o.dv.call(this);
            const c = (S + PAD * 2) / 2;
            LRUI.text(this.bitmap.context, String(this.currentValue()), c, c + 4.5, { size: 13, align: "center", num: true, color: "#fff4d6", stroke: 3 });
            touch(this.bitmap);
        };
    };

    //---------------------------------------------------------------- แถบ ATB ในการ์ด
    class Sprite_LRAtb extends Sprite {
        constructor() { super(); this._actor = null; this._w = 0; this._key = ""; this._t = 0; }
        setup(actor, w) {
            this._actor = actor;
            if (this._w !== w || !this.bitmap) { this._w = w; this.bitmap = new Bitmap(Math.max(8, w), 10); this._key = ""; }
        }
        info() {
            const a = this._actor;
            if (!a || !BattleManager.isTpb || !BattleManager.isTpb()) return { rate: 0, mode: "none" };
            if (a.isDead()) return { rate: 0, mode: "dead" };
            const st = a._tpbState;
            if (st === "casting") return { rate: a.tpbRequiredCastTime() > 0 ? Math.min(1, a._tpbCastTime / a.tpbRequiredCastTime()) : 1, mode: "cast" };
            if (st === "charging") return { rate: Math.max(0, Math.min(1, a.tpbChargeTime())), mode: "charge" };
            return { rate: 1, mode: "ready" };
        }
        update() {
            super.update();
            if (!this._actor || !this.bitmap) return;
            this._t++;
            const inf = this.info();
            const k = inf.mode + ":" + Math.round(inf.rate * 200) + (inf.mode === "ready" ? ":" + (this._t >> 2) : "");
            if (k === this._key) return;
            this._key = k;
            const b = this.bitmap, ctx = b.context, W = b.width;
            b.clear();
            if (inf.mode === "none") return;
            ctx.save();
            rrect(ctx, 0.5, 2.5, W - 1, 5, 2.5); ctx.fillStyle = "rgba(0,0,0,0.65)"; ctx.fill();
            ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.goldD, 0.8); ctx.stroke();
            if (inf.rate > 0) {
                const fw = Math.max(5, (W - 2) * inf.rate);
                const g = ctx.createLinearGradient(1, 0, 1 + fw, 0);
                if (inf.mode === "ready") {
                    const a = 0.5 + 0.5 * Math.sin(this._t * 0.12);
                    g.addColorStop(0, "#ffd66e"); g.addColorStop(1, "rgba(255,248,214," + (0.75 + 0.25 * a) + ")");
                    ctx.shadowColor = "rgba(255,220,130,0.9)"; ctx.shadowBlur = 4 + 3 * a;
                } else if (inf.mode === "cast") { g.addColorStop(0, "#7a2a8a"); g.addColorStop(1, "#e08cf0"); }
                else { g.addColorStop(0, "#8a6224"); g.addColorStop(1, "#f0c86e"); }
                rrect(ctx, 1, 3, fw, 4, 2); ctx.fillStyle = g; ctx.fill();
            }
            ctx.restore();
            if (inf.mode === "ready") for (let i = 0; i < 3; i++) {
                diamondPath(ctx, W * (0.2 + 0.3 * i), 5, 3.2); ctx.fillStyle = "rgba(255,255,236,0.85)"; ctx.fill();
            }
            touch(b);
        }
    }
    window.Sprite_LRAtb = Sprite_LRAtb;

    //---------------------------------------------------------------- อัญมณี Boost (แทนไอคอนกลม 5 ลูก)
    class Sprite_LRBoost extends Sprite {
        constructor() { super(); this._actor = null; this._max = 5; this._key = ""; this._t = 0; }
        setup(actor, max) {
            this._actor = actor; this._max = Math.max(1, max);
            const w = this._max * 11 + 4;
            if (!this.bitmap || this.bitmap.width !== w) { this.bitmap = new Bitmap(w, 14); this._key = ""; }
        }
        update() {
            super.update();
            const a = this._actor; if (!a || !this.bitmap || !a.storedBoostPoints) return;
            this._t++;
            const st = a.storedBoostPoints(), use = a.toUseBoostPoints ? a.toUseBoostPoints() : 0;
            const k = st + ":" + use + (use > 0 ? ":" + (this._t >> 2) : "");
            if (k === this._key) return;
            this._key = k;
            const b = this.bitmap, ctx = b.context; b.clear();
            for (let i = 0; i < this._max; i++) {
                const cx = 6 + i * 11, cy = 7;
                const full = i < st, using = i >= st && i < st + use;
                ctx.save();
                diamondPath(ctx, cx, cy, 4.6);
                if (using) {
                    const a2 = 0.5 + 0.5 * Math.sin(this._t * 0.2);
                    ctx.shadowColor = "rgba(150,220,255,0.9)"; ctx.shadowBlur = 4 + 3 * a2;
                    ctx.fillStyle = "#9ee0ff"; ctx.fill();
                } else if (full) {
                    const g = ctx.createLinearGradient(cx, cy - 5, cx, cy + 5);
                    g.addColorStop(0, "#fff2c0"); g.addColorStop(0.5, "#f0c050"); g.addColorStop(1, "#9a6a1e");
                    ctx.shadowColor = "rgba(255,210,110,0.8)"; ctx.shadowBlur = 3;
                    ctx.fillStyle = g; ctx.fill();
                } else { ctx.fillStyle = "rgba(10,8,6,0.9)"; ctx.fill(); }
                ctx.shadowBlur = 0; ctx.lineWidth = 1; ctx.strokeStyle = full || using ? C.goldL : rgba(C.goldD, 0.9); ctx.stroke();
                ctx.restore();
            }
            touch(b);
        }
    }
    window.Sprite_LRBoost = Sprite_LRBoost;

    //=========================================================================
    // เมนูคำสั่ง / สกิล / ไอเทม
    //=========================================================================
    const isCmd = w => (w instanceof Window_ActorCommand || w instanceof Window_PartyCommand) && w._lrPanel;
    const isList = w => (w instanceof Window_BattleSkill || w instanceof Window_BattleItem) && w._lrPanel;
    const _rfs = Window_Base.prototype.resetFontSettings;
    Window_Base.prototype.resetFontSettings = function() {
        _rfs.call(this);
        if (isCmd(this)) this.contents.fontSize = 21;
    };
    const _sbUpd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _sbUpd.call(this);
        const cw = this._actorCommandWindow;
        if (cw && cw._lrPanel) {
            const sub = [this._skillWindow, this._itemWindow, this._enemyWindow, this._actorWindow].some(w => w && w.active);
            cw.visible = !sub;
        }
        // การ์ดคนที่ถึงตาเรืองทอง
        const sw = this._statusWindow;
        if (sw && sw._lrPanel) {
            const a = BattleManager.actor();
            const want = a ? $gameParty.battleMembers().indexOf(a) : -1;
            if (sw.index() !== want) { if (want >= 0) sw.select(want); else sw.deselect(); }
        }
    };
    if (PLATES && window.Sprite_EnemyName) {
        const _enUpd = Sprite_EnemyName.prototype.update;
        Sprite_EnemyName.prototype.update = function() { _enUpd.call(this); if (inScene()) this.visible = false; };
    }
    for (const K of [Window_ActorCommand, Window_PartyCommand]) {
        const _ih = K.prototype.itemHeight;
        K.prototype.itemHeight = function() { return isCmd(this) ? 34 : _ih.call(this); };
        const _dib2 = K.prototype.drawItemBackground;
        K.prototype.drawItemBackground = function(index) {
            if (!isCmd(this)) return _dib2.call(this, index);
            const r = this.itemRect(index), ctx = this.contentsBack.context;
            diamondPath(ctx, r.x + 11, r.y + r.height / 2, 2.6); ctx.fillStyle = rgba(C.goldD, 0.95); ctx.fill();
            if (index < this.maxItems() - 1) {
                ctx.strokeStyle = rgba(C.goldD, 0.3); ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(r.x + 22, r.y + r.height + 0.5); ctx.lineTo(r.x + r.width - 8, r.y + r.height + 0.5); ctx.stroke();
            }
            touch(this.contentsBack);
        };
        const _ilr = K.prototype.itemLineRect;
        K.prototype.itemLineRect = function(index) {
            const r = _ilr.call(this, index);
            if (isCmd(this)) { r.x += 16; r.width -= 16; }
            return r;
        };
    }
    // หน้าต่างสกิล/ไอเทม
    for (const K of [Window_BattleSkill, Window_BattleItem]) {
        const _dib3 = K.prototype.drawItemBackground;
        K.prototype.drawItemBackground = function(index) {
            if (!isList(this)) return _dib3.call(this, index);
            const r = this.itemRect(index), ctx = this.contentsBack.context;
            rrect(ctx, r.x + 0.5, r.y + 0.5, r.width - 1, r.height - 1, 5);
            ctx.fillStyle = "rgba(255,240,210,0.045)"; ctx.fill();
            ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.goldD, 0.35); ctx.stroke();
            touch(this.contentsBack);
        };
        const _ilr = K.prototype.itemLineRect;
        K.prototype.itemLineRect = function(index) {
            const r = _ilr.call(this, index);
            if (isList(this)) { r.x += 14; r.width -= 18; }
            return r;
        };
    }
    // ป้ายค่าใช้ MP/TP แบบแคปซูล
    const pill = (ctx, x, y, w, h, kind, val, dis) => {
        const col = dis ? "#786e5f" : kind === "MP" ? "#6ec8eb" : kind === "TP" ? "#fac85a" : "#e8be78";
        ctx.save();
        rrect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, h / 2); ctx.fillStyle = "rgba(10,8,6,0.88)"; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = rgba(col, 0.8); ctx.stroke();
        ctx.restore();
        LRUI.text(ctx, kind, x + 9, y + h / 2 + 0.5, { size: 10, color: col, stroke: 0 });
        LRUI.text(ctx, String(val), x + w - 9, y + h / 2 + 0.5, { size: 15, align: "right", num: true, color: dis ? "#968c7d" : "#fff6e2", stroke: 0 });
    };
    const simpleCost = (actor, skill) => {
        if (!actor || !skill) return false;
        if (/<[^>]*(HP|Gold|Item|Potion|Material)\s*Cost/i.test(skill.note || "")) return false;
        if (actor.cooldown && actor.cooldown(skill.id) > 0) return false;
        if (actor.warmup && actor.warmup(skill.id) > 0) return false;
        return true;
    };
    const costs = (actor, skill) => {
        const out = [];
        const tp = actor.skillTpCost(skill), mp = actor.skillMpCost(skill);
        if (tp > 0) out.push(["TP", tp]);
        if (mp > 0) out.push(["MP", mp]);
        return out;
    };
    const _cw = Window_SkillList.prototype.costWidth;
    Window_SkillList.prototype.costWidth = function() {
        return isList(this) ? 134 : _cw.call(this);
    };
    const _dsc = Window_SkillList.prototype.drawSkillCost;
    Window_SkillList.prototype.drawSkillCost = function(skill, x, y, width) {
        if (!isList(this) || !simpleCost(this._actor, skill)) return _dsc.apply(this, arguments);
        const list = costs(this._actor, skill);
        const dis = !this.isEnabled(skill);
        const ctx = this.contents.context, ph = 24, pw = 62;
        const rowY = y + Math.round((this.lineHeight() - ph) / 2);
        let px = x + width - pw;
        for (const [k, v] of list) { pill(ctx, px, rowY, pw, ph, k, v, dis); px -= pw + 6; }
        touch(this.contents);
    };
    const _din = Window_ItemList.prototype.drawItemNumber;
    Window_ItemList.prototype.drawItemNumber = function(item, x, y, width) {
        if (!isList(this) || !this.needsNumber()) return _din.apply(this, arguments);
        const ctx = this.contents.context, ph = 24, pw = 54;
        const n = $gameParty.numItems(item);
        const rowY = y + Math.round((this.lineHeight() - ph) / 2);
        const px = x + width - pw;
        ctx.save();
        rrect(ctx, px + 0.5, rowY + 0.5, pw - 1, ph - 1, ph / 2); ctx.fillStyle = "rgba(10,8,6,0.88)"; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.gold, 0.7); ctx.stroke(); ctx.restore();
        LRUI.text(ctx, "×", px + 11, rowY + ph / 2, { size: 12, color: C.gold, stroke: 0 });
        LRUI.text(ctx, String(n), px + pw - 10, rowY + ph / 2 + 0.5, { size: 15, align: "right", num: true, color: "#fff6e2", stroke: 0 });
        touch(this.contents);
    };

    //=========================================================================
    // ชั้น UI บนฉาก: แถบเทิร์น + ป้ายศัตรู + แบนเนอร์เลือกเป้าหมาย
    //=========================================================================
    const _cds = Scene_Battle.prototype.createDisplayObjects;
    Scene_Battle.prototype.createDisplayObjects = function() {
        _cds.call(this);
        if (!sceneOk(this)) return;
        restyleRing();
        this._lrUi = new Sprite();
        const idx = this.children.indexOf(this._windowLayer);
        if (idx >= 0) this.addChildAt(this._lrUi, idx); else this.addChild(this._lrUi);
        if (PLATES) for (const e of $gameTroop.members()) this._lrUi.addChild(new Sprite_LRPlate(e));
        if (TURNBAR) this._lrUi.addChild((this._lrTurn = new Sprite_LRTurnBar()));
        this._lrUi.addChild((this._lrBanner = new Sprite_LRBanner()));
    };
    const enemySprite = e => {
        const ss = SceneManager._scene && SceneManager._scene._spriteset;
        return ss && ss._enemySprites ? ss._enemySprites.find(s => s._battler === e || s._enemy === e) : null;
    };
    const uiBusy = () => {
        const sc = SceneManager._scene;
        return $gameMessage.isBusy() || (sc && sc._lrCutinBusy);
    };

    //---------------------------------------------------------------- ป้ายศัตรู
    class Sprite_LRPlate extends Sprite {
        constructor(enemy) {
            super(new Bitmap(170, 46));
            this._enemy = enemy; this.anchor.set(0.5, 1); this.opacity = 0;
            this._top = null; this._cnt = 0; this._lag = NaN; this._val = NaN; this._key = "";
        }
        measureTop() {
            const sp = enemySprite(this._enemy);
            if (!sp) return;
            this._sx = sp.x;
            let b = null;
            try { b = sp.getBounds(); } catch (e) { b = null; }
            const ok = b && b.height > 8 && b.height < 900 && isFinite(b.y);
            const top = ok ? b.y : sp.y - 120;
            this._top = this._top === null ? top : this._top + (top - this._top) * 0.25;
        }
        update() {
            super.update();
            const e = this._enemy;
            if (this._cnt++ % 15 === 0 || this._top === null) this.measureTop();
            let show = e && e.isAlive() && e.isAppeared() && this._top !== null && !uiBusy() && BattleManager._phase !== "battleEnd";
            if (show && PLATE_MODE !== "always") {
                if (this._lastHp === undefined) this._lastHp = e.hp;
                if (e.hp !== this._lastHp) { this._lastHp = e.hp; this._hold = PLATE_HOLD; }
                if (this._hold > 0) this._hold--;
                const sc = SceneManager._scene, ew = sc && sc._enemyWindow;
                const targeting = (ew && ew.active) || (e.isSelected && e.isSelected());
                const draining = this._lag > this._val + 0.5 || Math.abs(e.hp - this._val) > 0.5;
                const low = PLATE_LOW && e.mhp > 0 && e.hp / e.mhp <= 0.3;
                show = targeting || this._hold > 0 || draining || low || (PLATE_BOSS && isBoss(e) && !CLASSY);
            }
            this.opacity += show ? 32 : -14;
            if (this._top === null) return;
            const sp = enemySprite(e);
            this.x = Math.round(sp ? sp.x : this._sx);
            this.y = Math.round(Math.max(96, Math.min(SH() - 170, this._top - 2)));
            // HP ไหลตาม
            const hp = e.hp, mx = e.mhp || 1;
            if (isNaN(this._val)) { this._val = hp; this._lag = hp; }
            this._val += (hp - this._val) * 0.25; if (Math.abs(hp - this._val) < 0.5) this._val = hp;
            if (this._lag < this._val) this._lag = this._val;
            else if (this._lag > this._val) { this._lagWait = (this._lagWait || 0) + 1; if (this._lagWait > 24) this._lag = Math.max(this._val, this._lag - mx * 0.012); }
            if (this._lag <= this._val) this._lagWait = 0;
            const sel = e.isSelected && e.isSelected();
            const shield = e.currentBreakShield && e.isAffectedByBreakShield && e.isAffectedByBreakShield() ? e.currentBreakShield() : 0;
            const k = [Math.round(this._val), Math.round(this._lag), sel ? 1 : 0, shield, e.name(), sel ? (this._cnt >> 1) % 30 : 0].join("|");
            if (k !== this._key) { this._key = k; this.redraw(sel, shield); }
        }
        redraw(sel, shield) {
            const b = this.bitmap, ctx = b.context, e = this._enemy;
            b.clear();
            const W = b.width, H = b.height, pw = 140, px = (W - pw) / 2, py = H - 26;
            ctx.save();
            rrect(ctx, px + 0.5, py + 0.5, pw - 1, 24, 4);
            ctx.fillStyle = sel ? "rgba(14,9,6,0.88)" : "rgba(12,8,6,0.68)"; ctx.fill();
            ctx.lineWidth = 1; ctx.strokeStyle = sel ? C.goldL : rgba(C.goldD, 0.75); ctx.stroke();
            ctx.restore();
            const name = e.originalName ? e.originalName() : e.name().replace(/^Lv\s*\d+\s*/i, "");
            const lv = e.level !== undefined && (!e.isShowEnemyLevel || e.isShowEnemyLevel()) ? e.level : null;
            let tx = px + 7;
            if (lv !== null) { LRUI.text(ctx, "Lv" + lv, tx, py + 9, { size: 9.5, color: "#d6b678", stroke: 2 }); tx += 24; }
            ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw - (shield > 0 ? 22 : 4), 24); ctx.clip();
            LRUI.text(ctx, name, tx, py + 9.5, { size: 12.5, color: sel ? "#fff0cc" : "#ece2cc", stroke: 3 });
            ctx.restore();
            if (shield > 0) {
                diamondPath(ctx, px + pw - 11, py + 9, 7.5); ctx.fillStyle = "#1c2a3a"; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "#9cc8ec"; ctx.stroke();
                LRUI.text(ctx, String(shield), px + pw - 11, py + 9.5, { size: 10, align: "center", num: true, color: "#e8f4ff", stroke: 2 });
            }
            // หลอด HP
            const mx = e.mhp || 1, rate = this._val / mx, lag = this._lag / mx;
            const bx = px + 6, by = py + 18, bw = pw - 12;
            rrect(ctx, bx, by, bw, 4, 2); ctx.fillStyle = "rgba(0,0,0,0.8)"; ctx.fill();
            if (lag > rate) { rrect(ctx, bx, by, bw * lag, 4, 2); ctx.fillStyle = "rgba(255,236,200,0.75)"; ctx.fill(); }
            if (rate > 0) {
                const g = ctx.createLinearGradient(bx, 0, bx + Math.max(4, bw * rate), 0);
                g.addColorStop(0, "#9a1c16"); g.addColorStop(1, rate <= 0.3 ? "#ff5a3c" : "#f07a46");
                rrect(ctx, bx, by, Math.max(4, bw * rate), 4, 2); ctx.fillStyle = g; ctx.fill();
            }
            if (PLATE_NUM) LRUI.text(ctx, String(e.hp), px + pw - 6, py + 9, { size: 10, align: "right", num: true, stroke: 2 });
            if (sel && !CLASSY) {
                const t = ((this._cnt >> 1) % 30) / 30, bob = Math.sin(t * Math.PI * 2) * 2;
                const cx = W / 2, cy = py - 8 + bob;
                ctx.save();
                ctx.shadowColor = "rgba(255,214,120,0.9)"; ctx.shadowBlur = 6;
                ctx.beginPath(); ctx.moveTo(cx - 12, cy - 8); ctx.lineTo(cx + 12, cy - 8); ctx.lineTo(cx, cy + 6); ctx.closePath();
                ctx.fillStyle = C.goldL; ctx.fill(); ctx.restore();
                ctx.beginPath(); ctx.moveTo(cx - 5, cy - 5); ctx.lineTo(cx + 5, cy - 5); ctx.lineTo(cx, cy + 0.5); ctx.closePath();
                ctx.fillStyle = "#785018"; ctx.fill();
            }
            touch(b);
        }
    }
    window.Sprite_LRPlate = Sprite_LRPlate;

    //---------------------------------------------------------------- แบนเนอร์เลือกเป้าหมาย
    class Sprite_LRBanner extends Sprite {
        constructor() { super(new Bitmap(420, 46)); this.anchor.set(0.5, 0); this.opacity = 0; this._key = ""; }
        update() {
            super.update();
            const sc = SceneManager._scene;
            const ew = sc && sc._enemyWindow, aw = sc && sc._actorWindow;
            const on = (ew && ew.active) || (aw && aw.active);
            this.opacity += on ? 40 : -40;
            this.x = SW() / 2; this.y = aw && aw.active ? statusRect().y - 50 : 60;
            if (!on) return;
            const act = BattleManager.inputtingAction && BattleManager.inputtingAction();
            const item = act && act.item();
            const k = (item ? item.name : "") + (aw && aw.active ? "A" : "E");
            if (k === this._key) return;
            this._key = k;
            const b = this.bitmap, ctx = b.context; b.clear();
            LRUI.panel(ctx, 1, 4, b.width - 2, 40, { alpha: 0.82 });
            const s = "เลือกเป้าหมาย" + (item ? "  ·  " + item.name : "");
            LRUI.text(ctx, s, b.width / 2, 25, { size: 17, align: "center", color: C.goldL, stroke: 3 });
            touch(b);
        }
    }

    //---------------------------------------------------------------- แถบลำดับเทิร์น
    const headCache = {};
    const headCanvas = (kind, bmp, sx, sy, sw, sh, ring) => {
        const S = 28, c = document.createElement("canvas"); c.width = S + 6; c.height = S + 6;
        const ctx = c.getContext("2d"), m = 3;
        ctx.save(); ctx.beginPath(); ctx.arc(m + S / 2, m + S / 2, S / 2, 0, Math.PI * 2); ctx.closePath();
        ctx.fillStyle = "#1a120c"; ctx.fill(); ctx.clip();
        if (bmp) ctx.drawImage(bmp, sx, sy, sw, sh, m, m, S, S);
        ctx.restore();
        ctx.beginPath(); ctx.arc(m + S / 2, m + S / 2, S / 2, 0, Math.PI * 2);
        ctx.lineWidth = 1.8; ctx.strokeStyle = ring; ctx.stroke();
        return c;
    };
    const imgOf = b => b && (b.canvas || b._canvas || b._image);
    class Sprite_LRTurnBar extends Sprite {
        constructor() {
            super();
            this._W = 420; this.x = Math.round((SW() - this._W) / 2); this.y = 6;
            this._bg = new Sprite(new Bitmap(this._W + 40, 48)); this._bg.x = -20; this.addChild(this._bg);
            this.drawBg();
            this._marks = new Map(); this.opacity = 0;
        }
        drawBg() {
            const b = this._bg.bitmap, ctx = b.context, W = this._W;
            LRUI.panel(ctx, 1, 4, W + 38, 42, { alpha: 0.6, ornate: true });
            const y = 25, x0 = 20;
            const g = ctx.createLinearGradient(x0, 0, x0 + W, 0);
            g.addColorStop(0, rgba(C.goldD, 0.5)); g.addColorStop(0.8, rgba(C.gold, 0.95)); g.addColorStop(1, C.goldL);
            ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + W, y); ctx.stroke();
            for (let i = 1; i < 8; i++) { const tx = x0 + W * i / 8; diamondPath(ctx, tx, y, 1.8); ctx.fillStyle = rgba(C.gold, 0.7); ctx.fill(); }
            // ประตู "ลงมือ" ปลายขวา
            ctx.save(); ctx.shadowColor = "rgba(255,220,130,0.9)"; ctx.shadowBlur = 8;
            diamondPath(ctx, x0 + W, y, 7); ctx.fillStyle = "#2a1c0e"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = C.goldL; ctx.stroke(); ctx.restore();
            diamondPath(ctx, x0 + W, y, 3); ctx.fillStyle = C.goldL; ctx.fill();
            touch(b);
        }
        battlers() { return $gameParty.battleMembers().concat($gameTroop.members()).filter(b => b.isAlive() && b.isAppeared()); }
        posOf(b) {
            const st = b._tpbState;
            if (st === "charging") return Math.max(0, Math.min(1, b.tpbChargeTime())) * 0.94;
            if (st === "casting") return 0.94 + 0.06 * (b.tpbRequiredCastTime() > 0 ? Math.min(1, b._tpbCastTime / b.tpbRequiredCastTime()) : 1);
            return 1;
        }
        makeMark(bt) {
            const sp = new Sprite(); sp.anchor.set(0.5, 0.5);
            const actor = bt.isActor();
            const ring = actor ? "#7cc4ec" : "#e05a46";
            const build = () => {
                let bmp = null, sx = 0, sy = 0, sw = 1, sh = 1;
                if (actor) {
                    const fb = ImageManager.loadFace(bt.faceName());
                    if (!fb.isReady()) { fb.addLoadListener(build); return; }
                    const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight, fi = bt.faceIndex();
                    bmp = imgOf(fb); sx = (fi % 4) * pw + pw * 0.14; sy = Math.floor(fi / 4) * ph + ph * 0.06; sw = pw * 0.72; sh = ph * 0.72;
                } else if (bt.battlerName()) {
                    const eb = ImageManager.loadEnemy(bt.battlerName());
                    if (!eb.isReady()) { eb.addLoadListener(build); return; }
                    if (eb.width > 4) { bmp = imgOf(eb); const s = Math.min(eb.width, eb.height) * 0.62; sx = (eb.width - s) / 2; sy = eb.height * 0.04; sw = sh = s; }
                }
                const c = headCanvas(actor ? "a" : "e", bmp, sx, sy, sw, sh, ring);
                if (!bmp && !actor) {
                    const x = c.getContext("2d"); x.font = font(13); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffd8c8";
                    x.fillText((bt.letter && bt.letter()) || "?", c.width / 2, c.height / 2 + 1);
                }
                const nb = new Bitmap(c.width, c.height); nb.context.drawImage(c, 0, 0); touch(nb);
                sp.bitmap = nb;
            };
            build();
            sp._bt = bt; sp._px = this.posOf(bt);
            sp.y = 25; sp.x = 20 + sp._px * this._W - 20;
            return sp;
        }
        update() {
            super.update();
            const tpb = BattleManager.isTpb && BattleManager.isTpb();
            const show = tpb && !uiBusy() && BattleManager._phase && BattleManager._phase !== "init" && BattleManager._phase !== "battleEnd";
            this.opacity += show ? 20 : -30;
            if (!tpb) return;
            const live = new Set(this.battlers());
            for (const [bt, sp] of this._marks) if (!live.has(bt)) { this.removeChild(sp); this._marks.delete(bt); }
            for (const bt of live) if (!this._marks.has(bt)) { const sp = this.makeMark(bt); this._marks.set(bt, sp); this.addChild(sp); }
            const cur = BattleManager.actor && BattleManager.actor();
            const list = [...this._marks.values()];
            for (const sp of list) {
                const p = this.posOf(sp._bt);
                sp._px += (p - sp._px) * 0.2;
                sp.x = 20 + sp._px * this._W - 20;
                const big = sp._bt === cur || sp._bt === BattleManager._subject;
                const s = big ? 1.22 : (sp._px >= 0.999 ? 1.08 : 0.9);
                sp.scale.x += (s - sp.scale.x) * 0.25; sp.scale.y = sp.scale.x;
                sp.y = 25 - (big ? 2 : 0) + (sp._bt.isEnemy() ? 0 : 0);
            }
            // ใกล้ปลาย = อยู่บนสุด
            list.sort((a, b) => a._px - b._px);
            for (const sp of list) { this.removeChild(sp); this.addChild(sp); }
        }
    }

    //=========================================================================
    // v1.2 สไตล์ "เฉียง" (Persona): เมนูคำสั่งเฉียง + ภาพตัวละครใหญ่ + หน้าสกิลเฉียง
    //=========================================================================
    const SLANT = String(P.CommandStyle || "slant") === "slant";
    const SK = 0.22; // ความเอียงตัวหนังสือ
    const CRIMSON = "#78141a";
    const slantText = (ctx, s, x, y, o = {}) => {
        ctx.save();
        ctx.translate(x, y); ctx.transform(1, 0, -SK, 1, 0, 0);
        LRUI.text(ctx, s, 0, 0, o);
        ctx.restore();
    };
    const paraPath = (ctx, x, y, w, h, sk) => {
        ctx.beginPath(); ctx.moveTo(x + sk, y); ctx.lineTo(x + w + sk, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
    };
    const iconImg = () => ImageManager.loadSystem("IconSet");
    const drawIconAt = (ctx, idx, cx, cy, size) => {
        const b = iconImg(); if (!b.isReady() || idx <= 0) return;
        const pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
        ctx.drawImage(b.canvas || b._canvas || b._image, (idx % 16) * pw, Math.floor(idx / 16) * ph, pw, ph, cx - size / 2, cy - size / 2, size, size);
    };
    const iconDiamond = (ctx, cx, cy, r, idx, bright) => {
        ctx.save();
        diamondPath(ctx, cx, cy, r); ctx.fillStyle = bright ? "#3c1e0a" : "#1e140a"; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = bright ? "#5a3810" : C.gold; ctx.stroke();
        ctx.restore();
        drawIconAt(ctx, idx, cx, cy, r * 1.55);
    };
    const parseName = raw => {
        let icon = 0;
        const m = /\\I\[(\d+)\]/i.exec(raw || "");
        if (m) icon = Number(m[1]);
        const txt = String(raw || "").replace(/\\[A-Z]+\[[^\]]*\]/gi, "").replace(/\\[{}]/g, "").trim();
        return { icon, txt };
    };
    const EN = { attack: "ATTACK", guard: "GUARD", item: "ITEM", escape: "ESCAPE", autoBattle: "AUTO", boost: "BOOST",
        unboost: "UNBOOST", lrRepeat: "REPEAT", fight: "FIGHT", cancel: "BACK" };
    const enOf = (w, i) => {
        const sym = w.commandSymbol(i);
        if (sym === "skill") return /เวท/.test(w.commandName(i)) ? "MAGIC" : "SKILL";
        return EN[sym] || String(sym || "").toUpperCase();
    };
    const ICON_FALLBACK = { lrRepeat: 75, attack: 76, guard: 81, item: 176, escape: 82, autoBattle: 78 };
    const isSlantCmd = w => SLANT && isCmd(w);
    const isSlantSkill = w => SLANT && w instanceof Window_BattleSkill && w._lrPanel;
    const isSlantHelp = w => SLANT && w instanceof Window_Help && w._lrBattleHelp && w._lrPanel;

    if (SLANT) {
        //------------------------------------------------------------ ตำแหน่ง
        const CMD_W = 380, CMD_RH = CLASSY ? 32 : 40, SKILL_RH = 36;
        const listY = 128;
        wrapRect("actorCommandWindowRect", function() { return new Rectangle(0, 120, CMD_W, 300); });
        wrapRect("partyCommandWindowRect", function() { return new Rectangle(0, 300, CMD_W, 140); });
        wrapRect("skillWindowRect", function() { return new Rectangle(96, listY, 560, 6 * SKILL_RH + 16); });
        wrapRect("itemWindowRect", function() { return new Rectangle(60, listY, 600, 6 * SKILL_RH + 16); });
        wrapRect("helpWindowRect", function() {
            const h = this.calcWindowHeight ? this.calcWindowHeight(2, false) : 88;
            return new Rectangle(48, listY + 6 * SKILL_RH + 16 + 4, 620, h);
        });
        const _lpc = Scene_Battle.prototype.lrPlaceCommand;
        Scene_Battle.prototype.lrPlaceCommand = function(win, index) {
            if (!isSlantCmd(win)) return _lpc.call(this, win, index);
            const rows = Math.max(1, Math.min(10, win.maxItems()));
            const h = rows * CMD_RH + win.padding * 2;
            const y = Math.max(64, statusRect().y - h - 8);
            if (win.height !== h || win.width !== CMD_W) { win.move(0, y, CMD_W, h); win.createContents(); win.refresh(); }
            win._lrBaseX = 0; win.y = y; win._lrSlide = 0; win.x = -70;
            if (win._lrPanel) win.lrSyncPanel(true);
        };
        // ไม่มีแผงพื้นและเคอร์เซอร์ (วาดเองทั้งแถว)
        for (const K of [Window_ActorCommand, Window_PartyCommand, Window_BattleSkill]) {
            K.prototype.lrDrawPanel = function(ctx, w, h) { };
        }
        Window_Help.prototype.lrDrawPanel = function(ctx, w, h) {
            if (!isSlantHelp(this)) return LRUI.panel(ctx, 0, 0, w, h, { alpha: 0.84 });
            ctx.save();
            paraPath(ctx, 1, 6, w - 24, h - 12, 20);
            const g = ctx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(14,9,6,0.92)"); g.addColorStop(1, "rgba(30,10,10,0.82)");
            ctx.fillStyle = g; ctx.fill();
            ctx.lineWidth = 1.4; ctx.strokeStyle = C.gold; ctx.stroke();
            ctx.restore();
        };
        const _lsc = Window_Base.prototype.lrSetupChrome;
        Window_Base.prototype.lrSetupChrome = function() {
            _lsc.call(this);
            if (isSlantCmd(this) || isSlantSkill(this)) { this._lrCursor = "none"; this._refreshCursor(); }
        };
        const _rc2 = Window.prototype._refreshCursor;
        Window.prototype._refreshCursor = function() {
            if (this._lrCursor === "none") { const sp = this._cursorSprite; for (const ch of sp.children) ch.bitmap = null; sp.bitmap = null; sp._lrKey = ""; sp.setFrame(0, 0, 0, 0); return; }
            _rc2.call(this);
        };
        //------------------------------------------------------------ เมนูคำสั่งเฉียง
        for (const K of [Window_ActorCommand, Window_PartyCommand]) {
            const _ih = K.prototype.itemHeight;
            K.prototype.itemHeight = function() { return isSlantCmd(this) ? CMD_RH : _ih.call(this); };
            const _dib = K.prototype.drawItemBackground;
            K.prototype.drawItemBackground = function(index) { if (!isSlantCmd(this)) _dib.call(this, index); };
            const _sel = K.prototype.select;
            K.prototype.select = function(index) {
                const old = this._index;
                _sel.call(this, index);
                if (isSlantCmd(this) && old !== this._index && this.contents) this.refresh();
            };
            const _di = K.prototype.drawItem;
            K.prototype.drawItem = function(index) {
                if (!isSlantCmd(this)) return _di.call(this, index);
                const r = this.itemRect(index), ctx = this.contents.context;
                const n = this.maxItems(), top = this.topIndex ? this.topIndex() : 0;
                const off = 8 + (Math.min(n, 10) - 1 - (index - top)) * 7;
                const sel = index === this.index();
                const en = this.isCommandEnabled(index);
                let { icon, txt } = parseName(this.commandName(index));
                if (!icon) icon = ICON_FALLBACK[this.commandSymbol(index)] || 0;
                const y = r.y + 3, h = r.height - 6;
                ctx.save();
                if (sel) {
                    const w = this.contentsWidth() - off - 22;
                    ctx.shadowColor = "rgba(255,210,120,0.75)"; ctx.shadowBlur = 10;
                    paraPath(ctx, off - 6, y - 2, w, h + 4, 16);
                    const g = ctx.createLinearGradient(off, 0, off + w, 0);
                    g.addColorStop(0, "#fbecc4"); g.addColorStop(0.7, "#e8bc5a"); g.addColorStop(1, "#c8902e");
                    ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
                    ctx.lineWidth = 1.2; ctx.strokeStyle = "#50320e"; ctx.stroke();
                    ctx.restore();
                    iconDiamond(ctx, off + 22, y + h / 2, 14, icon, true);
                    slantText(ctx, txt, off + 46, y + h / 2 + 1, { size: 25, color: en ? "#2e1606" : "#7a6650", stroke: 0 });
                    slantText(ctx, enOf(this, index), off + w - 10, y + h / 2 + 3, { size: 12, align: "right", color: "#7a4a14", stroke: 0 });
                } else {
                    const w = 214;
                    paraPath(ctx, off, y + 3, w, h - 6, 12);
                    ctx.fillStyle = "rgba(16,10,6,0.86)"; ctx.fill();
                    ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.gold, 0.85); ctx.stroke();
                    ctx.restore();
                    iconDiamond(ctx, off + 20, y + h / 2, 11, icon, false);
                    slantText(ctx, txt, off + 38, y + h / 2 + 1, { size: 18, color: en ? "#f0e6ce" : "#8a8070", stroke: 2.5 });
                }
                touch(this.contents);
            };
        }
        //------------------------------------------------------------ หน้าสกิลเฉียง
        const _mc = Window_BattleSkill.prototype.maxCols;
        Window_BattleSkill.prototype.maxCols = function() { return isSlantSkill(this) ? 1 : _mc.call(this); };
        const _sih = Window_BattleSkill.prototype.itemHeight;
        Window_BattleSkill.prototype.itemHeight = function() { return isSlantSkill(this) ? SKILL_RH : _sih.call(this); };
        const _sdib = Window_BattleSkill.prototype.drawItemBackground;
        Window_BattleSkill.prototype.drawItemBackground = function(index) { if (!isSlantSkill(this)) _sdib.call(this, index); };
        const _ssel = Window_BattleSkill.prototype.select;
        Window_BattleSkill.prototype.select = function(index) {
            const old = this._index;
            _ssel.call(this, index);
            if (isSlantSkill(this) && old !== this._index && this.contents) this.refresh();
        };
        const _sdi = Window_BattleSkill.prototype.drawItem;
        Window_BattleSkill.prototype.drawItem = function(index) {
            if (!isSlantSkill(this)) return _sdi.call(this, index);
            const skill = this.itemAt(index); if (!skill) return;
            const r = this.itemRect(index), ctx = this.contents.context;
            const rowInView = index - this.topIndex();
            const off = 8 + Math.max(0, 5 - rowInView) * 6;
            const sel = index === this.index(), en = this.isEnabled(skill);
            const y = r.y + 2, h = r.height - 4, w = this.contentsWidth() - off - 24;
            ctx.save();
            paraPath(ctx, off, y, w, h, 12);
            if (sel) {
                ctx.shadowColor = "rgba(255,210,120,0.7)"; ctx.shadowBlur = 8;
                const g = ctx.createLinearGradient(off, 0, off + w, 0);
                g.addColorStop(0, "#fcf2d6"); g.addColorStop(1, "#e2b65c");
                ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
                ctx.lineWidth = 1.2; ctx.strokeStyle = "#50320e"; ctx.stroke();
            } else {
                ctx.fillStyle = "rgba(14,9,6,0.84)"; ctx.fill();
                ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.goldD, 0.85); ctx.stroke();
            }
            ctx.restore();
            iconDiamond(ctx, off + 20, y + h / 2, 11, skill.iconIndex, sel);
            const col = sel ? (en ? "#2e1606" : "#7a6650") : (en ? "#f0e6ce" : "#8a8070");
            slantText(ctx, skill.name, off + 38, y + h / 2 + 1, { size: 18, color: col, stroke: sel ? 0 : 2.5 });
            // ค่าใช้
            const a = this._actor;
            if (simpleCost(a, skill)) {
                const list = costs(a, skill);
                let rx = off + w - 10;
                for (const [k, v] of list) {
                    const pc = !en ? "#8a8070" : sel ? "#5a3410" : k === "MP" ? "#6ec8eb" : "#fac85a";
                    slantText(ctx, k + " " + v, rx, y + h / 2 + 1, { size: 15, align: "right", color: pc, stroke: sel ? 0 : 2.5, num: true });
                    rx -= 70;
                }
            } else {
                const cw = 120;
                _dsc.call(this, skill, off + w - cw - 8, r.y, cw);
            }
            touch(this.contents);
        };
        //------------------------------------------------------------ ภาพตัวละครใหญ่ + หัวข้อสกิล
        const BUSTS = [];
        String(P.Busts === undefined ? "1=Bust2D_Khankhak;1/s1=Bust2D_Khankhak_Human;11=Bust2D_Khankhak_Human;3=Bust2D_Kampang;4=Bust2D_Boonma;9=Bust2D_HerbDoctor;10=Bust2D_ShieldGuard" : P.Busts)
            .split(";").forEach(t => {
                const m = t.trim().match(/^(\d+)(?:\/s(\d+))?=([^@:*]+)(?:@(\d+)x(\d+))?(?:\*(\d+)(?:\/(\d+))?)?(?::(\d+))?$/);
                if (m) BUSTS.push({ id: +m[1], sw: +(m[2] || 0), file: m[3].trim(), cols: +(m[4] || 1), rows: +(m[5] || 1), frames: +(m[6] || 1), fps: +(m[7] || 15), cell: +(m[8] || 0) });
            });
        const BREATH = Number(P.BustBreath === undefined ? 1.4 : P.BustBreath) || 0;   // v1.3.8 % การหายใจของบัสต์ภาพนิ่ง
        const EM_OPA = Math.max(0, Math.min(255, Number(P.EmblemOpacity === undefined ? 140 : P.EmblemOpacity) || 0));   // v1.3.9
        const EMBLEMS = {};
        String(P.Emblems === undefined ? "1=Emblem_Khankhak;11=Emblem_Khankhak;3=Emblem_Kampang;4=Emblem_Boonma;9=Emblem_HerbDoctor;10=Emblem_ShieldGuard" : P.Emblems)
            .split(";").forEach(t => { const m = t.trim().match(/^(\d+)=(.+)$/); if (m) EMBLEMS[+m[1]] = m[2].trim(); });
        const bustOf = actor => {
            const list = BUSTS.filter(b => b.id === actor.actorId());
            return list.find(b => b.sw && $gameSwitches.value(b.sw)) || list.find(b => !b.sw) || null;
        };
        const emblemCanvas = (R, col, alpha) => {   // v1.3.9 ลายกนกดอกบัว (วาดด้วยโค้ด)
            const c = document.createElement("canvas"); c.width = c.height = R * 2 + 8;
            const x = c.getContext("2d"), cx = R + 4, cy = R + 4;
            x.fillStyle = col; x.strokeStyle = col; x.lineJoin = "round"; x.lineCap = "round";
            const petal = (r0, r1, w, fillA, lw) => {   // กลีบบัวปลายแหลม ชี้ตามแกน +x
                x.beginPath(); x.moveTo(r0, 0);
                x.bezierCurveTo(r0 + (r1 - r0) * 0.15, -w, r0 + (r1 - r0) * 0.72, -w * 0.95, r1, 0);
                x.bezierCurveTo(r0 + (r1 - r0) * 0.72, w * 0.95, r0 + (r1 - r0) * 0.15, w, r0, 0); x.closePath();
                x.globalAlpha = alpha * fillA; x.fill(); x.globalAlpha = alpha; x.lineWidth = lw; x.stroke();
            };
            const kanok = (r0, r1, h, lw) => {   // เปลวกนก: โค้ง S ไปปลายแหลม + ขดม้วนที่โคน
                x.beginPath(); x.moveTo(r0, -h);
                x.bezierCurveTo(r0 + (r1 - r0) * 0.45, -h * 1.1, r0 + (r1 - r0) * 0.6, h * 0.5, r1, -h * 0.15);
                x.bezierCurveTo(r0 + (r1 - r0) * 0.55, h * 1.1, r0 + (r1 - r0) * 0.2, h, r0, h);
                x.globalAlpha = alpha * 0.85; x.fill(); x.globalAlpha = alpha; x.lineWidth = lw; x.stroke();
                x.beginPath(); x.arc(r0 + h * 0.9, 0, h * 0.55, Math.PI * 0.3, Math.PI * 2.1); x.stroke();
            };
            const each = (n, off, fn) => { for (let k = 0; k < n; k++) { x.save(); x.translate(cx, cy); x.rotate(off + k * Math.PI * 2 / n); fn(k); x.restore(); } };
            // วงนอก 2 ชั้น
            x.globalAlpha = alpha; x.lineWidth = R * 0.035; x.beginPath(); x.arc(cx, cy, R * 0.97, 0, Math.PI * 2); x.stroke();
            x.lineWidth = R * 0.015; x.beginPath(); x.arc(cx, cy, R * 0.9, 0, Math.PI * 2); x.stroke();
            // เปลวกนกรอบวง
            each(24, 0, () => kanok(R * 0.79, R * 0.9, R * 0.055, R * 0.016));
            // กลีบบัวชั้นหลัง (เล็ก เยื้อง) + ชั้นหน้า (ใหญ่)
            each(8, Math.PI / 8, () => petal(R * 0.2, R * 0.68, R * 0.16, 0.6, R * 0.02));
            each(8, 0, () => { petal(R * 0.2, R * 0.8, R * 0.2, 0.95, R * 0.024); x.strokeStyle = "rgba(255,220,200,0.55)"; petal(R * 0.3, R * 0.66, R * 0.09, 0.0, R * 0.014); x.strokeStyle = col; });
            // เกสรกลาง
            x.globalAlpha = alpha; x.beginPath(); x.arc(cx, cy, R * 0.2, 0, Math.PI * 2); x.fill();
            x.globalAlpha = alpha * 0.9; x.fillStyle = "rgba(0,0,0,0.35)";
            each(10, 0, () => { x.beginPath(); x.arc(R * 0.12, 0, R * 0.025, 0, Math.PI * 2); x.fill(); });
            x.beginPath(); x.arc(cx, cy, R * 0.035, 0, Math.PI * 2); x.fill();
            x.globalAlpha = 1; return c;
        };
        const canvasBitmap = c => { const b = new Bitmap(c.width, c.height); b.context.drawImage(c, 0, 0); touch(b); return b; };

        class Sprite_LRBust extends Sprite {
            constructor() {
                super();
                this._actor = null; this._t = 0; this._k = 0; this.opacity = 0;
                const em = new Sprite(canvasBitmap(emblemCanvas(210, CRIMSON, 0.55)));
                em.anchor.set(0.5, 0.5); em.x = 210; em.y = 230; this._emblem = em; this.addChild(em);
                this._emDef = em.bitmap;
                const emg = new Sprite(); emg.anchor.set(0.5, 0.5); emg.x = 210; emg.y = 230; emg.blendMode = PIXI.BLEND_MODES.ADD; emg.visible = false; this._emGhost = emg; this.addChild(emg);   // v1.3.9 วงซ้อนจาง หมุนสวน
                const emi = new Sprite(); emi.anchor.set(0.5, 0.5); emi.x = 210; emi.y = 230; emi.blendMode = PIXI.BLEND_MODES.ADD; emi.visible = false; this._emImg = emi; this.addChild(emi);
                const beam = new Sprite(new Bitmap(440, 480)); this._beam = beam; this.addChild(beam);
                const bc = beam.bitmap.context;
                for (const [dx, a] of [[0, 0.26], [60, 0.16], [120, 0.1]]) {
                    paraPath(bc, -40 + dx, 0, 70, 480, 120);
                    const g = bc.createLinearGradient(0, 0, 0, 480); g.addColorStop(0, "rgba(255,206,120," + a + ")"); g.addColorStop(1, "rgba(255,206,120,0)");
                    bc.fillStyle = g; bc.fill();
                }
                touch(beam.bitmap);
                this._echo = new Sprite(); this._echo.anchor.set(0.5, 1); this._echo.x = 196; this._echo.y = 474; this.addChild(this._echo);
                this._echo2 = new Sprite(); this._echo2.anchor.set(0.5, 1); this._echo2.x = 212; this._echo2.y = 472; this._echo2.blendMode = PIXI.BLEND_MODES.ADD; this.addChild(this._echo2);
                this._img = new Sprite(); this._img.anchor.set(0.5, 1); this._img.x = 230; this._img.y = 470; this.addChild(this._img);
                this._plate = new Sprite(new Bitmap(360, 60)); this._plate.x = 50; this._plate.y = 362; this.addChild(this._plate);
                this.y = 40;
            }
            setActor(actor) {
                if (this._actor === actor) return;
                this._actor = actor; this._t = 0;
                if (!actor) return;
                const b = bustOf(actor);
                // v1.3.7 วงกลมลายไทยประจำตัว
                const ef = EMBLEMS[actor.actorId()];
                if (ef) {
                    const eb = ImageManager.loadPicture(ef);
                    const fit = () => {
                        if (this._actor !== actor) return;
                        // v1.3.9 ทำวงให้มีมิติ: กลางจาง (ตัวละครเด่น) ขอบนอกค่อย ๆ หาย ล่างจางลงหลังป้ายชื่อ
                        const W = eb.width, H = eb.height, sb = new Bitmap(W, H), c = sb.context, R = Math.min(W, H) / 2;
                        c.drawImage(eb.canvas || eb._canvas || eb._image, 0, 0);
                        c.globalCompositeOperation = "destination-in";
                        const rg = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R);
                        rg.addColorStop(0, "rgba(0,0,0,0.30)"); rg.addColorStop(0.42, "rgba(0,0,0,0.55)"); rg.addColorStop(0.62, "rgba(0,0,0,1)");
                        rg.addColorStop(0.86, "rgba(0,0,0,0.9)"); rg.addColorStop(1, "rgba(0,0,0,0.35)");
                        c.fillStyle = rg; c.fillRect(0, 0, W, H);
                        const lg = c.createLinearGradient(0, 0, 0, H);
                        lg.addColorStop(0, "rgba(0,0,0,1)"); lg.addColorStop(0.62, "rgba(0,0,0,0.85)"); lg.addColorStop(1, "rgba(0,0,0,0.25)");
                        c.fillStyle = lg; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-over"; touch(sb);
                        const k = 470 / Math.max(1, W); this._emK = k;
                        this._emImg.bitmap = sb; this._emImg.scale.set(k, k); this._emImg.visible = true;
                        this._emGhost.bitmap = sb; this._emGhost.scale.set(k * 1.14, k * 1.14); this._emGhost.visible = true;
                        this._emblem.visible = false;
                    };
                    if (eb.isReady()) fit(); else eb.addLoadListener(fit);
                } else { this._emImg.visible = false; this._emGhost.visible = false; this._emblem.visible = true; }
                const img = b ? ImageManager.loadPicture(b.file) : ImageManager.loadFace(actor.faceName());
                const go = () => { if (this._actor === actor) this.build(actor, b, img); };
                if (img.isReady()) go(); else img.addLoadListener(go);
            }
            build(actor, b, img) {
                const H = 400;
                let sx, sy, sw, sh;
                if (b) { sw = img.width / b.cols; sh = img.height / b.rows; sx = (b.cell % b.cols) * sw; sy = Math.floor(b.cell / b.cols) * sh; }
                else { const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight, fi = actor.faceIndex(); sw = pw; sh = ph; sx = (fi % 4) * pw; sy = Math.floor(fi / 4) * ph; }
                const sc = (b ? H : 300) / sh, dw = Math.round(sw * sc), dh = Math.round(sh * sc), m = 14;
                const bmp = new Bitmap(dw + m * 2, dh + m * 2), ctx = bmp.context, src = img.canvas || img._canvas || img._image;
                ctx.save(); ctx.shadowColor = "rgba(255,206,120,0.9)"; ctx.shadowBlur = 14;
                ctx.drawImage(src, sx, sy, sw, sh, m, m, dw, dh); ctx.restore();
                ctx.drawImage(src, sx, sy, sw, sh, m, m, dw, dh);
                touch(bmp); this._img.bitmap = bmp; this._img.scale.set(1, 1); this._anim = null; this._imgBaseY = 470;
                if (b && b.frames > 1) {   // v1.3.7 ภาพเคลื่อนไหวจากแผ่นเฟรม
                    this._img.bitmap = img; this._img.scale.set(sc, sc); this._img.setFrame(sx, sy, sw, sh);
                    this._anim = { b, sw, sh, f: 0 }; this._imgBaseY = 470 - m;
                }
                // เงาซ้อน: เงาทึบสีแดงเลือดหมูเยื้องซ้าย + เงาทองเรืองบาง ๆ
                const mk = (fill) => {
                    const e = new Bitmap(bmp.width, bmp.height), ec = e.context;
                    ec.drawImage(src, sx, sy, sw, sh, m, m, dw, dh);
                    ec.globalCompositeOperation = "source-in"; ec.fillStyle = fill; ec.fillRect(0, 0, e.width, e.height);
                    touch(e); return e;
                };
                this._echo.bitmap = mk("rgba(16,6,8,0.88)");
                this._echo2.bitmap = mk("rgba(255,196,100,0.30)");
                // ป้ายชื่อ
                const pb = this._plate.bitmap, pc = pb.context; pb.clear();
                pc.save(); paraPath(pc, 4, 6, 300, 46, 18);
                const g = pc.createLinearGradient(0, 0, 320, 0); g.addColorStop(0, "rgba(110,18,22,0.95)"); g.addColorStop(1, "rgba(40,8,10,0.88)");
                pc.fillStyle = g; pc.fill(); pc.lineWidth = 1.4; pc.strokeStyle = C.goldL; pc.stroke(); pc.restore();
                slantText(pc, actor.name(), 34, 31, { size: 28, color: "#fff4d6", stroke: 3.5, sc: "rgba(40,8,8,0.95)" });
                slantText(pc, TextManager.levelA + " " + actor.level, 290, 34, { size: 15, align: "right", color: C.goldL, stroke: 2 });
                touch(pb);
            }
            update() {
                super.update();
                const sc = SceneManager._scene, a = BattleManager.actor && BattleManager.actor();
                const on = !!a && sc && [sc._actorCommandWindow, sc._skillWindow, sc._itemWindow].some(w => w && w.active) && !uiBusy();
                if (on) this.setActor(a);
                this._k += ((on ? 1 : 0) - this._k) * 0.2;
                this.opacity = Math.round(255 * this._k);
                this.visible = this._k > 0.01;
                this.x = SW() - 440 + Math.round(90 * (1 - this._k));
                this._t++;
                // v1.4.1 ผู้ใช้: "ฉากนี้หมุนแรงเกิน อยากให้เนียนกว่านี้" → หมุนช้าลง ~3 เท่า, ตราซ้อนไม่หมุนสวนทาง, เต้น/กะพริบเบาลง
                const tt = this._t;
                this._emblem.rotation = tt * 0.0006;
                this._emImg.rotation = tt * 0.0005; this._emImg.opacity = EM_OPA + 14 * Math.sin(tt * 0.02);
                if (this._emK) { const p = this._emK * (1 + 0.006 * Math.sin(tt * 0.02)); this._emImg.scale.set(p, p); }
                this._emGhost.rotation = tt * 0.0003; this._emGhost.opacity = EM_OPA * 0.28;
                if (this._anim) {
                    const A = this._anim, fr = Math.floor(this._t * A.b.fps / 60) % A.b.frames;
                    if (fr !== A.f) { A.f = fr; const c = (A.b.cell + fr); this._img.setFrame((c % A.b.cols) * A.sw, Math.floor(c / A.b.cols) * A.sh, A.sw, A.sh); }
                    this._img.y = this._imgBaseY;
                } else {   // v1.3.8 หายใจ: ยึดฐานล่าง อกขยายขึ้นลงเบา ๆ
                    const br = Math.sin(this._t * 0.045), k = BREATH / 100;
                    this._img.scale.set(1 + k * 0.3 * br, 1 + k * br);
                    this._echo.scale.set(this._img.scale.x, this._img.scale.y); this._echo2.scale.set(this._img.scale.x, this._img.scale.y);
                    this._img.y = (this._imgBaseY || 470) + Math.sin(this._t * 0.045 + 1.2) * 1;
                }
                const sh = Math.sin(this._t * 0.03);
                this._echo.x = 186 - 60 * (1 - this._k) + sh * 3; this._echo.y = 462 + Math.sin(this._t * 0.04 + 0.6) * 2;
                this._echo2.x = 208 + sh * 2; this._echo2.y = 466; this._echo2.opacity = 140 + 60 * Math.sin(this._t * 0.07);
            }
        }
        class Sprite_LRSkillTitle extends Sprite {
            constructor() {
                super(new Bitmap(460, 380)); this.x = 6; this.y = 34; this._key = ""; this.opacity = 0;
                this._em = new Sprite(canvasBitmap(emblemCanvas(150, CRIMSON, 0.5))); this._em.anchor.set(0.5, 0.5); this._em.x = 160; this._em.y = 200;
                this.addChildAt(this._em, 0);
            }
            update() {
                super.update();
                const sc = SceneManager._scene;
                const sw = sc && sc._skillWindow, iw = sc && sc._itemWindow;
                const on = (sw && sw.active) || (iw && iw.active);
                this.opacity += on ? 40 : -50;
                this._em.rotation -= 0.0015;
                if (!on) return;
                let th = "", en = "";
                if (iw && iw.active) { th = TextManager.item; en = "ITEM"; }
                else { const st = sw._stypeId; th = ($dataSystem.skillTypes[st] || TextManager.skill).replace(/\\[A-Z]+\[[^\]]*\]/gi, ""); en = /เวท/.test(th) ? "MAGIC" : "SKILL"; }
                if (th + en === this._key) return;
                this._key = th + en;
                const b = this.bitmap, ctx = b.context; b.clear();
                slantText(ctx, th, 36, 70, { size: 60, color: "#fff8e6", stroke: 6, sc: "rgba(70,14,14,0.95)", base: "alphabetic" });
                const tw = (() => { ctx.save(); ctx.font = font(60); const w = ctx.measureText(th).width; ctx.restore(); return w; })();
                slantText(ctx, en, 36 + tw + 18, 62, { size: 18, color: C.goldL, stroke: 2.5, base: "alphabetic" });
                touch(b);
            }
        }
        const _cds2 = Scene_Battle.prototype.createDisplayObjects;
        Scene_Battle.prototype.createDisplayObjects = function() {
            _cds2.call(this);
            if (!sceneOk(this) || !this._lrUi) return;
            this._lrUi.addChildAt((this._lrBust = new Sprite_LRBust()), 0);
            this._lrUi.addChild((this._lrSkillTitle = new Sprite_LRSkillTitle()));
            ImageManager.loadSystem("IconSet");
            for (const a of $gameParty.battleMembers()) { const b = bustOf(a); if (b) ImageManager.loadPicture(b.file); if (EMBLEMS[a.actorId()]) ImageManager.loadPicture(EMBLEMS[a.actorId()]); }
        };
        // เมนูเลื่อนเข้าจากซ้าย
        const _sbUpd2 = Scene_Battle.prototype.update;
        Scene_Battle.prototype.update = function() {
            _sbUpd2.call(this);
            for (const w of [this._actorCommandWindow, this._partyCommandWindow]) {
                if (!w || !isSlantCmd(w) || w._lrSlide === undefined) continue;
                if (w._lrSlide < 1) { w._lrSlide = Math.min(1, w._lrSlide + 0.12); const e = 1 - Math.pow(1 - w._lrSlide, 3); w.x = Math.round(-70 * (1 - e)); }
            }
        };
    }

    //=========================================================================
    // v1.3 รูปแบบ "classy": ปาร์ตี้ซ้ายบน · หลอดบอสบน · ลำดับเทิร์นขวาบน · เป้าล็อกทอง
    //=========================================================================
    if (CLASSY) {
        // พื้นหลังรายชื่อปาร์ตี้: เงาเข้มไล่จางไปทางขวา
        Window_BattleStatus.prototype.lrDrawPanel = function(ctx, w, h) {
            if (CL_BOTTOM) {
                const gv = ctx.createLinearGradient(0, 0, 0, h);
                gv.addColorStop(0, "rgba(8,5,3,0.25)"); gv.addColorStop(0.35, "rgba(8,5,3,0.62)"); gv.addColorStop(1, "rgba(8,5,3,0.72)");
                ctx.fillStyle = gv; ctx.fillRect(0, 0, w, h);
                const gl = ctx.createLinearGradient(0, 0, w, 0);
                gl.addColorStop(0, rgba(C.gold, 0)); gl.addColorStop(0.2, rgba(C.gold, 0.85)); gl.addColorStop(0.8, rgba(C.gold, 0.85)); gl.addColorStop(1, rgba(C.gold, 0));
                ctx.fillStyle = gl; ctx.fillRect(0, 0, w, 1);
                return;
            }
            const g = ctx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(8,5,3,0.62)"); g.addColorStop(0.7, "rgba(8,5,3,0.3)"); g.addColorStop(1, "rgba(8,5,3,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        };
        // เคอร์เซอร์แถวคนที่ถึงตา: แถบแดงเลือดหมูไล่จาง + ขีดทองซ้าย
        const _rcC = Window.prototype._refreshCursor;
        Window.prototype._refreshCursor = function() {
            if (this._lrCursor !== "plist") return _rcC.call(this);
            const r = this._cursorRect, sp = this._cursorSprite;
            for (const ch of sp.children) ch.bitmap = null;
            const w = Math.round(r.width), h = Math.round(r.height);
            if (w <= 0 || h <= 0) { sp.bitmap = null; sp._lrKey = ""; sp.setFrame(0, 0, 0, 0); return; }
            const key = "plist:" + w + "x" + h;
            if (sp._lrKey !== key || !sp.bitmap) {
                sp._lrKey = key;
                const m = 4, bmp = new Bitmap(w + m * 2, h + m * 2), ctx = bmp.context;
                const g = ctx.createLinearGradient(m, 0, m + w, 0);
                g.addColorStop(0, "rgba(130,22,28,0.78)"); g.addColorStop(0.6, "rgba(120,20,26,0.3)"); g.addColorStop(1, "rgba(120,20,26,0)");
                ctx.fillStyle = g; ctx.fillRect(m, m + 1, w, h - 2);
                const gl = ctx.createLinearGradient(m, 0, m + w, 0);
                gl.addColorStop(0, rgba(C.goldL, 0.95)); gl.addColorStop(1, rgba(C.goldL, 0));
                ctx.fillStyle = gl; ctx.fillRect(m, m, w, 1); ctx.fillRect(m, m + h - 1, w * 0.6, 1);
                ctx.fillStyle = C.goldL; ctx.fillRect(m, m, 2, h);
                touch(bmp); sp.bitmap = bmp; sp._lrM = m;
            }
            sp.setFrame(0, 0, sp.bitmap.width, sp.bitmap.height);
            sp.move(r.x - sp._lrM, r.y - sp._lrM);
        };
        const _cawC = Scene_Battle.prototype.createAllWindows;
        Scene_Battle.prototype.createAllWindows = function() {
            _cawC.call(this);
            if (!sceneOk(this)) return;
            for (const w of [this._statusWindow, this._actorWindow]) if (w) { w._lrCursor = "plist"; w._refreshCursor(); }
        };

        //------------------------------------------------------------ ตำแหน่งเมนู/สกิล (ล่างซ้าย)
        if (SLANT) {
            const C_W = 380, C_RH = 32, S_RH = 36, ROWS = 5;
            const listH = ROWS * S_RH + 16;
            const helpH = sc => sc.calcWindowHeight ? sc.calcWindowHeight(2, false) : 88;
            const listY = sc => (CL_BOTTOM ? statusRect().y - 6 : SH() - 4) - listH - helpH(sc);
            wrapRect("skillWindowRect", function() { return new Rectangle(150, listY(this), 560, listH); });
            wrapRect("itemWindowRect", function() { return new Rectangle(130, listY(this), 580, listH); });
            wrapRect("helpWindowRect", function() { return new Rectangle(112, listY(this) + listH + 2, 620, helpH(this)); });
            const _lpcC = Scene_Battle.prototype.lrPlaceCommand;
            Scene_Battle.prototype.lrPlaceCommand = function(win, index) {
                if (!isSlantCmd(win)) return _lpcC.call(this, win, index);
                const top = CL_BOTTOM ? 96 : statusRect().y + statusRect().height + 6;
                const bottom = CL_BOTTOM ? statusRect().y - 6 : SH() - 8;
                const fit = Math.max(3, Math.floor((bottom - top - win.padding * 2) / C_RH));
                const rows = Math.max(1, Math.min(fit, win.maxItems()));
                const h = rows * C_RH + win.padding * 2;
                const y = Math.max(top, bottom - h);
                if (win.height !== h || win.width !== C_W) { win.move(0, y, C_W, h); win.createContents(); win.refresh(); }
                win._lrBaseX = 0; win.y = y; win._lrSlide = 0; win.x = -70;
                if (win._lrPanel) win.lrSyncPanel(true);
            };
            const _cdsT = Scene_Battle.prototype.createDisplayObjects;
            Scene_Battle.prototype.createDisplayObjects = function() {
                _cdsT.call(this);
                if (!sceneOk(this) || !this._lrSkillTitle) return;
                this._lrSkillTitle.x = 150; this._lrSkillTitle.y = listY(this) - 88;
            };
        }

        //------------------------------------------------------------ แบนเนอร์เลือกเป้าหมาย: ใต้หลอดบอสเสมอ
        const _bnU = Sprite_LRBanner.prototype.update;
        Sprite_LRBanner.prototype.update = function() { _bnU.call(this); this.y = 66; };

        //------------------------------------------------------------ หลอดบอส
        class Sprite_LRBossBar extends Sprite {
            constructor() {
                super(new Bitmap(440, 64)); this.opacity = 0; this._boss = null; this._key = ""; this._val = NaN; this._lag = NaN; this._t = 0;
                this.x = Math.round((SW() - 440) / 2); this.y = 4;
            }
            pick() {
                const list = $gameTroop.members().filter(e => e.isAlive() && e.isAppeared() && isBoss(e));
                return list[0] || null;
            }
            update() {
                super.update();
                this._t++;
                if (this._t % 10 === 1 || (this._boss && !this._boss.isAlive())) { const b = this.pick(); if (b !== this._boss) { this._boss = b; this._val = NaN; } }
                const e = this._boss;
                const show = !!e && !uiBusy() && BattleManager._phase !== "battleEnd";
                this.opacity += show ? 24 : -24;
                if (!e) return;
                const mx = e.mhp || 1;
                if (isNaN(this._val)) { this._val = e.hp; this._lag = e.hp; }
                this._val += (e.hp - this._val) * 0.25; if (Math.abs(e.hp - this._val) < 0.5) this._val = e.hp;
                if (this._lag < this._val) this._lag = this._val;
                else if (this._lag > this._val) { this._w = (this._w || 0) + 1; if (this._w > 24) this._lag = Math.max(this._val, this._lag - mx * 0.01); }
                if (this._lag <= this._val) this._w = 0;
                const sh = e.currentBreakShield && e.isAffectedByBreakShield && e.isAffectedByBreakShield() ? e.currentBreakShield() : 0;
                if (sh > (this._shMax || 0)) this._shMax = sh;
                const k = [Math.round(this._val), Math.round(this._lag), sh, e.name()].join("|");
                if (k !== this._key) { this._key = k; this.redraw(e, sh); }
            }
            redraw(e, sh) {
                const b = this.bitmap, ctx = b.context; b.clear();
                const x = 20, w = 400, y = 8;
                LRUI.laikhit(ctx, x + w / 2, y + 1, 150, C.goldL);
                const name = e.originalName ? e.originalName() : e.name().replace(/^Lv\s*\d+\s*/i, "");
                slantText(ctx, name, x + 4, y + 18, { size: 17, color: "#fff4d6", stroke: 3.5, sc: "rgba(40,8,8,0.95)" });
                const lv = e.level !== undefined && (!e.isShowEnemyLevel || e.isShowEnemyLevel()) ? e.level : null;
                if (lv !== null) LRUI.text(ctx, TextManager.levelA + " " + lv, x + w, y + 19, { size: 12, align: "right", color: C.gold, stroke: 2.5 });
                const by = y + 30, mx = e.mhp || 1, rate = this._val / mx, lag = this._lag / mx;
                ctx.fillStyle = "rgba(0,0,0,0.7)"; ctx.fillRect(x, by, w, 7);
                if (lag > rate) { ctx.fillStyle = "rgba(255,230,190,0.85)"; ctx.fillRect(x, by, w * lag, 7); }
                if (rate > 0) {
                    const g = ctx.createLinearGradient(x, 0, x + w * rate, 0); g.addColorStop(0, "#8a141a"); g.addColorStop(1, rate <= 0.3 ? "#ff5a3c" : "#ec6a44");
                    ctx.fillStyle = g; ctx.fillRect(x, by, w * rate, 7);
                    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(x, by, w * rate, 1);
                }
                ctx.strokeStyle = C.goldD; ctx.lineWidth = 1; ctx.strokeRect(x - 0.5, by - 0.5, w + 1, 8);
                const max = Math.max(sh, this._shMax || 0);
                if (max > 0) {
                    for (let i = 0; i < Math.min(max, 12); i++) {
                        diamondPath(ctx, x + 6 + i * 13, by + 17, 4.6);
                        ctx.fillStyle = i < sh ? "#7ab8ff" : "rgba(30,30,40,0.9)"; ctx.fill();
                        ctx.lineWidth = 1; ctx.strokeStyle = C.goldD; ctx.stroke();
                    }
                    if (sh <= 0) LRUI.text(ctx, "BREAK!", x + 12 + Math.min(max, 12) * 13, by + 17.5, { size: 12, color: "#ffd27a", stroke: 3 });
                }
                touch(b);
            }
        }
        //------------------------------------------------------------ เป้าล็อกทอง
        const reticleCanvas = R => {
            const c = document.createElement("canvas"); c.width = c.height = Math.ceil(R * 3); const x = c.getContext("2d"), m = c.width / 2;
            x.strokeStyle = C.goldL; x.lineWidth = 1.8; x.beginPath(); x.arc(m, m, R, 0, Math.PI * 2); x.stroke();
            x.globalAlpha = 0.6; x.lineWidth = 1; x.beginPath(); x.arc(m, m, R * 0.7, 0, Math.PI * 2); x.stroke(); x.globalAlpha = 1;
            for (let k = 0; k < 4; k++) {
                const a = Math.PI / 4 + k * Math.PI / 2;
                x.beginPath(); x.moveTo(m + Math.cos(a) * R * 0.45, m + Math.sin(a) * R * 0.45); x.lineTo(m + Math.cos(a) * R * 1.3, m + Math.sin(a) * R * 1.3);
                x.lineWidth = 1.4; x.stroke();
            }
            return c;
        };
        const diaCanvas = R => {
            const c = document.createElement("canvas"); c.width = c.height = Math.ceil(R * 3); const x = c.getContext("2d"), m = c.width / 2;
            for (let k = 0; k < 4; k++) {
                const a = k * Math.PI / 2; diamondPath(x, m + Math.cos(a) * R * 1.12, m + Math.sin(a) * R * 1.12, 6.5);
                x.fillStyle = "rgba(110,20,26,0.95)"; x.fill(); x.lineWidth = 1.2; x.strokeStyle = C.goldL; x.stroke();
            }
            diamondPath(x, m, m, R * 0.22); x.fillStyle = "rgba(255,210,120,0.25)"; x.fill(); x.lineWidth = 1.3; x.strokeStyle = C.goldL; x.stroke();
            return c;
        };
        const cvBmp = c => { const b = new Bitmap(c.width, c.height); b.context.drawImage(c, 0, 0); touch(b); return b; };
        class Sprite_LRReticle extends Sprite {
            constructor() {
                super(); this.opacity = 0; this._t = 0; this._cx = NaN; this._cy = NaN;
                this._ring = new Sprite(cvBmp(reticleCanvas(36))); this._ring.anchor.set(0.5, 0.5); this.addChild(this._ring);
                this._dia = new Sprite(cvBmp(diaCanvas(36))); this._dia.anchor.set(0.5, 0.5); this.addChild(this._dia);
            }
            target() {
                const sc = SceneManager._scene, ew = sc && sc._enemyWindow;
                if (!ew || !ew.active) return null;
                const e = ew.enemy ? ew.enemy() : null;
                return e && e.isAlive() ? e : null;
            }
            update() {
                super.update();
                this._t++;
                const e = this.target();
                this.opacity += e ? 40 : -50;
                if (!e) return;
                const sp = enemySprite(e); if (!sp) return;
                let b = null; try { b = sp.getBounds(); } catch (er) { b = null; }
                const ok = b && b.height > 8 && b.height < 900 && isFinite(b.y);
                const tx = ok ? b.x + b.width / 2 : sp.x, ty = ok ? b.y + b.height * 0.42 : sp.y - 60;
                if (isNaN(this._cx)) { this._cx = tx; this._cy = ty; }
                this._cx += (tx - this._cx) * 0.3; this._cy += (ty - this._cy) * 0.3;
                this.x = Math.round(this._cx); this.y = Math.round(this._cy);
                this._ring.rotation = this._t * 0.012;
                const s = 1 + 0.04 * Math.sin(this._t * 0.1); this._dia.scale.set(s, s);
            }
        }
        //------------------------------------------------------------ วางชิ้นส่วนบนฉาก
        const _cdsC = Scene_Battle.prototype.createDisplayObjects;
        Scene_Battle.prototype.createDisplayObjects = function() {
            _cdsC.call(this);
            if (!sceneOk(this) || !this._lrUi) return;
            this._lrUi.addChild((this._lrBoss = new Sprite_LRBossBar()));
            this._lrUi.addChild((this._lrReticle = new Sprite_LRReticle()));
            const t = this._lrTurn;
            if (t) {
                t._W = 280; t.x = SW() - t._W - 34; t.y = 4;
                t._bg.bitmap = new Bitmap(t._W + 40, 48); t.drawBg();
            }
        };
        window.Sprite_LRBossBar = Sprite_LRBossBar; window.Sprite_LRReticle = Sprite_LRReticle;

        //------------------------------------------------------------ v1.3.1 แถบชื่อท่า (Log) ไม่ทับรายชื่อปาร์ตี้
        wrapRect("logWindowRect", function(_f) {
            const r = _f.call(this), x = CL_BOTTOM ? 220 : statusRect().x + statusRect().width + 12;
            return new Rectangle(x, r.y, Math.max(240, SW() - x * 2), r.height);
        });

        //------------------------------------------------------------ v1.3.1 ฝ่ายเราโดนตี: แถวกระพริบแดง+สั่น / ตัวเลขดาเมจข้างแถว
        const rowCenter = actor => {
            const i = $gameParty.battleMembers().indexOf(actor);
            if (i < 0) return null;
            const sc = SceneManager._scene, w = sc && sc._statusWindow;
            if (w && w.itemRect) { const r = w.itemRect(i); return { i, x: w.x + w.padding + r.x + r.width, y: w.y + w.padding + r.y + r.height / 2, left: w.x + w.padding + r.x, top: w.y + w.padding + r.y, w: r.width }; }
            const R = statusRect(); return { i, x: R.x + R.width, y: R.y + 6 + i * CL_ROW + CL_ROW / 2 };
        };
        const _pdA = Game_Actor.prototype.performDamage;
        Game_Actor.prototype.performDamage = function() { _pdA.call(this); this._lrHitT = 26; };
        const _cdsA = Sprite_Battler.prototype.createDamageSprite;
        if (_cdsA) Sprite_Battler.prototype.createDamageSprite = function() {
            _cdsA.apply(this, arguments);
            const b = this._battler;
            if (!b || !b.isActor || !b.isActor() || ($gameSystem.isSideView && $gameSystem.isSideView())) return;
            const list = this._damages || [], sp = list[list.length - 1];
            const rc = rowCenter(b);
            if (!sp || !rc || !sp.parent) return;
            const stack = list.filter(d => d && d.parent && d._lrRowPop).length;
            const p = CL_BOTTOM && rc.left !== undefined
                ? sp.parent.toLocal(new Point(rc.left + rc.w * 0.5 + stack * 12, rc.top - 2 - stack * 10))
                : sp.parent.toLocal(new Point(rc.x + 52 + stack * 12, rc.y + 46 - stack * 8));
            sp.x = p.x; sp.y = p.y; sp._lrRowPop = true;
        };
        // แผ่นแดงไล่จาง + สั่น ทับแถวที่โดนตี
        let hitBmp = null;
        const hitBitmap = () => {
            if (hitBmp) return hitBmp;
            const w = 300, h = CL_ROW, b = new Bitmap(w, h), ctx = b.context;
            const g = ctx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(255,40,30,0.75)"); g.addColorStop(0.55, "rgba(220,30,24,0.35)"); g.addColorStop(1, "rgba(200,20,20,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 2, w, h - 4);
            ctx.fillStyle = "rgba(255,200,170,0.9)"; ctx.fillRect(0, 2, 3, h - 4);
            touch(b); return (hitBmp = b);
        };
        const _sbwU = Window_BattleStatus.prototype.update;
        Window_BattleStatus.prototype.update = function() {
            _sbwU.call(this);
            if (!(isStatus(this) && inScene())) return;
            if (!this._lrHitSprites) {
                this._lrHitSprites = [];
                for (let i = 0; i < 8; i++) { const s = new Sprite(hitBitmap()); s.blendMode = 1; s.opacity = 0; this.addChild(s); this._lrHitSprites.push(s); }
            }
            const mem = $gameParty.battleMembers();
            for (let i = 0; i < this._lrHitSprites.length; i++) {
                const s = this._lrHitSprites[i], a = mem[i];
                const t = a && a._lrHitT > 0 ? a._lrHitT-- : 0;
                if (!t) { s.opacity = 0; continue; }
                const r = this.itemRect(i);
                s.x = this.padding + r.x + (t > 10 ? Math.round(Math.sin(t * 1.9) * 3) : 0);
                s.y = this.padding + r.y; s.scale.x = r.width / 300; s.scale.y = r.height / CL_ROW;
                s.opacity = Math.min(255, t * 14);
            }
        };

        //------------------------------------------------------------ v1.3.4 ซ่อน "ทำซ้ำ" (ห่อชั้นนอกสุดตอนบูต ให้ทำงานหลัง LR_BattleQuick เสมอ)
        if (bool(P.HideRepeat, true)) {
            const _sbs = Scene_Boot.prototype.start;
            Scene_Boot.prototype.start = function() {
                _sbs.apply(this, arguments);
                if (Window_ActorCommand.prototype._lrNoRepeat) return;
                Window_ActorCommand.prototype._lrNoRepeat = true;
                const _mcl = Window_ActorCommand.prototype.makeCommandList;
                Window_ActorCommand.prototype.makeCommandList = function() {
                    _mcl.apply(this, arguments);
                    if (this._list) this._list = this._list.filter(c => c && c.symbol !== "lrRepeat");
                };
            };
        }
        //------------------------------------------------------------ v1.3.4 นิ้วชี้ทอง (เฉพาะฉากต่อสู้ เมนูเฉียง)
        const HAND = bool(P.HandCursor, true);
        let handBmp = null;
        const handBitmap = () => {
            if (handBmp) return handBmp;
            const W = 46, H = 28, b = new Bitmap(W, H), x = b.context;
            const path = () => {
                x.beginPath();
                // นิ้วชี้ยาวชี้ขวา
                x.moveTo(20, 8); x.lineTo(40, 8); x.quadraticCurveTo(45, 8, 45, 11.5); x.quadraticCurveTo(45, 15, 40, 15); x.lineTo(26, 15);
                // นิ้วที่พับ 3 นิ้ว
                x.lineTo(27, 16); x.quadraticCurveTo(30, 18.5, 27, 21); x.lineTo(26, 21); x.quadraticCurveTo(28.5, 23.5, 25.5, 25.5);
                x.lineTo(14, 26); x.quadraticCurveTo(7, 26, 5, 21);
                // ข้อมือ
                x.lineTo(1, 21); x.lineTo(1, 9); x.lineTo(6, 9);
                // นิ้วโป้งพาดบน
                x.quadraticCurveTo(10, 4, 15, 4.5); x.quadraticCurveTo(19, 5, 20, 8);
                x.closePath();
            };
            x.save(); x.shadowColor = "rgba(0,0,0,0.6)"; x.shadowBlur = 4; x.shadowOffsetY = 1;
            path(); const g = x.createLinearGradient(0, 4, 0, 26); g.addColorStop(0, "#fff3c4"); g.addColorStop(0.45, "#f0c75a"); g.addColorStop(1, "#a8701e");
            x.fillStyle = g; x.fill(); x.restore();
            path(); x.lineWidth = 1.4; x.strokeStyle = "#3a2208"; x.stroke();
            x.strokeStyle = "rgba(90,50,10,0.75)"; x.lineWidth = 1;
            x.beginPath(); x.moveTo(26, 15); x.quadraticCurveTo(20, 16, 17, 17); x.moveTo(26, 21); x.quadraticCurveTo(20, 21, 16, 21.5); x.stroke();
            x.fillStyle = "#7a1418"; x.fillRect(1, 9, 4, 12); x.fillStyle = C.goldL; x.fillRect(4.5, 9, 1, 12);
            touch(b); return (handBmp = b);
        };
        const _wsU = Window_Selectable.prototype.update;
        Window_Selectable.prototype.update = function() {
            _wsU.apply(this, arguments);
            if (!HAND || !inScene()) return;
            const slant = isSlantCmd(this) || isSlantSkill(this);
            if (!slant) { if (this._lrHand) this._lrHand.visible = false; return; }
            if (!this._lrHand) { this._lrHand = new Sprite(handBitmap()); this._lrHand.anchor.set(1, 0.5); this.addChild(this._lrHand); this._lrHandT = 0; }
            const h = this._lrHand, idx = this.index();
            const show = this.active && this.isOpen() && this.visible && idx >= 0 && this.openness >= 255;
            h.visible = show;
            if (!show) return;
            const r = this.itemRect(idx), off = rowOff(this, idx);
            const tx = this.padding + (off === null ? r.x : off) - 2, ty = this.padding + r.y + r.height / 2;
            this._lrHandT++;
            h.x = Math.round(tx - 3 - 3 * (0.5 + 0.5 * Math.sin(this._lrHandT * 0.15)));
            h.y = Math.round(ty);
        };
        //------------------------------------------------------------ v1.3.1 ลูกศร (MenuCursor) ชิดแถวเฉียงที่เลือก
        const rowOff = (w, index) => {
            if (isSlantCmd(w)) { const n = w.maxItems(), top = w.topIndex ? w.topIndex() : 0; return 8 + (Math.min(n, 10) - 1 - (index - top)) * 7 - 6; }
            if (isSlantSkill(w)) return 8 + Math.max(0, 5 - (index - w.topIndex())) * 6;
            return null;
        };
        if (window.Sprite_MenuCursor) {
            const _mcU = Sprite_MenuCursor.prototype.update;
            Sprite_MenuCursor.prototype.update = function() {
                _mcU.apply(this, arguments);
                const w = this.parent;
                if (!w || w._menuCursorSprite !== this || !inScene()) return;
                const idx = w.index ? w.index() : -1;
                if (idx < 0) return;
                const off = rowOff(w, idx);
                if (off === null) return;
                if (HAND) { this.visible = false; return; }
                const r = w.itemRect(idx);
                this.x += off - r.x - 8;
            };
        }
    }

    // ===================================================================
    // v-SpeedLines: เส้นความเร็วสีฟ้า "วิงๆ" ตอนพญาคันคากใช้ทักษะ (ค่าเริ่มอยู่ในโค้ด)
    //  - ขึ้นหลังคัตอินจบ ระหว่างท่าทำงาน แล้วค่อยจางเมื่อจบแอ็กชัน
    //  - Note สกิล <No Speed Lines> = ไม่แสดง ; <Speed Lines> = บังคับแสดง (ตัวละครไหนก็ได้)
    (() => {
        const SL_ACTORS = [1, 11];             // พญาคันคาก (กบ / ร่างคน)
        const SL_SKIP = [1, 2];                // โจมตีปกติ / ป้องกัน
        const SL_COLOR = [90, 184, 255];       // ฟ้า
        const SL_MAX = 150;                    // เฟรมสูงสุด
        const want = (subject, action) => {
            if (!subject || !action || !subject.isActor || !subject.isActor() || !action.isSkill()) return false;
            const it = action.item(); if (!it) return false;
            if (/<No Speed Lines>/i.test(it.note || "")) return false;
            if (/<Speed Lines>/i.test(it.note || "")) return true;
            return SL_ACTORS.includes(subject.actorId()) && !SL_SKIP.includes(it.id);
        };
        class Sprite_LRSpeedLines extends Sprite {
            constructor() {
                super(new Bitmap(Graphics.width, Graphics.height));
                this.blendMode = 1; this.opacity = 0; this._t = 0; this._on = false; this._life = 0; this._seed = 1;
            }
            start() { this._on = true; this._life = 0; }
            stop() { this._on = false; }
            rnd() { this._seed = (this._seed * 1664525 + 1013904223) >>> 0; return this._seed / 4294967296; }
            redraw() {
                const b = this.bitmap, c = b.context, W = b.width, H = b.height, cx = W / 2, cy = H * 0.44;
                c.clearRect(0, 0, W, H);
                const R = Math.hypot(W, H) * 0.62, N = 96;
                for (let i = 0; i < N; i++) {
                    const a = this.rnd() * Math.PI * 2, rin = R * (0.42 + this.rnd() * 0.38), w = 2 + this.rnd() * 9;
                    const x0 = cx + Math.cos(a) * rin, y0 = cy + Math.sin(a) * rin * 0.62;
                    const x1 = cx + Math.cos(a) * R * 1.25, y1 = cy + Math.sin(a) * R * 1.25 * 0.62;
                    const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
                    const g = c.createLinearGradient(x0, y0, x1, y1);
                    const white = this.rnd() < 0.18, col = white ? "235,248,255" : SL_COLOR.join(",");
                    g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(0.35, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0.95)`);
                    c.fillStyle = g; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 + nx, y1 + ny); c.lineTo(x1 - nx, y1 - ny); c.closePath(); c.fill();
                }
                b._baseTexture.update();
            }
            update() {
                super.update();
                this._t++;
                if (this._on) { this._life++; if (this._life > SL_MAX) this._on = false; }
                const target = this._on ? 255 : 0;
                this.opacity += (target - this.opacity) * (this._on ? 0.35 : 0.18);
                if (this.opacity < 2) { this.visible = false; return; }
                this.visible = true;
                if (this._t % 2 === 0) this.redraw();   // สุ่มใหม่ทุก 2 เฟรม = วิบวับ
                this.scale.set(1 + (this._t % 4) * 0.004);
                this.x = -Graphics.width * (this.scale.x - 1) / 2; this.y = -Graphics.height * (this.scale.y - 1) / 2;
            }
        }
        window.Sprite_LRSpeedLines = Sprite_LRSpeedLines;
        const _cdo = Scene_Battle.prototype.createDisplayObjects;
        Scene_Battle.prototype.createDisplayObjects = function() {
            _cdo.call(this);
            this._lrSpeed = new Sprite_LRSpeedLines();
            const wi = this._windowLayer ? this.getChildIndex(this._windowLayer) : this.children.length;
            this.addChildAt(this._lrSpeed, wi);
        };
        const _upd = Scene_Battle.prototype.update;
        Scene_Battle.prototype.update = function() {
            _upd.call(this);
            const sp = this._lrSpeed; if (!sp) return;
            const bm = BattleManager, lw = this._logWindow;
            const acting = bm._phase === "action" && want(bm._subject, bm._action);
            const cutin = lw && lw._waitMode === "effect";   // คัตอินกำลังเล่น → รอให้จบก่อน
            if (acting && !cutin && !sp._on && !bm._lrSpeedDone) { sp.start(); bm._lrSpeedDone = true; }
            if (!acting && sp._on) sp.stop();
        };
        const _sa = BattleManager.startAction;
        BattleManager.startAction = function() { this._lrSpeedDone = false; _sa.call(this); };
    })();
})();
