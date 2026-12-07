/*:
 * @target MZ
 * @plugindesc v1.0 ไฟกะพริบแยกดวงแบบธรรมชาติ: แต่ละดวงกะพริบคนละจังหวะ (แทนการสลับภาพแสงทั้งชั้นพร้อมกัน) + ไฟ TMAnimeLight ไม่เต้นพร้อมกัน
 * @author LR
 * @orderAfter LR_ParallaxLayers
 * @orderAfter MNKR_TMAnimeLightMZ
 * @orderAfter LR_3DMode
 *
 * @param Maps
 * @text แมพที่ใช้ (ค่าเริ่ม)
 * @desc แมพID: ตัวเลือก ; คั่นแมพด้วย ; — alt = ดวงที่ต่างกันระหว่าง File กับ Alt File คือดวงที่กะพริบ ; steady N = ล็อกความทึบชั้นแสง
 * @default 73: alt, steady 240
 *
 * @param Strength
 * @text ความแรงการกะพริบ (0-1)
 * @type number
 * @decimals 2
 * @default 0.70
 *
 * @param Speed
 * @text ความเร็ว (1 = ปกติ)
 * @type number
 * @decimals 2
 * @default 1.00
 *
 * @param Shimmer
 * @text ไฟดวงใหญ่สว่างวูบวาบเบา ๆ (0-0.3)
 * @desc เพิ่มแสงให้ดวงที่ไม่กะพริบแบบสุ่มทีละดวง (0 = ปิด)
 * @type number
 * @decimals 2
 * @default 0.10
 *
 * @param MaxSprites
 * @text จำนวนดวงสูงสุด
 * @desc กันเครื่องอืด (มือถือ) — ดวงที่กะพริบมาก่อน แล้วค่อยไฟดวงใหญ่ตามขนาด
 * @type number
 * @default 160
 *
 * @param AnimeLightFix
 * @text ไฟ TMAnimeLight ไม่เต้นพร้อมกัน
 * @desc คบเพลิง/ตะเกียงที่ใช้ <animeLight> สุ่มจังหวะ + ความเร็ว + วูบไหวเล็กน้อย รายดวง
 * @type boolean
 * @default true
 *
 * @help
 * LR_LightFlicker v1.0
 * ----------------------------------------------------------------------------
 * ปัญหาเดิม: ตลาดกลางคืน (Map073) ใช้อีเวนต์ขนาน EV086 สลับสวิตช์ 15 เพื่อเปลี่ยน
 * ชั้นแสงทั้งภาพ Map073_Light ↔ Map073_LightB → ไฟดวงเล็ก ~90 ดวง ดับ/ติด "พร้อมกันหมด"
 * และ EV084 สุ่มตัวแปร 19 (ความทึบชั้นแสง) ทุก 5 เฟรม → ไฟทั้งตลาดวูบพร้อมกัน
 *
 * ปลั๊กอินนี้ (ไม่ต้องแก้อีเวนต์):
 * - ตรวจภาพ File กับ Alt File ของชั้น LR Light → ส่วนที่ต่างกัน = ดวงไฟที่กะพริบ
 *   ตัดแต่ละดวงเป็นสไปรต์ของตัวเอง (รวมเป็นภาพเดียว ~ไม่กี่ร้อย KB) ให้แต่ละดวงกะพริบ
 *   แบบเปลวเทียน: สุ่มจังหวะ/ความเร็ว ค่อย ๆ หรี่-สว่าง และวูบลงสั้น ๆ เป็นบางครั้ง ไม่ดับพร้อมกัน
 * - ชั้นแสงหลักนิ่ง: ใช้ Alt File (ดวงเล็กดับ) เป็นพื้น แล้วซ้อนดวงที่กะพริบด้วย Add
 *   สวิตช์ 15 ที่ EV086 สลับอยู่จะไม่มีผลกับภาพอีก (อีเวนต์ทำงานต่อได้ ไม่ต้องลบ)
 * - steady N: ล็อกความทึบชั้นแสงไว้ที่ N แทน v[19] ที่ EV084 สุ่มอยู่
 * - ไฟดวงใหญ่ (ส่วนสว่างของภาพพื้น) วูบวาบเบา ๆ ทีละดวง (Shimmer)
 * - ไฟ TMAnimeLight (<animeLight> ในอีเวนต์คบเพลิง/ตะเกียง Map002/004/008/009/047/052/057)
 *   เดิมขยาย-หดพร้อมกันทุกดวง → สุ่มจังหวะ ความเร็ว และวูบไหวรายดวง
 *
 * ใช้กับแมพอื่น: ใส่ในโน้ตแมพ  <LR Light Flicker>  หรือ  <LR Light Flicker: alt, steady 230, strength 0.6>
 *   alt          = ดวงที่กะพริบคือส่วนที่ต่างกันระหว่าง File กับ Alt File (ใช้กับ Alt ที่ทำไว้เพื่อกะพริบเท่านั้น
 *                  ห้ามใช้กับ Alt ที่เป็นภาพกลางวัน/กลางคืน)
 *   steady N     = ความทึบชั้นแสงคงที่ (0-255)
 *   strength X / speed X / shimmer X = ค่าเฉพาะแมพ
 *   <No LR Light Flicker> = ปิดในแมพนั้น
 * โหมด 3D (LR_3DMode) ตัดชั้น LR Light ออกอยู่แล้ว → ปลั๊กอินนี้ไม่ทำงานในแมพ 3D
 */
