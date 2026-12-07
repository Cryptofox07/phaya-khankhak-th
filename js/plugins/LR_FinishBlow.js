//=============================================================================
// LR_FinishBlow.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.2] ปิดฉากศึก — ตีศัตรูตัวสุดท้ายแล้วภาพช้าลง เบลอเป็นรัศมี มีเส้นความเร็ว เห็นเอฟเฟกต์ช้า ๆ
 * @author LightRukGame
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_BattleSystemATB
 * @orderAfter VisuMZ_3_ActSeqCamera
 * @orderAfter LR_VisuFixes
 * @orderAfter LR_ChibiStrike
 *
 * @help
 * เมื่อฝ่ายเราโจมตีจนศัตรู "ตัวสุดท้าย" ของศึกตาย ปลั๊กอินจะ
 *   1) หยุดภาพชั่วครู่ (hit-stop) + แสงวาบ
 *   2) เล่นช้า (สโลว์) ทั้งฉาก: เอฟเฟกต์ Effekseer และศัตรู DragonBones ช้าลงแบบเนียน
 *   3) เบลอเป็นรัศมีรอบจุดที่ตี + เส้นความเร็ว + ขอบจอมืด + ซูมเข้าหาศัตรูเล็กน้อย
 *      (โหมดลื่นของ LR_WebLite = ไม่เบลอ เพื่อความลื่นบนเว็บ/มือถือ ; ตั้ง BlurInLite ได้)
 *   4) ค่อย ๆ กลับความเร็วปกติ แล้วเข้าฉากชนะตามเดิม
 * หน้าต่าง/แถบ HP ไม่เบลอ (อยู่คนละชั้น)
 *
 * ไม่เปลี่ยนผลการต่อสู้ใด ๆ — เริ่มทำงาน "หลัง" เกมคำนวณดาเมจที่ทำให้ตัวสุดท้ายตายแล้วเท่านั้น
 * สกิลที่ไม่ใช่ LR_ChibiStrike (ดาเมจลงหลังแอนิเมชันจบ) จะเล่นแอนิเมชันของสกิลซ้ำอีกรอบแบบช้า
 * เพื่อให้เห็นเอฟเฟกต์ตอนปิดฉาก (ปิดได้ที่พารามิเตอร์ Replay)
 *
 * สคริปต์:  LR_FinishBlow.test()   ทดลองเล่นกับศัตรูตัวแรกที่ยังอยู่ (ไม่ทำดาเมจ)
 *           LR_FinishBlow.isActive()
 *
 * @param Enable
 * @text เปิดใช้
 * @type boolean
 * @default true
 *
 * @param OffSwitch
 * @text สวิตช์ปิดชั่วคราว
 * @type switch
 * @desc สวิตช์นี้ ON = ไม่เล่นเอฟเฟกต์ (0 = ไม่ใช้)
 * @default 0
 *
 * @param BossOnly
 * @text เฉพาะศึกบอส
 * @type boolean
 * @desc true = เล่นเฉพาะศึกที่ศัตรูตัวสุดท้ายมี Note <Finish Blow> หรือ <Boss Pitch ...>
 * @default false
 *
 * @param Rate
 * @text ความเร็วตอนสโลว์
 * @type number
 * @decimals 2
 * @min 0.05
 * @max 1
 * @desc 0.25 = ช้าลง 4 เท่า
 * @default 0.25
 *
 * @param StopFrames
 * @text เฟรมหยุดภาพตอนเริ่ม
 * @type number
 * @min 0
 * @max 30
 * @default 5
 *
 * @param HoldFrames
 * @text เฟรมที่สโลว์ (เวลาจริง 60 = 1 วินาที)
 * @type number
 * @min 10
 * @max 240
 * @default 62
 *
 * @param EaseFrames
 * @text เฟรมคืนความเร็วปกติ
 * @type number
 * @min 4
 * @max 120
 * @default 26
 *
 * @param Blur
 * @text ความแรงเบลอรัศมี
 * @type number
 * @decimals 2
 * @min 0
 * @max 0.6
 * @default 0.2
 *
 * @param InnerRadius
 * @text รัศมีที่ยังคม (พิกเซล)
 * @type number
 * @min 0
 * @max 600
 * @default 110
 *
 * @param Zoom
 * @text ซูมเข้าหาศัตรู
 * @type number
 * @decimals 2
 * @min 1
 * @max 1.6
 * @default 1.12
 *
 * @param Flash
 * @text แสงวาบเต็มจอ (0–1 ; 0 = ปิด)
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @desc v1.0.1 ค่าเริ่มต้น 0 — แสงขาวเต็มจอทับกับแสงวาบของท่าเดิมแล้วจอขาวเกินไป
 * @default 0
 *
 * @param Glow
 * @text แสงวาบเฉพาะจุดที่ตี (0–1 ; 0 = ปิด)
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @desc วงแสงนุ่ม ๆ รอบตัวศัตรูตอนเริ่ม ไม่ทำให้ทั้งจอขาว
 * @default 0.4
 *
 * @param Lines
 * @text เส้นความเร็ว (0–1 ; 0 = ปิด)
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.6
 *
 * @param LineColor
 * @text สีเส้นความเร็ว
 * @default #fff1dc
 *
 * @param Vignette
 * @text ขอบจอมืด (0–1)
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.5
 *
 * @param Replay
 * @text เล่นแอนิเมชันสกิลซ้ำแบบช้า
 * @type boolean
 * @desc ใช้กับสกิลที่ดาเมจลงหลังแอนิเมชันจบ (ไม่ใช่ LR_ChibiStrike)
 * @default true
 *
 * @param ReplayDefault
 * @text แอนิเมชันสำรองตอนเล่นซ้ำ
 * @type animation
 * @desc ใช้เมื่อหาแอนิเมชันของสกิลไม่ได้ (0 = ไม่เล่น)
 * @default 0
 *
 * @param PopupAlpha
 * @text ความทึบตัวเลข/ป้ายดาเมจตอนสโลว์ (0–1)
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @desc ตัวเลขดาเมจ "คริติคอล!" "จุดอ่อน!" จะค้างนานตอนภาพช้าและบังเอฟเฟกต์ → ทำให้จางลงชั่วคราว (1 = ไม่จาง)
 * @default 0.25
 *
 * @param SePitch
 * @text เสียงเอฟเฟกต์ตอนสโลว์ (% ของ pitch เดิม)
 * @type number
 * @min 50
 * @max 100
 * @desc 70 = เสียงทุ้มลงตอนภาพช้า ; 100 = ไม่เปลี่ยน
 * @default 70
 *
 * @param BlurInLite
 * @text เบลอแม้อยู่ในโหมดลื่น
 * @type boolean
 * @desc false = ถ้า LR_WebLite เปิดโหมดลื่น (เว็บ/มือถือ) จะไม่เบลอ เหลือสโลว์ + เส้น + ซูม
 * @default false
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_FinishBlow");
    const num = (k, d) => (P[k] === undefined || P[k] === "" || isNaN(Number(P[k])) ? d : Number(P[k]));
    const bool = (k, d) => (P[k] === undefined || P[k] === "" ? d : String(P[k]) === "true");
    const C = {
        enable: bool("Enable", true), offSwitch: num("OffSwitch", 0), bossOnly: bool("BossOnly", false),
        rate: Math.min(1, Math.max(0.05, num("Rate", 0.25))), stop: num("StopFrames", 5), hold: num("HoldFrames", 62), ease: Math.max(4, num("EaseFrames", 26)),
        blur: num("Blur", 0.2), inner: num("InnerRadius", 110), zoom: Math.max(1, num("Zoom", 1.12)), flash: num("Flash", 0), glow: num("Glow", 0.4),
        lines: num("Lines", 0.6), lineColor: String(P.LineColor || "#fff1dc"), vignette: num("Vignette", 0.5),
        popAlpha: Math.min(1, Math.max(0, num("PopupAlpha", 0.25))), replay: bool("Replay", true), replayDefault: num("ReplayDefault", 0), sePitch: Math.min(100, Math.max(50, num("SePitch", 70))), blurInLite: bool("BlurInLite", false)
    };
    const smooth = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    const F = { active: false, t: 0, rate: 1, acc: 0, cx: 0, cy: 0, z: 1, layer: null, filter: null, ss: null, dbPrev: null, C };
    window.LR_FinishBlow = F;
    F.isActive = () => F.active;

    //-------------------------------------------------------------------------
    // ภาพซ้อน: เส้นความเร็ว / ขอบมืด / แสงวาบ (สร้างครั้งเดียว ใช้ซ้ำ)
    //-------------------------------------------------------------------------
    const LSIZE = 1024;
    let lineBitmaps = null, vigBitmap = null, whiteBitmap = null, glowBitmap = null;
    const makeLines = seed => {
        const b = new Bitmap(LSIZE, LSIZE), ctx = b.context, c = LSIZE / 2;
        let s = seed; const rnd = () => { s = (s * 16807) % 2147483647; return (s & 0xffffff) / 0x1000000; };
        ctx.save(); ctx.translate(c, c); ctx.fillStyle = C.lineColor;
        for (let i = 0; i < 110; i++) {
            const a = rnd() * Math.PI * 2, r0 = c * (0.16 + rnd() * 0.3), r1 = Math.min(c, r0 + c * (0.2 + rnd() * 0.55)), w = 1.2 + rnd() * rnd() * 7;
            ctx.save(); ctx.rotate(a); ctx.globalAlpha = 0.25 + rnd() * 0.75;
            const g = ctx.createLinearGradient(r0, 0, r1, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.35, C.lineColor); g.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(r0, 0); ctx.lineTo(r1, -w); ctx.lineTo(r1 + 6, 0); ctx.lineTo(r1, w); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        ctx.restore(); b.baseTexture.update(); return b;
    };
    const makeVignette = () => {
        const b = new Bitmap(256, 256), ctx = b.context, g = ctx.createRadialGradient(128, 128, 40, 128, 128, 182);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(6,3,10,0.35)"); g.addColorStop(1, "rgba(4,2,8,0.95)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256); b.baseTexture.update(); return b;
    };
    const ensureBitmaps = () => {
        if (!lineBitmaps) lineBitmaps = [makeLines(12345), makeLines(777), makeLines(4242)];
        if (!vigBitmap) vigBitmap = makeVignette();
        if (!whiteBitmap) { whiteBitmap = new Bitmap(8, 8); whiteBitmap.fillAll("#ffffff"); }
        if (!glowBitmap) {
            glowBitmap = new Bitmap(256, 256); const ctx = glowBitmap.context, g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
            g.addColorStop(0, "rgba(255,250,235,1)"); g.addColorStop(0.3, "rgba(255,240,210,0.55)"); g.addColorStop(1, "rgba(255,230,190,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256); glowBitmap.baseTexture.update();
        }
    };
    const buildLayer = scene => {
        ensureBitmaps();
        const L = new Sprite(); const W = Graphics.width, H = Graphics.height;
        L._vig = new Sprite(vigBitmap); L._vig.anchor.set(0.5); L._vig.x = W / 2; L._vig.y = H / 2; L._vig.scale.set(W / 256 * 1.05, H / 256 * 1.05); L._vig.alpha = 0;
        L._lines = new Sprite(lineBitmaps[0]); L._lines.anchor.set(0.5); L._lines.blendMode = PIXI.BLEND_MODES.ADD; L._lines.alpha = 0;
        L._flash = new Sprite(whiteBitmap); L._flash.scale.set(W / 8, H / 8); L._flash.blendMode = PIXI.BLEND_MODES.ADD; L._flash.alpha = 0;
        L._glow = new Sprite(glowBitmap); L._glow.anchor.set(0.5); L._glow.blendMode = PIXI.BLEND_MODES.ADD; L._glow.alpha = 0;
        L.addChild(L._vig, L._lines, L._glow, L._flash);
        const idx = scene._spriteset && scene._spriteset.parent === scene ? scene.getChildIndex(scene._spriteset) + 1 : scene.children.length;
        scene.addChildAt(L, Math.min(idx, scene.children.length)); return L;
    };

    //-------------------------------------------------------------------------
    // v1.0.2 ฟิลเตอร์เบลอรัศมีของปลั๊กอินเอง (ไม่ใช้ PIXI.filters.ZoomBlurFilter:
    //   ตัวนั้นเป็นฟิลเตอร์แบบ legacy พอใส่บน Spriteset_Battle แล้วภาพทั้งฉากดำ และ LR_WebLite ปิดทั้งคลาสตอนโหมดลื่น)
    //-------------------------------------------------------------------------
    const BLUR_FRAG = [
        "varying vec2 vTextureCoord;",
        "uniform sampler2D uSampler;",
        "uniform highp vec4 inputSize;",      // ต้อง highp ให้ตรงกับ vertex shader มาตรฐานของ PIXI (ไม่งั้นลิงก์โปรแกรมไม่ผ่าน)
        "uniform highp vec4 outputFrame;",
        "uniform vec4 inputClamp;",
        "uniform vec2 uCenter;",
        "uniform float uStrength;",
        "uniform float uInner;",
        "void main(void) {",
        "    vec2 px = vTextureCoord * inputSize.xy + outputFrame.xy;",
        "    vec2 d = uCenter - px;",
        "    float k = smoothstep(uInner, uInner * 2.2 + 1.0, length(d)) * uStrength;",
        "    float jit = fract(sin(dot(vTextureCoord, vec2(12.9898, 78.233))) * 43758.5453);",   // สุ่มระยะเล็กน้อยต่อพิกเซล กันลายเป็นขั้น
        "    vec4 c = vec4(0.0);",
        "    float tot = 0.0;",
        "    for (int i = 0; i < 18; i++) {",
        "        float t = (float(i) + jit) / 18.0;",
        "        float w = 4.0 * (t - t * t) + 0.15;",
        "        c += texture2D(uSampler, clamp(vTextureCoord + d * inputSize.zw * (k * t), inputClamp.xy, inputClamp.zw)) * w;",
        "        tot += w;",
        "    }",
        "    gl_FragColor = c / tot;",
        "}"
    ].join("\n");
    const liteOn = () => { try { return !!(window.LR_WebLite && LR_WebLite.isOn && LR_WebLite.isOn()); } catch (e) { return false; } };
    const makeBlur = (cx, cy) => {
        if (!(C.blur > 0) || (liteOn() && !C.blurInLite)) return null;
        try {
            const f = new PIXI.Filter(null, BLUR_FRAG, { uCenter: new Float32Array([cx, cy]), uStrength: 0, uInner: C.inner });
            Object.defineProperty(f, "strength", { get() { return this.uniforms.uStrength; }, set(v) { this.uniforms.uStrength = v; } });
            return f;
        } catch (e) { console.warn("LR_FinishBlow blur: " + e); return null; }
    };

    //-------------------------------------------------------------------------
    // เริ่ม / จบ
    //-------------------------------------------------------------------------
    const targetPoint = (scene, target) => {
        let x = Graphics.width / 2, y = Graphics.height * 0.45;
        try {
            const ss = scene._spriteset, sp = ss && ss._enemySprites ? ss._enemySprites.find(s => s && s._battler === target) : null;
            if (sp) {
                const src = sp._dragonbones || (sp.mainSprite ? sp.mainSprite() : sp), b = src.getBounds ? src.getBounds() : null;
                if (b && b.width > 4 && b.height > 4 && b.width < Graphics.width * 1.5) { x = b.x + b.width / 2; y = b.y + b.height * 0.48; }
                else { const g = sp.getGlobalPosition(); x = g.x; y = g.y - 70; }
            }
        } catch (e) { /* ใช้ค่ากลางจอ */ }
        return [Math.min(Graphics.width - 40, Math.max(40, x)), Math.min(Graphics.height - 40, Math.max(40, y))];
    };
    const dbClock = () => { try { const f = window.dragonBones && dragonBones.PixiFactory && dragonBones.PixiFactory.factory; return f && f.clock ? f.clock : null; } catch (e) { return null; } };
    const replayAnimId = (action, subject) => {
        try {
            const item = action.item(); if (!item) return C.replayDefault;
            const m = /<Chibi Strike Hit Anim:\s*(\d+)\s*>/i.exec(item.note || ""); if (m && $dataAnimations[Number(m[1])]) return Number(m[1]);
            let id = item.animationId;
            if (id < 0) id = subject && subject.attackAnimationId1 ? subject.attackAnimationId1() : 0;
            return id > 0 && $dataAnimations[id] ? id : C.replayDefault;
        } catch (e) { return C.replayDefault; }
    };
    F.enabled = target => {
        if (!C.enable || F.active || !$gameParty.inBattle() || !(SceneManager._scene instanceof Scene_Battle)) return false;
        if (C.offSwitch > 0 && $gameSwitches.value(C.offSwitch)) return false;
        if (C.bossOnly) { const n = target && target.enemy ? (target.enemy().note || "") : ""; if (!/<Finish Blow>|<Boss Pitch/i.test(n)) return false; }
        return true;
    };
    F.start = (target, action, subject) => {
        const scene = SceneManager._scene; if (!(scene instanceof Scene_Battle) || !scene._spriteset) return false;
        F.stop(true);
        const [cx, cy] = targetPoint(scene, target);
        F.active = true; F.t = 0; F.acc = 0; F.rate = C.stop > 0 ? 0 : C.rate; F.cx = cx; F.cy = cy; F.z = 1; F.ss = scene._spriteset; F.total = C.stop + C.hold + C.ease;
        F.layer = buildLayer(scene); F.layer._lines.x = cx; F.layer._lines.y = cy; F.layer._glow.x = cx; F.layer._glow.y = cy;
        F.filter = makeBlur(cx, cy);
        if (F.filter) F.ss.filters = (F.ss.filters || []).concat([F.filter]);
        const ck = dbClock(); if (ck) { F.dbPrev = ck.timeScale; ck.timeScale = (F.dbPrev || 1) * F.rate; }
        if (C.replay && action && !action._lrCSInner) { const id = replayAnimId(action, subject); if (id > 0) { try { $gameTemp.requestAnimation([target], id, false); } catch (e) { /* ข้าม */ } } }
        F.apply(); return true;
    };
    F.stop = silent => {
        if (!F.active && !F.layer && !F.filter) return;
        const ss = F.ss;
        if (ss) {
            if (F.filter && ss.filters) ss.filters = ss.filters.filter(f => f !== F.filter);
            if (ss._lrFZ) { const b = ss._lrFBase; ss.scale.x = b[0]; ss.scale.y = b[1]; ss.x = b[2]; ss.y = b[3]; ss._lrFZ = false; }
            if (C.popAlpha < 1) popups(ss).forEach(o => { o.alpha = 1; });
        }
        if (F.layer) { if (F.layer.parent) F.layer.parent.removeChild(F.layer); F.layer.destroy({ children: true }); }
        const ck = dbClock(); if (ck && F.dbPrev !== null) ck.timeScale = F.dbPrev;
        F.active = false; F.layer = null; F.filter = null; F.ss = null; F.dbPrev = null; F.rate = 1; F.z = 1; F.acc = 0;
    };
    // ค่าของเฟรมนี้ (เวลาจริง)
    F.apply = () => {
        const t = F.t, a = C.stop, b = a + C.hold, c = b + C.ease;
        F.rate = t < a ? 0 : t < b ? C.rate : C.rate + (1 - C.rate) * smooth((t - b) / C.ease);
        const k = smooth(t / 5) * (1 - smooth((t - b) / C.ease));                      // ความเข้มของภาพ
        const kz = smooth(t / 22) * (1 - smooth((t - b) / C.ease));                    // ซูม
        F.z = 1 + (C.zoom - 1) * kz;
        if (F.filter) F.filter.strength = C.blur * k * (1 + 0.7 * Math.max(0, 1 - t / 10));
        const L = F.layer;
        if (L) {
            L._flash.alpha = C.flash * Math.max(0, 1 - t / 11);
            const gk = Math.max(0, 1 - t / 12); L._glow.alpha = C.glow * gk; L._glow.scale.set(1.6 + 1.4 * (1 - gk));
            L._vig.alpha = C.vignette * k;
            if (C.lines > 0) {
                const li = L._lines; if (t % 3 === 0) { li.bitmap = lineBitmaps[(t / 3) % 3 | 0]; li.rotation = ((t * 0.37) % 1) * Math.PI * 2; }
                const s = Math.hypot(Graphics.width, Graphics.height) / (LSIZE / 2) * (1.02 + 0.22 * (t / c)); li.scale.set(s, s);
                li.alpha = C.lines * k * smooth(t / 12) * (0.75 + 0.25 * Math.sin(t * 1.7));   // v1.0.1 เส้นค่อย ๆ ขึ้น ไม่ซ้อนกับแสงวาบตอนเริ่ม
            }
        }
        const ck = dbClock(); if (ck && F.dbPrev !== null) ck.timeScale = (F.dbPrev || 1) * F.rate;
        const ss = F.ss; if (ss && ss._lrFZ) F.zoomSprite(ss);
        if (ss && C.popAlpha < 1) popups(ss).forEach(o => { o.alpha = 1 - (1 - C.popAlpha) * k; });
    };
    const popups = ss => [ss._damageContainer, ss._weaknessPopupsContainer].filter(o => o && o.transform);
    F.zoomSprite = ss => { const b = ss._lrFBase, z = F.z; ss.scale.x = b[0] * z; ss.scale.y = b[1] * z; ss.x = F.cx - (F.cx - b[2]) * z; ss.y = F.cy - (F.cy - b[3]) * z; };
    F.tick = () => {
        if (!F.active) return;
        if (!(SceneManager._scene instanceof Scene_Battle) || SceneManager._scene._spriteset !== F.ss) { F.stop(true); return; }
        F.t++; if (F.t >= F.total) { F.stop(); return; }
        F.apply();
    };
    F.test = () => { const e = $gameTroop.aliveMembers()[0] || $gameTroop.members()[0]; return e ? F.start(e, null, null) : false; };

    //-------------------------------------------------------------------------
    // เวลา: เดินฉากตามอัตรา rate ; Effekseer เดินทีละเศษเฟรม (เนียน)
    //-------------------------------------------------------------------------
    const _updateEffekseer = SceneManager.updateEffekseer;
    SceneManager.updateEffekseer = function() {
        if (!F.active) return _updateEffekseer.call(this);
        F.tick();
        if (!F.active) return _updateEffekseer.call(this);
        if (Graphics.effekseer && this.isGameActive() && F.rate > 0) Graphics.effekseer.update(F.rate);
    };
    const _updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function() {
        if (F.active && this._scene instanceof Scene_Battle && this._scene.isStarted()) {
            F.acc += F.rate;
            if (F.acc < 1) { if ($gameScreen && $gameScreen._flashDuration > 0) $gameScreen.updateFlash(); return; }   // v1.0.1 แสงวาบจอของท่าเดิมจางตามเวลาจริง
            F.acc -= 1;
        }
        _updateScene.call(this);
    };
    // ซูม: คืนค่าก่อนให้ของเดิมคำนวณ แล้วค่อยใส่ซูมทับ (ไม่สะสม ไม่ว่าของเดิมจะตั้งค่าใหม่ทุกเฟรมหรือไม่)
    const _ssUpdate = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        if (this._lrFZ) { const b = this._lrFBase; this.scale.x = b[0]; this.scale.y = b[1]; this.x = b[2]; this.y = b[3]; this._lrFZ = false; }
        _ssUpdate.call(this);
        if (F.active && F.ss === this && C.zoom > 1) { this._lrFBase = [this.scale.x, this.scale.y, this.x, this.y]; this._lrFZ = true; F.zoomSprite(this); }
    };
    // เสียงเอฟเฟกต์ทุ้มลงตอนสโลว์
    const _playSe = AudioManager.playSe;
    AudioManager.playSe = function(se) {
        if (F.active && F.rate < 0.999 && C.sePitch < 100 && se && se.name) se = Object.assign({}, se, { pitch: Math.max(50, Math.round((se.pitch || 100) * C.sePitch / 100)) });
        return _playSe.call(this, se);
    };
    const _terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() { F.stop(true); _terminate.call(this); };

    //-------------------------------------------------------------------------
    // จุดเริ่ม (ไม่แตะการคำนวณดาเมจ) — เล่นได้ศึกละครั้ง
    //   ก) สกิล LR_ChibiStrike : ฮิตสุดท้ายของท่า ตอนที่ศัตรูทุกตัว HP หมดแล้ว (เห็นเอฟเฟกต์ฟันจริงแบบช้า)
    //   ข) สกิลทั่วไป          : ตอนดาเมจที่ทำให้ตัวสุดท้าย HP หมดลง (+ เล่นแอนิเมชันสกิลซ้ำ)
    //   ค) กรณีอื่น            : ตอนศัตรูตัวสุดท้ายเริ่มล้ม
    // หมายเหตุ: VisuMZ ทำให้เป้าหมาย "ยังไม่ตาย" จนจบท่า (Immortal) จึงดูที่ HP = 0 ไม่ใช่สถานะตาย
    //-------------------------------------------------------------------------
    const allDown = () => $gameTroop.members().every(e => !e.isAppeared() || e.hp <= 0 || e.isDead());
    const tryStart = (target, action, subject, replay) => {
        try {
            if (F.done || !target || !target.isEnemy || !target.isEnemy()) return false;
            if (subject && !(subject.isActor && subject.isActor())) return false;
            if (!allDown() || !F.enabled(target)) return false;
            const act = replay ? action : null;
            if (F.start(target, act, subject)) { F.done = true; return true; }
        } catch (e) { console.warn("LR_FinishBlow: " + e); F.stop(true); }
        return false;
    };
    const _setup = BattleManager.setup;
    BattleManager.setup = function() { F.done = false; F.stop(true); return _setup.apply(this, arguments); };

    const _apply = Game_Action.prototype.apply;
    Game_Action.prototype.apply = function(target) {
        const watch = !F.done && !this._lrCSInner && !!target && target.isEnemy && target.isEnemy() && target.hp > 0;
        _apply.call(this, target);
        if (watch && target.hp <= 0) tryStart(target, this, this.subject(), true);
    };
    // ก) LR_ChibiStrike: หลังดาเมจของฮิตสุดท้ายในท่า (ไม่มีฮิตค้างในคิว)
    if (Spriteset_Battle.prototype.lrCSDeal) {
        const _deal = Spriteset_Battle.prototype.lrCSDeal;
        Spriteset_Battle.prototype.lrCSDeal = function(st, k) {
            _deal.call(this, st, k);
            if (!F.done && st && st.act && st.target && !(st.queue > 0)) tryStart(st.target, st.act, st.act.subject(), false);
        };
    }
    // ค) ตัวสุดท้ายเริ่มล้มโดยที่ยังไม่ได้เล่น (เช่น ดาเมจจากเส้นทางอื่น)
    const _collapse = Game_Enemy.prototype.performCollapse;
    Game_Enemy.prototype.performCollapse = function() {
        if (!F.done && $gameParty.inBattle()) { const a = BattleManager._action, su = BattleManager._subject, sc = SceneManager._scene; if (su && su.isActor && su.isActor()) tryStart(this, a, su, !(a && a._lrCSInner) && !(sc && sc._spriteset && sc._spriteset._lrCS)); }
        _collapse.call(this);
    };
})();
