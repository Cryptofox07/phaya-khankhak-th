//=============================================================================
// LR_DepthBlur.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.1.0] Depth of Field แบบชั้นภาพ (2D) + มุมมองระยะลึก (ใกล้ใหญ่ ไกลเล็ก+เบลอ)
 * @author LightRukGame
 * @orderAfter LR_ParallaxLayers
 * @orderAfter VisuMZ_2_BrightEffects
 *
 * @param Back
 * @text เบลอฉากหลังไกล (Parallax ของแมพ)
 * @type number
 * @decimals 1
 * @min 0
 * @max 20
 * @default 2
 *
 * @param Front
 * @text เบลอชั้นหน้าสุด (ชั้น Parallax ของ LR_ParallaxLayers)
 * @type number
 * @decimals 1
 * @min 0
 * @max 20
 * @desc ใบไม้/กิ่งไม้/ของที่บังตัวละครอยู่ใกล้กล้อง เบลอนิดหน่อยให้ดูลึก
 * @default 1
 *
 * @param Fog
 * @text เบลอหมอก (LR Fog)
 * @type number
 * @decimals 1
 * @min 0
 * @max 20
 * @default 1
 *
 * @param Ground
 * @text เบลอพื้น (Ground)
 * @type number
 * @decimals 1
 * @min 0
 * @max 20
 * @desc ปกติ 0 = พื้นคม (ระดับเดียวกับตัวละคร)
 * @default 0
 *
 * @param BattleBack
 * @text ฉากต่อสู้: เบลอฉากหลัง (battleback)
 * @type number
 * @decimals 1
 * @min 0
 * @max 20
 * @desc ศัตรูคม ฉากหลังเบลอ 0 = ไม่เบลอ
 * @default 0
 *
 * @param MobileScale
 * @text มือถือ: คูณความเบลอ
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @desc 0 = ปิดบนมือถือ (ประหยัดเครื่อง) 1 = เท่า PC
 * @default 1
 *
 * @param Quality
 * @text คุณภาพเบลอ (รอบ)
 * @type number
 * @min 1
 * @max 6
 * @desc มากขึ้น = นุ่มขึ้นแต่หนักขึ้น
 * @default 3
 *
 * @param Perspective
 * @text มุมมองระยะลึก (ใกล้ใหญ่ ไกลเล็ก+เบลอ) เปิดทุกแมพ
 * @type boolean
 * @desc false = เปิดเฉพาะแมพที่มี Note <LR Perspective> ; true = ทุกแมพ (ปิดรายแมพด้วย <LR No Perspective>)
 * @default false
 *
 * @param Horizon
 * @text เส้นขอบฟ้า (สัดส่วนความสูงจอ 0-1)
 * @type number
 * @decimals 2
 * @min 0
 * @max 0.9
 * @desc เหนือเส้นนี้ = ไกล (เล็กสุด + เบลอ) ; 0.3 = 30% จากขอบบน
 * @default 0.3
 *
 * @param NearScale
 * @text ขนาดตัวละครล่างสุดของจอ
 * @type number
 * @decimals 2
 * @default 1.10
 *
 * @param FarScale
 * @text ขนาดตัวละครที่เส้นขอบฟ้า
 * @type number
 * @decimals 2
 * @default 0.85
 *
 * @param FarBlur
 * @text เบลอสูงสุดโซนไกล (ฉาก)
 * @type number
 * @decimals 1
 * @default 4
 *
 * @param FarCharBlur
 * @text เบลอตัวละครที่อยู่โซนไกล
 * @type number
 * @decimals 1
 * @default 1.5
 *
 * @param FarFade
 * @text ระยะไล่เบลอเหนือเส้นขอบฟ้า (px)
 * @type number
 * @default 120
 *
 * @param DisableSwitch
 * @text Switch ปิดเบลอทั้งหมด (0 = ไม่ใช้)
 * @type switch
 * @default 0
 *
 * @command Set
 * @text ตั้งความเบลอ (เช่น ตอนคัตซีน)
 * @desc ช่องที่เว้นว่างจะไม่เปลี่ยน
 *
 * @arg back
 * @text ฉากหลังไกล
 * @default
 *
 * @arg front
 * @text ชั้นหน้าสุด
 * @default
 *
 * @arg fog
 * @text หมอก
 * @default
 *
 * @arg ground
 * @text พื้น
 * @default
 *
 * @arg duration
 * @text เวลาเปลี่ยน (เฟรม)
 * @type number
 * @default 30
 *
 * @command Reset
 * @text คืนค่าของแมพ
 *
 * @arg duration
 * @text เวลาเปลี่ยน (เฟรม)
 * @type number
 * @default 30
 *
 * @help
 * MZ ไม่รู้ "ระยะลึก" ของภาพ แต่แมพเราแยกเป็นชั้นอยู่แล้ว ปลั๊กอินนี้จึงเบลอทีละชั้น:
 *   ฉากหลังไกล (Parallax ของแมพ) → ชั้นหน้าสุด/หมอก → พื้น ; ตัวละคร อีเวนต์ หน้า NPC
 *   ไม่ถูกเบลอเลย (ต่างจาก Tilt Shift ที่เบลอทั้งขอบจอ)
 *
 * Note ของแมพ:
 *   <LR DepthBlur: back 3, front 1.5, fog 1, ground 0>   (ใส่เฉพาะที่อยากเปลี่ยน)
 *   <LR No DepthBlur>                                  ปิดในแมพนี้
 * Plugin Command: ตั้งความเบลอ (ค่อย ๆ เปลี่ยนได้) / คืนค่าของแมพ
 *   เช่น เริ่มคัตซีนคุยกัน: back 5, front 3 ใน 60 เฟรม → จบ: คืนค่า
 *
 * แนะนำ: ถ้าใช้ปลั๊กอินนี้ ลด VisuMZ_2_BrightEffects → MapTiltShift Blur เหลือ 0
 *
 * v1.0.0 (2026-10-06)
 */
