/*:
 * @target MZ
 * @plugindesc v1.8 หมอกลอยเฉพาะจุดในแมพ + หมอกทั้งจอ (แมพ/ฉากต่อสู้) + ฝุ่นละอองแสงบนแมพ
 * @author LR
 *
 * @param Image
 * @text ภาพหมอก (img/pictures)
 * @default Mist_Soft
 *
 * @help
 * ใส่ในโน้ตแมพ (หลายบรรทัดได้):
 *   <Map Mist: x, y, r, opacity>
 *   x,y = ช่องกลางหมอก, r = รัศมี (ช่อง), opacity = 0-255
 * ตัวอย่าง: <Map Mist: 20, 7, 4, 160>
 * หมอกจะลอยวน ค่อยๆ จางเข้าออก และทับตัวละครบางๆ
 * ซ่อนด้วย Switch: <Map Mist Off Switch: n>  (Switch n ON = หมอกหาย)
 * v1.5 สีหมอกเฉพาะแมพ: <Map Mist Tint: #d9c2a0>  (คูณสีภาพหมอก ไม่ใส่ = สีเดิม)
 * v1.3 ค่าที่ 5 = Switch ที่ต้อง ON ถึงจะเห็นหมอกจุดนั้น: <Map Mist: 12, 48, 5, 150, 12>
 *
 * v1.1 หมอกทั้งจอ (ภาพ tile ไร้รอยต่อใน img/parallaxes):
 *   <Map Fog: ภาพ, opacity, เลื่อนX, เลื่อนY>      หมอกบนแมพ (ทับตัวละคร ใต้ Picture)
 *   <Battle Fog: ภาพ, opacity, เลื่อนX, เลื่อนY>   หมอกในฉากต่อสู้ที่เกิดบนแมพนี้ (ทับตัวละคร ใต้หน้าต่าง)
 *   ใส่ได้หลายบรรทัด = หลายชั้น (ชั้นถัดไปจะใหญ่ขึ้นและเลื่อนช้าลง ให้ดูมีมิติ)
 *   เลื่อนX/Y = px ต่อเฟรม ใส่ทศนิยมได้ เช่น 0.3
 * ตัวอย่าง: <Map Fog: LR_FogCave, 70, 0.25, 0.05>
 *          <Battle Fog: LR_FogCave, 80, 0.4, 0.08>
 * หมอกจะหายใจเข้าออกเบาๆ (opacity ขึ้นลงช้าๆ)
 *
 * v1.6 ฉากต่อสู้ที่มีหมอกชั้นกลาง 3 ระดับของ LR_BattlebackDepth (v1.6+) จะไม่สร้าง <Battle Fog> ทับทั้งจอซ้ำ
 *      (กันหมอกขาวจ้า) ; อยากได้ทั้งคู่ ใส่ <Battle Fog Keep> ใน Note แผนที่
 *
 * v1.7 หมอกในเหว: หมอกลอยเฉพาะในที่มืด (เหว/ช่องว่างระหว่างทางเดิน) ตามภาพมาสก์ ไม่ทับทางเดิน
 *      2 ชั้น เลื่อนช้ากว่ากล้อง (ดูอยู่ลึกลงไป) คนละทิศคนละขนาด วาดครั้งเดียว ไม่ใช้ฟิลเตอร์ (เบา)
 *      อยู่เหนือเงา (Shadow) ใต้แสงไฟ (Light) ของ LR_ParallaxLayers
 *      ปิดชั่วคราว: Switch ใน <Map Mist Off Switch: n> ใช้ร่วมกัน
 *
 * v1.8 ฟิลเตอร์สีบรรยากาศ: ชั้นคูณสีทั้งจอบาง ๆ (แดงส้มทึบสลัว) เหนือแมพ/ตัวละคร ใต้ Picture และหน้าต่าง
 *      ภาพเดียว ไม่ใช้ฟิลเตอร์ (เบา) ; Note แมพ <LR Map Tint: #e8946a, 30> หรือ <LR Map Tint: Off>
 *
 * v1.2 หมอกตามฉากหลังต่อสู้ (ใช้ได้ทั้ง Battle Test และ Troop ที่ไม่ได้เริ่มจากแมพนั้น):
 *   พารามิเตอร์ BattlebackFogs  รูปแบบ  ชื่อBattleback1=ภาพ:opacity:เลื่อนX:เลื่อนY|ชั้นที่2 ...
 *   คั่นแต่ละฉากด้วย ;   ใช้เมื่อแมพไม่มี <Battle Fog>
 *
 * v1.4 ฝุ่น/ละอองแสงลอยกระพริบบนแมพ (แบบเดียวกับฉากต่อสู้ LR_BattlebackDepth):
 *   <Map Dust: 40>        จำนวนเม็ด (0 = ปิด)
 *   ไม่ใส่ แต่แมพมี <LR Battle Dust: n> อยู่แล้ว = ใช้จำนวนเดียวกันอัตโนมัติ (ปิดได้ที่พารามิเตอร์ MapDustAuto)
 *   <Map Dust Color: #ffd59a>   สีเฉพาะแมพ
 *
 * @param VoidFogMaps
 * @text หมอกในเหว (v1.7): แมพที่ใช้
 * @desc เลขแมพคั่นด้วย , ; ต้องมีภาพมาสก์ img/parallaxMaps/MapXXX_VoidFog.png (ขาว = มีหมอก, ขนาดเท่าไรก็ได้ ยืดเต็มแมพ)
 * @default 3,40
 *
 * @param VoidFogOpacity
 * @text ความเข้มหมอกในเหว (0-255)
 * @type number
 * @default 150
 *
 * @param VoidFogTint
 * @text สีหมอกในเหว
 * @default #c4a47a
 *
 * @param TintMaps
 * @text ฟิลเตอร์สีบรรยากาศ (v1.8): แมพที่ใช้
 * @desc เลขแมพคั่นด้วย , (ค่าเริ่ม = รังปลวกทั้งหมด) ; แมพอื่นใส่ Note <LR Map Tint: #e8946a, 30>
 * @default 3,5,6,8,40,41,42,64
 *
 * @param TintColor
 * @text สีฟิลเตอร์
 * @desc คูณสีทั้งจอ (ยิ่งเข้มยิ่งสลัว) แดงส้มอบอุ่น
 * @default #e8946a
 *
 * @param TintStrength
 * @text ความแรงฟิลเตอร์ (0-100)
 * @type number
 * @default 30
 *
 * @param MapDustAuto
 * @text ฝุ่นแมพตาม <LR Battle Dust>
 * @type boolean
 * @default true
 *
 * @param MapDustColor
 * @text สีฝุ่นบนแมพ
 * @default #ffd59a
 *
 * @param BattlebackFogs
 * @text หมอกตามฉากหลังต่อสู้
 * @default TermiteNest_Boss=LR_FogCave:60:0.35:0.06|LR_FogCave:40:-0.2:0.04
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_MapMist");
    const IMG = P.Image || "Mist_Soft";
    class Sprite_LRMist extends Sprite {
        constructor(cfg, i, n) {
            super(ImageManager.loadPicture(IMG));
            this.anchor.set(0.5, 0.5); this.blendMode = 0; this.z = 6;
            if (cfg.tint !== undefined) this.tint = cfg.tint;   // v1.5
            this._c = cfg; this._ph = (i / n) * Math.PI * 2 + Math.random();
            this._sp = 0.004 + Math.random() * 0.004;
            this._ox = (Math.random() * 2 - 1) * cfg.r * 0.7; this._oy = (Math.random() * 2 - 1) * cfg.r * 0.45;
            const s = (cfg.r * 48 * (0.8 + Math.random() * 0.6)) / 128;
            this.scale.set(s * 1.4, s);
        }
        update() {
            super.update();
            const c = this._c, t = (this._ph += this._sp);
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            const wx = (c.x + 0.5 + this._ox + Math.sin(t) * c.r * 0.35) ;
            const wy = (c.y + 0.5 + this._oy + Math.cos(t * 0.7) * c.r * 0.15);
            this.x = Math.round($gameMap.adjustX(wx) * tw);
            this.y = Math.round($gameMap.adjustY(wy) * th);
            this.rotation = Math.sin(t * 0.5) * 0.15;
            const sw = (c.sw && $gameSwitches.value(c.sw)) || (c.on && !$gameSwitches.value(c.on));   // v1.3
            const target = sw ? 0 : c.o * (0.55 + 0.45 * Math.sin(t * 1.3));
            this.opacity += (target - this.opacity) * 0.05;
        }
    }
    const _cc = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _cc.call(this);
        const note = ($dataMap && $dataMap.note) || "";
        const swm = /<Map Mist Off Switch:\s*(\d+)\s*>/i.exec(note);
        const tm = /<Map Mist Tint:\s*#?([0-9a-f]{6})\s*>/i.exec(note);   // v1.5
        const tint = tm ? parseInt(tm[1], 16) : undefined;
        const re = /<Map Mist:\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*(\d+)\s*(?:,\s*(\d+)\s*)?>/gi;
        let m;
        while ((m = re.exec(note))) {
            const cfg = { x: +m[1], y: +m[2], r: +m[3], o: +m[4], sw: swm ? +swm[1] : 0, on: m[5] ? +m[5] : 0, tint };
            const n = Math.max(4, Math.round(cfg.r * 2));
            for (let i = 0; i < n; i++) this._tilemap.addChild(new Sprite_LRMist(cfg, i, n));
        }
    };

    //-------------------------------------------------------------------------
    // v1.7 หมอกในเหว (Mesh + Shader 1 ครั้ง/เฟรม)
    const VF_MAPS = String(P.VoidFogMaps === undefined ? "3,40" : P.VoidFogMaps).split(",").map(n => Number(n)).filter(n => n > 0);
    const VF_OP = Number(P.VoidFogOpacity === undefined || P.VoidFogOpacity === "" ? 150 : P.VoidFogOpacity);
    const VF_TINT = (() => { const m = /^#?([0-9a-f]{6})$/i.exec(String(P.VoidFogTint || "#c4a47a")); const n = m ? parseInt(m[1], 16) : 0xd9c2a0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; })();
    const VF_VERT = [
        "attribute vec2 aVertexPosition;",
        "uniform mat3 translationMatrix;",
        "uniform mat3 projectionMatrix;",
        "varying vec2 vPos;",
        "void main(void) {",
        "  vPos = aVertexPosition;",
        "  gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);",
        "}"].join("\n");
    const VF_FRAG = [
        "precision mediump float;",
        "varying vec2 vPos;",
        "uniform sampler2D uFog;",
        "uniform sampler2D uMask;",
        "uniform vec2 uOrigin;",
        "uniform vec2 uMapSize;",
        "uniform vec2 uS1;",
        "uniform vec2 uS2;",
        "uniform vec3 uTint;",
        "uniform float uAlpha;",
        "void main(void) {",
        "  vec2 mp = vPos + uOrigin;",
        "  float m = texture2D(uMask, clamp(mp / uMapSize, 0.0, 1.0)).r;",
        "  if (m < 0.01) { gl_FragColor = vec4(0.0); return; }",
        "  vec2 q1 = (vPos + uOrigin * 0.82 + uS1) / vec2(640.0, 512.0);",
        "  vec2 q2 = (vPos + uOrigin * 0.66 + uS2) / vec2(1024.0, 820.0);",
        "  float f1 = texture2D(uFog, fract(q1)).a;",
        "  float f2 = texture2D(uFog, fract(q2 + vec2(0.37, 0.61))).a;",
        "  float f = clamp(f1 * 0.85 + f2 * 0.7 + 0.06, 0.0, 1.0);",
        "  float a = f * pow(m, 0.85) * uAlpha;",
        "  vec3 col = uTint * (0.80 + 0.20 * f2);",
        "  gl_FragColor = vec4(col * a, a);",
        "}"].join("\n");
    class Mesh_LRVoidFog extends PIXI.Mesh {
        constructor(fogBmp, maskBmp) {
            const W = Graphics.width, H = Graphics.height;
            const geo = new PIXI.Geometry().addAttribute("aVertexPosition", [0, 0, W, 0, W, H, 0, H], 2).addIndex([0, 1, 2, 0, 2, 3]);
            const sh = PIXI.Shader.from(VF_VERT, VF_FRAG, {
                uFog: fogBmp.baseTexture, uMask: maskBmp.baseTexture, uOrigin: [0, 0], uMapSize: [1, 1],
                uS1: [0, 0], uS2: [0, 0], uTint: VF_TINT, uAlpha: 0 });
            super(geo, sh);
            this.z = 5.3; this._t = Math.random() * 1000; this._a = 0;
        }
        update() {
            const u = this.shader.uniforms, tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this._t += 1;
            u.uOrigin = [$gameMap.displayX() * tw, $gameMap.displayY() * th];
            u.uMapSize = [$gameMap.width() * tw, $gameMap.height() * th];
            u.uS1 = [this._t * 0.22, Math.sin(this._t / 260) * 18];
            u.uS2 = [-this._t * 0.13, this._t * 0.03];
            const note = ($dataMap && $dataMap.note) || "", sw = /<Map Mist Off Switch:\s*(\d+)\s*>/i.exec(note);
            const off = sw && $gameSwitches.value(Number(sw[1]));
            const target = off ? 0 : (VF_OP / 255) * (0.88 + 0.12 * Math.sin(this._t / 180));
            this._a += (target - this._a) * 0.05;
            u.uAlpha = this._a;
            this.visible = this._a > 0.004;
        }
    }
    const _ccVF = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _ccVF.call(this);
        if (!VF_MAPS.includes($gameMap.mapId())) return;
        const fog = ImageManager.loadParallax("LR_FogCave");
        const mask = ImageManager.loadBitmap("img/parallaxMaps/", "Map" + String($gameMap.mapId()).padStart(3, "0") + "_VoidFog");
        const add = () => {
            if (!fog.isReady() || !mask.isReady() || this._lrVoidFog || !this._tilemap) return;
            try { fog.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT; } catch (e) { }
            this._lrVoidFog = new Mesh_LRVoidFog(fog, mask);
            this._tilemap.addChild(this._lrVoidFog);
        };
        fog.addLoadListener(add); mask.addLoadListener(add);
    };

    //-------------------------------------------------------------------------
    // v1.8 ฟิลเตอร์สีบรรยากาศ (Multiply)
    const TINT_MAPS = String(P.TintMaps === undefined ? "3,5,6,8,40,41,42,64" : P.TintMaps).split(",").map(n => Number(n)).filter(n => n > 0);
    const TINT_COL = String(P.TintColor || "#e8946a");
    const TINT_K = Number(P.TintStrength === undefined || P.TintStrength === "" ? 30 : P.TintStrength);
    const mapTint = () => {
        const m = /<LR Map Tint:\s*([^>]+)>/i.exec(($dataMap && $dataMap.note) || "");
        if (m && /^\s*off\s*$/i.test(m[1])) return null;
        if (m) { const [c, k] = m[1].split(",").map(x => x.trim()); return { c: c || TINT_COL, k: k !== undefined ? Number(k) : TINT_K }; }
        return TINT_MAPS.includes($gameMap.mapId()) ? { c: TINT_COL, k: TINT_K } : null;
    };
    const _clVF = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _clVF.call(this);
        const t = mapTint();
        if (!t || t.k <= 0) return;
        const sp = new Sprite(new Bitmap(4, 4));
        sp.bitmap.fillAll("#ffffff");
        const n = parseInt(String(t.c).replace("#", ""), 16);
        sp.tint = isNaN(n) ? 0xe8946a : n;
        sp.blendMode = PIXI.BLEND_MODES.MULTIPLY;
        sp.scale.set((Graphics.width + 64) / 4, (Graphics.height + 64) / 4);
        sp.x = -32; sp.y = -32;
        sp.opacity = Math.round(255 * Math.max(0, Math.min(100, t.k)) / 100);
        this._lrMapTint = sp;
        this._baseSprite.addChild(sp);
    };

    //-------------------------------------------------------------------------
    // v1.1 หมอกทั้งจอ
    const parseFogs = (note, tag) => {
        const re = new RegExp("<" + tag + ":\\s*([^,>]+)\\s*,\\s*(\\d+)\\s*,\\s*([-\\d.]+)\\s*,\\s*([-\\d.]+)\\s*>", "gi");
        const out = []; let m;
        while ((m = re.exec(note || ""))) out.push({ img: m[1].trim(), o: +m[2], sx: +m[3], sy: +m[4] });
        return out;
    };
    class TilingSprite_LRFog extends TilingSprite {
        constructor(cfg, layer, onMap) {
            super(ImageManager.loadParallax(cfg.img));
            this.move(0, 0, Graphics.width, Graphics.height);
            this._c = cfg; this._map = onMap; this._layer = layer;
            const sc = 1 + layer * 0.5;
            this.tileScale.set(sc * 1.25, sc);
            this._fx = Math.random() * 512; this._fy = Math.random() * 512;
            this._t = Math.random() * 6;
            this.opacity = 0;
        }
        update() {
            super.update();
            const c = this._c, k = 1 / (1 + this._layer * 0.6);
            this._fx += c.sx * k; this._fy += c.sy * k; this._t += 0.006;
            let ox = this._fx, oy = this._fy;
            if (this._map) {
                ox += $gameMap.displayX() * $gameMap.tileWidth() * k;
                oy += $gameMap.displayY() * $gameMap.tileHeight() * k;
            }
            this.origin.x = ox; this.origin.y = oy;
            const target = c.o * (0.8 + 0.2 * Math.sin(this._t * (1 + this._layer * 0.3)));
            this.opacity += (target - this.opacity) * 0.04;
        }
    }
    const _cw = Spriteset_Map.prototype.createWeather;
    Spriteset_Map.prototype.createWeather = function() {
        parseFogs($dataMap && $dataMap.note, "Map Fog").forEach((cfg, i) => {
            this.addChild(new TilingSprite_LRFog(cfg, i, true));
        });
        _cw.call(this);
    };
    const _cbl = Spriteset_Battle.prototype.createLowerLayer;
    Spriteset_Battle.prototype.createLowerLayer = function() {
        _cbl.call(this);
        const note = !DataManager.isBattleTest() && $dataMap ? $dataMap.note : "";
        if (this._lrDFog && !/<Battle Fog Keep>/i.test(note)) return;   // v1.6 มีหมอกชั้นกลางแล้ว
        let fogs = parseFogs(note, "Battle Fog");
        if (!fogs.length) {
            const bb = this._back1Sprite && this._back1Sprite.battleback1Name ? this._back1Sprite.battleback1Name() : "";
            const RAW = P.BattlebackFogs !== undefined ? String(P.BattlebackFogs)
                : "TermiteNest_Boss=LR_FogCave:60:0.35:0.06|LR_FogCave:40:-0.2:0.04";
            for (const ent of RAW.split(";")) {
                const [name, layers] = ent.split("=").map(t => (t || "").trim());
                if (!name || name !== bb || !layers) continue;
                fogs = layers.split("|").map(l => {
                    const [img, o, sx, sy] = l.split(":").map(t => t.trim());
                    return { img, o: +o || 60, sx: +sx || 0, sy: +sy || 0 };
                });
            }
        }
        fogs.forEach((cfg, i) => {
            const f = new TilingSprite_LRFog(cfg, i, false);
            this._baseSprite.addChild(f);
        });
    };
    //-------------------------------------------------------------------------
    // v1.4 ฝุ่น/ละอองแสงบนแมพ
    const DUST_AUTO = String(P.MapDustAuto === undefined ? "true" : P.MapDustAuto) === "true";
    const DUST_COL = String(P.MapDustColor || "#ffd59a");
    const hexTint = css => { const m = /^#?([0-9a-f]{6})$/i.exec(String(css).trim()); return m ? parseInt(m[1], 16) : 0xffd59a; };
    let dustTex = null;
    const dustBitmap = () => {
        if (dustTex) return dustTex;
        const b = new Bitmap(32, 32), c = b.context, g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.65)"); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, 32, 32); b.baseTexture.update();
        return (dustTex = b);
    };
    const mapDustCount = note => {
        const m = /<Map Dust:\s*(\d+)\s*>/i.exec(note);
        if (m) return +m[1];
        if (!DUST_AUTO) return 0;
        const b = /<LR Battle Dust:\s*(\d+)\s*>/i.exec(note);
        return b ? +b[1] : 0;
    };
    class Sprite_LRMapDust extends Sprite {
        constructor(n, tint) {
            super();
            this._list = [];
            const W = Graphics.width, H = Graphics.height;
            for (let k = 0; k < n; k++) {
                const near = k % 5 === 0;                      // 1 ใน 5 อยู่ใกล้กล้อง (ใหญ่ เร็ว)
                const s = new Sprite(dustBitmap());
                s.anchor.set(0.5); s.blendMode = 1; s.tint = tint;
                s._near = near;
                s._base = near ? 0.26 + Math.random() * 0.22 : 0.1 + Math.random() * 0.14;
                s._px = Math.random() * W; s._py = Math.random() * H;
                s._vy = -(near ? 0.22 + Math.random() * 0.3 : 0.06 + Math.random() * 0.18);
                s._vx = (Math.random() - 0.5) * 0.15;
                s._ph = Math.random() * Math.PI * 2; s._sp = 0.03 + Math.random() * 0.06;
                s._amp = near ? 165 : 165;
                s._par = near ? 1.25 : 0.85;                   // ระยะลึก: ใกล้เลื่อนเร็วกว่าฉาก
                s.opacity = 0;
                this.addChild(s); this._list.push(s);
            }
            this._dx = $gameMap.displayX(); this._dy = $gameMap.displayY();
        }
        update() {
            super.update();
            const W = Graphics.width, H = Graphics.height;
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            let ddx = $gameMap.displayX() - this._dx, ddy = $gameMap.displayY() - this._dy;
            if (Math.abs(ddx) > $gameMap.width() / 2) ddx = 0;     // แมพวน/ย้ายจุด
            if (Math.abs(ddy) > $gameMap.height() / 2) ddy = 0;
            this._dx = $gameMap.displayX(); this._dy = $gameMap.displayY();
            for (const s of this._list) {
                s._ph += s._sp;
                s._px += s._vx + Math.sin(s._ph * 0.37) * 0.18 - ddx * tw * s._par;
                s._py += s._vy - ddy * th * s._par;
                if (s._py < -20) { s._py = H + 10; s._px = Math.random() * W; }
                else if (s._py > H + 20) { s._py = -10; s._px = Math.random() * W; }
                if (s._px < -20) s._px += W + 40; else if (s._px > W + 20) s._px -= W + 40;
                s.x = s._px; s.y = s._py;
                const tw2 = 0.5 + 0.5 * Math.sin(s._ph);
                s.opacity = 90 + s._amp * Math.pow(tw2, 3);
                s.scale.set(s._base * (0.85 + 0.3 * tw2));
            }
        }
    }
    // วางเหนือชั้นความมืด/แสง แต่ใต้ Picture (ให้เรืองแสงแบบฉากต่อสู้)
    const _cul4 = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        this.lrCreateMapDust();
        _cul4.call(this);
    };
    Spriteset_Map.prototype.lrCreateMapDust = function() {
        const note = ($dataMap && $dataMap.note) || "";
        const n = mapDustCount(note);
        if (n > 0) {
            const c = /<Map Dust Color:\s*(#?[0-9a-f]{6})\s*>/i.exec(note);
            this.addChild((this._lrMapDust = new Sprite_LRMapDust(n, hexTint(c ? c[1] : DUST_COL))));
        }
    };
})();
