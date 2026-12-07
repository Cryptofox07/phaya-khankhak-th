//=============================================================================
// LR_Vision.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.1 ความมืดรอบตัวผู้เล่น จำกัดระยะมองเห็น (ดันเจี้ยน) — สไปรต์เดียว ไม่ใช้ฟิลเตอร์ + ใช้ภาพมาสก์ได้
 * @author LR
 * @orderAfter LR_ParallaxLayers
 * @orderAfter LR_MapMist
 *
 * @param Maps
 * @text แมพที่ใช้ (เลขแมพ คั่นด้วย ,)
 * @desc ใช้ได้โดยไม่ต้องแก้ Note แมพ ; หรือใส่ <LR Vision: 3> ใน Note แมพแทน
 * @default
 *
 * @param Radius
 * @text รัศมีมองเห็น (ช่อง)
 * @desc เห็นชัดรอบตัวกี่ช่อง (หน้า หลัง ซ้าย ขวา)
 * @type number
 * @decimals 1
 * @default 3
 *
 * @param Feather
 * @text ความยาวการเฟด (เท่าของรัศมี)
 * @desc 1.2 = เฟดจากกลางรัศมีออกไปจนมืดสุดที่ราว 2.2 เท่าของรัศมี (ยิ่งมากยิ่งนุ่ม)
 * @type number
 * @decimals 2
 * @default 1.2
 *
 * @param MaskImage
 * @text ภาพมาสก์ความมืด (img/system)
 * @desc ภาพดำโปร่งตรงกลาง (เช่น IrisOut) ; ปลั๊กอินหาจุดกลาง+รัศมีครึ่งมืดเอง แล้วย่อขยายให้ครึ่งมืดอยู่ที่ (รัศมี+0.5) ช่อง ; เว้นว่าง = สร้างเฟดเอง (ใช้ Feather)
 * @type file
 * @dir img/system
 * @default LR_VisionMask
 *
 * @param Darkness
 * @text ความมืดนอกรัศมี (0-255)
 * @type number
 * @max 255
 * @default 240
 *
 * @param Color
 * @text สีความมืด
 * @default #050302
 *
 * @param Flicker
 * @text แสงสั่นไหวเบา ๆ (เหมือนถือคบไฟ)
 * @type boolean
 * @default true
 *
 * @param LightsThrough
 * @text แสงคบไฟในภาพ (ชั้น Light) ส่องทะลุความมืด
 * @desc ทำซ้ำชั้น Light ของ LR_ParallaxLayers ไว้เหนือความมืด ให้เห็นแสงไฟไกล ๆ ในความมืด
 * @type number
 * @max 255
 * @default 170
 *
 * @help
 * Note แผนที่:
 *   <LR Vision: 3>            เปิด รัศมี 3 ช่อง
 *   <LR Vision: 3, 200>       รัศมี 3 ช่อง ความมืด 200
 *   <LR Vision: Off>          ปิดในแมพนี้ (แม้อยู่ในพารามิเตอร์ Maps)
 *
 * Switch ปิดชั่วคราว (เช่น จุดคบไฟ/ฉากคัตซีน): Plugin Command หรือสคริปต์
 *   $gameMap.lrVision(false)  /  $gameMap.lrVision(true)
 *   $gameMap.lrVisionRadius(5)   เปลี่ยนรัศมีระหว่างเล่น (ค่อย ๆ ขยาย)
 *
 * ความมืดอยู่เหนือแผนที่/ตัวละคร/หมอก แต่อยู่ใต้ Picture และหน้าต่าง
 *
 * ภาพมาสก์เริ่มต้น LR_VisionMask.png = IrisOut.png จาก DLC Parallax Resource Pack
 * (ภาพโดย BIT/O) — ใส่เครดิต BIT/O ในเครดิตเกม
 *
 * v1.1 เพิ่ม MaskImage (ภาพมาสก์) — ระหว่างโหลดภาพใช้เฟดที่สร้างเองไปก่อน
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Vision");
    const MAPS = String(P.Maps || "").split(",").map(s => Number(s.trim())).filter(n => n > 0);
    const RADIUS = Number(P.Radius || 3);
    const FEATHER = Number(P.Feather === undefined || P.Feather === "" ? 1.2 : P.Feather);
    const DARK = Number(P.Darkness === undefined || P.Darkness === "" ? 240 : P.Darkness);
    const COLOR = String(P.Color || "#050302");
    const FLICKER = String(P.Flicker === undefined ? "true" : P.Flicker) !== "false";
    const LIGHTS = Number(P.LightsThrough === undefined || P.LightsThrough === "" ? 170 : P.LightsThrough);
    const MASK = P.MaskImage === undefined ? "LR_VisionMask" : String(P.MaskImage || "");

    const conf = () => {
        const note = ($dataMap && $dataMap.note) || "";
        const m = /<LR Vision:\s*([^>]*)>/i.exec(note);
        if (m && /^\s*off\s*$/i.test(m[1])) return null;
        if (m) {
            const v = m[1].split(",").map(s => Number(s.trim()));
            return { r: v[0] > 0 ? v[0] : RADIUS, dark: Number.isFinite(v[1]) ? v[1] : DARK };
        }
        return MAPS.includes($gameMap.mapId()) ? { r: RADIUS, dark: DARK } : null;
    };

    Game_Map.prototype.lrVision = function(on) { this._lrVisionOff = !on; };
    Game_Map.prototype.lrVisionRadius = function(r) { this._lrVisionR = Number(r) || null; };
    const _setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _setup.call(this, mapId);
        this._lrVisionOff = false; this._lrVisionR = null;
    };

    // ภาพความมืด (สร้างเอง): วงกลมโปร่งตรงกลาง ขอบไล่ ; ขอบนอกทึบ ; ข้อมูลภาพ = { bmp, w, h, cx, cy, ref }
    const TEX = 1024, REF_R = 200, INNER = 0.45;   // REF_R = รัศมีมองเห็น (px ในภาพ) ; INNER = ส่วนที่ใสสนิท
    let texCache = null;
    const darkBitmap = feather => {
        const key = feather + COLOR;
        if (texCache && texCache.key === key) return texCache.bmp;
        const b = new Bitmap(TEX, TEX), c = b.context, h = TEX / 2;
        // ไล่จางแบบนุ่ม (smoothstep): ใสสนิทถึง INNER แล้วค่อย ๆ มืดจนสุดที่ขอบนอก
        const inner = REF_R * INNER, outer = Math.min(h - 2, REF_R * (1 + feather));
        c.fillStyle = COLOR; c.fillRect(0, 0, TEX, TEX);
        c.globalCompositeOperation = "destination-out";
        const g = c.createRadialGradient(h, h, 0, h, h, outer);
        const N = 24;
        for (let i = 0; i <= N; i++) {
            const d = (i / N) * outer;
            const t = Math.max(0, Math.min(1, (d - inner) / Math.max(1, outer - inner)));
            const dark = t * t * (3 - 2 * t);   // smoothstep
            g.addColorStop(i / N, "rgba(0,0,0," + (1 - dark).toFixed(4) + ")");
        }
        c.fillStyle = g; c.fillRect(0, 0, TEX, TEX);
        c.globalCompositeOperation = "source-over";
        b.baseTexture.update();
        texCache = { key, tex: { bmp: b, w: TEX, h: TEX, cx: h, cy: h, ref: REF_R } };
        return texCache.tex;
    };

    // ภาพมาสก์: ระบายสี COLOR ตามความโปร่งของมาสก์ + หาจุดกลาง/รัศมีครึ่งมืด (alpha 128)
    let maskSrc = null, maskTex = null;
    const loadMask = () => { if (MASK && !maskSrc) maskSrc = ImageManager.loadSystem(MASK); };
    const maskTexture = () => {
        if (!MASK) return null;
        if (maskTex) return maskTex;
        loadMask();
        if (!maskSrc.isReady() || maskSrc.isError?.()) return null;
        const w = maskSrc.width, h = maskSrc.height;
        if (!w || !h) return null;
        const b = new Bitmap(w, h), c = b.context;
        c.fillStyle = COLOR; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "destination-in";
        c.drawImage(maskSrc._canvas || maskSrc._image, 0, 0);
        c.globalCompositeOperation = "source-over";
        const a = c.getImageData(0, 0, w, h).data;
        let x0 = w, x1 = -1, y0 = h, y1 = -1;
        for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
            if (a[(y * w + x) * 4 + 3] < 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        b.baseTexture.update();
        maskTex = x1 < 0 ? { bmp: b, w, h, cx: w / 2, cy: h / 2, ref: Math.min(w, h) / 4 }
            : { bmp: b, w, h, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, ref: Math.max(8, ((x1 - x0) + (y1 - y0)) / 4) };
        return maskTex;
    };
    const _loadSys = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() { _loadSys.call(this); loadMask(); };

    class Sprite_LRVision extends Sprite {
        constructor() {
            super();
            this.z = 6.2;   // เหนือหมอก LR_MapMist (6) / ชั้น Light (5.6)
            this.anchor.set(0.5, 0.5);
            this._edges = [];
            for (let i = 0; i < 4; i++) {          // แผ่นทึบ 4 ด้านรอบภาพวงกลม (ปิดทั้งจอไม่ว่าวงอยู่ตรงไหน)
                const e = new Sprite(new Bitmap(4, 4)); e.bitmap.fillAll(COLOR); this._edges.push(e); this.addChild(e);
            }
            this._r = null; this._t = Math.random() * 10;
        }
        update() {
            super.update();
            const cf = conf();
            const on = !!cf && !$gameMap._lrVisionOff;
            this.visible = on;
            if (!on) return;
            const tw = $gameMap.tileWidth();
            const want = ($gameMap._lrVisionR || cf.r) * tw + tw * 0.5;    // รัศมีที่ยังเห็นค่อนข้างชัด (ครอบช่องที่ 3)
            this._r = this._r == null ? want : this._r + (want - this._r) * 0.08;
            this._t += 0.05;
            const fl = FLICKER ? 1 + Math.sin(this._t * 1.7) * 0.012 + Math.sin(this._t * 4.3) * 0.008 : 1;
            const tex = (this._tex && this._tex.mask) ? this._tex : (maskTexture() ? Object.assign({ mask: true }, maskTexture()) : darkBitmap(FEATHER));
            if (this._tex !== tex) {
                this._tex = tex; this.bitmap = tex.bmp;
                this.anchor.set(tex.cx / tex.w, tex.cy / tex.h);
            }
            // มาสก์: ครึ่งมืดอยู่ที่รัศมี (r + 0.5 ช่อง) ; เฟดเอง: REF_R = รัศมีมองเห็น
            const s = (this._r * fl) / tex.ref;
            this.scale.set(s, s);
            this.opacity = cf.dark;
            this.x = $gamePlayer.screenX();
            this.y = $gamePlayer.screenY() - tw * 0.5;
            // แผ่นทึบรอบ ๆ (พิกัดในหน่วยของภาพ ก่อนสเกล)
            const L = -tex.cx, T = -tex.cy, R = tex.w - tex.cx, B = tex.h - tex.cy;
            const big = (Math.max(Graphics.width, Graphics.height) * 2) / s;
            const set = (e, x, y, w, h) => { e.x = x; e.y = y; e.scale.set(w / 4, h / 4); };
            set(this._edges[0], L - big, T - big, big * 2 + tex.w, big);   // บน
            set(this._edges[1], L - big, B, big * 2 + tex.w, big);         // ล่าง
            set(this._edges[2], L - big, T, big, tex.h);                   // ซ้าย
            set(this._edges[3], R, T, big, tex.h);                         // ขวา
        }
    }

    // แสงไฟในภาพ (ชั้น Light) ทะลุความมืด: สไปรต์ซ้ำ bitmap เดียวกัน วางเหนือความมืด
    class Sprite_LRVisionLight extends Sprite {
        constructor(src) { super(); this._src = src; this.z = 6.25; this.blendMode = 1; }
        update() {
            super.update();
            const s = this._src, cf = conf();
            const on = LIGHTS > 0 && !!cf && !$gameMap._lrVisionOff && s && s.visible && s.bitmap;
            this.visible = !!on;
            if (!on) return;
            if (this.bitmap !== s.bitmap) this.bitmap = s.bitmap;
            this.setFrame(s._frame.x, s._frame.y, s._frame.width, s._frame.height);
            this.x = s.x; this.y = s.y; this.scale.set(s.scale.x, s.scale.y);
            if (s.origin && this.origin) this.origin.set(s.origin.x, s.origin.y);
            this.opacity = Math.min(255, (s.opacity * LIGHTS) / 255);
        }
    }

    const _cc = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _cc.call(this);
        this._lrVision = new Sprite_LRVision();
        this._tilemap.addChild(this._lrVision);
        this._lrVisionLightDone = false;
    };
    const _upd = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _upd.call(this);
        if (!this._lrVisionLightDone && this._lrLayerSprites) {   // ชั้น Light ของ LR_ParallaxLayers สร้างหลัง createCharacters
            this._lrVisionLightDone = true;
            const light = this._lrLayerSprites.find(s => s._key === "Light" || s._layerKey === "Light" || s.blendMode === 1);
            if (light) { this._lrVisionLight = new Sprite_LRVisionLight(light); this._tilemap.addChild(this._lrVisionLight); }
        }
    };
})();