(() => {
    "use strict";
    const PLUGIN = "LR_DepthBlur";
    const P = PluginManager.parameters(PLUGIN);
    const num = (v, d) => (v === undefined || v === "" ? d : Number(v) || 0);
    const DEF = { back: num(P.Back, 2), front: num(P.Front, 1), fog: num(P.Fog, 1), ground: num(P.Ground, 0) };
    const BATTLE_BACK = num(P.BattleBack, 0);
    const MOBILE = Math.max(0, Math.min(1, num(P.MobileScale, 1)));
    const QUALITY = Math.max(1, Math.min(6, Math.round(num(P.Quality, 3))));
    const OFF_SW = num(P.DisableSwitch, 0);
    const KEYS = ["back", "front", "fog", "ground"];

    const scale = () => (Utils.isMobileDevice() ? MOBILE : 1);
    const disabled = () => OFF_SW > 0 && $gameSwitches && $gameSwitches.value(OFF_SW);

    const noteValues = () => {
        const v = Object.assign({}, DEF);
        const note = String(($dataMap && $dataMap.note) || "");
        if (/<LR No DepthBlur>/i.test(note)) { for (const k of KEYS) v[k] = 0; return v; }
        const m = /<LR DepthBlur:\s*([^>]+)>/i.exec(note);
        if (m) {
            for (const part of m[1].split(",")) {
                const mm = /^\s*(back|front|fog|ground)\s+([\d.]+)\s*$/i.exec(part);
                if (mm) v[mm[1].toLowerCase()] = Number(mm[2]) || 0;
            }
        }
        return v;
    };

    //-------------------------------------------------------------------------
    // state (เก็บใน $gameMap → ค่าจากคำสั่งคัตซีนอยู่ต่อแม้เซฟ/โหลด)
    //-------------------------------------------------------------------------
    Game_Map.prototype.lrDepthBlur = function() {
        if (!this._lrDepthBlur || this._lrDepthBlur.mapId !== this._mapId) {
            const v = noteValues();
            this._lrDepthBlur = { mapId: this._mapId, cur: Object.assign({}, v), from: Object.assign({}, v), to: Object.assign({}, v), t: 0, dur: 0 };
        }
        return this._lrDepthBlur;
    };
    Game_Map.prototype.lrDepthBlurTo = function(target, dur) {
        const st = this.lrDepthBlur();
        st.from = Object.assign({}, st.cur);
        st.to = Object.assign({}, st.cur, target);
        st.dur = Math.max(0, dur | 0);
        st.t = 0;
        if (st.dur === 0) st.cur = Object.assign({}, st.to);
    };
    const _Game_Map_update = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _Game_Map_update.call(this, sceneActive);
        const st = this.lrDepthBlur();
        if (st.dur > 0 && st.t < st.dur) {
            st.t++;
            const k = st.t / st.dur, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            for (const key of KEYS) st.cur[key] = st.from[key] + (st.to[key] - st.from[key]) * e;
            if (st.t >= st.dur) st.dur = 0;
        }
    };
    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _Game_Map_setup.call(this, mapId);
        this._lrDepthBlur = null; // แมพใหม่ → อ่าน Note ใหม่
    };

    //-------------------------------------------------------------------------
    // apply: ใส่/ถอด BlurFilter ของเราเองบนสไปรต์ (ไม่แตะฟิลเตอร์ของปลั๊กอินอื่น)
    //-------------------------------------------------------------------------
    const applyBlur = (sprite, amount, repeatEdges) => {
        if (!sprite) return;
        let f = sprite._lrDepthFilter;
        if (amount > 0.05) {
            if (!f) {
                f = new PIXI.filters.BlurFilter(amount, QUALITY);
                if ("repeatEdgePixels" in f) f.repeatEdgePixels = !!repeatEdges;
                sprite._lrDepthFilter = f;
                sprite.filters = (sprite.filters || []).concat([f]);
            }
            if (Math.abs(f.blur - amount) > 0.01) f.blur = amount;
            f.blendMode = sprite.blendMode; // ชั้น Shadow(คูณ)/Light(บวก) ต้องคงโหมดผสมเดิม ไม่งั้นภาพมืด/สว่างผิด
        } else if (f) {
            sprite.filters = (sprite.filters || []).filter(x => x !== f);
            if (!sprite.filters.length) sprite.filters = null;
            sprite._lrDepthFilter = null;
            f.destroy && f.destroy();
        }
    };

    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _Spriteset_Map_update.call(this);
        const st = $gameMap.lrDepthBlur();
        const s = disabled() ? 0 : scale();
        applyBlur(this._parallax, st.cur.back * s, true);
        for (const sp of this._lrLayerSprites || []) {
            if (sp._key === "Parallax") applyBlur(sp, st.cur.front * s, false);
            else if (sp._key === "Ground") applyBlur(sp, st.cur.ground * s, false);
        }
        for (const id of Object.keys(this._lrFogSprites || {})) applyBlur(this._lrFogSprites[id], st.cur.fog * s, false);
    };

    const _Spriteset_Battle_update = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _Spriteset_Battle_update.call(this);
        const s = BATTLE_BACK > 0 && !disabled() ? BATTLE_BACK * scale() : 0;
        applyBlur(this._back1Sprite, s, true);
        applyBlur(this._back2Sprite, s, true);
    };

    //-------------------------------------------------------------------------
    // v1.1 มุมมองระยะลึก: ตัวละครใกล้ใหญ่/ไกลเล็ก + เบลอไล่ระดับเหนือเส้นขอบฟ้า
    //-------------------------------------------------------------------------
    const PERSP_ALL = String(P.Perspective) === "true";
    const PD = { horizon: num(P.Horizon, 0.3), near: num(P.NearScale, 1.1), far: num(P.FarScale, 0.85), blur: num(P.FarBlur, 4), charBlur: num(P.FarCharBlur, 1.5), fade: num(P.FarFade, 120) };
    const perspConfig = () => {
        const note = String(($dataMap && $dataMap.note) || "");
        if (/<LR No Perspective>/i.test(note)) return null;
        const m = /<LR Perspective(?::\s*([^>]*))?>/i.exec(note);
        if (!m && !PERSP_ALL) return null;
        const c = Object.assign({}, PD);
        if (m && m[1]) for (const part of m[1].split(",")) {
            const mm = /^\s*(horizon|near|far|blur|charBlur|fade)\s+([\d.]+)\s*$/i.exec(part);
            if (mm) { const k = Object.keys(c).find(x => x.toLowerCase() === mm[1].toLowerCase()); c[k] = Number(mm[2]) || 0; }
        }
        return c;
    };

    // ฟิลเตอร์เบลอไล่ระดับตามแนวตั้งของจอ (0 ใต้เส้นขอบฟ้า → strength เมื่อสูงขึ้นไป fade px)
    // highp: inputSize/outputFrame ใช้ร่วมกับ vertex shader (highp) ถ้า precision ไม่ตรงกัน link ไม่ผ่าน
    const FRAG = `
precision highp float;
varying vec2 vTextureCoord;
uniform sampler2D uSampler;
uniform vec4 inputSize;
uniform vec4 outputFrame;
uniform vec4 inputClamp;
uniform float horizon;
uniform float fade;
uniform float strength;
void main(void){
    float sy = vTextureCoord.y * inputSize.y + outputFrame.y;
    float k = clamp((horizon - sy) / fade, 0.0, 1.0);
    float r = strength * k;
    if (r < 0.3) { gl_FragColor = texture2D(uSampler, vTextureCoord); return; }
    vec2 px = inputSize.zw * r;
    vec4 c = vec4(0.0); float w = 0.0;
    for (int i = -3; i <= 3; i++) {
        for (int j = -3; j <= 3; j++) {
            vec2 o = vec2(float(i), float(j)) / 3.0;
            float d = dot(o, o);
            if (d > 1.0) continue;
            float ww = 1.0 - d * 0.5;
            c += texture2D(uSampler, clamp(vTextureCoord + o * px, inputClamp.xy, inputClamp.zw)) * ww;
            w += ww;
        }
    }
    gl_FragColor = c / w;
}`;
    class LRFarBlurFilter extends PIXI.Filter {
        constructor() { super(null, FRAG, { horizon: 0, fade: 120, strength: 0 }); this.padding = 0; }
    }
    const applyFar = (sprite, cfg, strength) => {
        if (!sprite) return;
        let f = sprite._lrFarFilter;
        if (cfg && strength > 0.05) {
            if (!f) {
                f = new LRFarBlurFilter();
                sprite._lrFarFilter = f;
                sprite.filters = (sprite.filters || []).concat([f]);
            }
            const res = (Graphics._app && Graphics._app.renderer && Graphics._app.renderer.resolution) || 1;
            f.uniforms.horizon = cfg.horizon * Graphics.height * res;
            f.uniforms.fade = Math.max(1, cfg.fade) * res;
            f.uniforms.strength = strength;
            f.blendMode = sprite.blendMode;
            f.padding = Math.ceil(strength);
        } else if (f) {
            sprite.filters = (sprite.filters || []).filter(x => x !== f);
            if (!sprite.filters.length) sprite.filters = null;
            sprite._lrFarFilter = null;
        }
    };

    const _Spriteset_Map_update2 = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _Spriteset_Map_update2.call(this);
        if (this._lrPerspMapId !== $gameMap.mapId()) { this._lrPerspMapId = $gameMap.mapId(); this._lrPersp = perspConfig(); }
        const cfg = disabled() ? null : this._lrPersp;
        const s = scale();
        const strength = cfg ? cfg.blur * s : 0;
        applyFar(this._parallax, cfg, strength);
        for (const sp of this._lrLayerSprites || []) applyFar(sp, cfg, strength);
        for (const id of Object.keys(this._lrFogSprites || {})) applyFar(this._lrFogSprites[id], cfg, strength);
        for (const cs of this._characterSprites || []) cs.lrUpdatePerspective(cfg, s);
    };

    Sprite_Character.prototype.lrUpdatePerspective = function(cfg, s) {
        // คืนค่าขนาดเดิมก่อน (ถ้ายังเป็นค่าที่เราตั้งไว้) แล้วคูณใหม่ — ไม่สะสม และไม่ทับการย่อขยายของปลั๊กอินอื่น
        let bx = this.scale.x, by = this.scale.y;
        if (this._lrPSet && bx === this._lrPSet[0] && by === this._lrPSet[1]) { bx = this._lrPBase[0]; by = this._lrPBase[1]; }
        if (!cfg) {
            if (this._lrPSet) { this.scale.set(bx, by); this._lrPSet = null; }
            applyBlur(this, 0, false);
            return;
        }
        const H = Graphics.height, hz = cfg.horizon * H;
        const t = Math.max(0, Math.min(1, (this.y - hz) / Math.max(1, H - hz)));
        const f = cfg.far + (cfg.near - cfg.far) * t;
        this._lrPBase = [bx, by];
        this.scale.set(bx * f, by * f);
        this._lrPSet = [this.scale.x, this.scale.y];
        const k = Math.max(0, Math.min(1, (hz - this.y) / Math.max(1, cfg.fade)));
        applyBlur(this, cfg.charBlur * s * k, false);
    };

    //-------------------------------------------------------------------------
    // commands
    //-------------------------------------------------------------------------
    PluginManager.registerCommand(PLUGIN, "Set", args => {
        const t = {};
        for (const k of KEYS) if (args[k] !== undefined && String(args[k]).trim() !== "") t[k] = Number(args[k]) || 0;
        $gameMap.lrDepthBlurTo(t, Number(args.duration) || 0);
    });
    PluginManager.registerCommand(PLUGIN, "Reset", args => {
        $gameMap.lrDepthBlurTo(noteValues(), Number(args.duration) || 0);
    });
})();
