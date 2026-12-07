/*:
 * @target MZ
 * @plugindesc v2.3 หน้าสถานะรวมแบบ SJ (ดำ-ทอง + ลายรดน้ำ + ฝุ่นทอง) + แท็บ "กราฟ" ในหน้าสถานะ (VisuMZ_1_ElementStatusCore)
 * @author LR
 * @orderAfter VisuMZ_1_ElementStatusCore
 *
 * @param Deck
 * @text หน้าสถานะรวม (v2.0)
 * @desc เปิด "สถานะ" แล้วเข้าหน้ารวมแบบ Strange Journey ก่อน (Shift/OK = หน้าแท็บเดิม)
 * @type boolean
 * @default true
 *
 * @param DeckBusts
 * @text ภาพตัวละครหน้ารวม
 * @desc actorId=ไฟล์ใน img/pictures คั่นด้วย ; ("1/s1=" = ใช้เมื่อสวิตช์ 1 เปิด) ไม่มี = Bust_<ชื่อหน้า> หรือภาพหน้า ; ว่าง = ค่าในโค้ด
 * @default 
 *
 * @param DeckEmblems
 * @text ตราหลังรูปหน้ารวม
 * @desc actorId=ไฟล์ใน img/pictures คั่นด้วย ; ไม่มี = วงลายบัววาดเอง ; ว่าง = ค่าในโค้ด
 * @default 
 *
 * @param DeckElements
 * @text ธาตุในหน้ารวม (ID)
 * @desc ว่าง = 1,2,3,4,5,6,7,8,9
 * @default 
 *
 * @param DeckParams
 * @text ค่าพลังในหน้ารวม (ID)
 * @desc 2 โจมตี 3 ป้องกัน 4 เวท 5 ต้านเวท 6 ความเร็ว 7 โชค ; ว่าง = 2,3,4,5,6,7
 * @default 
 *
 * @param DeckMural
 * @text ลายรดน้ำพื้นหลัง (v2.1)
 * @desc ไฟล์ใน img/pictures ; ว่าง = Deck_Mural ; none = ปิด
 * @default 
 *
 * @param DeckYantra
 * @text ยันต์หมุนหลังรูป (v2.1)
 * @desc ไฟล์ใน img/pictures ; ว่าง = Deck_Yantra ; none = ปิด
 * @default 
 *
 * @param DeckElementIcons
 * @text ไอคอนธาตุหน้าสถานะ (v2.3)
 * @desc ธาตุ:ช่องไอคอน คั่นด้วย , ; ว่าง = ไอคอนลายไทย 1:498 … 9:506 (IconSet แถวล่าง) ; none = ใช้ ElementIcons เดิม
 * @default 
 *
 * @param DeckDust
 * @text ฝุ่นทองลอย (v2.2)
 * @desc จำนวนเม็ดฝุ่นทองเล็ก ๆ ลอยช้า ๆ ทั้งแผง ; ว่าง = 46 ; 0 = ปิด
 * @default 
 *
 * @param DeckSparks
 * @text ประกายฟ้ารอบวงเวท (v2.2)
 * @desc ว่าง = 10 ; 0 = ปิด
 * @default 
 *
 * @param DeckTitleFont
 * @text ฟอนต์หัวเรื่อง/ชื่อ
 * @desc ไฟล์ในโฟลเดอร์ fonts ; ว่าง = Taviraj-Black.ttf
 * @default 
 *
 * @param Text
 * @text ชื่อแท็บ
 * @default กราฟ
 *
 * @param Icon
 * @text ไอคอนแท็บ
 * @type number
 * @default 73
 *
 * @param InsertAfter
 * @text วางแท็บต่อจาก (Symbol)
 * @desc Symbol ของแท็บเดิมที่จะวางแท็บนี้ต่อท้าย เช่น parameters / elements (ว่าง = ก่อนปุ่มเสร็จสิ้น)
 * @default elements
 *
 * @param Params
 * @text ค่าพลังบนกราฟ (ID คั่นด้วย ,)
 * @desc 0 HP 1 MP 2 โจมตี 3 ป้องกัน 4 เวท 5 ต้านเวท 6 ความเร็ว 7 โชค
 * @default 2,3,4,5,6,7
 *
 * @param ParamMax
 * @text ค่าเต็มของกราฟค่าพลัง
 * @desc 0 = อัตโนมัติ (ค่าสูงสุดในปาร์ตี้ ปัดขึ้นทีละ 10) ใส่ตัวเลข = สเกลคงที่
 * @type number
 * @default 0
 *
 * @param Elements
 * @text ธาตุบนกราฟ (ID คั่นด้วย ,)
 * @desc ว่าง = ไม่แสดงกราฟธาตุ
 * @default 2,3,4,5,6,7,8,9
 *
 * @param ElementIcons
 * @text ไอคอนธาตุ (ID:ไอคอน)
 * @default 1:76,2:64,3:65,4:66,5:67,6:68,7:69,8:70,9:71,10:107,11:98
 *
 * @param States
 * @text สถานะบนกราฟต้านสถานะ (v1.2)
 * @desc ID คั่นด้วย , ว่าง = ไม่มีแท็บต้านสถานะ
 * @default 1,4,5,6,7,8,9,10,12
 *
 * @param StateText
 * @text ชื่อแท็บต้านสถานะ
 * @default ต้านสถานะ
 *
 * @param StateIcon
 * @text ไอคอนแท็บต้านสถานะ
 * @type number
 * @default 2
 *
 * @param StateColor
 * @text สีกราฟต้านสถานะ
 * @default #88aaff
 *
 * @param ParamColor
 * @text สีกราฟค่าพลัง
 * @default #ffcc44
 *
 * @param ElementColor
 * @text สีกราฟธาตุ
 * @default #66ddaa
 *
 * @param GridShape
 * @text รูปเส้นตาราง
 * @type select
 * @option circle
 * @option polygon
 * @desc circle = วงกลมซ้อน (แบบเรดาร์) ; polygon = หกเหลี่ยม
 * @default circle
 *
 * @param Highlight
 * @text เน้นค่าพลังที่เก่งสุด
 * @type boolean
 * @default true
 *
 * @help
 * v2.0 หน้าสถานะรวม (สไตล์ Strange Journey โทนดำ-ทองลายรดน้ำ)
 *   เลือก "สถานะ" ในเมนู → หน้าเดียวเห็นครบ: ฉายา ชื่อ เลเวล HP/MP/EXP
 *   ความต้านทาน 9 ธาตุ (อ่อน/ต้าน/กัน/ดูด) แถบค่าพลัง สกิล+คำอธิบาย ภาพตัวละคร และแถบทีม
 *   Q/W (LB/RB) หรือแตะชื่อในทีม = สลับตัว ; Shift / OK / แตะรูป = หน้าแท็บเดิม (หน้า 2)
 *   ภาพ: DeckBusts (Bust2D_*) → Bust_<ชื่อหน้า> → ภาพหน้า ; ตราหลังรูป: DeckEmblems
 *   ปิดได้ที่พารามิเตอร์ Deck = false
 * v2.3 ไอคอนธาตุลายไทย (เหรียญรักดำขอบทอง) ใน IconSet ช่อง 498–506 ใช้เฉพาะหน้าสถานะรวม (DeckElementIcons)
 *   กายภาพ=ดาบ+หอกไขว้ ไฟ=กนกเปลว น้ำแข็ง=ประจำยาม สายฟ้า=สายฟ้ากนก น้ำ=นาคพันคลื่น ดิน=เขามอ ลม=ลายเมฆ แสง=ตะวันกนก มืด=ราหูอมจันทร์
 * v2.2 ฝุ่นทองเม็ดเล็กลอยขึ้นช้า ๆ ทั้งแผง กระพริบเบา ๆ (DeckDust) + ประกายฟ้าวิบวับรอบวงเวท (DeckSparks)
 * v2.1 ลายไทยจาง ๆ แบบ SMT×ไทย: ภาพลายรดน้ำเต็มแผง (Deck_Mural) + ยันต์วงกลมหมุนหลังรูป (Deck_Yantra)
 *   + วงเวทเส้นฟ้าบาง ๆ หมุนสวนทาง (วาดด้วยโค้ด) ; ความจาง: DeckMuralOpacity / DeckYantraOpacity (ค่าในโค้ด 78 / 70)
 *
 * แท็บใหม่ในหน้าสถานะ (Status Menu Layout ของ VisuMZ_1_ElementStatusCore)
 *
 * ซ้าย: กราฟหกเหลี่ยมค่าพลัง (โจมตี ป้องกัน เวท ต้านเวท ความเร็ว โชค)
 *       เส้นประ = ค่าเฉลี่ยของปาร์ตี้ ไว้เทียบว่าตัวนี้เด่นด้านไหน
 * ขวา: กราฟความต้านทานธาตุ (ยิ่งกว้าง = ยิ่งทนธาตุนั้น)
 *       วงกลางทึบ = ปกติ 100% / ออกนอกวง = ต้านทาน / เข้าใน = แพ้
 *       ตัวเลขใต้ไอคอน = % ดาเมจที่รับจากธาตุนั้น (ดูดซับแสดงเป็นสีเขียว)
 *
 * v1.1 ค่าพลังที่เก่งสุด (เส้นยาวที่สุดบนกราฟ) มีดาวทองกระพริบ + ป้าย ★
 *      ค่าที่อ่อนสุดเป็นสีเทา ; ด้านล่างกราฟบอก "จุดเด่น / จุดอ่อน / สายถนัด"
 *      เส้นตารางเป็นวงกลมซ้อน (เปลี่ยนเป็นหกเหลี่ยมได้ที่ GridShape)
 *
 * v1.2 แท็บ "ต้านสถานะ" (แนวเดียวกับ KMS_ExtendStatusScene ของ TOMY/Kamesoft):
 *      ซ้าย = รายการสถานะ ไอคอน + % ต้านทาน ; ขวา = กราฟเรดาร์ (ขอบนอก = กันได้ 100%)
 *      ต้านทาน = 100% − อัตราติดสถานะ ; มี "กันสถานะ" ใน Traits = 100% ; ติดง่ายกว่าปกติ = ติดลบ (สีแดง)
 *
 * ไม่ต้องแก้ค่าใน Plugin Manager ของ ElementStatusCore
 * วางไว้ใต้ VisuMZ_1_ElementStatusCore
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_StatusRadar");
    const TEXT = P.Text || "กราฟ";
    const ICON = Number(P.Icon || 73);
    const AFTER = String(P.InsertAfter || "elements").trim();
    const PARAMS = String(P.Params || "2,3,4,5,6,7").split(",").map(Number).filter(n => n >= 0 && n <= 7);
    const PMAX = Number(P.ParamMax || 0);
    const ELEMS = String(P.Elements === undefined ? "2,3,4,5,6,7,8,9" : P.Elements).split(",").map(Number).filter(n => n > 0);
    const EL_ICON = {};
    for (const p of String(P.ElementIcons || "1:76,2:64,3:65,4:66,5:67,6:68,7:69,8:70,9:71,10:107,11:98").split(",")) { const [a, b] = p.split(":").map(Number); if (a) EL_ICON[a] = b; }
    const PCOL = P.ParamColor || "#ffcc44";
    const ECOL = P.ElementColor || "#66ddaa";
    const GROW = 18; // เฟรมที่กราฟค่อย ๆ ขยาย
    const CIRCLE = String(P.GridShape || "circle") !== "polygon";
    const HILITE = String(P.Highlight || "true") !== "false";
    const ROLE = { 0: "สายอึด", 1: "สายพลังเวท", 2: "สายโจมตี", 3: "สายป้องกัน", 4: "สายเวท", 5: "สายต้านเวท", 6: "สายความเร็ว", 7: "สายโชค" };

    if (!window.VisuMZ || !VisuMZ.ElementStatusCore || !VisuMZ.ElementStatusCore.Settings) return;
    const hexRgb = h => { const n = parseInt(String(h).replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
    const rgba = (h, a) => { const [r, g, b] = hexRgb(h); return `rgba(${r},${g},${b},${a})`; };
    const ease = t => 1 - Math.pow(1 - t, 3);

    // ---- คำนวณค่า ----
    const autoMax = () => {
        let m = 10;
        for (const a of $gameParty.members()) for (const id of PARAMS) m = Math.max(m, a.param(id));
        return Math.ceil(m / 10) * 10;
    };
    const partyAvg = id => {
        const ms = $gameParty.members();
        return ms.length ? ms.reduce((s, a) => s + a.param(id), 0) / ms.length : 0;
    };
    // อัตราธาตุ -> รัศมี: 200% (แพ้มาก) = ใน, 100% = วงกลาง, 0% (ไม่ระคาย) = ขอบนอก
    const elementRate = (actor, id) => {
        let r = actor.elementRate(id);
        if (actor.getAbsorbedElements && actor.getAbsorbedElements().includes(id)) r = -Math.abs(r || 1);
        return r;
    };
    const elemRadius = r => Math.max(0.08, Math.min(1, 1 - Math.max(0, r) / 2));

    // ---- วาด ----
    const poly = (ctx, cx, cy, R, vals, start) => {
        const n = vals.length;
        ctx.beginPath();
        vals.forEach((v, i) => {
            const a = start + (Math.PI * 2 * i) / n;
            const x = cx + Math.cos(a) * R * v, y = cy + Math.sin(a) * R * v;
            if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        });
        ctx.closePath();
    };
    const grid = (ctx, cx, cy, R, n, start, rings, mid) => {
        ctx.save();
        for (let k = 1; k <= rings; k++) {
            if (CIRCLE) { ctx.beginPath(); ctx.arc(cx, cy, R * k / rings, 0, Math.PI * 2); }
            else poly(ctx, cx, cy, R, new Array(n).fill(k / rings), start);
            ctx.strokeStyle = k === mid ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.18)";
            ctx.lineWidth = k === mid ? 2 : 1;
            ctx.stroke();
        }
        for (let i = 0; i < n; i++) {
            const a = start + (Math.PI * 2 * i) / n;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
            ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1; ctx.stroke();
        }
        ctx.restore();
    };
    const shape = (ctx, cx, cy, R, vals, start, col, dashed) => {
        ctx.save();
        poly(ctx, cx, cy, R, vals, start);
        if (dashed) {
            ctx.setLineDash([5, 4]); ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.5; ctx.stroke();
        } else {
            ctx.fillStyle = rgba(col, 0.42); ctx.fill();
            ctx.strokeStyle = rgba(col, 0.95); ctx.lineWidth = 2.5; ctx.stroke();
            vals.forEach((v, i) => {
                const a = start + (Math.PI * 2 * i) / vals.length;
                ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v, 3.5, 0, Math.PI * 2);
                ctx.fillStyle = "#ffffff"; ctx.fill();
            });
        }
        ctx.restore();
    };

    const star = (ctx, x, y, r, col) => {
        ctx.save(); ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
            const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
            if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        }
        ctx.closePath(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = "#7a4a00"; ctx.stroke(); ctx.restore();
    };

    Window_StatusData.prototype.lrDrawRadar = function() {
        const actor = this._actor;
        if (!actor) return;
        const t = ease(Math.min(1, (this._lrRadarT || 0) / GROW));
        const ctx = this.contents.context;
        const lh = this.lineHeight();
        const both = ELEMS.length > 0;
        const W = this.innerWidth, H = this.innerHeight;
        const colW = both ? Math.floor(W / 2) : W;
        const start = -Math.PI / 2;
        this.drawItemDarkRect(0, 0, colW, lh);
        if (both) this.drawItemDarkRect(colW, 0, W - colW, lh);
        this.drawItemDarkRect(0, lh, colW, H - lh);
        if (both) this.drawItemDarkRect(colW, lh, W - colW, H - lh);
        this.changeTextColor(ColorManager.systemColor());
        this.drawText("ค่าพลัง", 0, 0, colW, "center");
        if (both) this.drawText("ความต้านทานธาตุ", colW, 0, W - colW, "center");
        this.resetTextColor();

        const top = lh * 2 - 6;
        const R = Math.max(40, Math.min(colW / 2 - 90, (H - top - 112) / 2));
        const CY = top + 42 + R;
        // ค่าพลัง
        {
            const cx = colW / 2, cy = CY, n = PARAMS.length;
            const max = PMAX > 0 ? PMAX : autoMax();
            grid(ctx, cx, cy, R, n, start, 4, 0);
            shape(ctx, cx, cy, R, PARAMS.map(id => Math.min(1, partyAvg(id) / max)), start, PCOL, true);
            const vals = PARAMS.map(id => Math.min(1, actor.param(id) / max));
            shape(ctx, cx, cy, R, vals.map(v => v * t), start, PCOL, false);
            const best = vals.indexOf(Math.max(...vals)), worst = vals.indexOf(Math.min(...vals));
            const pulse = 0.5 + 0.5 * Math.sin((this._lrPulse || 0) * 0.12);
            if (HILITE && t >= 1) {
                const a = start + (Math.PI * 2 * best) / n;
                const bx = cx + Math.cos(a) * R * vals[best], by = cy + Math.sin(a) * R * vals[best];
                ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bx, by);
                ctx.strokeStyle = `rgba(255,236,140,${0.5 + 0.4 * pulse})`; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
                star(ctx, bx, by, 9 + 3 * pulse, "#ffe066");
            }
            this.contents.fontSize = 18;
            PARAMS.forEach((id, i) => {
                const a = start + (Math.PI * 2 * i) / n;
                const x = cx + Math.cos(a) * (R + 46), y = cy + Math.sin(a) * (R + 30) + 4;
                const isBest = HILITE && i === best, isWorst = HILITE && i === worst && worst !== best;
                if (isBest) {
                    ctx.save(); ctx.fillStyle = `rgba(255,210,60,${0.18 + 0.14 * pulse})`;
                    ctx.beginPath(); ctx.ellipse(x, y - 4, 52, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
                }
                this.changeTextColor(isBest ? "#ffe066" : isWorst ? ColorManager.textColor(8) : ColorManager.systemColor());
                this.drawText((isBest ? "★" : "") + TextManager.param(id), x - 60, y - 22, 120, "center");
                this.changeTextColor(isBest ? "#ffffff" : isWorst ? ColorManager.textColor(8) : ColorManager.normalColor());
                this.drawText(String(actor.param(id)), x - 60, y - 2, 120, "center");
                this.resetTextColor();
            });
            if (HILITE) {
                // มุมซ้ายบน = จุดเด่น / มุมขวาบน = จุดอ่อน (ไม่ทับกราฟ)
                const ty = lh + 26, pad = 12, half = Math.floor(colW / 2) - pad;
                this.contents.fontSize = 17;
                this.changeTextColor("#ffe066");
                this.drawText("★ จุดเด่น", pad, ty, half, "left");
                this.changeTextColor(ColorManager.normalColor());
                this.drawText(TextManager.param(PARAMS[best]), pad, ty + 22, half, "left");
                this.contents.fontSize = 14;
                this.changeTextColor("#ffe066");
                this.drawText(ROLE[PARAMS[best]] || "", pad, ty + 44, half, "left");
                if (worst !== best) {
                    this.contents.fontSize = 17;
                    this.changeTextColor(ColorManager.textColor(8));
                    this.drawText("จุดอ่อน", colW - pad - half, ty, half, "right");
                    this.drawText(TextManager.param(PARAMS[worst]), colW - pad - half, ty + 22, half, "right");
                }
                this.resetFontSettings();
                this.resetTextColor();
            }
            this.contents.fontSize = 14;
            this.changeTextColor(ColorManager.textColor(8));
            this.drawText("เส้นประ = ค่าเฉลี่ยปาร์ตี้  /  เต็มกราฟ = " + max, 0, lh, colW, "center");
            this.resetFontSettings();
        }
        // ธาตุ
        if (both) {
            const RE = R - 16;
            const cx = colW + (W - colW) / 2, cy = CY, n = ELEMS.length;
            grid(ctx, cx, cy, RE, n, start, 4, 2);
            const rates = ELEMS.map(id => elementRate(actor, id));
            shape(ctx, cx, cy, RE, rates.map(r => (r < 0 ? 1 : elemRadius(r)) * t), start, ECOL, false);
            ctx.save(); poly(ctx, cx, cy, RE, new Array(n).fill(0.5), start); ctx.setLineDash([3, 3]);
            ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
            this.contents.fontSize = 16;
            ELEMS.forEach((id, i) => {
                const a = start + (Math.PI * 2 * i) / n;
                const x = cx + Math.cos(a) * (RE + 36), y = cy + Math.sin(a) * (RE + 30);
                const ic = EL_ICON[id];
                if (ic) this.drawIcon(ic, x - ImageManager.iconWidth / 2, y - ImageManager.iconHeight / 2 - 8);
                else this.drawText($dataSystem.elements[id], x - 50, y - 22, 100, "center");
                const r = rates[i];
                const col = r < 0 ? 3 : r > 1 ? 2 : r < 1 ? 4 : 0;
                this.changeTextColor(ColorManager.textColor(col));
                const txt = r < 0 ? "ดูดซับ" : Math.round(r * 100) + "%";
                this.drawText(txt, x - 50, y + 10, 100, "center");
            });
            this.resetTextColor();
            this.contents.fontSize = 14;
            this.changeTextColor(ColorManager.textColor(8));
            this.drawText("วงเส้นประ = ปกติ 100%  /  นอกวง = ทน  /  ในวง = แพ้", colW, lh, W - colW, "center");
            this.resetFontSettings();
        }
    };

    // ---- v1.2 แท็บต้านสถานะ ----
    const STATES = String(P.States === undefined ? "1,4,5,6,7,8,9,10,12" : P.States).split(",").map(Number).filter(n => n > 0);
    const STEXT = P.StateText || "ต้านสถานะ", SICON = Number(P.StateIcon || 2), SCOL = P.StateColor || "#88aaff";
    const stateRes = (actor, id) => actor.isStateResist(id) ? 1 : 1 - actor.stateRate(id);
    Window_StatusData.prototype.lrDrawStates = function() {
        const actor = this._actor;
        if (!actor) return;
        const ids = STATES.filter(id => $dataStates[id]);
        const t = ease(Math.min(1, (this._lrStT || 0) / GROW));
        const ctx = this.contents.context, lh = this.lineHeight(), W = this.innerWidth, H = this.innerHeight;
        const listW = Math.floor(W * 0.4), start = -Math.PI / 2;
        this.drawItemDarkRect(0, 0, W, lh);
        this.drawItemDarkRect(0, lh, listW, H - lh);
        this.drawItemDarkRect(listW, lh, W - listW, H - lh);
        this.changeTextColor(ColorManager.systemColor());
        this.drawText("ความต้านทานสถานะ", 0, 0, W, "center");
        const res = ids.map(id => stateRes(actor, id));
        const colOf = r => r >= 1 ? 24 : r > 0 ? 4 : r < 0 ? 2 : 0;
        const txtOf = r => r >= 1 ? "กันได้" : Math.round(r * 100) + "%";
        // รายการซ้าย
        const rowH = Math.min(lh, Math.floor((H - lh * 2) / Math.max(1, ids.length)));
        ids.forEach((id, i) => {
            const y = lh + 12 + i * rowH, st = $dataStates[id];
            if (st.iconIndex) this.drawIcon(st.iconIndex, 12, y + (rowH - ImageManager.iconHeight) / 2);
            this.resetTextColor(); this.contents.fontSize = 20;
            this.drawText(st.name, 12 + ImageManager.iconWidth + 8, y, listW - 140, "left");
            this.changeTextColor(ColorManager.textColor(colOf(res[i])));
            this.drawText(txtOf(res[i]), listW - 112, y, 96, "right");
        });
        this.resetFontSettings(); this.resetTextColor();
        // เรดาร์ขวา
        const n = ids.length; if (n < 3) return;
        const cx = listW + (W - listW) / 2, R = Math.max(40, Math.min((W - listW) / 2 - 64, (H - lh * 2) / 2 - 46)), cy = lh + 24 + (H - lh) / 2 - 10;
        grid(ctx, cx, cy, R, n, start, 4, 0);
        shape(ctx, cx, cy, R, res.map(r => (0.1 + 0.9 * Math.max(0, Math.min(1, r))) * t), start, SCOL, false);
        this.contents.fontSize = 14;
        ids.forEach((id, i) => {
            const a = start + (Math.PI * 2 * i) / n, st = $dataStates[id];
            const x = cx + Math.cos(a) * (R + 28), y = cy + Math.sin(a) * (R + 24);
            if (st.iconIndex) this.drawIcon(st.iconIndex, x - ImageManager.iconWidth / 2, y - ImageManager.iconHeight / 2 - 6);
            this.changeTextColor(ColorManager.textColor(colOf(res[i])));
            this.drawText(txtOf(res[i]), x - 40, y + 8, 80, "center");
        });
        this.changeTextColor(ColorManager.textColor(8));
        this.drawText("ขอบนอก = กันได้  /  กลางกราฟ = ติดง่าย", listW, lh, W - listW, "center");
        this.resetFontSettings(); this.resetTextColor();
    };
    const DRAW_ST = function() { this._lrStT = 0; this.lrDrawStates(); };

    // ใส่แท็บ
    const DRAW = function() { this._lrRadarT = 0; this.lrDrawRadar(); };
    const list = VisuMZ.ElementStatusCore.Settings.StatusMenuList;
    if (Array.isArray(list) && !list.some(c => c && c.Symbol === "lrRadar")) {
        const entry = { Symbol: "lrRadar", Icon: ICON, Text: TEXT, DrawJS: DRAW };
        let at = list.findIndex(c => c && c.Symbol === AFTER);
        if (at >= 0) at += 1;
        else { at = list.findIndex(c => c && c.Symbol === "cancel"); if (at < 0) at = list.length; }
        list.splice(at, 0, entry);
    }
    if (Array.isArray(list) && STATES.length && !list.some(c => c && c.Symbol === "lrStates")) {
        let at = list.findIndex(c => c && c.Symbol === "lrRadar");
        at = at >= 0 ? at + 1 : list.length;
        list.splice(at, 0, { Symbol: "lrStates", Icon: SICON, Text: STEXT, DrawJS: DRAW_ST });
    }

    // กราฟค่อย ๆ ขยายตอนเปิดแท็บ
    const _update = Window_StatusData.prototype.update;
    Window_StatusData.prototype.update = function() {
        _update.call(this);
        if (this._drawData === DRAW_ST && this._actor && (this._lrStT || 0) < GROW) {   // v1.2
            this._lrStT = (this._lrStT || 0) + 1; this.contents.clear(); this.lrDrawStates(); return;
        }
        if (this._drawData === DRAW && this._actor && (this._lrRadarT || 0) < GROW) {
            this._lrRadarT = (this._lrRadarT || 0) + 1;
            this.contents.clear();
            this.lrDrawRadar();
        } else if (HILITE && this._drawData === DRAW && this._actor) {
            // ดาวจุดเด่นกระพริบ (วาดใหม่ทุก 3 เฟรม)
            this._lrPulse = (this._lrPulse || 0) + 1;
            if (this._lrPulse % 3 === 0) { this.contents.clear(); this.lrDrawRadar(); }
        }
    };

    // v1.3 รูปตัวละครแสดงเฉพาะหน้าแรก (ทั่วไป) ; หน้าอื่นไม่มีกรอบรูป → ไม่วาด
    const lrFirstDraw = () => { const g = list && list[0]; return g ? g.DrawJS : null; };
    const _dag = Window_StatusData.prototype.drawActorGraphic;
    if (_dag) Window_StatusData.prototype.drawActorGraphic = function() {
        const first = lrFirstDraw();
        if (first && this._drawData && this._drawData !== first) return;
        return _dag.apply(this, arguments);
    };
    // v1.3 ข้อความยาว (ประวัติ) ตัดขึ้นบรรทัดใหม่ให้พอดีกรอบ (ตัดตรงช่องว่าง)
    const _dtx = Window_StatusData.prototype.drawTextEx;
    Window_StatusData.prototype.drawTextEx = function(text, x, y, width) {
        if (typeof text === "string" && width > 0 && !this._lrWrapping) {
            this._lrWrapping = true;
            try {
                const out = [];
                for (const line of text.split("\n")) {
                    if (this.textSizeEx(line).width <= width) { out.push(line); continue; }
                    const words = line.split(" "); let cur = "";
                    for (const w of words) {
                        const t = cur ? cur + " " + w : w;
                        if (cur && this.textSizeEx(t).width > width) { out.push(cur); cur = w; } else cur = t;
                    }
                    if (cur) out.push(cur);
                }
                text = out.join("\n");
            } finally { this._lrWrapping = false; }
        }
        return _dtx.call(this, text, x, y, width);
    };
})();





//=============================================================================
// v2.0 หน้าสถานะแบบรวม (สไตล์ Strange Journey) — ดำ-ทองลายรดน้ำ
// เปิด "สถานะ" จากเมนู → หน้านี้ก่อน ; Shift / OK / แตะรูป = หน้า 2 (หน้าแท็บเดิมของ ElementStatusCore)
//=============================================================================
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_StatusRadar");
    const def = (k, d) => (P[k] === undefined || P[k] === "" ? d : String(P[k]));
    if (def("Deck", "true") !== "true") return;
    const BUSTS = def("DeckBusts", "1=Bust2D_Khankhak;1/s1=Bust2D_Khankhak_Human;11=Bust2D_Khankhak_Human;3=Bust2D_Kampang;4=Bust2D_Boonma;9=Bust2D_HerbDoctor;10=Bust2D_ShieldGuard");
    const EMBLEMS = def("DeckEmblems", "1=Emblem_Khankhak;11=Emblem_Khankhak;3=Emblem_Kampang;4=Emblem_Boonma;9=Emblem_HerbDoctor;10=Emblem_ShieldGuard");
    const ELEMS = def("DeckElements", "1,2,3,4,5,6,7,8,9").split(",").map(Number).filter(n => n > 0);
    const PARAMS = def("DeckParams", "2,3,4,5,6,7").split(",").map(Number).filter(n => n >= 0 && n <= 7);
    const EL_ICON = {};
    for (const p of def("ElementIcons", "1:76,2:64,3:65,4:66,5:67,6:68,7:69,8:70,9:71,10:107,11:98").split(",")) { const [a, b] = p.split(":").map(Number); if (a) EL_ICON[a] = b; }
    const DECK_EL = def("DeckElementIcons", "1:498,2:499,3:500,4:501,5:502,6:503,7:504,8:505,9:506");   // v2.3 ไอคอนธาตุลายไทย
    if (DECK_EL !== "none") for (const p of DECK_EL.split(",")) { const [a, b] = p.split(":").map(Number); if (a && b) EL_ICON[a] = b; }
    const MURAL = def("DeckMural", "Deck_Mural");      // v2.1 ลายรดน้ำจาง ๆ เต็มแผง (img/pictures) ; none = ปิด
    const YANTRA = def("DeckYantra", "Deck_Yantra");   // v2.1 ยันต์วงกลมหมุนหลังรูป ; none = ปิด
    const MURAL_OP = Number(def("DeckMuralOpacity", "78")), YANTRA_OP = Number(def("DeckYantraOpacity", "70"));
    const HUD_COL = def("DeckHudColor", "#6fd6e0");    // v2.1 เส้นวงเวทสีฟ้าแบบ SMT
    const DUST_N = Number(def("DeckDust", "46")), SPARK_N = Number(def("DeckSparks", "10"));   // v2.2 ฝุ่นทอง / ประกายฟ้า (0 = ปิด)
    const on = f => f && !/^none$/i.test(f);
    const TITLE_FONT = "lr-deck-title";
    const SEG = 15;                       // ช่องของแถบค่าพลัง
    const W = 1104, H = 624;              // ออกแบบที่ขนาดจอเกม

    // สี
    const C = {
        ink: "#f3e6c8", dim: "#a8916a", gold: "#e2bd62", goldHi: "#ffe39a", goldDk: "#6e5426",
        weak: "#ff8a74", res: "#8fbfff", nul: "#cfc3a0", abs: "#86e0a6",
        hp1: "#b8432c", hp2: "#f0a35a", mp1: "#2f5fb8", mp2: "#7fb4ff", ex1: "#8a6a2a", ex2: "#f2d58a"
    };

    // ---------- ตาราง actor → ภาพ ----------
    const parseMap = s => String(s).split(";").map(t => t.trim()).filter(Boolean).map(t => {
        const [k, v] = t.split("=").map(x => (x || "").trim());
        const [id, cond] = k.split("/");
        return { id: Number(id), sw: cond && /^s\d+$/i.test(cond) ? Number(cond.slice(1)) : 0, file: v };
    }).filter(e => e.id && e.file);
    const BUST_MAP = parseMap(BUSTS), EMB_MAP = parseMap(EMBLEMS);
    const pick = (map, actor) => {
        const list = map.filter(e => e.id === actor.actorId());
        const on = list.find(e => e.sw && $gameSwitches.value(e.sw));
        return on ? on.file : ((list.find(e => !e.sw) || {}).file || "");
    };
    const msgBustList = () => {
        const mp = PluginManager.parameters("LR_MessageFrame") || {};
        return String(mp.BustList || "").split(",").map(t => t.trim()).filter(Boolean);
    };
    // ภาพหลัก: Bust2D → Bust_<หน้า> (ภาพครึ่งตัวในกล่องข้อความ) → ภาพหน้า
    const portraitOf = actor => {
        const b2 = pick(BUST_MAP, actor);
        if (b2) return { kind: "pic", file: b2 };
        const fn = actor.faceName();
        if (fn && msgBustList().includes(fn)) return { kind: "bust", file: "Bust_" + fn, index: actor.faceIndex(), anim: fn.startsWith("anim_") };
        if (fn) return { kind: "face", file: fn, index: actor.faceIndex() };
        return null;
    };
    const loadPortrait = pt => !pt ? null : pt.kind === "face" ? ImageManager.loadFace(pt.file) : ImageManager.loadPicture(pt.file);

    // ---------- วาดพื้นฐาน ----------
    const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    const diamond = (ctx, x, y, s, col) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
    // ลายกนกเปลวที่มุม (ม้วนเส้นทอง)
    const kanok = (ctx, x, y, sx, sy, s) => {
        ctx.save(); ctx.translate(x, y); ctx.scale(sx * s, sy * s);
        ctx.strokeStyle = C.gold; ctx.lineWidth = 1.6 / s; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(0, 8, 8, 0, 30, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(6, 30); ctx.bezierCurveTo(8, 16, 16, 8, 30, 6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(14, 14); ctx.bezierCurveTo(22, 4, 34, 10, 26, 18); ctx.bezierCurveTo(22, 22, 17, 18, 21, 15); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(30, 0); ctx.bezierCurveTo(44, -2, 52, 4, 58, 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-2, 44, 4, 52, 2, 58); ctx.stroke();
        ctx.fillStyle = C.goldHi; ctx.beginPath(); ctx.arc(12, 12, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    };
    // เส้นทองคั่นหัวข้อ + ป้าย
    const sectionLine = (bmp, x, y, w, label) => {
        const ctx = bmp.context;
        ctx.save();
        const g = ctx.createLinearGradient(x, 0, x + w, 0);
        g.addColorStop(0, "rgba(226,189,98,0.95)"); g.addColorStop(0.6, "rgba(226,189,98,0.45)"); g.addColorStop(1, "rgba(226,189,98,0)");
        ctx.fillStyle = g; ctx.fillRect(x, y, w, 1.5);
        ctx.restore();
        diamond(ctx, x, y + 0.75, 4, C.goldHi);
        if (label) {
            bmp.fontFace = $gameSystem.mainFontFace(); bmp.fontSize = 15; bmp.textColor = C.gold; bmp.outlineWidth = 0;
            const tw = bmp.measureTextWidth(label);
            ctx.save(); ctx.fillStyle = "#0e0a07"; ctx.fillRect(x + 10, y - 9, tw + 14, 18); ctx.restore();
            bmp.drawText(label, x + 17, y - 11, tw + 4, 22, "left");
        }
    };

    // v2.1 วงเวทสีฟ้า (SMT): วงบาง + ขีดองศา + จุดสัญลักษณ์
    const buildHud = (R, dashed) => {
        const s = R * 2 + 24, c = s / 2, bmp = new Bitmap(s, s), ctx = bmp.context;
        ctx.save(); ctx.translate(c, c); ctx.strokeStyle = HUD_COL; ctx.fillStyle = HUD_COL; ctx.lineWidth = 1.2;
        if (dashed) ctx.setLineDash([10, 6, 2, 6]);
        ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        for (let d = 0; d < 360; d += dashed ? 15 : 5) {
            const a = d * Math.PI / 180, long = d % 30 === 0, l = dashed ? 6 : (long ? 12 : 5);
            ctx.globalAlpha = long ? 0.95 : 0.55;
            ctx.beginPath(); ctx.moveTo(Math.cos(a) * (R - l), Math.sin(a) * (R - l)); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.stroke();
            if (!dashed && long) { ctx.fillRect(Math.cos(a) * (R + 7) - 1.5, Math.sin(a) * (R + 7) - 1.5, 3, 3); }
        }
        if (!dashed) {   // จุดสัญลักษณ์เล็ก ๆ 3 กลุ่ม
            ctx.globalAlpha = 0.8;
            for (const base of [20, 140, 260]) for (let k = 0; k < 5; k++) {
                const a = (base + k * 2.2) * Math.PI / 180; ctx.beginPath(); ctx.arc(Math.cos(a) * (R - 20), Math.sin(a) * (R - 20), k % 2 ? 1.2 : 2, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.restore(); bmp._baseTexture.update(); return bmp;
    };

    // พื้นหลังแผงหลัก (วาดครั้งเดียว)
    const buildPanel = () => {
        const bmp = new Bitmap(W, H), ctx = bmp.context;
        // หรี่ทั้งจอ
        ctx.fillStyle = "rgba(6,4,3,0.55)"; ctx.fillRect(0, 0, W, H);
        // แผงรัก
        const g = ctx.createLinearGradient(0, 12, 0, 612);
        g.addColorStop(0, "rgba(24,17,12,0.94)"); g.addColorStop(1, "rgba(10,7,5,0.96)");
        rr(ctx, 16, 12, W - 32, H - 24, 10); ctx.fillStyle = g; ctx.fill();
        // ลายเสี้ยนรัก (เส้นจางแนวนอน)
        ctx.save(); rr(ctx, 16, 12, W - 32, H - 24, 10); ctx.clip();
        for (let i = 0; i < 90; i++) {
            const y = 14 + Math.random() * (H - 28), a = 0.02 + Math.random() * 0.035;
            ctx.fillStyle = `rgba(226,189,98,${a})`; ctx.fillRect(16, y, W - 32, 1);
        }
        // แสงอุ่นด้านขวา (หลังรูป)
        const rg = ctx.createRadialGradient(880, 300, 20, 880, 300, 360);
        rg.addColorStop(0, "rgba(160,110,40,0.22)"); rg.addColorStop(1, "rgba(160,110,40,0)");
        ctx.fillStyle = rg; ctx.fillRect(520, 12, 580, 600);
        ctx.restore();
        // ขอบทองสองชั้น
        rr(ctx, 16, 12, W - 32, H - 24, 10); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.stroke();
        rr(ctx, 23, 19, W - 46, H - 38, 7); ctx.strokeStyle = "rgba(226,189,98,0.35)"; ctx.lineWidth = 1; ctx.stroke();
        // มุมกนก
        kanok(ctx, 27, 23, 1, 1, 0.9); kanok(ctx, W - 27, 23, -1, 1, 0.9);
        kanok(ctx, 27, H - 23, 1, -1, 0.9); kanok(ctx, W - 27, H - 23, -1, -1, 0.9);
        // หัวเรื่อง
        bmp.fontFace = TITLE_FONT + ", " + $gameSystem.mainFontFace(); bmp.fontSize = 30; bmp.textColor = C.goldHi;
        bmp.outlineColor = "rgba(60,30,0,0.9)"; bmp.outlineWidth = 4;
        bmp.drawText("สถานะ", 44, 18, 200, 40, "left");
        sectionLine(bmp, 40, 58, 600, "");
        // แบ่งช่อง
        sectionLine(bmp, 40, 196, 610, "ธาตุ");
        sectionLine(bmp, 40, 282, 610, "ค่าพลัง");
        sectionLine(bmp, 40, 386, 610, "สกิล");
        sectionLine(bmp, 40, 550, 610, "ทีม");
        return bmp;
    };

    // ตราหลังรูป (ไม่มีไฟล์ = วาดวงลายบัวเอง)
    const fallbackEmblem = () => {
        const s = 512, bmp = new Bitmap(s, s), ctx = bmp.context, c = s / 2;
        ctx.save(); ctx.translate(c, c); ctx.strokeStyle = C.gold; ctx.fillStyle = "rgba(226,189,98,0.18)";
        for (const r of [240, 226, 150, 138]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.lineWidth = r > 200 ? 3 : 2; ctx.stroke(); }
        for (let i = 0; i < 16; i++) {
            ctx.save(); ctx.rotate(i * Math.PI / 8);
            ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(30, -180, 22, -212, 0, -224); ctx.bezierCurveTo(-22, -212, -30, -180, 0, -150);
            ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        }
        ctx.restore(); return bmp;
    };

    //=========================================================================
    // หน้าต่างข้อมูลด้านซ้าย (ชื่อ เลเวล หลอด ธาตุ ค่าพลัง)
    //=========================================================================
    class Window_LRDeckInfo extends Window_Base {
        constructor(rect) { super(rect); this.opacity = 0; this._actor = null; this._t = 1; }
        setActor(a) { if (this._actor !== a) { this._actor = a; this._t = 0; } this.refresh(); }
        update() { super.update(); if (this._actor && this._t < 1) { this._t = Math.min(1, this._t + 1 / 14); this.refresh(); } }
        resetFontSettings() { super.resetFontSettings(); this.contents.outlineWidth = 3; this.contents.outlineColor = "rgba(0,0,0,0.75)"; }
        txt(s, x, y, w, size, col, align, face) {
            const b = this.contents; b.fontFace = face || $gameSystem.mainFontFace(); b.fontSize = size; b.textColor = col;
            b.drawText(s, x, y, w, size + 10, align || "left");
        }
        bar(x, y, w, h, rate, c1, c2) {
            const ctx = this.contents.context;
            ctx.save(); rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fill();
            ctx.strokeStyle = "rgba(226,189,98,0.55)"; ctx.lineWidth = 1; ctx.stroke();
            const fw = Math.max(0, Math.min(1, rate)) * (w - 4);
            if (fw > 0.5) {
                const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, c1); g.addColorStop(1, c2);
                rr(ctx, x + 2, y + 2, fw, h - 4, (h - 4) / 2); ctx.fillStyle = g; ctx.fill();
                ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fillRect(x + 4, y + 3, Math.max(0, fw - 4), 1.5);
            }
            ctx.restore(); this.contents._baseTexture.update();
        }
        refresh() {
            this.contents.clear();
            const a = this._actor; if (!a) return;
            const t = 1 - Math.pow(1 - this._t, 3);
            const num = $gameSystem.numberFontFace ? $gameSystem.numberFontFace() : $gameSystem.mainFontFace();
            // --- หัว: ฉายา / ชื่อ ---
            const sub = a.nickname() || (a.currentClass() ? a.currentClass().name : "");
            this.txt(sub, 0, 0, 330, 16, C.dim);
            this.txt(a.name(), 0, 20, 330, 32, C.ink, "left", TITLE_FONT + ", " + $gameSystem.mainFontFace());
            // เลเวล
            this.txt("Lv", 0, 70, 40, 18, C.gold);
            this.txt(String(a.level), 30, 62, 70, 30, C.goldHi, "left", num);
            const cls = a.currentClass() ? a.currentClass().name : "";
            this.txt(cls, 100, 72, 230, 17, C.dim);
            // สถานะผิดปกติ
            const icons = a.allIcons().slice(0, 6);
            icons.forEach((ic, i) => this.drawIcon(ic, 0 + i * 34, 104));
            // --- หลอด ---
            const gx = 330, gw = 266;
            const row = (y, lab, cur, max, c1, c2) => {
                this.txt(lab, gx, y - 4, 50, 18, C.gold);
                this.txt(`${cur} / ${max}`, gx + 40, y - 6, gw - 40, 20, C.ink, "right", num);
                this.bar(gx, y + 20, gw, 12, max ? (cur / max) * t : 0, c1, c2);
            };
            row(4, "HP", a.hp, a.mhp, C.hp1, C.hp2);
            row(46, "MP", a.mp, a.mmp, C.mp1, C.mp2);
            if (a.isMaxLevel()) {
                this.txt("EXP", gx, 84, 60, 16, C.gold); this.txt("สูงสุด", gx + 60, 84, gw - 60, 16, C.goldHi, "right");
                this.bar(gx, 106, gw, 7, t, C.ex1, C.ex2);
            } else {
                const lo = a.currentLevelExp(), hi = a.nextLevelExp(), cur = a.currentExp();
                this.txt("EXP", gx, 84, 60, 16, C.gold);
                this.txt("อีก " + (hi - cur) + " สู่ Lv " + (a.level + 1), gx + 50, 84, gw - 50, 16, C.dim, "right");
                this.bar(gx, 106, gw, 7, ((cur - lo) / Math.max(1, hi - lo)) * t, C.ex1, C.ex2);
            }
            // --- ธาตุ ---
            const ey = 130, n = ELEMS.length, cw = Math.floor(610 / Math.max(1, n));
            ELEMS.forEach((id, i) => {
                const cx = i * cw + cw / 2;
                const ic = EL_ICON[id];
                if (ic) this.drawIcon(ic, cx - ImageManager.iconWidth / 2, ey);
                else this.txt($dataSystem.elements[id] || "", cx - cw / 2, ey + 4, cw, 14, C.dim, "center");
                const [lab, col, pct] = affinity(a, id);
                this.txt(lab, cx - cw / 2, ey + 33, cw, 16, col, "center");
                if (pct) this.txt(pct, cx - cw / 2, ey + 51, cw, 12, col, "center", num);
            });
            // --- ค่าพลัง ---
            const max = paramMax(), py = 218, colW = 305;
            const vals = PARAMS.map(id => a.param(id));
            const best = vals.indexOf(Math.max(...vals));
            PARAMS.forEach((id, i) => {
                const x = (i % 2) * colW, y = py + Math.floor(i / 2) * 30;
                const isBest = i === best;
                this.txt(TextManager.param(id), x, y, 104, 17, isBest ? C.goldHi : C.gold);
                this.txt(String(a.param(id)), x + 96, y - 2, 46, 20, isBest ? C.goldHi : C.ink, "right", num);
                segBar(this.contents, x + 152, y + 7, 136, 13, (a.param(id) / max) * t, isBest);
            });
        }
    }
    const paramMax = () => {
        let m = 10;
        for (const a of $gameParty.members()) for (const id of PARAMS) m = Math.max(m, a.param(id));
        return Math.ceil(m * 1.15 / 10) * 10;
    };
    // แถบช่อง ๆ แบบ SJ
    const segBar = (bmp, x, y, w, h, rate, best) => {
        const ctx = bmp.context, gap = 2, sw = (w - gap * (SEG - 1)) / SEG;
        const fill = Math.max(0, Math.min(1, rate)) * SEG;
        ctx.save();
        for (let i = 0; i < SEG; i++) {
            const sx = x + i * (sw + gap);
            ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(sx, y, sw, h);
            const f = Math.max(0, Math.min(1, fill - i));
            if (f > 0) {
                const g = ctx.createLinearGradient(0, y, 0, y + h);
                g.addColorStop(0, best ? "#fff1b8" : "#f6d47e"); g.addColorStop(1, best ? "#e0a030" : "#a87a2c");
                ctx.fillStyle = g; ctx.fillRect(sx, y, sw * f, h);
            }
            ctx.strokeStyle = "rgba(226,189,98,0.35)"; ctx.lineWidth = 1; ctx.strokeRect(sx + 0.5, y + 0.5, sw - 1, h - 1);
        }
        ctx.restore(); bmp._baseTexture.update();
    };
    // ความต้านทานธาตุ → ป้าย
    const affinity = (a, id) => {
        const abs = a.getAbsorbedElements ? a.getAbsorbedElements().includes(id) : false;
        if (abs) return ["ดูด", C.abs, ""];
        const r = a.elementRate(id);
        if (r <= 0) return ["กัน", C.nul, ""];
        if (r > 1.001) return ["อ่อน", C.weak, Math.round(r * 100) + "%"];
        if (r < 0.999) return ["ต้าน", C.res, Math.round(r * 100) + "%"];
        return ["—", "rgba(168,145,106,0.55)", ""];
    };

    //=========================================================================
    // รายการสกิล (สืบจากหน้าสกิลเดิม ได้ราคา/คูลดาวน์ของ VisuMZ)
    //=========================================================================
    class Window_LRDeckSkills extends Window_SkillList {
        constructor(rect) { super(rect); this.opacity = 0; }
        maxCols() { return 2; }
        colSpacing() { return 16; }
        itemHeight() { return 34; }
        includes(item) { return !!(item && item.name && !/^[-=]/.test(item.name)); }
        isEnabled() { return true; }
        isCurrentItemEnabled() { return true; }
        isTouchOkEnabled() { return false; }
        makeItemList() {
            this._data = this._actor ? this._actor.skills().filter(s => this.includes(s)).sort((x, y) => x.id - y.id) : [];
        }
        selectLast() { this.forceSelect(0); }
        resetFontSettings() { super.resetFontSettings(); this.contents.fontSize = 20; }
        drawItemBackground(index) {
            const r = this.itemRect(index), ctx = this.contents.context;
            ctx.save(); ctx.fillStyle = "rgba(226,189,98,0.07)"; ctx.fillRect(r.x, r.y + 2, r.width, r.height - 4);
            ctx.fillStyle = "rgba(226,189,98,0.35)"; ctx.fillRect(r.x, r.y + r.height - 3, r.width, 1); ctx.restore();
        }
        drawAllItems() {
            super.drawAllItems();
            if (!this._data.length) {
                this.contents.fontSize = 18; this.changeTextColor(C.dim);
                this.drawText("— ยังไม่มีสกิล —", 0, 4, this.innerWidth, "center"); this.resetTextColor();
            }
        }
        // ปุ่มซ้าย/ขวาเมื่อรายการมีแถวเดียว/ว่าง → ส่งให้ฉากสลับตัว
        cursorRight(w) { if (this.maxItems() <= 1) return; super.cursorRight(w); }
        cursorLeft(w) { if (this.maxItems() <= 1) return; super.cursorLeft(w); }
    }

    // คำอธิบายสกิล
    class Window_LRDeckHelp extends Window_Help {
        constructor(rect) { super(rect); this.opacity = 0; }
        refresh() {
            this.contents.clear();
            const it = this._lrItem;
            if (!it) return;
            const r = this.baseTextRect();
            this.contents.fontSize = 16;
            const meta = skillMeta(it);
            this.changeTextColor(C.gold); this.drawText(meta, r.x, 0, r.width, "left"); this.resetTextColor();
            this.contents.fontSize = 17;
            this.drawTextEx("\\C[0]" + String(it.description || "").replace(/\n/g, " "), r.x, 22, r.width);
        }
        setItem(item) { this._lrItem = item; this.refresh(); }
        resetFontSettings() { super.resetFontSettings(); this.contents.fontSize = 17; }
    }
    const SCOPE = { 0: "-", 1: "ศัตรู 1", 2: "ศัตรูทั้งหมด", 3: "สุ่มศัตรู 1", 4: "สุ่มศัตรู 2", 5: "สุ่มศัตรู 3", 6: "สุ่มศัตรู 4", 7: "พวกเดียวกัน 1", 8: "พวกทั้งหมด", 9: "พวกที่หมดสติ 1", 10: "พวกที่หมดสติทั้งหมด", 11: "ตัวเอง", 12: "พวก 1 (ทุกสภาพ)", 13: "พวกทั้งหมด (ทุกสภาพ)", 14: "ทุกคน" };
    const skillMeta = s => {
        const parts = [];
        parts.push("เป้า: " + (SCOPE[s.scope] || "-"));
        const el = s.damage && s.damage.elementId;
        if (s.damage && s.damage.type > 0) parts.push("ธาตุ: " + (el === -1 ? "ตามอาวุธ" : ($dataSystem.elements[el] || "ไม่มี")));
        const st = $dataSystem.skillTypes[s.stypeId]; if (st) parts.push(String(st).replace(/\\I\[\d+\]/gi, "").trim());
        return parts.join("   ·   ");
    };

    //=========================================================================
    // แถบทีมด้านล่าง
    //=========================================================================
    class Window_LRDeckParty extends Window_Selectable {
        constructor(rect) { super(rect); this.opacity = 0; this.refresh(); }
        maxItems() { return $gameParty.members().length; }
        maxCols() { return Math.max(1, this.maxItems()); }
        itemHeight() { return this.innerHeight; }
        colSpacing() { return 6; }
        drawItemBackground() {}
        refreshCursor() { this.setCursorRect(0, 0, 0, 0); }
        drawItem(i) {
            const a = $gameParty.members()[i]; if (!a) return;
            const r = this.itemRect(i), cur = this.index() === i, ctx = this.contents.context;
            ctx.save(); rr(ctx, r.x + 1, r.y + 1, r.width - 2, r.height - 2, 6);
            ctx.fillStyle = cur ? "rgba(226,189,98,0.20)" : "rgba(0,0,0,0.35)"; ctx.fill();
            ctx.strokeStyle = cur ? C.goldHi : "rgba(226,189,98,0.35)"; ctx.lineWidth = cur ? 2 : 1; ctx.stroke(); ctx.restore();
            // หน้าวงกลม
            const fs = 40, fx = r.x + 6, fy = r.y + (r.height - fs) / 2;
            const fb = ImageManager.loadFace(a.faceName());
            if (fb.isReady() && a.faceName()) {
                const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight, idx = a.faceIndex();
                ctx.save(); ctx.beginPath(); ctx.arc(fx + fs / 2, fy + fs / 2, fs / 2, 0, Math.PI * 2); ctx.clip();
                ctx.fillStyle = "#1b130d"; ctx.fillRect(fx, fy, fs, fs);
                ctx.drawImage(fb._canvas || fb._image, (idx % 4) * pw + pw * 0.14, Math.floor(idx / 4) * ph + ph * 0.06, pw * 0.72, ph * 0.72, fx, fy, fs, fs);
                ctx.restore();
                ctx.save(); ctx.beginPath(); ctx.arc(fx + fs / 2, fy + fs / 2, fs / 2, 0, Math.PI * 2);
                ctx.strokeStyle = cur ? C.goldHi : C.goldDk; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
            }
            const tx = fx + fs + 8, tw = r.x + r.width - tx - 6;
            this.contents.fontFace = $gameSystem.mainFontFace(); this.contents.fontSize = 16;
            this.changeTextColor(cur ? C.goldHi : C.ink); this.drawText(a.name(), tx, r.y + 0, tw, "left");
            const bw = tw, by = r.y + 30;
            miniBar(this.contents, tx, by, bw, 4, a.hpRate(), C.hp1, C.hp2);
            miniBar(this.contents, tx, by + 7, bw, 4, a.mpRate(), C.mp1, C.mp2);
            this.resetTextColor();
            this.contents._baseTexture.update();
        }
        select(i) { super.select(i); this.refresh(); }
    }
    const miniBar = (bmp, x, y, w, h, rate, c1, c2) => {
        const ctx = bmp.context; ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x, y, w, h);
        const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, c1); g.addColorStop(1, c2);
        ctx.fillStyle = g; ctx.fillRect(x, y, w * Math.max(0, Math.min(1, rate)), h); ctx.restore();
    };

    //=========================================================================
    // ฉาก
    //=========================================================================
    class Scene_LRStatusDeck extends Scene_MenuBase {
        create() {
            super.create();
            this._panel = new Sprite(buildPanel());
            this.addChildAt(this._panel, this.children.indexOf(this._windowLayer));
            const below = () => this.children.indexOf(this._windowLayer);
            if (on(MURAL)) { this._mural = new Sprite(ImageManager.loadPicture(MURAL)); this._mural.opacity = 0; this.addChildAt(this._mural, below()); }
            if (on(YANTRA)) {
                this._yantra = new Sprite(ImageManager.loadPicture(YANTRA)); this._yantra.anchor.set(0.5); this._yantra.x = 880; this._yantra.y = 300;
                this._yantra.scale.set(0.9); this._yantra.opacity = 0; this._yantra.blendMode = PIXI.BLEND_MODES.ADD; this.addChildAt(this._yantra, below());
            }
            this._hud1 = new Sprite(buildHud(300, false)); this._hud2 = new Sprite(buildHud(318, true));
            for (const h of [this._hud1, this._hud2]) { h.anchor.set(0.5); h.x = 880; h.y = 300; h.opacity = 0; h.blendMode = PIXI.BLEND_MODES.ADD; this.addChildAt(h, below()); }
            this._emblem = new Sprite(); this._emblem.anchor.set(0.5, 0.5); this._emblem.x = 880; this._emblem.y = 300;
            this._emblem.opacity = 0; this._emblem.blendMode = PIXI.BLEND_MODES.ADD;
            this.addChildAt(this._emblem, this.children.indexOf(this._windowLayer));
            this._portrait = new Sprite(); this._portrait.anchor.set(0.5, 1);
            this.addChildAt(this._portrait, this.children.indexOf(this._windowLayer));
            this.createMotes();
            this._hint = new Sprite(new Bitmap(470, 30)); this._hint.x = 600; this._hint.y = 24; this.addChild(this._hint);
            this.createInfo(); this.createHelp(); this.createSkills(); this.createParty();
            this.preloadAll();
        }
        helpAreaHeight() { return 0; }
        needsPageButtons() { return false; }
        isMenuButtonAssistEnabled() { return false; }   // ใช้ป้ายปุ่มของหน้านี้เอง
        createCancelButton() { super.createCancelButton(); if (this._cancelButton) this._cancelButton.y = 16; }
        createInfo() { this._info = new Window_LRDeckInfo(new Rectangle(28, 62, 650, 326)); this.addWindow(this._info); }
        createHelp() { this._lrHelp = new Window_LRDeckHelp(new Rectangle(28, 470, 650, 82)); this.addWindow(this._lrHelp); }
        createSkills() {
            const w = new Window_LRDeckSkills(new Rectangle(28, 386, 650, 92));
            w.setHelpWindow(this._lrHelp);
            w.setHandler("ok", this.toDetail.bind(this));
            w.setHandler("cancel", this.popScene.bind(this));
            w.setHandler("pagedown", this.nextActor.bind(this));
            w.setHandler("pageup", this.previousActor.bind(this));
            this._skills = w; this.addWindow(w);
        }
        createParty() { this._party = new Window_LRDeckParty(new Rectangle(28, 552, 650, 62)); this._party.deactivate(); this.addWindow(this._party); }
        createMotes() {
            this._motes = [];
            const tex = new Bitmap(8, 8); const c = tex.context; const g = c.createRadialGradient(4, 4, 0, 4, 4, 4);
            g.addColorStop(0, "rgba(255,236,160,1)"); g.addColorStop(1, "rgba(255,200,80,0)"); c.fillStyle = g; c.fillRect(0, 0, 8, 8);
            for (let i = 0; i < 18; i++) {
                const s = new Sprite(tex); s.anchor.set(0.5); s.blendMode = PIXI.BLEND_MODES.ADD;
                s._r = Math.random(); this.lrResetMote(s, true);
                this._motes.push(s); this.addChildAt(s, this.children.indexOf(this._windowLayer));
            }
            // v2.2 ฝุ่นทองเม็ดเล็กลอยช้า ๆ ทั้งแผง + ประกายฟ้ารอบวงเวท
            this._dust = [];
            for (let i = 0; i < DUST_N; i++) {
                const d = new Sprite(tex); d.anchor.set(0.5); d.blendMode = PIXI.BLEND_MODES.ADD;
                d.x = 30 + Math.random() * 1044; d.y = 24 + Math.random() * 576;
                d._vy = -(0.025 + Math.random() * 0.08); d._vx = (Math.random() - 0.5) * 0.04;
                d._ph = Math.random() * 6.28; d._tw = 0.012 + Math.random() * 0.025; d._a = 0.25 + Math.random() * 0.45;
                d.scale.set(0.22 + Math.random() * 0.38);
                this._dust.push(d); this.addChildAt(d, this.children.indexOf(this._windowLayer));
            }
            const st = new Bitmap(8, 8); const sc = st.context; const sg = sc.createRadialGradient(4, 4, 0, 4, 4, 4);
            sg.addColorStop(0, "rgba(220,255,255,1)"); sg.addColorStop(0.4, HUD_COL); sg.addColorStop(1, "rgba(111,214,224,0)"); sc.fillStyle = sg; sc.fillRect(0, 0, 8, 8);
            this._sparks = [];
            for (let i = 0; i < SPARK_N; i++) {
                const k = new Sprite(st); k.anchor.set(0.5); k.blendMode = PIXI.BLEND_MODES.ADD;
                k._ang = Math.random() * Math.PI * 2; k._r = 288 + Math.random() * 40; k._w = (Math.random() < 0.5 ? -1 : 1) * (0.0008 + Math.random() * 0.0012);
                k._ph = Math.random() * 6.28; k.scale.set(0.35 + Math.random() * 0.35);
                this._sparks.push(k); this.addChildAt(k, this.children.indexOf(this._windowLayer));
            }
        }
        lrResetMote(s, any) {
            s.x = 700 + Math.random() * 370; s.y = any ? 40 + Math.random() * 560 : 600;
            s._vy = -(0.1 + Math.random() * 0.22); s._ph = Math.random() * 6.28; s.scale.set(0.5 + Math.random() * 1.1);
            s._a = 0.35 + Math.random() * 0.55;
        }
        preloadAll() {
            for (const a of $gameParty.members()) {
                if (a.faceName()) ImageManager.loadFace(a.faceName());
                loadPortrait(portraitOf(a));
                const e = pick(EMB_MAP, a); if (e) ImageManager.loadPicture(e);
            }
        }
        start() {
            super.start();
            this._party.select(Math.max(0, $gameParty.members().indexOf(this.actor())));
            this.refreshActor(true);
            this._skills.activate();
        }
        refreshActor(first) {
            const a = this.actor(); if (!a) return;
            this._info.setActor(a);
            this._skills.setActor(a); this._skills.forceSelect(0); this._skills.refresh();
            if (!this._skills.item()) this._lrHelp.setItem(null);
            this._party.select(Math.max(0, $gameParty.members().indexOf(a)));
            this.setPortrait(a);
            this._enterT = 0; this._first = first;
        }
        onActorChange() { super.onActorChange(); this.refreshActor(false); this._skills.activate(); }
        setPortrait(a) {
            const pt = portraitOf(a), src = loadPortrait(pt);
            const emb = pick(EMB_MAP, a);
            this._emblem.bitmap = emb ? ImageManager.loadPicture(emb) : (this._fbEmb || (this._fbEmb = fallbackEmblem()));
            this._emblem.scale.set(emb ? 0.86 : 0.8);
            this._portrait.bitmap = null; this._lrPt = pt; this._lrSrc = src; this._ptReady = false;
        }
        // ตัดภาพ + ไล่จางขอบล่าง
        lrBuildPortrait() {
            const pt = this._lrPt, src = this._lrSrc; if (!pt || !src || !src.isReady()) return null;
            let sx = 0, sy = 0, sw = src.width, sh = src.height, scale = 1, ext = null;
            if (pt.kind === "pic") { scale = Math.min(540 / sh, 440 / sw); }
            else if (pt.kind === "bust") {
                const fs = 320, cols = Math.max(1, Math.floor(src.width / fs));
                if (pt.anim) { sx = (pt.index % cols) * fs; sy = 0; } else { sx = (pt.index % 4) * fs; sy = Math.floor(pt.index / 4) * fs; }
                if (sx + fs > src.width) sx = 0; if (sy + fs > src.height) sy = 0;
                sw = fs; sh = fs; scale = 1.5;
            } else { const fw = ImageManager.faceWidth, fh = ImageManager.faceHeight; sx = (pt.index % 4) * fw; sy = Math.floor(pt.index / 4) * fh; sw = fw; sh = fh; scale = 2.6; }
            const ow = Math.round(sw * scale), oh = Math.round((sh + (ext ? 48 : 0)) * scale);
            const bmp = new Bitmap(ow, oh), ctx = bmp.context;
            if (ext) ctx.drawImage(ext.b._canvas || ext.b._image, ext.sx, ext.sy, 320, 96, 0, (320 - 48) * scale, 320 * scale, 96 * scale);
            ctx.drawImage(src._canvas || src._image, sx, sy, sw, sh, 0, 0, ow, Math.round(sh * scale));
            ctx.save(); ctx.globalCompositeOperation = "destination-out";
            const fh2 = Math.min(90, oh * 0.18), g = ctx.createLinearGradient(0, oh - fh2, 0, oh);
            g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)"); ctx.fillStyle = g; ctx.fillRect(0, oh - fh2, ow, fh2);
            ctx.restore(); bmp._baseTexture.update();
            return bmp;
        }
        isWaitingImages() { return this._lrSrc && !this._lrSrc.isReady(); }
        update() {
            super.update();
            if (!this._ptReady && this._lrPt !== undefined) {
                if (!this._lrPt) this._ptReady = true;
                else if (this._lrSrc && this._lrSrc.isReady()) {
                    this._portrait.bitmap = this.lrBuildPortrait(); this._ptReady = true; this._enterT = 0;
                }
            }
            // รูปเลื่อนเข้า
            this._enterT = Math.min(1, (this._enterT || 0) + 1 / 16);
            const e = 1 - Math.pow(1 - this._enterT, 3);
            this._portrait.x = 884 + (1 - e) * 46; this._portrait.y = 606;
            this._portrait.opacity = 255 * e;
            const breathe = 1 + 0.008 * Math.sin(Graphics.frameCount * 0.05);
            this._portrait.scale.set(1, breathe);
            this._emblem.rotation += 0.0016;
            const fc = Graphics.frameCount, fadeIn = Math.min(1, (this._panel._t || 0) / 255);
            if (this._mural) this._mural.opacity = fadeIn * (MURAL_OP + 10 * Math.sin(fc * 0.02));
            if (this._yantra) { this._yantra.rotation -= 0.0009; this._yantra.opacity = e * (YANTRA_OP + 12 * Math.sin(fc * 0.025 + 1)); }
            if (this._hud1) { this._hud1.rotation += 0.0022; this._hud2.rotation -= 0.0035; this._hud1.opacity = e * (70 + 20 * Math.sin(fc * 0.05)); this._hud2.opacity = e * 46; }
            this._emblem.opacity = 96 * e + 20 * Math.sin(Graphics.frameCount * 0.03);
            this._panel.opacity = Math.min(255, (this._panel._t = (this._panel._t || 0) + 24));
            for (const s of this._motes) {
                s.y += s._vy; s.x += Math.sin(Graphics.frameCount * 0.02 + s._ph) * 0.3;
                s.opacity = 255 * s._a * (0.6 + 0.4 * Math.sin(Graphics.frameCount * 0.07 + s._ph)) * Math.min(1, (s.y - 30) / 80);
                if (s.y < 30) this.lrResetMote(s, false);
            }
            const fin = Math.min(1, (this._panel._t || 0) / 255);
            for (const d of this._dust) {
                d.y += d._vy; d.x += d._vx + Math.sin(fc * 0.008 + d._ph) * 0.08;
                if (d.y < 22) { d.y = 600; d.x = 30 + Math.random() * 1044; }
                if (d.x < 24) d.x = 1078; else if (d.x > 1080) d.x = 26;
                const tw = 0.55 + 0.45 * Math.sin(fc * d._tw + d._ph);
                d.opacity = 255 * d._a * tw * fin * Math.min(1, (d.y - 22) / 40, (600 - d.y + 40) / 40);
            }
            for (const k of this._sparks) {
                k._ang += k._w; k.x = 880 + Math.cos(k._ang) * k._r; k.y = 300 + Math.sin(k._ang) * k._r;
                const tw = Math.max(0, Math.sin(fc * 0.025 + k._ph));
                k.opacity = 255 * 0.7 * tw * tw * e * (k.x < 1084 && k.y > 18 && k.y < 606 ? 1 : 0);
            }
            this.updateHint();
            this.updateDeckInput();
        }
        updateHint() {
            const kind = window.LR_InputDevice ? LR_InputDevice.kind() : "keyboard";
            if (this._hintKind === kind) return; this._hintKind = kind;
            const b = this._hint.bitmap; b.clear(); b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 15; b.textColor = C.dim;
            b.outlineWidth = 3; b.outlineColor = "rgba(0,0,0,0.8)";
            const t = kind === "gamepad" ? "LB/RB สลับตัว   ·   A/X รายละเอียด   ·   B กลับ"
                : kind === "touch" ? "แตะรูป = รายละเอียด   ·   แตะชื่อในทีม = สลับตัว"
                : "Q/W สลับตัว   ·   Shift/Z รายละเอียด   ·   X กลับ";
            b.drawText(t, 0, 0, ConfigManager.touchUI ? 418 : 470, 30, "right");
        }
        updateDeckInput() {
            if (!this._skills.active) return;
            if (Input.isTriggered("shift")) { this.toDetail(); return; }
            if (this._skills.maxItems() <= 1) {
                if (Input.isRepeated("right")) { this.nextActor(); return; }
                if (Input.isRepeated("left")) { this.previousActor(); return; }
            }
            if (TouchInput.isClicked()) {
                const tx = TouchInput.x, ty = TouchInput.y;
                const hit = this._party.hitIndex();
                if (hit >= 0) {
                    const a = $gameParty.members()[hit];
                    if (a && a !== this.actor()) { SoundManager.playCursor(); $gameParty.setMenuActor(a); this.updateActor(); this.onActorChange(); }
                    return;
                }
                if (tx > 700 && ty > 60 && ty < 600) this.toDetail();
            }
        }
        toDetail() {
            SoundManager.playOk();
            LR_StatusDeck._orig = true;
            SceneManager.push(Scene_Status);
        }
    }
    window.Scene_LRStatusDeck = Scene_LRStatusDeck;
    const LR_StatusDeck = window.LR_StatusDeck = { _orig: false };

    // เปิดหน้าสถานะ → หน้ารวมก่อน
    const _push = SceneManager.push;
    SceneManager.push = function(sceneClass) {
        if (sceneClass === Scene_Status && !LR_StatusDeck._orig && !($gameParty && $gameParty.inBattle())) sceneClass = Scene_LRStatusDeck;
        LR_StatusDeck._orig = false;
        return _push.call(this, sceneClass);
    };

    // ฟอนต์หัวเรื่อง
    const _lgf = Scene_Boot.prototype.loadGameFonts;
    Scene_Boot.prototype.loadGameFonts = function() {
        _lgf.call(this);
        try { FontManager.load(TITLE_FONT, def("DeckTitleFont", "Taviraj-Black.ttf")); } catch (e) { /* ไม่มีไฟล์ = ใช้ฟอนต์หลัก */ }
    };
})();
