//=============================================================================
// LR_EncounterShatter.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.9.0] เข้าฉากต่อสู้: จอค่อย ๆ ร้าว แสงทองลอดรอยร้าว แตก → แสงเต็มจอ (แอบโหลด) → ฉากสู้เฟดออกจากแสงลามจากจุดกระแทก แล้วแตกเป็นเศษตามรอยร้าว ร่วงหลุดจอ
 * @author LightRukGame
 *
 * @param CrackFrames
 * @text เวลาร้าวลาม (เฟรม)
 * @type number
 * @min 10
 * @default 48
 *
 * @param HoldFrames
 * @text ค้างก่อนแตก (เฟรม)
 * @type number
 * @default 12
 *
 * @param ShatterFrames
 * @text เวลาแตกร่วง (เฟรม)
 * @type number
 * @min 10
 * @default 54
 *
 * @param Rays
 * @text จำนวนรอยร้าวแนวรัศมี
 * @type number
 * @min 5
 * @max 24
 * @default 11
 *
 * @param Rings
 * @text จำนวนวงร้าว
 * @type number
 * @min 1
 * @max 8
 * @default 4
 *
 * @param Origin
 * @text จุดกระแทก
 * @type select
 * @option ตัวผู้เล่น
 * @value player
 * @option กลางจอ
 * @value center
 * @default player
 *
 * @param CrackColor
 * @text สีรอยร้าว
 * @default rgba(255,255,255,0.9)
 *
 * @param GlowColor
 * @text สีแสงที่ลอดรอยร้าว
 * @default #ffd27a
 *
 * @param CrackSe
 * @text เสียงตอนร้าว (ว่าง = ไม่มี)
 * @desc ชื่อ:ความดัง:pitch คั่นหลายเสียงด้วย , (เล่นพร้อมกัน) ต้องเป็นไฟล์ใน audio/se ที่มีจริง
 * @default Ice1:55:150
 *
 * @param ShatterSe
 * @text เสียงตอนกระจกแตก (ว่าง = ไม่มี)
 * @desc ชื่อ:ความดัง:pitch คั่นหลายเสียงด้วย , เช่น Break:90:100, Ice5:70:120
 * @default Break:90:100, Ice5:70:120
 *
 * @param LightTransition
 * @text จบด้วยแสงเต็มจอ แล้วฉากสู้เฟดออกจากแสง
 * @type boolean
 * @desc ช่วงท้ายจอสว่างเป็นแสงเต็มจอ ค้างไว้ระหว่างโหลดฉากสู้ (ไม่เห็นจอดำ/หน้าโหลด) แล้วฉากสู้ค่อย ๆ ปรากฏจากแสง
 * @default true
 *
 * @param LightFadeIn
 * @text เวลาเฟดฉากสู้ออกจากแสง (เฟรม)
 * @type number
 * @min 10
 * @default 45
 *
 * @param BossList
 * @text บอส: กลุ่มศัตรูที่เป็นบอส (→ ภาพหน้า ถ้าเปิด BossFaces)
 * @type multiline_string
 * @desc บรรทัดละ 1: idกลุ่มศัตรู, โฟลเดอร์/ไฟล์:ช่อง  (faces = ช่อง 144px, pictures = ช่อง 320px) หรือใส่ Comment <LR Boss Shatter: faces/ไฟล์:ช่อง> ในหน้า 1 ของ Troop
 * @default 6, faces/anim_TermiteKing:0
 *
 * @param BossFaces
 * @text บอส: ใส่ภาพหน้าในเศษกระจกบางชิ้น
 * @type boolean
 * @default false
 *
 * @param HeroImage
 * @text บอส: ภาพหน้าเรา
 * @default pictures/Bust_anim_Khankhak_Frog:0
 *
 * @param HeroImageSwitch
 * @text บอส: ภาพหน้าเราเมื่อ Switch ร่างคนเปิด
 * @default pictures/Bust_anim_Khankhak_Human:0
 *
 * @param HeroSwitch
 * @text Switch ร่างคน
 * @type switch
 * @default 1
 *
 * @param BossGlowColor
 * @text บอส: สีแสงในรอยร้าว
 * @default #ff5a3c
 *
 * @param BossHoldFrames
 * @text บอส: ช่วงแว็บก่อนแตก (เฟรม)
 * @type number
 * @default 36
 *
 * @param DisableSwitch
 * @text Switch ปิดเอฟเฟกต์นี้ (ใช้ของเดิมของ MZ)
 * @type switch
 * @default 0
 *
 * @help
 * แทนเอฟเฟกต์เข้าฉากต่อสู้เดิมของ MZ (กะพริบ + ซูม)
 *   1) ร้าว: เส้นแตกลามจากจุดกระแทก (ตัวผู้เล่นหรือกลางจอ) ออกไปเป็นแนวรัศมี + วงรอบ
 *      จอสั่นเบา ๆ ตามจังหวะร้าว
 *   2) ค้าง: แสงวาบตามรอยร้าว
 *   3) แตก: จอแตกเป็นเศษตามรอยร้าวที่เห็น เศษหมุน ร่วง และจางหาย → เข้าฉากสู้
 * ใช้ภาพหน้าจอจริงตอนนั้น (SceneManager.snap) — ไม่ต้องมีไฟล์ภาพเพิ่ม
 * เวลารวม = CrackFrames + HoldFrames + ShatterFrames (ค่าเริ่ม ~1.9 วินาที)
 *
 * v1.0.0 (2026-10-06)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_EncounterShatter");
    const n = (v, d) => (v === undefined || v === "" ? d : Number(v) || 0);
    const CRACK = Math.max(10, n(P.CrackFrames, 48));
    const HOLD = Math.max(0, n(P.HoldFrames, 12));
    const SHATTER = Math.max(10, n(P.ShatterFrames, 54));
    const RAYS = Math.max(5, Math.min(24, n(P.Rays, 11)));
    const RINGS = Math.max(1, Math.min(8, n(P.Rings, 4)));
    const ORIGIN = String(P.Origin || "player");
    const CRACK_COLOR = String(P.CrackColor || "rgba(255,255,255,0.9)");
    const CRACK_SE = String(P.CrackSe === undefined ? "Ice1:55:150" : P.CrackSe);
    const GLOW_HEX = (() => { const h = /^#?([0-9a-f]{6})$/i.exec(String(P.GlowColor || "#ffd27a")); return h ? parseInt(h[1], 16) : 0xffd27a; })();
    const SHATTER_SE = String(P.ShatterSe === undefined ? "Break:90:100, Ice5:70:120" : P.ShatterSe);
    const OFF_SW = n(P.DisableSwitch, 0);
    const TOTAL = CRACK + HOLD + SHATTER;
    const BOSS_GLOW = (() => { const h = /^#?([0-9a-f]{6})$/i.exec(String(P.BossGlowColor || "#ff5a3c")); return h ? parseInt(h[1], 16) : 0xff5a3c; })();
    const BOSS_HOLD = Math.max(12, n(P.BossHoldFrames, 36));
    const HERO_IMG = String(P.HeroImage === undefined ? "pictures/Bust_anim_Khankhak_Frog:0" : P.HeroImage);
    const HERO_IMG_SW = String(P.HeroImageSwitch === undefined ? "pictures/Bust_anim_Khankhak_Human:0" : P.HeroImageSwitch);
    const HERO_SW = n(P.HeroSwitch, 1);
    const BOSS_FACES = String(P.BossFaces) === "true";
    const BOSS_LIST = (() => {
        const m = {};
        let v = String(P.BossList === undefined ? "6, faces/anim_TermiteKing:0" : P.BossList);
        if (/^".*"$/s.test(v)) { try { v = JSON.parse(v); } catch (e) { /* */ } }
        for (const line of v.split(/\r?\n/)) { const mm = /^\s*(\d+)\s*,\s*(\S+)\s*$/.exec(line); if (mm) m[+mm[1]] = mm[2]; }
        return m;
    })();
    const bossImageFor = troopId => {
        const tr = $dataTroops[troopId];
        for (const c of (tr && tr.pages[0] && tr.pages[0].list) || []) {
            if ((c.code === 108 || c.code === 408) && /<LR Boss Shatter:\s*([^>]+)>/i.test(c.parameters[0])) return RegExp.$1.trim();
        }
        return BOSS_LIST[troopId] || null;
    };
    // "faces/Name:2" → { bitmap, rect }
    const loadSpec = spec => {
        const m = /^(faces|pictures|enemies|sv_enemies)\/([^:]+)(?::(\d+))?$/.exec(String(spec || "").trim());
        if (!m) return null;
        const folder = m[1], name = m[2], idx = m[3] === undefined ? -1 : +m[3];
        const bitmap = ImageManager.loadBitmap("img/" + folder + "/", name);
        const cell = folder === "faces" ? ImageManager.faceWidth : 320;
        return { bitmap, idx, cell };
    };
    const specRect = sp => {
        const b = sp.bitmap;
        if (sp.idx < 0) return [0, 0, b.width, b.height];
        const cols = Math.max(1, Math.floor(b.width / sp.cell));
        return [(sp.idx % cols) * sp.cell, Math.floor(sp.idx / cols) * sp.cell, sp.cell, sp.cell];
    };
    // ภาพ "เผชิญหน้า": เราซ้าย บอสขวา แบ่งด้วยแนวทแยงเรืองแสง
    const composeVersus = (W, H, hero, boss, glowHex) => {
        const out = new Bitmap(W, H), c = out.context;
        const rgb = [(glowHex >> 16) & 255, (glowHex >> 8) & 255, glowHex & 255].join(",");
        const bg = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.7);
        bg.addColorStop(0, "rgba(" + rgb + ",0.55)"); bg.addColorStop(1, "rgba(10,4,6,1)");
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        const tilt = W * 0.08;
        const drawSide = (sp, left) => {
            if (!sp || !sp.bitmap.isReady() || sp.bitmap.isError()) return;
            const [sx, sy, sw, sh] = specRect(sp);
            const dh = H * 0.95, dw = sw * dh / sh;
            const dx = left ? W * 0.27 - dw / 2 : W * 0.73 - dw / 2;
            c.save();
            c.beginPath();
            if (left) { c.moveTo(0, 0); c.lineTo(W / 2 + tilt, 0); c.lineTo(W / 2 - tilt, H); c.lineTo(0, H); }
            else { c.moveTo(W / 2 + tilt, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(W / 2 - tilt, H); }
            c.closePath(); c.clip();
            c.translate(left ? 0 : W, 0);
            if (!left) c.scale(-1, 1); // บอสหันเข้าหาเรา
            const x = left ? dx : W - dx - dw;
            c.drawImage(sp.bitmap._canvas || sp.bitmap._image, sx, sy, sw, sh, x, H - dh, dw, dh);
            c.restore();
        };
        drawSide(hero, true);
        drawSide(boss, false);
        c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 6;
        c.shadowColor = "rgba(" + rgb + ",1)"; c.shadowBlur = 28;
        c.beginPath(); c.moveTo(W / 2 + tilt, 0); c.lineTo(W / 2 - tilt, H); c.stroke();
        out.baseTexture.update();
        return out;
    };
    const LIGHT = String(P.LightTransition === undefined ? "true" : P.LightTransition) === "true";
    const LIGHT_IN = Math.max(10, n(P.LightFadeIn, 45));
    const LIGHT_RAMP = 16; // เฟรมท้ายของช่วงแตกที่จอค่อย ๆ ขาวเต็ม

    const enabled = () => !(OFF_SW > 0 && $gameSwitches.value(OFF_SW));
    // "Break:90:100, Ice5:70:120" → เล่นซ้อนกันทุกเสียง
    const playSe = spec => {
        for (const part of String(spec || "").split(",")) {
            const [name, vol, pitch] = part.trim().split(":");
            if (name) AudioManager.playSe({ name: name.trim(), volume: Number(vol) || 90, pitch: Number(pitch) || 100, pan: 0 });
        }
    };
    const rand = (a, b) => a + Math.random() * (b - a);

    // ---------- เรขาคณิตรอยร้าว: จุด P[i][j] = รัศมี i, วง j (0 = จุดกระแทก, RINGS+1 = นอกจอ)
    const buildCrack = (cx, cy, W, H) => {
        const far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 60;
        const radii = [0];
        for (let j = 1; j <= RINGS; j++) radii.push(far * Math.pow(j / (RINGS + 1), 1.35) * rand(0.85, 1.1));
        radii.push(far * 1.15);
        const base = rand(0, Math.PI * 2);
        const angles = [];
        for (let i = 0; i < RAYS; i++) angles.push(base + (i + rand(-0.32, 0.32)) * (Math.PI * 2 / RAYS));
        const pts = angles.map(a => radii.map((r, j) => {
            if (j === 0) return [cx, cy];
            const aa = a + rand(-0.12, 0.12);
            const rr = r * (j > RINGS ? 1 : rand(0.9, 1.1));
            return [cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr];
        }));
        // ระยะที่แต่ละวงเริ่มปรากฏ (สัดส่วน 0-1 ของช่วงร้าว)
        const ringAt = radii.map(r => Math.min(1, r / far));
        // ร้าวย่อย (กิ่งเล็ก ๆ) ใกล้จุดกระแทก
        const twigs = [];
        for (let k = 0; k < RAYS * 2; k++) {
            const a = rand(0, Math.PI * 2), r0 = rand(10, far * 0.35), len = rand(14, 46);
            const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, b = a + rand(-1.2, 1.2);
            twigs.push({ at: r0 / far, p: [[x0, y0], [x0 + Math.cos(b) * len, y0 + Math.sin(b) * len]] });
        }
        return { pts, ringAt, twigs, far };
    };

    // วาดรอยร้าวถึงความคืบหน้า prog (0-1)
    const drawCrack = (g, crack, prog, glow, style) => {
        g.clear();
        const { pts, ringAt, twigs } = crack;
        const stroke = (w, color, alpha) => {
            g.lineStyle(w, color, alpha);
            // รัศมี: เดินตามจุดของแต่ละวง เท่าที่ความคืบหน้าถึง
            for (const ray of pts) {
                g.moveTo(ray[0][0], ray[0][1]);
                for (let j = 1; j < ray.length; j++) {
                    const a0 = ringAt[j - 1], a1 = ringAt[j];
                    if (prog <= a0) break;
                    const t = Math.min(1, (prog - a0) / Math.max(0.0001, a1 - a0));
                    const x = ray[j - 1][0] + (ray[j][0] - ray[j - 1][0]) * t;
                    const y = ray[j - 1][1] + (ray[j][1] - ray[j - 1][1]) * t;
                    g.lineTo(x, y);
                    if (t < 1) break;
                }
            }
            // วง: เชื่อมจุดวง j ระหว่างรัศมีที่ติดกัน เมื่อร้าวไปถึงแล้ว (ค่อย ๆ ปรากฏ)
            for (let j = 1; j <= RINGS; j++) {
                const t = Math.min(1, Math.max(0, (prog - ringAt[j]) / 0.12));
                if (t <= 0) continue;
                for (let i = 0; i < pts.length; i++) {
                    if ((i * 7 + j * 3) % 5 === 0) continue; // บางช่วงไม่ร้าว ดูเป็นธรรมชาติ
                    const p0 = pts[i][j], p1 = pts[(i + 1) % pts.length][j];
                    g.moveTo(p0[0], p0[1]);
                    g.lineTo(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t);
                }
            }
            for (const tw of twigs) {
                if (prog < tw.at) continue;
                g.moveTo(tw.p[0][0], tw.p[0][1]);
                g.lineTo(tw.p[1][0], tw.p[1][1]);
            }
        };
        if (style) { stroke(style.w, style.color, style.alpha); return; } // ชั้นแสง
        stroke(4, 0x000000, 0.35);            // เงาใต้รอยร้าว
        stroke(1.6, crackColorHex, crackAlpha * (1 + glow * 0.6));
        if (glow > 0) stroke(5, 0xffffff, 0.25 * glow);
    };
    const parseColor = s => {
        const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\)/i.exec(s);
        if (m) return [(+m[1] << 16) | (+m[2] << 8) | +m[3], m[4] === undefined ? 1 : +m[4]];
        const h = /^#?([0-9a-f]{6})$/i.exec(s);
        return h ? [parseInt(h[1], 16), 1] : [0xffffff, 0.9];
    };
    const [crackColorHex, crackAlpha] = parseColor(CRACK_COLOR);

    // ---------- เศษ: แต่ละช่อง (i,j) = สี่เหลี่ยมระหว่างรัศมี i,i+1 และวง j,j+1 → SimpleMesh ใช้ภาพหน้าจอ
    const buildShards = (crack, texture, W, H, cx, cy, altTex, glowHex) => {
        const shards = [];
        const { pts } = crack;
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i], b = pts[(i + 1) % pts.length];
            for (let j = 0; j < a.length - 1; j++) {
                const quad = j === 0 ? [a[0], a[1], b[1]] : [a[j], b[j], b[j + 1], a[j + 1]];
                // ผ่าช่องสี่เหลี่ยมเป็น 2 สามเหลี่ยมตามแนวทแยงสุ่ม → เศษรูปร่างไม่ซ้ำกัน ดูเป็นกระจกจริง
                const polys = quad.length === 4 && Math.random() < 0.7
                    ? (Math.random() < 0.5 ? [[quad[0], quad[1], quad[2]], [quad[0], quad[2], quad[3]]] : [[quad[0], quad[1], quad[3]], [quad[1], quad[2], quad[3]]])
                    : [quad];
                for (const poly of polys) {
                const mx = poly.reduce((s, p) => s + p[0], 0) / poly.length;
                const my = poly.reduce((s, p) => s + p[1], 0) / poly.length;
                const verts = [], uvs = [], idx = [];
                for (const p of poly) { verts.push(p[0] - mx, p[1] - my); uvs.push(p[0] / W, p[1] / H); }
                for (let k = 1; k < poly.length - 1; k++) idx.push(0, k, k + 1);
                // บอส: เศษบางชิ้น (~30%) สะท้อนภาพหน้าเรา/หน้าบอส แทนภาพแมพ
                const tx = altTex && j >= 1 && Math.random() < 0.3 ? altTex : texture;
                const mesh = new PIXI.SimpleMesh(tx, new Float32Array(verts), new Float32Array(uvs), new Uint16Array(idx));
                mesh._lrMesh = true;
                const holder = new PIXI.Container(); // หมุน/พลิกทั้งเศษ + ขอบสะท้อนแสง
                holder.addChild(mesh);
                const edge = new PIXI.Graphics();
                edge.lineStyle(2.2, glowHex === undefined ? 0xffffff : glowHex, 0.9);
                edge.moveTo(verts[0], verts[1]);
                for (let k = 2; k < verts.length; k += 2) edge.lineTo(verts[k], verts[k + 1]);
                edge.closePath();
                holder.addChild(edge);
                const shine = new PIXI.SimpleMesh(PIXI.Texture.WHITE, new Float32Array(verts), new Float32Array(uvs), new Uint16Array(idx));
                shine.alpha = 0; holder.addChild(shine);
                holder.x = mx; holder.y = my;
                const dx = mx - cx, dy = my - cy, d = Math.max(1, Math.hypot(dx, dy));
                const near = 1 - Math.min(1, d / crack.far); // ใกล้จุดกระแทก = พุ่งเข้ากล้องแรง
                const sp = rand(1.2, 3.6) * (0.6 + j * 0.22);
                shards.push({
                    mesh: holder, edge, shine, tex: mesh, poly: verts.slice(),
                    vx: dx / d * sp + rand(-0.8, 0.8), vy: dy / d * sp + rand(-2.8, -0.6), vr: rand(-0.05, 0.05),
                    flip: rand(0.06, 0.16) * (Math.random() < 0.5 ? -1 : 1), phase: rand(0, Math.PI),
                    grow: 0.004 + near * rand(0.008, 0.016), delay: Math.floor(rand(0, 5) + j * 3)
                });
                }
            }
        }
        return shards;
    };

    // แสงวงกลมไล่จาง (ใช้เป็นแสงหลังกระจก/แสงระเบิด)
    const radialBitmap = (size, color) => {
        const b = new Bitmap(size, size), c = b.context, r = size / 2;
        const g = c.createRadialGradient(r, r, 0, r, r, r);
        const rgb = [(color >> 16) & 255, (color >> 8) & 255, color & 255].join(",");
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.18, "rgba(" + rgb + ",0.9)");
        g.addColorStop(0.55, "rgba(" + rgb + ",0.25)"); g.addColorStop(1, "rgba(" + rgb + ",0)");
        c.fillStyle = g; c.fillRect(0, 0, size, size); b.baseTexture.update();
        return b;
    };

    // ---------- Scene_Map hooks
    const _encounterEffectSpeed = Scene_Map.prototype.encounterEffectSpeed;
    Scene_Map.prototype.encounterEffectSpeed = function() {
        return this._lrShatter ? this._lrShatter.total : _encounterEffectSpeed.call(this);
    };
    const _startEncounterEffect = Scene_Map.prototype.startEncounterEffect;
    Scene_Map.prototype.startEncounterEffect = function() {
        if (!enabled()) { this._lrShatter = null; _startEncounterEffect.call(this); return; }
        const W = Graphics.width, H = Graphics.height;
        let cx = W / 2, cy = H / 2;
        if (ORIGIN === "player") {
            const zoom = $gameScreen.zoomScale ? $gameScreen.zoomScale() : 1;
            cx = $gamePlayer.screenX() * zoom; cy = ($gamePlayer.screenY() - 24) * zoom;
            cx = Math.max(40, Math.min(W - 40, cx)); cy = Math.max(40, Math.min(H - 40, cy));
        }
        const snap = SceneManager.snap();
        const bossSpec = bossImageFor($gameTroop._troopId);
        const glowHex = bossSpec ? BOSS_GLOW : GLOW_HEX;
        const hold = bossSpec ? BOSS_HOLD : HOLD;
        const boss = !bossSpec ? null : BOSS_FACES
            ? { boss: loadSpec(bossSpec), hero: loadSpec(HERO_SW > 0 && $gameSwitches.value(HERO_SW) ? HERO_IMG_SW : HERO_IMG), vs: null, faces: true }
            : { faces: false };
        const root = new Sprite();
        const shot = new Sprite(snap);
        const back = new Sprite(new Bitmap(W, H)); back.bitmap.fillAll("#000000"); back.visible = false;
        const lines = new PIXI.Graphics();
        // แสงลอดรอยร้าว: เส้นหนาสีทอง โหมดบวกแสง + เบลอ = เรืองออกมาจากในรอย
        const glow = new PIXI.Graphics();
        glow.blendMode = PIXI.BLEND_MODES.ADD;
        glow.filters = [new PIXI.filters.BlurFilter(6, 2)];
        const core = new Sprite(radialBitmap(512, glowHex)); // แสงที่จุดกระแทก
        core.anchor.set(0.5); core.x = cx; core.y = cy; core.scale.set(0.2); core.opacity = 0; core.blendMode = PIXI.BLEND_MODES.ADD;
        const backGlow = new Sprite(radialBitmap(512, glowHex)); // ฉากหลังเศษกระจก
        backGlow.anchor.set(0.5); backGlow.x = cx; backGlow.y = cy; backGlow.scale.set(Math.hypot(W, H) / 380); backGlow.visible = false;
        const sparks = new PIXI.Container();
        const flash = new Sprite(new Bitmap(W, H)); flash.bitmap.fillAll("#ffffff"); flash.opacity = 0;
        const lightFill = new Sprite(new Bitmap(W, H)); // แสงเต็มพื้นหลังเศษ ค่อย ๆ สว่างขึ้นตามรอยที่แยกกว้างขึ้น
        { const c = lightFill.bitmap.context, g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(W, H));
          const rgb = [(glowHex >> 16) & 255, (glowHex >> 8) & 255, glowHex & 255].join(",");
          g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(" + rgb + ",1)"); g.addColorStop(1, "rgba(" + rgb + ",0.85)");
          c.fillStyle = g; c.fillRect(0, 0, W, H); lightFill.bitmap.baseTexture.update(); }
        lightFill.opacity = 0; lightFill.visible = false;
        const dim = new Sprite(new Bitmap(W, H)); dim.bitmap.fillAll("#000000"); dim.opacity = 0; // ห้องค่อย ๆ มืดลงระหว่างร้าว
        root.addChild(back); root.addChild(lightFill); root.addChild(backGlow); root.addChild(shot); root.addChild(dim); root.addChild(lines); root.addChild(glow); root.addChild(core); root.addChild(sparks); root.addChild(flash);
        this.addChild(root);
        const crack = buildCrack(cx, cy, W, H);
        this._lrShatter = { root, shot, dim, back, backGlow, lightFill, lines, glow, core, sparks, flash, snap, crack, cx, cy, W, H, t: 0, shards: null, lastStep: 0, sparkList: [], glowHex, hold, total: CRACK + hold + SHATTER, boss };
        _startEncounterEffect.call(this); // ตั้ง _encounterEffectDuration = encounterEffectSpeed() + ซ่อนตัวละคร ฯลฯ
    };
    const _updateEncounterEffect = Scene_Map.prototype.updateEncounterEffect;
    Scene_Map.prototype.updateEncounterEffect = function() {
        const s = this._lrShatter;
        if (!s) { _updateEncounterEffect.call(this); return; }
        if (this._encounterEffectDuration <= 0) return;
        this._encounterEffectDuration--;
        const t = ++s.t;
        // เส้นแสงต่อเนื่องทั้งเอฟเฟกต์: เริ่มเล็กมาก → โตขึ้นเรื่อย ๆ ไม่มีกระโดด จนเต็มจอตอนจบ
        const L = Math.pow(Math.min(1, t / s.total), 1.7);
        const dark = Math.min(1, t / (CRACK * 0.7)); // ห้องมืดลงเร็ว แล้วมืดค้าง
        if (t <= CRACK) {
            // ร้าวลามแบบเร่งช่วงแรก แล้วช้าลง + สั่นตามจังหวะ
            const k = t / CRACK, prog = 1 - Math.pow(1 - k, 2.2);
            drawCrack(s.lines, s.crack, prog, 0);
            // แสงเริ่มลอดเมื่อร้าวไปได้ครึ่งทาง แล้วแรงขึ้นเรื่อย ๆ
            s.dim.opacity = 225 * dark; // มืดลงเรื่อย ๆ เหลือแต่เส้นแสงเล็ก ๆ ในรอยร้าว
            s.lines.alpha = 1 - 0.75 * dark; // เส้นขาวบางจางลง ให้เส้นแสงเป็นตัวเด่น
            drawCrack(s.glow, s.crack, prog, 0, { w: 1.5 + 22 * L, color: s.glowHex, alpha: Math.min(1, 0.45 + 1.4 * L) });
            s.core.opacity = Math.min(255, 90 + 600 * L); s.core.scale.set(0.06 + 3.2 * L);
            const step = Math.floor(prog * 6);
            if (step > s.lastStep) { s.lastStep = step; s.shake = 6; if (step === 1 || step === 4) playSe(CRACK_SE); }
            if (s.shake > 0) { s.shake--; s.root.x = rand(-3, 3) * s.shake / 6; s.root.y = rand(-3, 3) * s.shake / 6; } else { s.root.x = s.root.y = 0; }
        } else if (t <= CRACK + s.hold) {
            s.root.x = s.root.y = 0;
            const h = (t - CRACK) / Math.max(1, s.hold);
            if (s.boss) this.lrUpdateBossFlicker(s, t - CRACK, h);
            const g = Math.sin(h * Math.PI);
            drawCrack(s.lines, s.crack, 1, g);
            // ใกล้แตก: แสงทะลักเต็มรอย + จุดกระแทกสว่างจ้า + สั่นถี่
            drawCrack(s.glow, s.crack, 1, 0, { w: 1.5 + 22 * L + Math.sin(t * 1.3) * 0.8, color: s.glowHex, alpha: Math.min(1, 0.45 + 1.4 * L) });
            s.core.opacity = Math.min(255, 90 + 600 * L); s.core.scale.set(0.06 + 3.2 * L);
            s.dim.opacity = 225;
            s.root.x = rand(-1.5, 1.5) * h; s.root.y = rand(-1.5, 1.5) * h;
        } else {
            if (!s.shards) {
                // แตก: สร้างเศษจากภาพหน้าจอ ซ่อนภาพเต็ม แสดงพื้นดำด้านหลัง
                // บอส: เศษกระจกเป็นภาพหน้าเรากับหน้าบอส ; ปกติ: ภาพหน้าจอ
                const tex = s.snap.baseTexture ? new PIXI.Texture(s.snap.baseTexture) : PIXI.Texture.WHITE;
                const altTex = s.boss && s.boss.vs ? new PIXI.Texture(s.boss.vs.baseTexture) : null;
                s.shards = buildShards(s.crack, tex, s.W, s.H, s.cx, s.cy, altTex, s.glowHex);
                s.lightFill.visible = true;
                s.shardLayer = new PIXI.Container();
                for (const sh of s.shards) s.shardLayer.addChild(sh.mesh);
                s.root.addChildAt(s.shardLayer, s.root.children.indexOf(s.shot) + 1);
                // แสงในรอยร้าวไม่ดับ: เรืองต่อตามขอบเศษทุกชิ้น (ชั้นบวกแสง + เบลอ เหมือนรอยร้าวตอนแรก)
                s.edgeGlow = new PIXI.Graphics();
                s.edgeGlow.blendMode = PIXI.BLEND_MODES.ADD;
                s.edgeGlow.filters = [new PIXI.filters.BlurFilter(6, 2)];
                s.root.addChildAt(s.edgeGlow, s.root.children.indexOf(s.shardLayer) + 1);
                s.shot.visible = false;
                s.back.visible = true;
                s.backGlow.visible = true;
                s.flash.opacity = 0; // ไม่แฟลช: เริ่มจากห้องมืด แล้วแสงค่อย ๆ ลอดเข้ามา
                s.dim.visible = false;
                for (const sh of s.shards) sh.tex.tint = 0x202020; // มืดเท่าห้อง (dim 225) ต่อกันพอดี
                s.root.x = s.root.y = 0;
                // ประกายไฟพุ่งออกจากจุดกระแทก
                const dot = radialBitmap(32, s.glowHex);
                for (let k = 0; k < 46; k++) {
                    const sp = new Sprite(dot); sp.anchor.set(0.5); sp.blendMode = PIXI.BLEND_MODES.ADD;
                    sp.x = s.cx; sp.y = s.cy; const a = rand(0, Math.PI * 2), v = rand(4, 13);
                    const sc = rand(0.3, 1.1); sp.scale.set(sc);
                    s.sparks.addChild(sp); s.sparkList.push({ sp, vx: Math.cos(a) * v, vy: Math.sin(a) * v, sc });
                }
                playSe(SHATTER_SE);
            }
            const u = t - CRACK - s.hold;
            s.lines.alpha = Math.max(0, 1 - u / 6);
            s.glow.alpha = Math.max(0, 1 - u / 18); // รอยร้าวเดิมจางช้า ๆ ส่งต่อให้แสงตามขอบเศษ
            // แสงระเบิดที่จุดกระแทก: ขยายเร็วแล้วจาง ; ฉากหลังทองค่อย ๆ มืด
            // แสงด้านหลังเศษ: สว่างขึ้นเรื่อย ๆ เมื่อเศษแยกกว้างขึ้น (ช่องว่างยิ่งกว้าง แสงยิ่งลอด)
            const open = Math.min(1, u / (SHATTER * 0.8));
            // แสงด้านหลังค่อย ๆ จ้าขึ้น (ease-in): เริ่มสลัว → แรงขึ้นเร็วช่วงท้าย
            const lit = L; // ใช้เส้นแสงเดียวกับตอนร้าว → ต่อเนื่องไม่สะดุด
            s.lightFill.opacity = 255 * Math.pow(L, 1.3);
            s.backGlow.opacity = 255 * Math.min(1, L * 1.3);
            // แสงจุดกระแทกจากตอนร้าว ส่องต่อและขยายจนเต็มจอ
            s.core.scale.set(0.06 + 3.2 * L + 6 * Math.pow(L, 3)); s.core.opacity = Math.min(255, 90 + 600 * L);
            // แสงตามขอบเศษ: หนาและจ้าขึ้นตามความกว้างของรอยแยก
            const eg = s.edgeGlow;
            eg.clear();
            const ew = 1.5 + 22 * L + 14 * Math.pow(open, 2), ea = Math.min(1, 0.45 + 1.4 * L);
            for (const sh of s.shards) {
                const m = sh.mesh, v = sh.poly;
                if (m.alpha <= 0.02) continue;
                eg.lineStyle(ew, s.glowHex, ea * Math.min(1, m.alpha * 1.4));
                const c = Math.cos(m.rotation), sn = Math.sin(m.rotation), sx = m.scale.x, sy = m.scale.y;
                for (let k = 0; k <= v.length; k += 2) {
                    const i = k % v.length, x = v[i] * sx, y = v[i + 1] * sy;
                    const px = m.x + x * c - y * sn, py = m.y + x * sn + y * c;
                    if (k === 0) eg.moveTo(px, py); else eg.lineTo(px, py);
                }
            }
            for (const p of s.sparkList) {
                p.vx *= 0.94; p.vy = p.vy * 0.94 + 0.12;
                p.sp.x += p.vx; p.sp.y += p.vy;
                p.sp.opacity = Math.max(0, 255 - u * 7);
                p.sp.scale.set(p.sc * Math.max(0.2, 1 - u / 50));
            }
            if (LIGHT && u >= SHATTER - LIGHT_RAMP) {
                // ท้ายสุด: แสงกลืนทั้งจอ (ต่อด้วยแสงค้างระหว่างโหลดฉากสู้)
                s.flash.opacity = Math.min(255, 255 * (u - (SHATTER - LIGHT_RAMP)) / LIGHT_RAMP);
                s.backGlow.opacity = 255;
                if (u >= SHATTER - 1) showLightOverlay();
            } else if (s.flash.opacity > 0) s.flash.opacity -= 25;
            // สโลว์โมชันช่วงแรก (เศษเพิ่งหลุด) แล้วเร่งขึ้น
            const slow = Math.min(1, 0.25 + u / 14);
            for (const sh of s.shards) {
                if (u < sh.delay) continue;
                const m = sh.mesh, life = u - sh.delay;
                sh.vy += 0.32 * slow;
                m.x += sh.vx * slow; m.y += sh.vy * slow; m.rotation += sh.vr * slow;
                // พลิกแบบ 3 มิติ: บีบแกน x ตาม cos → เห็นเศษกระจกหมุนรอบตัว + แสงสะท้อนวาบตอนหันหน้าเข้ากล้อง
                sh.phase += sh.flip * slow;
                const c = Math.cos(sh.phase);
                const g = 1 + life * sh.grow * slow * 3; // ชิ้นใกล้จุดกระแทกพุ่งเข้าหากล้อง (ใหญ่ขึ้น)
                m.scale.set(g * (0.25 + 0.75 * Math.abs(c)), g);
                sh.shine.alpha = Math.pow(Math.max(0, c), 24) * 0.45;
                sh.edge.alpha = Math.min(1, 0.55 + 0.45 * open + 0.3 * Math.pow(Math.abs(Math.sin(sh.phase)), 2));
                m.alpha = Math.max(0, 1 - life / (SHATTER * 0.9));
                // เศษถูกแสงส่องจนสว่างขึ้นตาม (จากมืด → สีจริง)
                const tv = Math.round(0x20 + (0xff - 0x20) * Math.min(1, Math.pow(L, 1.4) * 1.3));
                sh.tex.tint = (tv << 16) | (tv << 8) | tv;
            }
        }
    };
    // บอส: ก่อนแตก จอแว็บสลับ ภาพแมพ / หน้าเรา / หน้าบอส / แฟลช แล้วค้างที่ภาพเผชิญหน้าใต้รอยร้าว
    Scene_Map.prototype.lrUpdateBossFlicker = function(s, f, h) {
        const b = s.boss;
        if (b.faces && !b.vs) {
            const ok = sp => !sp || sp.bitmap.isReady() || sp.bitmap.isError();
            if (!ok(b.boss) || !ok(b.hero)) { if (f % 5 === 0) s.flash.opacity = 120; return; } // ยังโหลดไม่เสร็จ → แว็บอย่างเดียว
            b.vs = composeVersus(s.W, s.H, b.hero, b.boss, s.glowHex); // ใช้เป็นภาพในเศษกระจกบางชิ้นตอนแตก (ไม่แสดงเต็มจอ)
        }
        // แว็บ ๆ ก่อนแตก: แฟลชถี่ขึ้นเรื่อย ๆ
        const period = h > 0.6 ? 3 : 5;
        if (f % period === 0) s.flash.opacity = 120 + 80 * h;
        else if (s.flash.opacity > 0) s.flash.opacity = Math.max(0, s.flash.opacity - 70);
    };

    //-------------------------------------------------------------------------
    // แสงค้างเต็มจอระหว่างโหลดฉากสู้ (DOM อยู่เหนือหน้าโหลด z-index 10) → ฉากสู้เฟดออกจากแสง
    //-------------------------------------------------------------------------
    let lightEl = null;
    const showLightOverlay = () => {
        if (lightEl) return;
        lightEl = document.createElement("div");
        lightEl.id = "lrBattleLight";
        const rgb = [(GLOW_HEX >> 16) & 255, (GLOW_HEX >> 8) & 255, GLOW_HEX & 255].join(",");
        // ขาวล้วน = ต่อกับเฟรมสุดท้าย (ขาวเต็มจอ) และกับการเฟดขาวของ MZ ได้เนียนไม่มีรอยต่อ
        lightEl.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;z-index:11;pointer-events:none;opacity:1;background:#ffffff;";
        document.body.appendChild(lightEl);
    };
    const fadeLightOverlay = ms => {
        if (!lightEl) return;
        const el = lightEl; lightEl = null;
        el.style.transition = "opacity " + ms + "ms ease-out";
        requestAnimationFrame(() => { el.style.opacity = "0"; });
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, ms + 100);
    };
    const _Scene_Battle_start = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function() {
        _Scene_Battle_start.call(this);
        if (lightEl) {
            this.startFadeIn(LIGHT_IN, true); // ฉากสู้ออกมาจากสีขาว (ต่อกับแสงเต็มจอพอดี)
            fadeLightOverlay(Math.round(LIGHT_IN * 1000 / 60 * 0.6));
        }
    };
    // ออกจากฉากต่อสู้ทางอื่น (กลับ Title/เกมจบ) — อย่าให้แสงค้าง
    const _SceneManager_goto = SceneManager.goto;
    SceneManager.goto = function(sceneClass) {
        if (lightEl && sceneClass !== Scene_Battle && sceneClass !== Scene_Map) fadeLightOverlay(200);
        _SceneManager_goto.call(this, sceneClass);
    };

    // ขากลับ (ชนะ/หนี/ยกเลิก): ฉากสู้เฟดเป็นขาว → แสงค้างระหว่างโหลดแมพ → แมพเฟดออกจากแสง
    const _Scene_Battle_stop = Scene_Battle.prototype.stop;
    Scene_Battle.prototype.stop = function() {
        _Scene_Battle_stop.call(this);
        if (LIGHT && enabled() && SceneManager.isNextScene(Scene_Map)) {
            this.startFadeOut(this.fadeSpeed(), true);
            this._lrToLight = true;
        }
    };
    const _Scene_Battle_terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() {
        _Scene_Battle_terminate.call(this);
        if (this._lrToLight) showLightOverlay();
    };
    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        if (lightEl) {
            this.startFadeIn(LIGHT_IN, true);
            fadeLightOverlay(Math.round(LIGHT_IN * 1000 / 60 * 0.6));
        }
    };

    const _terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        _terminate.call(this);
        const s = this._lrShatter;
        if (s) {
            if (s.shards) for (const sh of s.shards) sh.mesh.destroy();
            s.lines.destroy();
            s.glow.destroy();
            if (s.edgeGlow) s.edgeGlow.destroy();
            this._lrShatter = null;
        }
    };
    // ระหว่างแตก ไม่ต้องให้ MZ กะพริบ/ซูมจอเดิม (startEncounterEffect เดิมเรียก startFlashForEncounter ใน update)
    const _startFlashForEncounter = Scene_Map.prototype.startFlashForEncounter;
    Scene_Map.prototype.startFlashForEncounter = function(duration) {
        if (this._lrShatter) return;
        _startFlashForEncounter.call(this, duration);
    };
})();
