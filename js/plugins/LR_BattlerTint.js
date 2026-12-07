/*:
 * @target MZ
 * @plugindesc v1.6 ศัตรูกระพริบสีแดงตอนใกล้ตาย สีม่วงโอปอลตอนติดพิษ + จุดเรืองแสงตาม State + ลอยแกว่ง + ซ่อนชิ้น DragonBones (รองรับ DragonBones)
 * @author LR
 * @orderAfter VisuMZ_2_DragonbonesUnion
 *
 * @param LowHpRate
 * @text HP ใกล้ตาย (%)
 * @type number
 * @default 25
 *
 * @param LowHpColor
 * @text สีใกล้ตาย
 * @default #ff2828
 *
 * @param PoisonStates
 * @text State พิษ (ID คั่นด้วย ,)
 * @default 4
 *
 * @param ApplyActors
 * @text ใช้กับตัวละครฝั่งเราด้วย (Side-view)
 * @type boolean
 * @default false
 *
 * @param DeathSE
 * @text เสียงตอนสลาย (ศัตรูตาม ID)
 * @desc ID=ไฟล์:เสียง:ระดับเสียง:ดีเลย์เฟรม|... คั่นศัตรูด้วย ;  ใช้เมื่อ Note ไม่มี <LR Death SE>  (v1.6 ปลวกทุกตัว + เสียง Break ตอนสลาย)
 * @default 23=Collapse4:80:60:0|Earth3:90:50:0|Earth4:85:55:14|Earth3:80:45:28|Darkness4:60:55:34;6=Collapse2:90:100:0|Break:95:85:6;7=Collapse1:90:100:0|Break:85:100:4;8=Collapse1:90:100:0|Break:85:100:4;9=Collapse1:90:100:0|Break:85:100:4;11=Collapse1:90:100:0|Break:85:100:4;26=Collapse1:90:100:0|Break:85:100:4;27=Collapse1:90:100:0|Break:85:100:4;44=Collapse1:90:100:0|Break:85:100:4;42=Collapse1:80:110:0|Break:95:120:0
 *
 * @param TargetOutline
 * @text กรอบขาวรอบศัตรูที่ถูกเลือกเป็นเป้า (v1.5)
 * @type boolean
 * @default true
 *
 * @param OutlineColor
 * @text สีกรอบเป้า
 * @default #bfefff
 *
 * @param OutlineWidth
 * @text ความหนากรอบ (px)
 * @type number
 * @default 3
 *
 * @help
 * v1.5 ตอนเลือกเป้าโจมตี ศัตรูตัวที่ถูกเลือก (หรือทุกตัว ถ้าเลือกทั้งหมด) มีขอบเรืองแสงรอบตัว + เส้นขอบในตัว
 *      แบบเกม FF (ฟ้าขาวนีออน) กระพริบเบา ๆ
 *      ใช้ได้ทั้ง DragonBones และภาพธรรมดา (ฟิลเตอร์เฉพาะตัวที่ถูกเลือก ไม่กินแรงตอนไม่ได้เลือก)
 *
 * - HP ต่ำกว่า LowHpRate%: ตัวกระพริบสีแดง
 * - ติด State พิษ: ตัวกระพริบสีม่วงอ่อนแบบโอปอล (ประกายชมพู-ม่วง-ฟ้าสลับ)
 * - ถ้าเป็นทั้งสองอย่าง จะสลับแดงกับม่วงทีละรอบ
 * - State อื่นใส่สีเองได้ด้วย Note ของ State:  <LR Tint: #33ff66>
 * - ใช้กับศัตรู DragonBones (VisuMZ_2_DragonbonesUnion) และศัตรูภาพธรรมดา
 *
 * v1.1 จุดเรืองแสง (เช่น ลูกโป่งทองของพญาปลวก):
 * - Note ของ State:  <LR Glow Spot: #ffd040>
 *   ระหว่างติด State นี้ จะมีแสงกลมกระพริบแบบ Additive ที่จุดของตัวนั้น
 * - Note ของ Enemy:  <LR Glow Spot: x, y, รัศมี>
 *   ตำแหน่งจุดเทียบกับเท้าของศัตรู (y ติดลบ = สูงขึ้น) ไม่ใส่ = เหนือหัว 0, -200, 40
 *
 * v1.2 (Note ของ Enemy):
 * - <LR Sway: 6, 120, 3>
 *   ลอยขึ้นลง 6 px รอบละ 120 เฟรม และเอียงซ้ายขวา 3 องศา (หมุนรอบเท้า/ปลายเชือก)
 *   ใช้กับศัตรูภาพธรรมดา เช่น ลูกโป่งทองคำ
 * - v1.3 <LR Sway: 8, 160, 0, 26>  ค่าที่ 4 = ลอยค้างสูงจากพื้น 26 px (ตัวลอยตลอด แล้วขึ้นลงอีก ±8)
 *   ใช้กับ DragonBones ได้ (เช่น พญาปลวก) ; LR_EnemyShadow อ่านความสูงไปย่อเงา (ยิ่งสูงเงายิ่งเล็ก)
 * - <LR DB Hide Slot: balloon, 14>
 *   ศัตรู DragonBones: ซ่อนชิ้น (slot) ชื่อ balloon ระหว่างติด State 14
 *   (ใส่ได้หลายบรรทัด)
 *
 * v1.4 เสียงตอนศัตรูสลาย (แทนเสียงสลายปกติ):
 * - Note ของ Enemy:  <LR Death SE: Earth3, 90, 50, 0>   ไฟล์, ระดับเสียง, pitch, ดีเลย์(เฟรม)
 *   ใส่หลายบรรทัด = เล่นต่อกันเป็นจังหวะ (เช่น ครืน ๆ ๆ)
 * - ไม่ใส่ Note ก็ตั้งในพารามิเตอร์ DeathSE ได้ (ค่าเริ่มต้น: วิญญาณอาฆาต ID 23)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BattlerTint");
    const LOW = Number(P.LowHpRate || 25) / 100;
    const hex = h => { const n = parseInt(String(h).replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
    const RED = hex(P.LowHpColor || "#ff2828");
    const POISON = String(P.PoisonStates || "4").split(",").map(Number).filter(Boolean);
    const ACTORS = P.ApplyActors === "true";
    const OPAL = [[235, 175, 255], [200, 160, 255], [170, 180, 255], [210, 165, 250]];

    const stateTint = battler => {
        for (const s of battler.states()) {
            if (!s) continue;
            if (s.meta && s.meta["LR Tint"]) return hex(String(s.meta["LR Tint"]).trim());
            if (POISON.includes(s.id)) return "opal";
        }
        return null;
    };
    const lerp = (a, b, t) => a + (b - a) * t;
    const opalColor = f => {
        const p = (f / 30) % OPAL.length, i = Math.floor(p), t = p - i;
        const a = OPAL[i], b = OPAL[(i + 1) % OPAL.length];
        return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
    };

    Sprite_Battler.prototype.lrTintTarget = function() {
        if (this._dragonbones) return this._dragonbones;
        if (this._mainSprite) return this._mainSprite;
        return this;
    };

    Sprite_Battler.prototype.lrUpdateTint = function() {
        const b = this._battler;
        let color = null, amp = 0, period = 40;
        if (b && b.isAlive() && (b.isEnemy() || ACTORS)) {
            const low = b.hpRate() <= LOW;
            const st = stateTint(b);
            this._lrTintFrame = (this._lrTintFrame || 0) + 1;
            const f = this._lrTintFrame;
            let use = null;
            if (low && st) use = Math.floor(f / 50) % 2 ? "low" : "state";
            else if (low) use = "low"; else if (st) use = "state";
            if (use === "low") { color = RED; amp = 0.5; period = 40; }
            if (use === "state") { color = st === "opal" ? opalColor(f) : st; amp = 0.55; period = 50; }
            if (color) amp *= 0.5 - 0.5 * Math.cos((f % period) / period * Math.PI * 2);
        }
        const tgt = this.lrTintTarget();
        if (!tgt) return;
        if (!color || amp <= 0.01) {
            if (this._lrTintFilter && tgt.filters) {
                tgt.filters = tgt.filters.filter(x => x !== this._lrTintFilter);
                if (!tgt.filters.length) tgt.filters = null;
            }
            return;
        }
        if (!this._lrTintFilter) this._lrTintFilter = new PIXI.filters.ColorMatrixFilter();
        const k = 1 - amp, c = color.map(v => (v / 255) * amp);
        this._lrTintFilter.matrix = [k, 0, 0, 0, c[0], 0, k, 0, 0, c[1], 0, 0, k, 0, c[2], 0, 0, 0, 1, 0];
        const fl = tgt.filters || [];
        if (!fl.includes(this._lrTintFilter)) tgt.filters = fl.concat([this._lrTintFilter]);
    };

    //-------------------------------------------------------------------------
    // v1.1 จุดเรืองแสง
    const glowCache = {};
    const glowBitmap = (r, col) => {
        const key = r + col;
        if (glowCache[key]) return glowCache[key];
        const size = r * 2, bmp = new Bitmap(size, size);
        const ctx = bmp.context, [cr, cg, cb] = hex(col);
        const g = ctx.createRadialGradient(r, r, 0, r, r, r);
        g.addColorStop(0, `rgba(255,255,235,0.95)`);
        g.addColorStop(0.25, `rgba(${cr},${cg},${cb},0.85)`);
        g.addColorStop(0.6, `rgba(${cr},${cg},${cb},0.35)`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
        bmp.baseTexture.update();
        return (glowCache[key] = bmp);
    };
    const glowState = battler => {
        for (const s of battler.states()) {
            if (s && s.meta && s.meta["LR Glow Spot"]) return String(s.meta["LR Glow Spot"]).trim();
        }
        return null;
    };
    const glowSpot = battler => {
        const obj = battler.isEnemy() ? battler.enemy() : battler.actor();
        const raw = obj && obj.meta && obj.meta["LR Glow Spot"];
        const v = String(raw || "0,-200,40").split(",").map(Number);
        return [v[0] || 0, v[1] || -200, v[2] || 40];
    };
    Sprite_Battler.prototype.lrUpdateGlow = function() {
        const b = this._battler;
        const col = b && b.isAlive() ? glowState(b) : null;
        if (!col) {
            if (this._lrGlow) this._lrGlow.visible = false;
            return;
        }
        const [ox, oy, r] = glowSpot(b);
        if (!this._lrGlow || this._lrGlowKey !== r + col) {
            if (this._lrGlow) this.removeChild(this._lrGlow);
            const sp = new Sprite(glowBitmap(Math.round(r * 1.6), col.startsWith("#") ? col : "#ffd040"));
            sp.anchor.set(0.5, 0.5);
            sp.blendMode = PIXI.BLEND_MODES.ADD;
            this._lrGlow = sp; this._lrGlowKey = r + col;
            this.addChild(sp);
        }
        const sp = this._lrGlow;
        sp.visible = true;
        // ถ้าตัวละครถูกกลับด้าน (scale.x ติดลบ) ให้กลับค่า x ด้วย จุดจะได้อยู่ที่เดิมบนจอ
        const sx = this.scale.x < 0 ? -1 : 1;
        sp.x = ox * sx; sp.y = oy;
        this._lrGlowFrame = (this._lrGlowFrame || 0) + 1;
        const t = 0.5 - 0.5 * Math.cos((this._lrGlowFrame % 60) / 60 * Math.PI * 2);
        sp.opacity = 120 + 135 * t;
        sp.scale.set((0.9 + 0.2 * t) * sx, 0.9 + 0.2 * t);
    };

    //-------------------------------------------------------------------------
    // v1.2 ลอยแกว่ง + ซ่อนชิ้น DragonBones
    const noteCache = new Map();
    const parseNote = obj => {
        if (!obj || !obj.note) return null;
        if (noteCache.has(obj)) return noteCache.get(obj);
        const out = { sway: null, hide: [] };
        let m = obj.note.match(/<LR Sway:\s*([-\d.]+)\s*(?:,\s*([\d.]+))?\s*(?:,\s*([-\d.]+))?\s*(?:,\s*([-\d.]+))?\s*>/i);
        if (m) out.sway = [Number(m[1]) || 0, Number(m[2]) || 120, Number(m[3]) || 0, Number(m[4]) || 0];
        const re = /<LR DB Hide Slot:\s*([^,>]+?)\s*,\s*(\d+)\s*>/gi;
        while ((m = re.exec(obj.note))) out.hide.push([m[1], Number(m[2])]);
        noteCache.set(obj, out);
        return out;
    };
    Sprite_Battler.prototype.lrUpdateSway = function() {
        const b = this._battler;
        const d = b && b.isEnemy() ? parseNote(b.enemy()) : null;
        if (!d || !d.sway) return;
        this._lrSwayFrame = (this._lrSwayFrame || 0) + 1;
        const [amp, period, ang, hover] = d.sway, t = (this._lrSwayFrame % period) / period * Math.PI * 2;
        const dy = -hover + Math.sin(t) * amp;   // ติดลบ = สูงขึ้น
        this.y += dy;
        if (ang) this.rotation = Math.sin(t * 0.5 + 1) * ang * Math.PI / 180;
        // v1.3 ให้ LR_EnemyShadow ใช้ย่อเงาตามความสูง
        this._lrSwayDy = dy; this._lrSwayAmp = amp; this._lrSwayHover = hover;
    };
    Sprite_Battler.prototype.lrUpdateHideSlots = function() {
        const b = this._battler, db = this._dragonbones;
        if (!b || !db || !db.armature || !b.isEnemy()) return;
        const d = parseNote(b.enemy());
        if (!d || !d.hide.length) return;
        for (const [name, st] of d.hide) {
            const slot = db.armature.getSlot(name);
            if (!slot) continue;
            // ตายตอนซ่อนอยู่ = ซ่อนต่อ (ตอนตาย State ถูกล้าง ชิ้นจะได้ไม่โผล่กลับมาระหว่างฉากสลาย)
            if (b.isStateAffected(st)) this._lrHid = true; else if (b.isAlive()) this._lrHid = false;
            const want = this._lrHid ? -1 : 0;
            if (slot.displayIndex !== want) slot.displayIndex = want;
        }
    };

    //---------------------------------------------------------------- v1.5 กรอบขาวรอบเป้า
    const OUTLINE = String(P.TargetOutline === undefined ? "true" : P.TargetOutline) !== "false";
    const OUT_W = Math.max(1, Number(P.OutlineWidth || 3));
    const OUT_C = hex(String(P.OutlineColor || "#bfefff")).map(v => v / 255);
    const OUT_FRAG = [
        "precision mediump float;",
        "varying vec2 vTextureCoord;",
        "uniform sampler2D uSampler;",
        "uniform highp vec4 inputSize;",
        "uniform highp vec4 inputClamp;",
        "uniform float uThick;",
        "uniform vec3 uColor;",
        "uniform float uAlpha;",
        "void main(void) {",
        "  vec4 c = texture2D(uSampler, vTextureCoord);",
        "  vec2 px = inputSize.zw * uThick;",
        "  float a = 0.0; float g = 0.0;",
        "  for (int i = 0; i < 16; i++) {",
        "    float ang = 6.2831853 * float(i) / 16.0;",
        "    vec2 d = vec2(cos(ang), sin(ang));",
        "    a = max(a, texture2D(uSampler, clamp(vTextureCoord + d * px, inputClamp.xy, inputClamp.zw)).a);",
        "    g = max(g, texture2D(uSampler, clamp(vTextureCoord + d * px * 2.2, inputClamp.xy, inputClamp.zw)).a);",
        "  }",
        "  float o = clamp(a - c.a, 0.0, 1.0) * uAlpha;",
        "  float og = clamp(g - max(a, c.a), 0.0, 1.0) * uAlpha * 0.45;",
        "  vec2 p1 = inputSize.zw * 1.5;",
        "  vec4 cr = texture2D(uSampler, clamp(vTextureCoord + vec2(p1.x, 0.0), inputClamp.xy, inputClamp.zw));",
        "  vec4 cl = texture2D(uSampler, clamp(vTextureCoord - vec2(p1.x, 0.0), inputClamp.xy, inputClamp.zw));",
        "  vec4 cu = texture2D(uSampler, clamp(vTextureCoord - vec2(0.0, p1.y), inputClamp.xy, inputClamp.zw));",
        "  vec4 cd = texture2D(uSampler, clamp(vTextureCoord + vec2(0.0, p1.y), inputClamp.xy, inputClamp.zw));",
        "  vec3 W = vec3(0.299, 0.587, 0.114);",
        "  float e = length(vec2(dot(cr.rgb, W) - dot(cl.rgb, W), dot(cd.rgb, W) - dot(cu.rgb, W)));",
        "  float ie = smoothstep(0.18, 0.40, e) * c.a * uAlpha;",
        "  vec3 dark = c.rgb * (1.0 - 0.38 * uAlpha);",
        "  vec4 base = vec4(mix(dark, uColor * c.a, ie * 0.85), c.a);",
        "  float k = o + og;",
        "  gl_FragColor = base + vec4(uColor * k, k) + vec4(uColor * ie * 0.35, 0.0);",
        "}"].join("\n");
    let outFilter = null;
    const outlineFilter = () => {
        if (outFilter) return outFilter;
        outFilter = new PIXI.Filter(null, OUT_FRAG, { uThick: OUT_W, uColor: new Float32Array(OUT_C), uAlpha: 1 });
        outFilter.padding = Math.ceil(OUT_W * 2.2) + 2;
        return outFilter;
    };
    Sprite_Battler.prototype.lrUpdateOutline = function() {
        if (!OUTLINE) return;
        const b = this._battler;
        const want = !!(b && b.isEnemy && b.isEnemy() && b.isAlive() && b.isSelected && b.isSelected() && this.visible && this.opacity > 0);
        const tgt = this.lrTintTarget();
        if (!tgt) return;
        const f = outFilter;
        const has = !!(f && tgt.filters && tgt.filters.includes(f));
        if (want) {
            const flt = outlineFilter();
            flt.uniforms.uAlpha = 0.72 + 0.28 * Math.sin(Graphics.frameCount / 9);
            if (!has) tgt.filters = (tgt.filters || []).concat([flt]);
        } else if (has) {
            tgt.filters = tgt.filters.filter(x => x !== f);
            if (!tgt.filters.length) tgt.filters = null;
        }
    };

    // เลือกเป้าแล้ว: ปิดการกระพริบขาวทั้งตัวของ MZ (ใช้ขอบเรืองแสงแทน)
    const _selFx = Sprite_Battler.prototype.updateSelectionEffect;
    Sprite_Battler.prototype.updateSelectionEffect = function() {
        const b = this._battler;
        if (OUTLINE && b && b.isEnemy && b.isEnemy() && b.isSelected()) {
            if (!this._lrSelQuiet) {
                this._lrSelQuiet = true;
                const t = this.mainSprite ? this.mainSprite() : this;
                if (t && t.setBlendColor) t.setBlendColor([0, 0, 0, 0]);
            }
            this._selectionEffectCount = 0;
            return;
        }
        this._lrSelQuiet = false;
        if (_selFx) _selFx.call(this);
    };

    const _update = Sprite_Battler.prototype.update;
    Sprite_Battler.prototype.update = function() {
        _update.call(this);
        this.lrUpdateTint();
        this.lrUpdateOutline();
        this.lrUpdateGlow();
        this.lrUpdateSway();
        this.lrUpdateHideSlots();
    };
    //---------------------------------------------------------------- v1.4 เสียงตอนสลาย
    const deathTable = (() => {
        const raw = P.DeathSE !== undefined ? String(P.DeathSE)
            : "23=Collapse4:80:60:0|Earth3:90:50:0|Earth4:85:55:14|Earth3:80:45:28|Darkness4:60:55:34;6=Collapse2:90:100:0|Break:95:85:6;7=Collapse1:90:100:0|Break:85:100:4;8=Collapse1:90:100:0|Break:85:100:4;9=Collapse1:90:100:0|Break:85:100:4;11=Collapse1:90:100:0|Break:85:100:4;26=Collapse1:90:100:0|Break:85:100:4;27=Collapse1:90:100:0|Break:85:100:4;44=Collapse1:90:100:0|Break:85:100:4;42=Collapse1:80:110:0|Break:95:120:0";
        const t = {};
        for (const ent of raw.split(";")) {
            const [id, list] = ent.split("=").map(x => (x || "").trim());
            if (!id || !list) continue;
            t[+id] = list.split("|").map(l => {
                const [name, v, p, d] = l.split(":").map(x => x.trim());
                return { name, volume: +v || 90, pitch: +p || 100, pan: 0, delay: +d || 0 };
            }).filter(o => o.name);
        }
        return t;
    })();
    const deathCache = {};
    const deathSEs = enemy => {
        if (!enemy) return null;
        if (deathCache[enemy.id] !== undefined) return deathCache[enemy.id];
        const re = /<LR Death SE:\s*([^,>]+?)\s*(?:,\s*(\d+)\s*)?(?:,\s*(\d+)\s*)?(?:,\s*(\d+)\s*)?>/gi;
        const out = []; let m;
        while ((m = re.exec(enemy.note || ""))) out.push({ name: m[1].trim(), volume: m[2] ? +m[2] : 90, pitch: m[3] ? +m[3] : 100, pan: 0, delay: m[4] ? +m[4] : 0 });
        return (deathCache[enemy.id] = out.length ? out : (deathTable[enemy.id] || null));
    };
    const seQueue = [];
    const _pc = Game_Enemy.prototype.performCollapse;
    Game_Enemy.prototype.performCollapse = function() {
        const list = deathSEs(this.enemy());
        if (!list) return _pc.call(this);
        const keep = [SoundManager.playEnemyCollapse, SoundManager.playBossCollapse1, SoundManager.playBossCollapse2];
        SoundManager.playEnemyCollapse = SoundManager.playBossCollapse1 = SoundManager.playBossCollapse2 = function() {};
        try { _pc.call(this); }
        finally { [SoundManager.playEnemyCollapse, SoundManager.playBossCollapse1, SoundManager.playBossCollapse2] = keep; }
        for (const se of list) seQueue.push({ se, wait: se.delay });
    };
    // เล่นตามจังหวะ (ทำงานทุกฉาก เผื่อชนะแล้วฉากต่อสู้ปิดก่อนเสียงจบ)
    const _sbu = Scene_Base.prototype.update;
    Scene_Base.prototype.update = function() {
        _sbu.call(this);
        for (let i = seQueue.length - 1; i >= 0; i--) {
            const q = seQueue[i];
            if (q.wait-- > 0) continue;
            seQueue.splice(i, 1);
            AudioManager.playSe({ name: q.se.name, volume: q.se.volume, pitch: q.se.pitch, pan: 0 });
        }
    };
})();
