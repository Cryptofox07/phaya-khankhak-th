/*:
 * @target MZ
 * @plugindesc v1.6 ฉากหลังต่อสู้แบบ 3D ปลอม (2.5D) — ผนัง/ฉากหน้า/แสง แยกชั้นขยับคนละระยะ (Battleback1+2 + FG + FX)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param DriftX
 * @text ระยะขยับชั้นบน แนวนอน (px)
 * @type number
 * @default 10
 *
 * @param DriftY
 * @text ระยะขยับชั้นบน แนวตั้ง (px)
 * @type number
 * @default 4
 *
 * @param FloorDriftX
 * @text ระยะขยับชั้นพื้น แนวนอน (px)
 * @desc ปกติ 0 (ศัตรูยืนบนพื้นจะได้ไม่ลอย) ใส่ 2–3 ถ้าอยากให้พื้นไหวสวนทางนิดๆ
 * @type number
 * @default 0
 *
 * @param Period
 * @text ความเร็ว (เฟรมต่อรอบ)
 * @desc ยิ่งมากยิ่งช้า 60 เฟรม = 1 วินาที
 * @type number
 * @min 60
 * @default 900
 *
 * @param Breath
 * @text ซูมหายใจชั้นบน (%)
 * @desc ชั้นบนขยาย-หดเบาๆ ให้รู้สึกมีระยะลึก 0 = ปิด
 * @default 0.6
 *
 * @param WallBlur
 * @text เบลอชั้นบน (ระยะชัดลึก)
 * @desc 0 = ไม่เบลอ, 1–3 = เบลอฉากไกลแบบกล้อง (ทำให้ศัตรูเด่น)
 * @default 0
 *
 * @param ActionFollow
 * @text ชั้นบนเลื่อนตามเป้าที่ถูกโจมตี
 * @desc เวลาศัตรู/ผู้เล่นถูกเลือกเป็นเป้า ชั้นบนเลื่อนสวนทางเล็กน้อยเหมือนกล้องแพน
 * @type boolean
 * @default true
 *
 * @param FgDrift
 * @text ระยะขยับชั้นหน้า (FG) เท่าของชั้นบน
 * @desc ชั้นหน้า (หินแหลมขอบจอ) ขยับสวนทางกับผนัง ยิ่งมากยิ่งรู้สึกลึก
 * @default 1.6
 *
 * @param FxOpacity
 * @text ความแรงชั้นแสง (FX) 0-255
 * @type number
 * @default 190
 *
 * @param DustColor
 * @text สีฝุ่น/ละอองแสง
 * @default #ffd59a
 *
 * @param DustSize
 * @text ขนาดฝุ่น (%)
 * @desc 100 = ขนาดเดิม v1.2 ; น้อยลง = เม็ดเล็กลง (เม็ดใกล้กล้องย่อมากกว่าเม็ดไกล)
 * @type number
 * @default 55
 *
 * @param MistColor
 * @text สีหมอก
 * @default #a88a6c
 *
 * @param DepthFog
 * @text หมอกชั้นกลาง 3 ระดับ (v1.6): ฉากที่ใช้
 * @desc ชื่อ Battleback 1 ที่ขึ้นต้นด้วยคำเหล่านี้ (คั่นด้วย ,) จะมีหมอกลึก 3 ชั้นอัตโนมัติ ; เว้นว่าง = ใช้เฉพาะที่มี Note <LR Battle Depth Fog: n>
 * @default TermiteNest
 *
 * @param DepthFogOpacity
 * @text ความเข้มหมอกชั้นกลาง (0-255)
 * @type number
 * @default 200
 *
 * @param DepthFogImage
 * @text ภาพหมอก (img/parallaxes, ต่อกันได้ไร้รอย)
 * @default LR_FogCave
 *
 * @param DisableSwitch
 * @text สวิตช์ปิด
 * @type switch
 * @default 0
 *
 * @help
 * ใช้ภาพ 2 ชั้นที่มีใน RPG Maker อยู่แล้ว (Troops → Battleback / หรือ Map Properties):
 *   Battleback 1 (img/battlebacks1) = ภาพเต็มฉาก (พื้น + ผนัง) — อยู่นิ่ง ศัตรูยืนบนนี้
 *   Battleback 2 (img/battlebacks2) = ตัดเฉพาะส่วนบน/ฉากไกล (ผนัง เพดาน ต้นไม้ไกล)
 *                                     พื้นส่วนล่างโปร่งใส ขอบล่างไล่จาง (feather) 40–80 px
 * ชั้นบนจะลอยขยับช้าๆ + หายใจ (ซูมเข้าออกเบาๆ) → ดูมีระยะลึกเหมือน 3D
 * ภาพที่ใช้ควรใหญ่กว่าจอเล็กน้อย ปลั๊กอินขยายชั้นบนเผื่อขอบให้อัตโนมัติ (ไม่เห็นขอบภาพ)
 *
 * v1.1 ชั้นเสริม (ภาพใน img/battlebacks2) ใส่ใน Note แผนที่ หรือ Comment หน้า 1 ของ Troop:
 *   <LR Battle FG: ชื่อไฟล์>   ชั้นหน้าสุด (หิน/ต้นไม้ขอบจอ พื้นหลังโปร่งใส) อยู่หน้าศัตรู ขยับสวนทาง
 *   <LR Battle FX: ชื่อไฟล์>   ชั้นแสง (พื้นดำ ใช้โหมดบวกแสง) เทียน/ลำแสงกระพริบ ขยับตามผนัง
 *   ภาพทุกชั้นต้องขนาดเท่ากับ Battleback 1 (เช่น 1360×760) และวางตรงกัน
 * v1.2 ฝุ่น/ละอองแสงลอยกระพริบ:  <LR Battle Dust: 45>  (จำนวนเม็ด, 0 = ปิด)
 *   ลอยขึ้นช้าๆ ส่ายเบาๆ กระพริบ แบ่งเป็นเม็ดไกล (หลังศัตรู เล็ก/จาง) กับเม็ดใกล้ (หน้าศัตรู ใหญ่/เบลอ)
 * v1.3 หมอกคลุมพื้น ศัตรูยืนอยู่ในหมอก:  <LR Battle Mist: 150>  (ความเข้ม 0-255, 0 = ปิด)
 *   หมอก 2 ชั้น หลังศัตรู + หน้าศัตรู (ทับช่วงขา) ไหลช้าๆ คนละความเร็ว
 * v1.4 ไฟลุกเคลื่อนไหว (ใส่ได้หลายบรรทัด):  <LR Battle Fire: x, y, ขนาด, back|front>
 *   x, y = ฐานเปลวไฟ เป็นพิกเซลในภาพ Battleback (เช่น 1360×760)
 *   back = ติดชั้นผนัง (ขยับตามผนัง)  front = ติดชั้นหน้า FG (หน้าศัตรู)
 *   เปลวไฟพลิ้ว + แสงเรือง + ลูกไฟลอยขึ้น
 *
 * v1.6 หมอกชั้นกลาง 3 ระดับ (ระยะไกล/กลาง/ใกล้) เลื่อนคนละความเร็ว + ขยับตามกล้องคนละระยะ = ดูลึกแบบ 3D
 *   ไกล: หน้าผนัง ช่วงบนของพื้น (หลังศัตรู) | กลาง: รอบเท้าศัตรู (หลังศัตรู) | ใกล้: แถบล่าง หน้าตัวละคร (บาง ๆ)
 *   อัตโนมัติตามพารามิเตอร์ DepthFog หรือ Note แผนที่/Comment Troop หน้า 1:  <LR Battle Depth Fog: 170>  (0 = ปิด)
 *   ถ้ามีหมอกชั้นกลาง จะไม่สร้างหมอก <LR Battle Mist> แบบเดิมซ้ำ
 *
 * ถ้าไม่มี Battleback 2 ปลั๊กอินจะไม่ทำอะไร
 * Troop ที่ไม่อยากให้ขยับ: ใส่ Comment ในหน้า 1 ของ Troop  <No Battleback Drift>
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BattlebackDepth");
    const DX = Number(P.DriftX || 10), DY = Number(P.DriftY || 4), FDX = Number(P.FloorDriftX || 0);
    const PER = Math.max(60, Number(P.Period || 900));
    const BREATH = Number(P.Breath === undefined ? 0.6 : P.Breath) / 100;
    const BLUR = Number(P.WallBlur || 0);
    const FOLLOW = String(P.ActionFollow || "true") !== "false";
    const SW = Number(P.DisableSwitch || 0);
    const FGK = Number(P.FgDrift === undefined || P.FgDrift === "" ? 1.6 : P.FgDrift);
    const DUST_COL = String(P.DustColor || "#ffd59a");
    const DUST_K = Math.max(10, Number(P.DustSize === undefined || P.DustSize === "" ? 55 : P.DustSize)) / 100;   // v1.5
    const MIST_COL = String(P.MistColor || "#a88a6c");
    const FXO = Number(P.FxOpacity === undefined || P.FxOpacity === "" ? 190 : P.FxOpacity);
    const DF_BACKS = String(P.DepthFog === undefined ? "TermiteNest" : P.DepthFog).split(",").map(x => x.trim()).filter(Boolean);
    const DF_OP = Number(P.DepthFogOpacity === undefined || P.DepthFogOpacity === "" ? 200 : P.DepthFogOpacity);
    const DF_IMG = String(P.DepthFogImage || "LR_FogCave");

    // <LR Battle FG: x> / <LR Battle FX: x> จาก Comment Troop หน้า 1 ก่อน แล้วค่อย Note แผนที่
    const layerName = key => {
        const re = new RegExp("<LR Battle " + key + ":\\s*([^>]+)>", "i");
        const t = $gameTroop && $gameTroop.troop();
        if (t && t.pages && t.pages[0]) {
            for (const c of t.pages[0].list) {
                if (c.code !== 108 && c.code !== 408) continue;
                const m = re.exec(String(c.parameters[0])); if (m) return m[1].trim();
            }
        }
        const m = $dataMap && re.exec(String($dataMap.note || ""));
        return m ? m[1].trim() : "";
    };

    const troopOff = () => {
        const t = $gameTroop && $gameTroop.troop();
        if (!t || !t.pages || !t.pages[0]) return false;
        return t.pages[0].list.some(c => (c.code === 108 || c.code === 408) && /<No Battleback Drift>/i.test(c.parameters[0]));
    };

    const _create = Spriteset_Battle.prototype.createBattleback;
    Spriteset_Battle.prototype.createBattleback = function() {
        _create.call(this);
        this._lrDepthT = Math.random() * PER;
        this._lrPan = 0; this._lrPanTo = 0;
        if (BLUR > 0 && this._back2Sprite && PIXI.filters && PIXI.filters.BlurFilter) {
            const f = new PIXI.filters.BlurFilter(BLUR, 2);
            this._back2Sprite.filters = [f];
        }
        // ชั้นแสง: วางเหนือผนัง (ใต้ศัตรู)
        const fx = layerName("FX");
        if (fx) {
            const s = this._lrFx = new Sprite(ImageManager.loadBattleback2(fx));
            s.blendMode = 1;
            const par = (this._back2Sprite && this._back2Sprite.parent) || this._baseSprite;
            const i = par.children.indexOf(this._back2Sprite);
            par.addChildAt(s, i >= 0 ? i + 1 : par.children.length);
        }
    };

    // ชั้นหน้า: หลังสร้างศัตรู/ผู้เล่นแล้ว → อยู่หน้าศัตรู (แอนิเมชันสกิลที่เกิดทีหลังยังอยู่บนสุด)
    const _lower = Spriteset_Battle.prototype.createLowerLayer;
    Spriteset_Battle.prototype.createLowerLayer = function() {
        _lower.call(this);
        const nd = Number(layerName("Dust") || 0);
        if (nd > 0) this.lrCreateDust(nd);
        const dfTag = layerName("Depth Fog");
        const b1s = this._back1Sprite;
        const b1n = String((b1s && b1s.battleback1Name ? b1s.battleback1Name() : "") || "");
        const dfAuto = DF_BACKS.some(k => b1n.indexOf(k) === 0);
        const df = dfTag !== "" ? Number(dfTag) : (dfAuto ? DF_OP : 0);
        if (df > 0) this.lrCreateDepthFog(df);
        const nm = Number(layerName("Mist") || 0);
        if (nm > 0 && !this._lrDFog) this.lrCreateMist(nm);
        const fg = layerName("FG");
        if (fg) {
            this._lrFg = new Sprite(ImageManager.loadBattleback2(fg));
            (this._battleField || this._baseSprite).addChild(this._lrFg);
        }
        this.lrCreateFires();
    };

    const active = ss => {
        const b2 = ss._back2Sprite;
        if (!b2 || !b2.bitmap || !b2.bitmap.isReady() || b2.bitmap.width <= 1) return false;
        if (SW && $gameSwitches.value(SW)) return false;
        return !troopOff();
    };


    // ---- ไฟลุกเคลื่อนไหว (v1.4) ----
    const fireTags = () => {
        const out = [], re = /<LR Battle Fire:\s*([^>]+)>/gi;
        const scan = t => { let m; re.lastIndex = 0; while ((m = re.exec(t))) { const a = m[1].split(",").map(x => x.trim()); out.push({ x: +a[0], y: +a[1], s: +(a[2] || 1), front: /front/i.test(a[3] || "") }); } };
        const tr = $gameTroop && $gameTroop.troop();
        if (tr && tr.pages && tr.pages[0]) for (const c of tr.pages[0].list) if (c.code === 108 || c.code === 408) scan(String(c.parameters[0]));
        if (!out.length && $dataMap) scan(String($dataMap.note || ""));
        return out;
    };
    let flameBmp = null, glowBmp = null, emberBmp = null;
    const flameBitmap = () => {
        if (flameBmp) return flameBmp;
        const b = new Bitmap(48, 64), c = b.context;
        const g = c.createRadialGradient(24, 44, 2, 24, 40, 26);
        g.addColorStop(0, "rgba(255,255,230,1)"); g.addColorStop(0.3, "rgba(255,210,90,0.9)");
        g.addColorStop(0.65, "rgba(255,120,30,0.45)"); g.addColorStop(1, "rgba(200,40,0,0)");
        c.fillStyle = g; c.beginPath();
        c.moveTo(24, 2); c.bezierCurveTo(36, 22, 46, 38, 40, 52); c.bezierCurveTo(34, 64, 14, 64, 8, 52); c.bezierCurveTo(2, 38, 12, 22, 24, 2); c.fill();
        b.baseTexture.update(); return (flameBmp = b);
    };
    const glowBitmap = () => {
        if (glowBmp) return glowBmp;
        const b = new Bitmap(128, 128), c = b.context, g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, "rgba(255,190,90,0.55)"); g.addColorStop(0.4, "rgba(255,120,40,0.22)"); g.addColorStop(1, "rgba(255,80,0,0)");
        c.fillStyle = g; c.fillRect(0, 0, 128, 128); b.baseTexture.update(); return (glowBmp = b);
    };
    const emberBitmap = () => {
        if (emberBmp) return emberBmp;
        const b = new Bitmap(8, 8), c = b.context, g = c.createRadialGradient(4, 4, 0, 4, 4, 4);
        g.addColorStop(0, "rgba(255,240,180,1)"); g.addColorStop(1, "rgba(255,120,20,0)");
        c.fillStyle = g; c.fillRect(0, 0, 8, 8); b.baseTexture.update(); return (emberBmp = b);
    };
    class Sprite_LRFire extends Sprite {
        constructor(f) {
            super();
            this.x = f.x; this.y = f.y; this._s = f.s; this._t = Math.random() * 100;
            this._glow = new Sprite(glowBitmap()); this._glow.anchor.set(0.5); this._glow.blendMode = 1; this._glow.y = -14 * f.s;
            this.addChild(this._glow);
            this._parts = [];
            for (let i = 0; i < 18; i++) { const p = new Sprite(flameBitmap()); p.anchor.set(0.5, 0.85); p.blendMode = 1; this.reset(p, true); this._parts.push(p); this.addChild(p); }
            this._embers = [];
            for (let i = 0; i < 6; i++) { const e = new Sprite(emberBitmap()); e.anchor.set(0.5); e.blendMode = 1; this.resetEmber(e, true); this._embers.push(e); this.addChild(e); }
        }
        reset(p, first) {
            const s = this._s;
            p._life = 22 + Math.random() * 18; p._age = first ? Math.random() * p._life : 0;
            p._x0 = (Math.random() - 0.5) * 9 * s; p._vy = -(0.7 + Math.random() * 0.8) * s;
            p._ph = Math.random() * 6.28; p._sz = (0.45 + Math.random() * 0.35) * s;
        }
        resetEmber(e, first) {
            const s = this._s;
            e._life = 50 + Math.random() * 60; e._age = first ? Math.random() * e._life : 0;
            e._x = (Math.random() - 0.5) * 8 * s; e._y = -10 * s; e._vx = (Math.random() - 0.5) * 0.5 * s; e._vy = -(0.6 + Math.random() * 0.9) * s;
        }
        update() {
            super.update();
            const t = ++this._t, s = this._s;
            const fl = 0.85 + 0.10 * Math.sin(t / 3.1) + 0.07 * Math.sin(t / 7.3 + 1) + (Math.random() - 0.5) * 0.06;
            this._glow.scale.set(1.25 * s * fl); this._glow.opacity = 200 * fl;
            for (const p of this._parts) {
                if (++p._age >= p._life) this.reset(p, false);
                const k = p._age / p._life;
                p.x = p._x0 * (1 - k * 0.6) + Math.sin(t / 5 + p._ph) * 2.2 * s * k;
                p.y = p._vy * p._age;
                const sz = p._sz * (1 - k * 0.75);
                p.scale.set(sz * (0.9 + 0.2 * Math.sin(t / 2 + p._ph)), sz * (1.1 + k * 0.4));
                p.opacity = 255 * Math.min(1, k * 6) * (1 - k);
                // เหลือง → ส้ม → แดง
                const r = 255, gg = Math.round(235 - 150 * k), b = Math.round(150 - 150 * Math.min(1, k * 1.6));
                p.tint = (r << 16) | (gg << 8) | Math.max(0, b);
            }
            for (const e of this._embers) {
                if (++e._age >= e._life) this.resetEmber(e, false);
                const k = e._age / e._life;
                e.x = e._x + e._vx * e._age + Math.sin(e._age / 9) * 3 * s; e.y = e._y + e._vy * e._age;
                e.scale.set(0.6 * s * (1 - k * 0.5)); e.opacity = 255 * (1 - k) * (0.6 + 0.4 * Math.sin(e._age / 3));
            }
        }
    }
    Spriteset_Battle.prototype.lrCreateFires = function() {
        const list = fireTags();
        if (!list.length) return;
        this._lrFires = [];
        for (const f of list) {
            const host = f.front ? this._lrFg : this._back2Sprite;
            if (!host) continue;
            const sp = new Sprite_LRFire(f);
            host.addChild(sp);
            this._lrFires.push(sp);
        }
    };

    // ---- หมอกคลุมพื้น (v1.3) ----
    let mistBmp = null;
    const mistBitmap = () => {
        if (mistBmp) return mistBmp;
        const w = 1024, h = 360, b = new Bitmap(w, h), c = b.context;
        const rnd = (() => { let x = 1234567; return () => (x = (x * 16807) % 2147483647) / 2147483647; })();
        for (let i = 0; i < 90; i++) {
            const r = 40 + rnd() * 120, y = h * (0.3 + rnd() * 0.5), a = 0.05 + rnd() * 0.10;
            const x0 = rnd() * w;
            for (const x of [x0 - w, x0, x0 + w]) {      // วาดซ้ำขอบให้ต่อกันได้
                const g = c.createRadialGradient(x, y, 0, x, y, r);
                g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, "rgba(255,255,255,0)");
                c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * 1.8, r, 0, 0, Math.PI * 2); c.fill();
            }
        }
        // ไล่จางบน-ล่าง
        c.globalCompositeOperation = "destination-in";
        const v = c.createLinearGradient(0, 0, 0, h);
        v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(0.35, "rgba(0,0,0,1)"); v.addColorStop(0.8, "rgba(0,0,0,1)"); v.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = v; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "source-over";
        b.baseTexture.update();
        return (mistBmp = b);
    };
    Spriteset_Battle.prototype.lrCreateMist = function(op) {
        const W = Graphics.width, H = Graphics.height, tint = hexTint(MIST_COL);
        const make = () => { const t = new TilingSprite(mistBitmap()); t.move(-60, H * 0.40, W + 120, 360); t.tint = tint; return t; };
        const back = make(), front = make();
        back.opacity = op * 0.75; front.opacity = op;
        front.origin.x = 400; front.scale.y = 0.9;
        const bf = this._battleField || this._baseSprite;
        bf.addChildAt(back, 0);                 // หลังศัตรู
        bf.addChild(front);                     // หน้าศัตรู (ชั้นหน้า FG จะถูกเพิ่มทีหลัง → อยู่หน้าหมอก)
        this._lrMist = [back, front];
    };
    Spriteset_Battle.prototype.lrUpdateMist = function(ox) {
        const [back, front] = this._lrMist, t = Graphics.frameCount;
        back.origin.x += 0.22; front.origin.x -= 0.38;
        back.x = -60 - ox * 0.4; front.x = -60 - ox * 1.1;
        back.y = Graphics.height * 0.40 + Math.sin(t / 140) * 4;
        front.y = Graphics.height * 0.47 + Math.sin(t / 110 + 1) * 5;
    };

    // ---- หมอกชั้นกลาง 3 ระดับ (v1.6) ----
    // ทำแถบหมอกจากภาพไร้รอยต่อ: กว้าง 2 เท่าภาพ, สูง bandH, ไล่จางบน-ล่าง → TilingSprite เลื่อนแนวนอน
    const bandCache = {};
    const fogBand = (src, key, bandH, yOff, top, bot) => {
        if (bandCache[key]) return bandCache[key];
        const sw = src.width, sh = src.height, w = sw * 2, b = new Bitmap(w, bandH), c = b.context;
        const img = src._canvas || src._image;
        for (let x = 0; x < w; x += sw) for (let y = -((yOff % sh) + sh) % sh; y < bandH; y += sh) c.drawImage(img, x, y);
        c.globalCompositeOperation = "destination-in";
        const g = c.createLinearGradient(0, 0, 0, bandH);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(top, "rgba(0,0,0,1)"); g.addColorStop(bot, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(0, 0, w, bandH);
        c.globalCompositeOperation = "source-over";
        b.baseTexture.update();
        return (bandCache[key] = b);
    };
    // ระดับ: [ชื่อ, กลางแถบ (สัดส่วนจอ), สูงแถบ px, ขยายภาพ, ความเร็ว, ระยะตามกล้อง, ความเข้ม, สี]
    const DF_LAYERS = [
        ["far",  0.45, 230, 0.75, 0.10, 0.45, 0.85, 0xc8b090],
        ["mid",  0.62, 270, 1.05, -0.22, 0.85, 1.00, 0xe0cdb0],
        ["near", 0.93, 230, 1.55, 0.42, 1.45, 0.70, 0xf0e2cc]
    ];
    Spriteset_Battle.prototype.lrCreateDepthFog = function(op) {
        const src = ImageManager.loadParallax(DF_IMG), bf = this._battleField || this._baseSprite;
        const list = this._lrDFog = [];
        DF_LAYERS.forEach((L, i) => {
            const t = new TilingSprite(new Bitmap(4, 4));
            t._L = L; t._op = op * L[6]; t.opacity = 0; t.tint = L[7];
            t.move(-80, 0, Graphics.width + 160, L[2]);
            t.origin.x = i * 333;
            list.push(t);
            if (L[0] === "near") bf.addChild(t); else bf.addChildAt(t, i);   // ไกล/กลาง หลังศัตรู ; ใกล้ หน้าตัวละคร (FG ยังอยู่หน้าสุด)
        });
        src.addLoadListener(() => {
            for (const t of list) {
                const L = t._L, bm = fogBand(src, L[0], L[2], L[0] === "mid" ? 180 : L[0] === "near" ? 340 : 0, L[0] === "near" ? 0.45 : 0.3, L[0] === "far" ? 0.62 : 0.7);
                t.bitmap = bm; t.tileScale.set(L[3] * 1.25, L[3]);
                t.move(-80, 0, Graphics.width + 160, L[2] * L[3]);
            }
        });
    };
    Spriteset_Battle.prototype.lrUpdateDepthFog = function(ox) {
        const H = Graphics.height, f = Graphics.frameCount;
        for (const t of this._lrDFog) {
            const L = t._L;
            t.origin.x += L[4];
            t.x = -80 - ox * L[5];
            t.y = H * L[1] - t.height / 2 + Math.sin(f / (120 + L[2] * 0.3) + L[5]) * 4 * L[3];
            const target = t._op * (0.82 + 0.18 * Math.sin(f / (200 + L[2]) + L[3] * 3));
            t.opacity += (target - t.opacity) * (t.opacity < 2 ? 1 : 0.04);
        }
    };

    // ---- ฝุ่น/ละอองแสง (v1.2) ----
    let dustTex = null;
    const dustBitmap = () => {
        if (dustTex) return dustTex;
        const b = new Bitmap(32, 32), c = b.context, g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.65)"); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, 32, 32); b.baseTexture.update();
        return (dustTex = b);
    };
    const hexTint = css => { const m = /^#?([0-9a-f]{6})$/i.exec(css); return m ? parseInt(m[1], 16) : 0xffd59a; };
    Spriteset_Battle.prototype.lrCreateDust = function(n) {
        const W = Graphics.width, H = Graphics.height, tint = hexTint(DUST_COL);
        this._lrDust = [];
        const far = new Sprite(), near = new Sprite();
        const par = this._baseSprite, i = par.children.indexOf(this._lrFx || this._back2Sprite);
        par.addChildAt(far, i >= 0 ? i + 1 : par.children.length);
        (this._battleField || par).addChild(near);
        for (let k = 0; k < n; k++) {
            const isNear = k % 5 === 0;           // 1 ใน 5 อยู่ใกล้กล้อง
            const s = new Sprite(dustBitmap());
            s.anchor.set(0.5); s.blendMode = 1; s.tint = tint;
            s._near = isNear;
            s._base = (isNear ? 0.45 + Math.random() * 0.45 : 0.14 + Math.random() * 0.22) * (isNear ? DUST_K : Math.sqrt(DUST_K));
            s.scale.set(s._base);
            s.x = Math.random() * W; s.y = Math.random() * H * 0.85;
            s._vy = -(isNear ? 0.25 + Math.random() * 0.35 : 0.08 + Math.random() * 0.22);
            s._vx = (Math.random() - 0.5) * 0.15;
            s._ph = Math.random() * Math.PI * 2; s._sp = 0.03 + Math.random() * 0.06;
            s._amp = isNear ? 150 : 185;
            (isNear ? near : far).addChild(s);
            this._lrDust.push(s);
        }
    };
    Spriteset_Battle.prototype.lrUpdateDust = function(ox) {
        const W = Graphics.width, H = Graphics.height;
        for (const s of this._lrDust) {
            s._ph += s._sp;
            s.y += s._vy; s.x += s._vx + Math.sin(s._ph * 0.37) * 0.18;
            if (s.y < -20) { s.y = H * (0.55 + Math.random() * 0.3); s.x = Math.random() * W; }
            if (s.x < -20) s.x += W + 40; else if (s.x > W + 20) s.x -= W + 40;
            const tw = 0.5 + 0.5 * Math.sin(s._ph);          // กระพริบ
            s.opacity = (s._near ? 70 : 70) + s._amp * Math.pow(tw, 3);
            s.scale.set(s._base * (0.85 + 0.3 * tw));
            s.pivot.x = s._near ? ox * 1.4 : -ox * 0.6;       // ลอยตามระยะลึก
        }
    };

    const _update = Spriteset_Battle.prototype.updateBattleback;
    Spriteset_Battle.prototype.updateBattleback = function() {
        _update.call(this);
        const b1 = this._back1Sprite, b2 = this._back2Sprite;
        if (!b2 || !active(this)) return;
        if (!b2._lrBase || b2._lrBase.bmp !== b2.bitmap) {
            // จำค่าที่ปลั๊กอินหลักจัดไว้ แล้วขยายเผื่อขอบ
            const margin = Math.max(DX, DY) * 2 + 8;
            const k = 1 + margin / Math.min(Graphics.width, Graphics.height);
            b2._lrBase = { bmp: b2.bitmap, sx: b2.scale.x, sy: b2.scale.y, x: b2.x, y: b2.y, k };
            if (b1) b1._lrBase = { ox: b1.origin.x };
        }
        const t = (this._lrDepthT = (this._lrDepthT + 1) % PER) / PER * Math.PI * 2;
        // เลื่อนกล้องเล็กน้อยตามเป้า (ศัตรูที่ถูกโจมตีอยู่ซ้าย/ขวาของจอ)
        if (FOLLOW) {
            let to = 0;
            const bm = BattleManager;
            const tg = bm._targets && bm._targets[0];
            if (bm._phase === "action" && tg && tg.isEnemy && tg.isEnemy() && tg.screenX) {
                to = (tg.screenX() - Graphics.width / 2) / (Graphics.width / 2);
            }
            this._lrPanTo = Math.max(-1, Math.min(1, to));
            this._lrPan += (this._lrPanTo - this._lrPan) * 0.04;
        }
        const B = b2._lrBase;
        const w = b2.width * B.sx, h = b2.height * B.sy;   // ขนาดที่แสดงเดิม
        // เผื่อขอบเท่าที่ต้องขยับ (ไม่ขยายเกิน → ผนังไม่เลื่อนหนีพื้นมาก)
        const kk = 1 + 2 * (Math.max(DX, DY) * 1.2 + 6) / Math.min(w, h);
        const z = kk * (1 + BREATH * (0.5 + 0.5 * Math.sin(t * 2)));
        b2.scale.set(B.sx * z, B.sy * z);
        const ox = Math.sin(t) * DX - this._lrPan * DX * 0.8;
        const oy = Math.sin(t * 0.5 + 1.3) * DY;
        const px = w * 0.5, py = h * 0.56;                 // ขยายรอบเส้นพื้นชนผนัง
        b2.x = B.x - px * (z - 1) + ox;
        b2.y = B.y - py * (z - 1) + oy;
        // ชั้นแสง: ตามผนัง + กระพริบ
        const fx = this._lrFx;
        if (fx) {
            fx.scale.set(b2.scale.x, b2.scale.y); fx.x = b2.x; fx.y = b2.y;
            const tt = Graphics.frameCount;
            fx.opacity = FXO * (0.82 + 0.10 * Math.sin(tt / 9) + 0.08 * Math.sin(tt / 3.7 + 1.1));
        }
        if (this._lrMist) this.lrUpdateMist(Math.sin(t) * DX - this._lrPan * DX * 0.8);
        if (this._lrDFog) this.lrUpdateDepthFog(Math.sin(t) * DX - this._lrPan * DX * 0.8);
        if (this._lrDust) this.lrUpdateDust(Math.sin(t) * DX - this._lrPan * DX * 0.8);
        // ชั้นหน้า: วางตรงกับพื้น แล้วขยับสวนทาง (ใกล้กล้องกว่า = ขยับมากกว่า)
        const fg = this._lrFg;
        if (fg && b1) {
            const s1 = b1.scale.x, zf = 1 + 2 * (DX * FGK + 6) / Math.min(w, h);
            fg.scale.set(s1 * zf, b1.scale.y * zf);
            const fw = b1.width * s1, fh = b1.height * b1.scale.y;
            fg.x = b1.x - b1.origin.x * s1 - fw * 0.5 * (zf - 1) - (Math.sin(t) * DX - this._lrPan * DX * 0.8) * FGK;
            fg.y = b1.y - b1.origin.y * b1.scale.y - fh * (zf - 1) - oy * FGK * 0.5;
        }
        if (b1 && FDX) {
            b1.origin.x = b1._lrBase.ox + Math.sin(t) * -FDX;
        }
    };
})();