(() => {
    "use strict";
    const NAME = "LR_LightFlicker";
    const P = PluginManager.parameters(NAME);
    const num = (v, d) => (v === undefined || v === "" || isNaN(Number(v)) ? d : Number(v));
    const CFG = {
        maps: P.Maps === undefined ? "73: alt, steady 240" : String(P.Maps),
        strength: num(P.Strength, 0.70),
        speed: Math.max(0.1, num(P.Speed, 1)),
        shimmer: Math.max(0, Math.min(0.3, num(P.Shimmer, 0.10))),
        max: Math.max(8, num(P.MaxSprites, 160)),
        animeFix: P.AnimeLightFix === undefined || P.AnimeLightFix === "" ? true : String(P.AnimeLightFix) === "true"
    };
    const FOLDER = String(PluginManager.parameters("LR_ParallaxLayers").Folder || "parallaxMaps").replace(/^\/+|\/+$/g, "");

    // ---------------------------------------------------------------- ตั้งค่ารายแมพ
    const parseOpts = (s, base) => {
        const o = Object.assign({ alt: false, steady: -1, strength: CFG.strength, speed: CFG.speed, shimmer: CFG.shimmer }, base || {});
        String(s || "").split(",").map(t => t.trim().toLowerCase()).filter(Boolean).forEach(t => {
            const m = /^(steady|strength|speed|shimmer)\s+([\d.]+)$/.exec(t);
            if (t === "alt") o.alt = true;
            else if (m) o[m[1]] = Number(m[2]);
        });
        return o;
    };
    const MAP_DEF = {};
    CFG.maps.split(";").forEach(s => {
        const m = /^\s*(\d+)\s*(?::(.*))?$/.exec(s);
        if (m) MAP_DEF[Number(m[1])] = parseOpts(m[2]);
    });
    const mapConfig = () => {
        if (!$dataMap || !$gameMap) return null;
        const note = $dataMap.note || "";
        if (/<No LR Light Flicker>/i.test(note)) return null;
        const m = /<LR Light Flicker(?::\s*([^>]*))?>/i.exec(note);
        if (m) return parseOpts(m[1]);
        return MAP_DEF[$gameMap.mapId()] || null;
    };

    // ---------------------------------------------------------------- สุ่มแบบมีเมล็ด (ผลเหมือนเดิมทุกครั้งที่เข้าแมพ)
    const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const imgOf = b => b && (b._image || b._canvas);
    const urlOf = name => "img/" + FOLDER + "/" + encodeURIComponent(name) + ".png";

    // ---------------------------------------------------------------- วิเคราะห์ภาพ (ทำครั้งเดียวต่อแมพ แคชไว้)
    let CACHE = null;   // { key, atlas, lamps:[{x,y,w,h,ax,ay}], glows:[{x,y,w,h}] }

    // หาก้อนสว่างแบบ 8 ทิศ ในภาพย่อ → กรอบในพิกัดเต็ม
    const blobs = (mask, w, h, scale, pad, fullW, fullH, minPx) => {
        const lab = new Int32Array(w * h), out = [];
        const stack = [];
        for (let i = 0; i < w * h; i++) {
            if (!mask[i] || lab[i]) continue;
            let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0;
            lab[i] = 1; stack.push(i);
            while (stack.length) {
                const p = stack.pop(), px = p % w, py = (p / w) | 0;
                n++;
                if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
                for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
                    const qx = px + dx, qy = py + dy;
                    if (qx < 0 || qy < 0 || qx >= w || qy >= h) continue;
                    const q = qy * w + qx;
                    if (mask[q] && !lab[q]) { lab[q] = 1; stack.push(q); }
                }
            }
            if (n < minPx) continue;
            const fx = Math.max(0, Math.floor(x0 * scale - pad)), fy = Math.max(0, Math.floor(y0 * scale - pad));
            const fx1 = Math.min(fullW, Math.ceil((x1 + 1) * scale + pad)), fy1 = Math.min(fullH, Math.ceil((y1 + 1) * scale + pad));
            out.push({ x: fx, y: fy, w: fx1 - fx, h: fy1 - fy, n });
        }
        // รวมกรอบที่ซ้อนกัน
        let merged = true;
        while (merged) {
            merged = false;
            for (let a = 0; a < out.length && !merged; a++) for (let b = a + 1; b < out.length; b++) {
                const A = out[a], B = out[b];
                if (A.x < B.x + B.w && B.x < A.x + A.w && A.y < B.y + B.h && B.y < A.y + A.h) {
                    const x = Math.min(A.x, B.x), y = Math.min(A.y, B.y);
                    out[a] = { x, y, w: Math.max(A.x + A.w, B.x + B.w) - x, h: Math.max(A.y + A.h, B.y + B.h) - y, n: A.n + B.n };
                    out.splice(b, 1); merged = true; break;
                }
            }
        }
        return out;
    };
    const lowres = (bmp, w, h) => {
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const g = c.getContext("2d"); g.drawImage(imgOf(bmp), 0, 0, w, h);
        return g.getImageData(0, 0, w, h).data;
    };
    // พลังแสงแบบ Add = สี × อัลฟา
    const eff = (d, i) => Math.max(d[i], d[i + 1], d[i + 2]) * d[i + 3] / 255;

    function analyse(main, alt, opts) {
        const W = main.width, H = main.height, S = 6;
        const w = Math.max(1, Math.round(W / S)), h = Math.max(1, Math.round(H / S));
        const dM = lowres(main, w, h);
        const dA = alt ? lowres(alt, w, h) : null;
        const base = alt || main;
        const dB = alt ? dA : dM;
        // 1) ดวงที่กะพริบ = ส่วนที่ File สว่างกว่า Alt
        let lamps = [];
        if (alt && opts.alt) {
            const mask = new Uint8Array(w * h);
            for (let i = 0, p = 0; p < w * h; p++, i += 4) mask[p] = eff(dM, i) - eff(dA, i) > 7 ? 1 : 0;
            lamps = blobs(mask, w, h, W / w, 10, W, H, 1);
        }
        // 2) ไฟดวงใหญ่ (สว่างในภาพพื้น)
        let glows = [];
        if (opts.shimmer > 0) {
            const mask = new Uint8Array(w * h);
            for (let i = 0, p = 0; p < w * h; p++, i += 4) mask[p] = eff(dB, i) > 70 ? 1 : 0;
            glows = blobs(mask, w, h, W / w, 6, W, H, 3).filter(g => g.w * g.h < W * H * 0.04);
        }
        lamps.sort((a, b) => b.n - a.n);
        glows.sort((a, b) => b.n - a.n);
        lamps = lamps.slice(0, CFG.max);
        glows = glows.slice(0, Math.max(0, CFG.max - lamps.length));
        // 3) ตัดดวงกะพริบ = max(0, File − Alt) ใส่ภาพรวม (atlas) แผ่นเดียว
        let atlas = null;
        if (lamps.length) {
            const AW = 1024; let cx = 0, cy = 0, rowH = 0;
            for (const L of lamps) {
                if (cx + L.w > AW) { cx = 0; cy += rowH + 2; rowH = 0; }
                L.ax = cx; L.ay = cy; cx += L.w + 2; rowH = Math.max(rowH, L.h);
            }
            const AH = cy + rowH;
            atlas = new Bitmap(AW, Math.max(1, AH));
            const ctx = atlas.context;
            const tmp = document.createElement("canvas"), tg = tmp.getContext("2d");
            for (const L of lamps) {
                tmp.width = L.w; tmp.height = L.h;
                tg.clearRect(0, 0, L.w, L.h); tg.drawImage(imgOf(main), L.x, L.y, L.w, L.h, 0, 0, L.w, L.h);
                const a = tg.getImageData(0, 0, L.w, L.h);
                tg.clearRect(0, 0, L.w, L.h); tg.drawImage(imgOf(alt), L.x, L.y, L.w, L.h, 0, 0, L.w, L.h);
                const b = tg.getImageData(0, 0, L.w, L.h).data, d = a.data;
                for (let i = 0; i < d.length; i += 4) {
                    const ma = d[i + 3] / 255, mb = b[i + 3] / 255;
                    const r = Math.max(0, d[i] * ma - b[i] * mb), g = Math.max(0, d[i + 1] * ma - b[i + 1] * mb), bl = Math.max(0, d[i + 2] * ma - b[i + 2] * mb);
                    const m = Math.max(r, g, bl);
                    if (m < 1) { d[i + 3] = 0; continue; }
                    d[i] = r * 255 / m; d[i + 1] = g * 255 / m; d[i + 2] = bl * 255 / m; d[i + 3] = m;
                }
                ctx.putImageData(a, L.ax, L.ay);
            }
            atlas._baseTexture.update();
        }
        return { atlas, lamps, glows, base };
    }

    // ---------------------------------------------------------------- สไปรต์ดวงไฟ (เปลวเทียน)
    class LRFlame {
        constructor(r, kind, o) {
            this.r = r; this.kind = kind; this.o = o;
            this.v = kind === "lamp" ? 1 - r() * 0.3 : r();
            this.target = this.v; this.t = 0; this.dur = 1; this.from = this.v;
            this.dip = 0; this.dipT = 0; this.dipLen = 0;
            this.rate = (0.6 + r() * 0.9) * o.speed;   // ความเร็วรายดวง
            this.next();
            this.t = Math.floor(r() * this.dur);    // เริ่มคนละจังหวะ
        }
        next() {
            const S = Math.max(0, Math.min(1, this.o.strength)), r = this.r;
            this.from = this.v;
            if (this.kind === "lamp") {
                // ส่วนใหญ่สว่าง ค่อย ๆ หรี่-สว่างช่วงกว้างตามความแรง
                this.target = 1 - S * 0.75 * Math.pow(r(), 1.1);
                this.dur = Math.max(4, (8 + r() * 26) / this.rate);
            } else {
                this.target = r();
                this.dur = Math.max(8, (30 + r() * 70) / this.rate);
            }
            this.t = 0;
        }
        update() {
            const r = this.r;
            if (++this.t >= this.dur) this.next();
            const k = this.t / this.dur, e = k * k * (3 - 2 * k);
            this.v = this.from + (this.target - this.from) * e;
            let out = this.v;
            if (this.kind === "lamp") {
                // วูบลงสั้น ๆ เป็นบางครั้ง (ลมพัดเปลว)
                if (this.dipT <= 0 && r() < 0.007 * this.rate) { this.dipLen = 5 + Math.floor(r() * 10); this.dipT = this.dipLen; this.dip = (0.4 + r() * 0.45) * Math.max(0.2, this.o.strength); }
                if (this.dipT > 0) { const p = 1 - this.dipT / this.dipLen; out *= 1 - this.dip * Math.sin(p * Math.PI); this.dipT--; }
                out *= 0.94 + r() * 0.06;   // สั่นละเอียด
            }
            return Math.max(0, Math.min(1, out));
        }
    }

    // ---------------------------------------------------------------- ต่อเข้ากับชั้นแสงของ LR_ParallaxLayers
    Spriteset_Map.prototype.lrFlickerSetup = function() {
        this._lrFlick = { state: "off" };
        const cfg = mapConfig();
        if (!cfg || !this._lrLayerSprites || !$gameMap.lrParallax) return;
        const spr = this._lrLayerSprites.find(s => s._key === "Light");
        const d = spr && $gameMap.lrParallax().layers && $gameMap.lrParallax().layers.Light;
        if (!spr || !d || !d.name || d.visible === false) return;
        const useAlt = !!(cfg.alt && d.altName);
        const st = this._lrFlick = { state: "load", cfg, spr, useAlt, name: d.name, altName: useAlt ? d.altName : null, sprites: [] };
        // ชั้นแสงหลักนิ่ง: ใช้ภาพ Alt (ดวงเล็กดับ) ตลอด + ความทึบคงที่
        if (!spr._lrFlickWrapped) {
            spr._lrFlickWrapped = true;
            const orig = spr.update;
            spr.update = function() {
                const f = this._lrFlickOwner && this._lrFlickOwner._lrFlick;
                const dd = this.data && this.data();
                if (f && f.state !== "off" && dd) {
                    const keep = [dd.name, dd.altSwitch, dd.opacity];
                    if (f.useAlt) { dd.name = f.altName; dd.altSwitch = 0; }
                    if (f.cfg.steady >= 0) dd.opacity = f.cfg.steady;
                    try { orig.call(this); } finally { dd.name = keep[0]; dd.altSwitch = keep[1]; dd.opacity = keep[2]; }
                } else orig.call(this);
            };
        }
        spr._lrFlickOwner = this;
        const key = [$gameMap.mapId(), st.name, st.altName, cfg.shimmer > 0].join("|");
        if (CACHE && CACHE.key === key) { st.res = CACHE; st.state = "build"; return; }
        if (CACHE && CACHE.atlas) { CACHE.atlas.destroy(); }
        CACHE = null;
        st.main = Bitmap.load(urlOf(st.name));
        st.alt = st.altName ? Bitmap.load(urlOf(st.altName)) : null;
        st.key = key;
    };

    Spriteset_Map.prototype.lrFlickerUpdate = function() {
        const st = this._lrFlick;
        if (!st || st.state === "off") return;
        if (st.state === "load") {
            const ok = b => !b || (b.isReady() && !b.isError());
            const bad = b => b && b.isError();
            if (bad(st.main) || bad(st.alt)) { st.state = "off"; return; }
            if (!ok(st.main) || !ok(st.alt)) return;
            try {
                const res = analyse(st.main, st.alt, st.cfg);
                CACHE = Object.assign(res, { key: st.key });
                st.res = CACHE;
                st.state = "build";
            } catch (e) {
                console.warn("LR_LightFlicker: analyse failed", e);
                st.state = "off";
                return;
            } finally {
                // ภาพเต็มใช้แค่ตอนวิเคราะห์ → คืนหน่วยความจำ
                for (const b of [st.main, st.alt]) if (b && b !== st.spr.bitmap) { try { b.destroy(); } catch (e) { /* */ } }
                st.main = null; st.alt = null;
            }
        }
        if (st.state === "build") {
            const res = st.res, spr = st.spr, r = rng(($gameMap.mapId() * 7919) >>> 0);
            const holder = new Sprite();
            holder._lrFlickHolder = true;
            spr.addChild(holder);
            st.holder = holder;
            for (const L of res.lamps) {
                const s = new Sprite(res.atlas);
                s.setFrame(L.ax, L.ay, L.w, L.h);
                s.x = L.x; s.y = L.y; s.blendMode = 1;
                s._lrRect = L; s._lrFlame = new LRFlame(r, "lamp", st.cfg);
                holder.addChild(s); st.sprites.push(s);
            }
            for (const G of res.glows) {
                const s = new Sprite();
                s._lrRect = G; s._lrGlow = true; s.blendMode = 1;
                s.x = G.x; s.y = G.y;
                s._lrFlame = new LRFlame(r, "glow", st.cfg);
                holder.addChild(s); st.sprites.push(s);
            }
            st.state = "run";
        }
        if (st.state === "run") {
            const spr = st.spr, base = spr.bitmap;
            const vx = -spr.x, vy = -spr.y, VW = Graphics.width, VH = Graphics.height;
            const sh = st.cfg.shimmer;
            for (const s of st.sprites) {
                const R = s._lrRect;
                const v = s._lrFlame.update();
                const on = R.x + R.w > vx - 32 && R.x < vx + VW + 32 && R.y + R.h > vy - 32 && R.y < vy + VH + 32;
                if (s._lrGlow) {
                    // ไฟดวงใหญ่: ใช้ภาพชั้นแสงเดียวกัน (ไม่เปลืองหน่วยความจำ) ซ้อนแบบ Add บาง ๆ
                    if (s.bitmap !== base && base && base.isReady()) { s.bitmap = base; s.setFrame(R.x, R.y, R.w, R.h); }
                    s.visible = on && !!s.bitmap;
                    s.opacity = 255 * sh * v;
                } else {
                    s.visible = on;
                    s.opacity = 255 * v;
                }
            }
        }
    };

    const _ssCreate = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _ssCreate.call(this);
        this._lrFlick = { state: "pending" };
    };
    const _ssUpdate = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _ssUpdate.call(this);
        try {
            if (this._lrFlick && this._lrFlick.state === "pending" && this._lrLayerSprites) this.lrFlickerSetup();
            this.lrFlickerUpdate();
        } catch (e) {
            console.warn("LR_LightFlicker:", e);
            this._lrFlick = { state: "off" };
        }
    };

    // ---------------------------------------------------------------- TMAnimeLight: สุ่มจังหวะรายดวง
    if (CFG.animeFix && Sprite_Character.prototype.updateAnimeLight && window.TMPlugin && TMPlugin.AnimeLight) {
        const _ual = Sprite_Character.prototype.updateAnimeLight;
        Sprite_Character.prototype.updateAnimeLight = function() {
            _ual.call(this);
            const ls = this._animeLightSprite;
            if (ls && !ls._lrFlickPatched) {
                ls._lrFlickPatched = true;
                const ch = this._character;
                const seed = ((ch.eventId ? ch.eventId() : 0) * 2654435761 + $gameMap.mapId() * 97) >>> 0;
                const r = rng(seed || 1);
                const range = TMPlugin.AnimeLight.Range;
                const period = TMPlugin.AnimeLight.Frames * (0.7 + r() * 0.7);   // ความเร็วรายดวง
                let ph = r() * Math.PI * 2;
                const flame = new LRFlame(r, "lamp", { strength: 0.4, speed: CFG.speed, shimmer: 0 });
                ls.update = function() {
                    Sprite.prototype.update.call(this);
                    this.x = this._characterSprite.x + this._shiftX;
                    this.y = this._characterSprite.y + this._shiftY;
                    const c = this._characterSprite._character;
                    if (!c._animeLightNone) {
                        ph += (Math.PI * 2) / period;
                        const f = flame.update();
                        const n = 1 + range * (0.7 * Math.sin(ph) + 0.3 * (f * 2 - 1));
                        this.scale.set(n, n);
                        this.opacity = (+c._animeLightOpacity || 255) * (0.88 + 0.12 * f);
                    }
                };
            }
        };
    }
})();
