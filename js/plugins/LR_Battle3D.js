//=============================================================================
// LR_Battle3D.js  v1.0  (LightRukGame — มหากาพย์พญาคันคาก)
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.9] ฉากเปิดศึก 3D (บอสเต็ม/ทั่วไปสั้น) + ท่าชนะ 3D ตัดสลับมุมกล้อง (เพลงขึ้นก่อน แล้วเสียงพูด แล้วสรุปผลทับ)
 * @author LightRukGame
 *
 * @param ActorSheets
 * @text ภาพของ Actor
 * @desc actorId:ชื่อ คั่นด้วยจุลภาค → ใช้ img/pictures/B3D_Ready_<ชื่อ>.png และ B3D_Win_<ชื่อ>.png
 * @default 1:KK,11:KK,3:Kampang,4:Boonma
 *
 * @param BossPattern
 * @text แท็กบอส (RegExp)
 * @desc ศัตรูที่ Note ตรงแบบนี้ = ศึกบอส → เล่นฉากเปิด 3D
 * @default <Boss Pitch|<Finish Blow>
 *
 * @param DisableSwitch
 * @text สวิตช์ปิด
 * @type switch
 * @desc เปิดสวิตช์นี้ = ไม่เล่นทั้งฉากเปิดและท่าชนะ (0 = ไม่ใช้)
 * @default 0
 *
 * @param Intro
 * @text เล่นฉากเปิดศึกบอส
 * @type boolean
 * @default true
 *
 * @param IntroNormal
 * @text v1.9 ฉากเปิดสั้นในศึกทั่วไป
 * @type boolean
 * @desc ศึกที่ไม่ใช่บอส: จอดำ → ทีมหันหลังเผชิญศัตรู ~1.3 วิ → ทีวีเก่าเข้าต่อสู้ (ต้องมีชีตหันหลังของชุดสมาชิกนั้น) · ปิดรายศึกด้วยชื่อ Troop <No B3D Intro>
 * @default true
 *
 * @param Victory
 * @text เล่นท่าชนะ
 * @type boolean
 * @default true
 *
 * @param SkipMobile
 * @text ข้ามบนมือถือ
 * @type boolean
 * @default true
 *
 * @param VictoryHold
 * @text ท่าชนะ: รอก่อนหน้าสรุปผลขึ้น (เฟรม)
 * @type number
 * @desc ตัวละคร 3D ออกมา + เพลงชนะ/เสียงตัวละครขึ้นทันที แล้วหน้าสรุปผล (EXP/ไอเทม) ค่อยขึ้นทับหลังเวลานี้ (60 = 1 วิ)
 * @default 150
 *
 * @param IntroSe
 * @text เสียงตอนชื่อบอสขึ้น
 * @type file
 * @dir audio/se/
 * @default Thunder9
 *
 * @param BossLabel
 * @text คำบนแถบบอส
 * @default ศึกใหญ่
 *
 * @help
 * ■ ฉากเปิดศึก (เฉพาะบอส)
 *   ศึกที่มีศัตรู Note ตรง BossPattern → ตัวละคร 3D ในทีมเข้ามาตั้งท่า
 *   แล้วชื่อบอสขึ้น (~3 วิ) ก่อนเริ่มคำสั่งแรก กด OK / Cancel / แตะจอ = ข้าม
 *   Note ศัตรู/ชื่อ Troop:  <B3D Intro> = บังคับเล่น   <No B3D Intro> = ไม่เล่น
 *
 * ■ ท่าชนะ (v1.1)
 *   ชนะศึก → แสงวาบ ตัวละคร 3D ในทีมออกมาเต้น/ดีใจ + เพลงชนะและเสียงตัวละครขึ้นทันที
 *   ~2.5 วิ แล้วหน้าสรุปผลเดิม (Victory Aftermath / LR_LevelUpShow) ค่อยขึ้นทับ
 *   ตัวละคร 3D ค้างอยู่ด้านหลังจนจบศึก ; กด OK/Cancel/แตะจอ = ให้หน้าสรุปผลขึ้นเลย
 *   ชื่อ Troop มี <No B3D Victory> = ไม่เล่นท่าชนะในศึกนั้น
 *
 * ■ แสดงเฉพาะ Actor ที่มีภาพ (สูงสุด 3 คน) ; ถ้าไม่มีใครมีภาพ = ข้าม
 *   ภาพชุด 30 เฟรม ช่องละ 333×459 เรียง 6×5
 *
 * ■ วางไว้ "ล่างสุด" ของรายการปลั๊กอิน (หลัง LR_Warcry / LR_Bestiary /
 *   VisuMZ_3_VictoryAftermath) เพื่อให้ท่าชนะเล่นก่อนทุกอย่าง
 *
 * ■ Script:  LR_Battle3D.isPlaying()  → true ระหว่างเล่น
 */

var LR_Battle3D = LR_Battle3D || {};

(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Battle3D");
    const SHEETS = {};
    String(P.ActorSheets || "").split(",").forEach(s => {
        const m = s.trim().match(/^(\d+)\s*:\s*(\S+)$/); if (m) SHEETS[Number(m[1])] = m[2];
    });
    let BOSS_RE; try { BOSS_RE = new RegExp(P.BossPattern || "<Boss Pitch|<Finish Blow>", "i"); } catch (e) { BOSS_RE = /<Boss Pitch|<Finish Blow>/i; }
    const OFF_SW = Number(P.DisableSwitch || 0);
    const USE_INTRO_NORMAL = P.IntroNormal !== "false";  // v1.9 ค่าเริ่ม: ศึกทั่วไปมีฉากเปิดสั้น (หันหลัง + ทีวีเก่า)
    const USE_INTRO = P.Intro !== "false", USE_VIC = P.Victory !== "false", SKIP_MOBILE = P.SkipMobile !== "false";
    const VIC_HOLD = Math.max(0, Number(P.VictoryHold === undefined || P.VictoryHold === "" ? 150 : P.VictoryHold));
    const INTRO_SE = String(P.IntroSe || ""), BOSS_LABEL = String(P.BossLabel || "ศึกใหญ่");

    // ภาพชุด: 30 เฟรม ช่อง 333×459, 6 คอลัมน์ ; จุดเท้า (anchor) ในช่อง
    const CW = 333, CH = 459, COLS = 6, NF = 30, AX = 0.662, AY = 0.913;
    // v1.2 ภาพโคลสอัปตอนชนะ (B3D_WinCU_<ชื่อ>) ช่อง 450×438 เรียง 6×5 ; ยึดขอบล่างจอ
    const CU_W = 375, CU_H = 468;   // v1.2b ครึ่งตัว (เอวขึ้น) — ใช้เป็นช็อตรวมตอนจบ
    // v1.4 ช็อตแรกของฉากเปิดศึกบอส: ทีมหันหลังให้กล้อง มองไปที่ศัตรู (ภาพเรนเดอร์ทั้งทีม ต้องมีชีตตามชุดสมาชิก)
    const BACK_SETS = {
        "Boonma,KK,Kampang": { pic: "B3D_Back_KKKpBm", cw: 810, ch: 292, cols: 4, nf: 36, x: 224, y: 332 },
        "KK,Kampang":        { pic: "B3D_Back_KKKp",   cw: 670, ch: 290, cols: 4, nf: 36, x: 279, y: 334 },   // v1.9 ทีม 2 คน
        "Boonma,KK":         { pic: "B3D_Back_KKBm",   cw: 670, ch: 290, cols: 4, nf: 36, x: 279, y: 334 },
    };
    const BK_LEN = 78;
    const VTV_CUT = 8;                   // v1.8 ฉากชนะ: ทีวีเก่ากระตุก 8 เฟรมแล้วตัดเข้าช็อตหันหลัง
    const TV_PRE = 12, TV_CUT = 3, TV_LEN = 26;   // v1.6 ทีวีเก่า: เริ่มกระตุกก่อนตัด 12 เฟรม · ตัดภาพที่ +3 · หายหมดที่ +26
    const TV_FRAG = [
        "precision highp float;",
        "varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform vec4 inputSize; uniform vec4 inputClamp; uniform vec4 outputFrame;",
        "uniform float k; uniform float time;",
        "float rnd(vec2 c){ return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }",
        "void main(){",
        "  vec2 uv = vTextureCoord; vec2 px = uv * inputSize.xy; float tf = floor(time * 30.0);",
        "  float band = floor(px.y / 22.0);",
        "  float jit = (rnd(vec2(band, tf)) - 0.5) * step(0.55, rnd(vec2(band * 1.7, floor(time * 12.0))));",
        "  float roll = sin(px.y * 0.045 + time * 18.0) * 0.004;",
        "  vec2 fw = outputFrame.zw * inputSize.zw;",
        "  uv.x += (jit * 0.07 + roll) * k * fw.x;",
        "  uv.y += (rnd(vec2(tf, 3.1)) - 0.5) * 0.012 * k * fw.y;",
        "  float sp = 0.007 * k * fw.x;",
        "  vec4 c = texture2D(uSampler, clamp(uv, inputClamp.xy, inputClamp.zw));",
        "  float r = texture2D(uSampler, clamp(uv + vec2(sp, 0.0), inputClamp.xy, inputClamp.zw)).r;",
        "  float b = texture2D(uSampler, clamp(uv - vec2(sp, 0.0), inputClamp.xy, inputClamp.zw)).b;",
        "  c.rgb = vec3(r, c.g, b);",
        "  float scan = 0.72 + 0.28 * sin(px.y * 3.14159);",
        "  c.rgb *= mix(1.0, scan, k);",
        "  float n = rnd(floor(px / 2.0) + vec2(tf * 7.0, tf * 3.0));",
        "  c.rgb = mix(c.rgb, vec3(n) * c.a, 0.32 * k);",
        "  c.rgb *= 1.0 + 0.18 * k * sin(time * 70.0);",
        "  gl_FragColor = c;",
        "}"].join("\n");
    const makeTvFilter = () => { try { return new PIXI.Filter(null, TV_FRAG, { k: 0, time: 0 }); } catch (e) { return null; } };
    const backSet = () => BACK_SETS[shownActors().map(a => SHEETS[a.actorId()]).sort().join(",")] || null;
    const RO_DX = { KK: -170 };          // v1.3 เลื่อนให้หน้าอยู่กลางจอ (ชีตคันคากกว้างกว่า)
    const OR_W = 360, OR_H = 387, OR_NF = 24;   // v1.2d โคลสอัปกล้องหมุนรอบตัว (3D) 24 เฟรม 30fps (B3D_WinOrb_<ชื่อ>)
    const CUT0 = 40, CUT_LEN = 44;   // เริ่มตัดสลับมุมที่เฟรม 40, มุมละ 34 เฟรม
    let victorySprite = null;

    const enabled = () => !(OFF_SW > 0 && $gameSwitches.value(OFF_SW)) && !(SKIP_MOBILE && Utils.isMobileDevice());
    const shownActors = () => $gameParty.battleMembers().filter(a => SHEETS[a.actorId()]).slice(0, 3);
    const troopName = () => ($gameTroop.troop() || {}).name || "";
    const bossEnemy = () => {
        const tn = troopName();
        if (/<No B3D Intro>/i.test(tn)) return null;
        const mem = $gameTroop.members();
        const forced = /<B3D Intro>/i.test(tn);
        for (const e of mem) {
            const n = e.enemy().note || "";
            if (/<No B3D Intro>/i.test(n)) continue;
            if (BOSS_RE.test(n) || /<B3D Intro>/i.test(n)) return e;
        }
        return forced && mem[0] ? mem[0] : null;
    };

    //-------------------------------------------------------------------------
    // ตัวละคร 1 ตัว (เล่นเฟรมจากภาพชุด)
    class Sprite_B3DActor extends Sprite {
        initialize(bitmap, fps, mode, cw, ch, nf, cols) {
            super.initialize(bitmap);
            this._cw = cw || CW; this._ch = ch || CH; this._nf = nf || NF; this._cols = cols || COLS;
            this.anchor.set(cw ? 0.5 : AX, cw ? 1 : AY); this._fps = fps; this._mode = mode; this._t = 0; this._fi = 0;
            this.setFrame(0, 0, this._cw, this._ch);
        }
        showFrameAt(t) {                     // v1.2 ตั้งเฟรมตามเวลา (ใช้ร่วมเวลากับภาพมุมกว้าง)
            const k = Math.min(this._nf - 1, Math.max(0, Math.floor(t * this._fps / 60)));
            if (k !== this._fi) { this._fi = k; this.setFrame((k % this._cols) * this._cw, Math.floor(k / this._cols) * this._ch, this._cw, this._ch); }
        }
        tick() {
            this._t++;
            const f = Math.floor(this._t * this._fps / 60);
            let k;
            if (this._mode === "pingpong") { const p = f % (NF * 2 - 2); k = p < NF ? p : NF * 2 - 2 - p; }
            else k = Math.min(NF - 1, f);
            if (k !== this._fi) { this._fi = k; this.setFrame((k % this._cols) * this._cw, Math.floor(k / this._cols) * this._ch, this._cw, this._ch); }
        }
        finished() { return Math.floor(this._t * this._fps / 60) >= NF - 1; }
    }

    const slotsFor = (n, W, ground) => {
        const c = W / 2;
        if (n === 1) return [{ x: c, y: ground, s: 1.0, z: 1 }];
        if (n === 2) return [{ x: c - 210, y: ground, s: 1.0, z: 1 }, { x: c + 210, y: ground, s: 1.0, z: 1 }];
        return [{ x: c - 300, y: ground, s: 1.0, z: 2 }, { x: c + 300, y: ground, s: 1.0, z: 2 }, { x: c, y: ground - 28, s: 0.9, z: 0 }];
    };

    //-------------------------------------------------------------------------
    // ฐานของฉาก (ทับทุกอย่างในฉากต่อสู้)
    class Sprite_B3DScene extends Sprite {
        initialize(kind, onEnd) {
            super.initialize();
            this._short = kind === "introBack"; if (this._short) kind = "intro";   // v1.9 ศึกทั่วไป: ใช้ฉากเปิดเดียวกันแต่ไม่มีโคลสอัปหน้า
            this._kind = kind; this._onEnd = onEnd; this._t = -1; this._end = 0; this._outT = -1;
            const W = Graphics.width, H = Graphics.height; this._W = W; this._H = H;
            this._dim = new Sprite(new Bitmap(W, H)); this._dim.bitmap.fillAll("#000000"); this._dim.opacity = 0; this.addChild(this._dim);
            this._back = new Sprite(); this.addChild(this._back);
            this._actorLayer = new Sprite(); this.addChild(this._actorLayer);
            this._front = new Sprite(); this.addChild(this._front);
            this._flash = new Sprite(new Bitmap(W, H)); this._flash.bitmap.fillAll("#ffffff"); this._flash.opacity = 0; this.addChild(this._flash);
            const intro = kind !== "victory";
            const list = shownActors(); const slots = slotsFor(list.length, W, intro ? H - 70 : H - 52);
            const pre = intro ? "B3D_Ready_" : "B3D_Win_";
            this._actors = kind === "intro" ? [] : list.map((a, i) => {   // v1.5 ฉากเปิดบอสไม่ใช้ภาพยืนเต็มตัวแล้ว
                const sp = new Sprite_B3DActor(ImageManager.loadPicture(pre + SHEETS[a.actorId()]), intro ? 12 : 15, intro ? "pingpong" : "once");
                const sl = slots[i]; sp._slot = sl; sp.x = sl.x; sp.y = sl.y; sp.scale.set(sl.s, sl.s); sp.opacity = 0; sp._z = sl.z; sp._delay = i * 9;
                return sp;
            });
            this._actors.slice().sort((a, b) => a._z - b._z).forEach(sp => this._actorLayer.addChild(sp));
            if (kind === "victory") {        // v1.2 โคลสอัปทีละคน
                this._cuLayer = new Sprite(); this.addChildAt(this._cuLayer, this.children.indexOf(this._front));
                this._cus = list.map((a, i) => { const c = new Sprite_B3DActor(ImageManager.loadPicture("B3D_WinOrb_" + SHEETS[a.actorId()]), 30, "once", OR_W, OR_H, OR_NF); c.visible = false; c.x = W / 2; c.y = H; this._cuLayer.addChild(c); return c; });
                const fx = list.length === 1 ? [0] : list.length === 2 ? [-230, 230] : [-320, 320, 0];
                this._fins = list.map((a, i) => { const c = new Sprite_B3DActor(ImageManager.loadPicture("B3D_WinCU_" + SHEETS[a.actorId()]), 15, "once", CU_W, CU_H); c.visible = false; c.x = W / 2 + fx[i]; c.y = H; c._back = list.length === 3 && i === 2; return c; });
                this._fins.slice().sort((a, b) => (b._back ? 1 : 0) - (a._back ? 1 : 0)).forEach(c => this._cuLayer.addChild(c));
                this._snap = new Sprite(); this._snap.anchor.set(0.5, 0); this._snap.x = W / 2; this._snap.y = 0; this._snap.visible = false; this.addChildAt(this._snap, 0);   // ภาพฉากต่อสู้ไว้ซูมตอนโคลสอัป (เห็นแต่ผนังถ้ำ ไม่เห็นพื้น + เบลอเล็กน้อย)
                try { const bf = new PIXI.filters.BlurFilter(3.5); bf.quality = 3; this._snap.filters = [bf]; } catch (e) {}
                // v1.2c ฉากหลังแบบสามมิติ: ฝุ่นแสงโบเก้ 2 ชั้น (ไกล/ใกล้) เลื่อนเร็วต่างกัน + ผนังถ้ำเลื่อนช้า = พารัลแลกซ์
                this._bokeh = [this.makeBokeh(26, 5, 16, 0.22, 11), this.makeBokeh(10, 22, 46, 0.16, 29)];
                this._bokeh.forEach(b => b.visible = false);
                this.addChildAt(this._bokeh[0], 2);                                   // ชั้นไกล: หลังตัวละคร
                this.addChildAt(this._bokeh[1], this.children.indexOf(this._front));   // ชั้นใกล้: หน้าตัวละคร (โฟกัสหลุด)
                this._voiceQ = [];
            }
            if (kind === "intro") this.buildIntro(); else if (kind === "introShort") this.buildIntroShort(); else this.buildVictory();
        }
        buildIntroShort() { this._end = 84; }
        makeBokeh(n, r0, r1, a, seed) {
            const W = 1600, H = this._H, b = new Bitmap(W, H), ctx = b.context;
            let x = seed; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
            for (let i = 0; i < n; i++) {
                const cx = rnd() * W, cy = rnd() * H * 0.95, r = r0 + rnd() * (r1 - r0), al = a * (0.5 + rnd() * 0.8);
                for (const dx of (cx < r ? [0, W] : cx > W - r ? [0, -W] : [0])) {
                    const g = ctx.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, r);
                    g.addColorStop(0, "rgba(255,214,150," + al + ")"); g.addColorStop(0.65, "rgba(255,190,110," + (al * 0.55) + ")"); g.addColorStop(1, "rgba(255,170,90,0)");
                    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + dx, cy, r, 0, Math.PI * 2); ctx.fill();
                }
            }
            b._baseTexture.update();
            const ts = new TilingSprite(b); ts.move(0, 0, Graphics.width, H); ts.blendMode = PIXI.BLEND_MODES.ADD; return ts;
        }
        isReady() {
            const sc = SceneManager._scene;
            if (sc && sc.isFading && sc.isFading()) return false;   // รอฉากจางเข้าเสร็จก่อน
            return this._actors.every(s => s.bitmap.isReady()) && (!this._bk || this._bk.bitmap.isReady()) && (!this._cus || this._cus.every(s => s.bitmap.isReady())) && (!this._fins || this._fins.every(s => s.bitmap.isReady()));
        }
        buildVictory() {
            const W = this._W, H = this._H, b = new Bitmap(W, H), ctx = b.context;
            const g = ctx.createRadialGradient(W / 2, H * 0.62, 20, W / 2, H * 0.62, W * 0.55);
            g.addColorStop(0, "rgba(255,226,140,0.55)"); g.addColorStop(0.45, "rgba(255,190,80,0.18)"); g.addColorStop(1, "rgba(255,170,60,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); b._baseTexture.update();
            this._glow = new Sprite(b); this._glow.opacity = 0; this._back.addChild(this._glow);
            this._end = Infinity;            // v1.1 ค้างไว้จนจบศึก
            // v1.8 ย้อนกลับของฉากเปิด: ทีวีเก่า → ทีมหันหลัง (ศัตรูหายหมดแล้ว กล้องถอยออก) → แสงวาบ → โคลสอัปทีละคน → ช็อตรวม + ตารางผลชนะ
            const bs = backSet();
            if (bs) { this.buildBackShot(bs); this._cut0 = VTV_CUT + BK_LEN; } else this._cut0 = CUT0;
            this._cutEnd = this._cut0 + CUT_LEN * this._actors.length;   // v1.2 จบการตัดสลับมุม → กลับมุมกว้าง
            this._hold = Math.max(VIC_HOLD, this._cutEnd + 36);
            this._flash.opacity = this._bk ? 0 : 230;   // แสงวาบตอนเริ่ม (ถ้ามีช็อตหันหลังใช้ทีวีเก่าแทน)
            this.holdWindows(true);
        }
        // v1.1/1.2 ซ่อน+หยุดทุกอย่างที่อยู่เหนือฉากนี้ (หน้าต่าง + หน้าสรุปผล Victory Aftermath) ระหว่างโชว์ตัวละคร
        holdWindows(on) {
            if (on && !this._held) { this._held = true; this._heldList = []; this._fadeList = []; this.captureUI(); }
            else if (!on && this._held) {
                this._held = false;
                for (const o of this._heldList) { const c = o.c; delete c._lrB3dHeld; c.visible = o.v; if (o.u) c.update = o.u; else delete c.update; c.alpha = 0; this._fadeList.push(c); }
                this._heldList = [];
            }
        }
        captureUI() {
            const sc = SceneManager._scene; if (!sc || !sc.children) return;
            const i = sc.children.indexOf(this); if (i < 0) return;
            for (let k = i + 1; k < sc.children.length; k++) {
                const c = sc.children[k]; if (!c || c._lrB3dHeld) continue;
                c._lrB3dHeld = true;
                this._heldList.push({ c, v: c.visible, u: Object.prototype.hasOwnProperty.call(c, "update") ? c.update : null });
                c.visible = false; c.update = function () {};
            }
        }
        destroy(o) { this.clearTv(); this.destroyLive(); this.holdWindows(false); for (const c of this._fadeList || []) c.alpha = 1; super.destroy(o); }
        buildIntro() {
            const W = this._W, H = this._H;
            // แถบเฉียงพื้นหลัง
            const band = new Bitmap(W + 200, 300), c = band.context;
            const g = c.createLinearGradient(0, 0, 0, 300);
            g.addColorStop(0, "rgba(90,10,10,0)"); g.addColorStop(0.25, "rgba(110,16,12,0.75)"); g.addColorStop(0.75, "rgba(60,6,6,0.75)"); g.addColorStop(1, "rgba(40,0,0,0)");
            c.fillStyle = g; c.fillRect(0, 0, W + 200, 300); band._baseTexture.update();
            this._band = new Sprite(band); this._band.anchor.set(0.5, 0.5); this._band.rotation = -0.12; this._band.x = W / 2 + W; this._band.y = H * 0.56; this._back.addChild(this._band);
            // ชื่อบอส
            const e = bossEnemy(), name = e ? (e.enemy().name || e.name()) : "";
            const tb = new Bitmap(W, 170); tb.fontFace = $gameSystem.mainFontFace(); tb.outlineWidth = 8; tb.outlineColor = "rgba(0,0,0,0.85)";
            tb.fontSize = 30; tb.textColor = "#ffd27a"; tb.drawText(BOSS_LABEL, 0, 8, W, 40, "center");
            tb.fontSize = 64; tb.textColor = "#ffffff"; tb.fontBold = true; tb.drawText(name, 0, 52, W, 90, "center");
            const lc = tb.context; lc.fillStyle = "rgba(255,210,122,0.9)"; lc.fillRect(W / 2 - 220, 150, 440, 3); tb._baseTexture.update();
            this._title = new Sprite(tb); this._title.anchor.set(0.5, 0.5); this._title.x = W / 2; this._title.y = 110; this._title.opacity = 0; this._front.addChild(this._title);
            // v1.3 โฟกัสหน้าทีละคน (กล้องหมุนรอบตัว สลับทิศ) ก่อนเข้าฉากชื่อบอส ; ตัดด้วยแสงวาบ
            const list = this._short ? [] : shownActors();
            this._snap = new Sprite(); this._snap.anchor.set(0.5, 0); this._snap.x = W / 2; this._snap.visible = false; this.addChildAt(this._snap, 0);
            try { const bf = new PIXI.filters.BlurFilter(3.5); bf.quality = 3; this._snap.filters = [bf]; } catch (e) {}
            this._bokeh = [this.makeBokeh(26, 5, 16, 0.22, 11), this.makeBokeh(10, 22, 46, 0.16, 29)];
            this._bokeh.forEach(b => b.visible = false);
            this._cuLayer = new Sprite(); this.addChildAt(this._cuLayer, this.children.indexOf(this._front));
            this.addChildAt(this._bokeh[0], 2); this.addChildAt(this._bokeh[1], this.children.indexOf(this._front));
            this._cus = list.map(a => { const c = new Sprite_B3DActor(ImageManager.loadPicture("B3D_RdyOrb_" + SHEETS[a.actorId()]), 30, "once", OR_W, OR_H, OR_NF); c.visible = false; c._dx = RO_DX[SHEETS[a.actorId()]] || 0; c.x = W / 2 + c._dx; c.y = H; this._cuLayer.addChild(c); return c; });
            this._names = list.map(a => {
                const nb = new Bitmap(520, 80); nb.fontFace = $gameSystem.mainFontFace(); nb.fontBold = true; nb.fontSize = 44; nb.outlineWidth = 7; nb.outlineColor = "rgba(0,0,0,0.85)"; nb.textColor = "#ffe9b0";
                nb.drawText(a.name(), 0, 6, 520, 60, "left"); const x = nb.context; x.fillStyle = "rgba(255,210,122,0.9)"; x.fillRect(0, 70, 300, 3); nb._baseTexture.update();
                const sp = new Sprite(nb); sp.x = 60; sp.y = H - 130; sp.opacity = 0; this._front.addChild(sp); return sp;
            });
            const bs = backSet();
            if (bs) this.buildBackShot(bs);
            this._ci = -1; this._icut0 = 0; this._icutEnd = this._icut0 + CUT_LEN * list.length;
            // v1.5 ลำดับ: โฟกัสหน้าทีละคน → (แสงวาบ) ช็อตทีมหันหลังเผชิญศัตรู = ทรานสิชั่นเข้าต่อสู้ → จางเข้าฉากต่อสู้จริง
            //      (ตัดฉากแถบชื่อบอส + ยืนเต็มตัวออก) ; ไม่มีชีตหันหลังของชุดนี้ → แสงวาบแล้วเข้าต่อสู้เลย
            this._bkEnd = this._icutEnd + (bs ? BK_LEN : 4);
            this._end = this._bkEnd + (bs ? TV_LEN : 20);   // v1.6 ช็อตหันหลัง → ตัดเข้าต่อสู้ด้วยเอฟเฟกต์ทีวีเก่า
            this.holdWindows(true);
        }
        buildBackShot(bs) {                  // v1.4 ช็อตหันหลัง: ฉากต่อสู้จริง (สด) + ทีมหันหลัง (เรนเดอร์ 3D กล้องเดิน) + แถบดำบนล่าง
            const W = this._W, H = this._H;
            this._bsnap = new Sprite(); this._bsnap.anchor.set(0.5, 0.5); this._bsnap.x = W / 2; this._bsnap.y = H / 2; this._bsnap.visible = false; this.addChildAt(this._bsnap, 0);
            this._bk = new Sprite_B3DActor(ImageManager.loadPicture(bs.pic), 30, "once", bs.cw, bs.ch, bs.nf, bs.cols);
            this._bk.anchor.set(0, 0); this._bk.x = bs.x * W / 1104; this._bk.y = H - (624 - bs.y) * H / 624; this._bk.scale.set(W / 1104, H / 624); this._bk.visible = false;
            this.addChildAt(this._bk, this.children.indexOf(this._cuLayer));
            this._bars = [0, 1].map(i => { const b = new Sprite(new Bitmap(W, 46)); b.bitmap.fillAll("#000000"); b.y = i ? H : -46; this._front.addChild(b); return b; });
        }
        skip() {
            if (this._kind === "victory") { if (this._t > 20 && this._held) { this.holdWindows(false); Input.clear(); TouchInput.clear(); } return; }
            if (this._t > 20 && this._outT < 0) this._outT = this._t;
        }
        takeSnap() {                         // v1.2e ถ่ายฉากต่อสู้ (ซ่อนศัตรู/ตัวละคร/ตัวเลขดาเมจก่อน) ไว้เป็นฉากหลัง
            const ss = SceneManager._scene && SceneManager._scene._spriteset; if (!ss) return;
            const hide = [].concat(ss._enemySprites || [], ss._actorSprites || [], ss._damageContainer ? [ss._damageContainer] : [], ss._effectsContainer ? [ss._effectsContainer] : []);
            const was = hide.map(o => o.visible); hide.forEach(o => o.visible = false);
            try { this._snap.bitmap = Bitmap.snap(ss); } catch (e) {}
            hide.forEach((o, i) => o.visible = was[i]);
        }
        flushVoice() { const q = this._voiceQ || []; this._voiceQ = null; for (const [n, o] of q) try { voicePlay.call(window.LR_Voice, n, o); } catch (e) {} }
        update() {
            super.update();
            if (this._held) this.captureUI();
            if (this._t < 0 && this._kind === "intro") this.coverWait();   // v1.7 ระหว่างรอฉากจางเข้า/โหลดภาพ ปิดฉากต่อสู้ไว้ ไม่ให้ศัตรูโผล่ก่อน
            if (this._t < 0) { if (!this.isReady()) return; this._t = 0; }
            this._t++;
            if (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered()) this.skip();
            const t = this._t, fadeLen = this._kind === "intro" ? 20 : 15;
            if (this._outT < 0 && t >= this._end - fadeLen) this._outT = t;
            const out = this._outT >= 0 ? Math.min(1, (t - this._outT) / fadeLen) : 0;
            const vis = 1 - out;
            if (this._kind === "intro") this.updateIntro(t, vis); else if (this._kind === "introShort") this.updateIntroShort(t, vis); else this.updateVictory(t, vis);
            if (out >= 1) { const cb = this._onEnd; this._onEnd = null; if (cb) cb(); }
        }
        updateActors(t, vis, rise) {
            for (const sp of this._actors) {
                const lt = t - sp._delay; if (lt <= 0) continue;
                sp.tick();
                const a = Math.min(1, lt / 14), ease = 1 - Math.pow(1 - a, 3);
                sp.opacity = 255 * a * vis;
                if (rise) sp.y = sp._slot.y + 24 * (1 - ease);
                else sp.x = sp._slot.x + (sp._slot.x < this._W / 2 ? -1 : 1) * 140 * (1 - ease) * (sp._slot.z === 0 ? 0 : 1), sp.y = sp._slot.y + (sp._slot.z === 0 ? 30 * (1 - ease) : 0);
            }
        }
        updateVictory(t, vis) {
            if (this._bk && this.updateVictoryBack(t)) return;
            this._dim.opacity = Math.min(1, t / 15) * 110 * vis;
            this._glow.opacity = Math.min(1, t / 20) * 255 * vis;
            if (this._flash.opacity > 0) this._flash.opacity -= 16;
            this.updateActors(t, vis, true);
            // v1.2 ตัดสลับมุม: มุมกว้าง → โคลสอัปทีละคน → กลับมุมกว้าง (แสงวาบทุกครั้งที่ตัด)
            const n = this._cus.length, C0 = this._cut0, ci = t >= C0 && t < this._cutEnd ? Math.floor((t - C0) / CUT_LEN) : -1;
            if (!this._snap.bitmap) this.takeSnap();
            if (ci !== this._ci) {
                this._ci = ci; this._flash.opacity = Math.max(this._flash.opacity, ci >= 0 ? 150 : 120);
                if (t >= C0 && this._voiceQ) this.flushVoice();          // เสียงพูดชนะ ขึ้นตอนตัดมุมแรก (หลังเพลง)
            }
            this._actorLayer.visible = false;   // v1.2e ไม่ใช้มุมกว้างเต็มตัว (ไม่เห็นขา/พื้น)
            this._cus.forEach((c, i) => {
                c.visible = i === ci;
                if (c.visible) this._orbE = this.orbitShot(c, (t - C0) - ci * CUT_LEN, i, this._W);   // v1.3 สลับทิศหมุนทุกช็อต
            });
            // v1.2c ช็อตสุดท้าย (หลังตัดสลับ + ตอนกรอบสรุปผลขึ้น): ไม่เห็นพื้น — ตัวละครใหญ่ขึ้น เท้าหลุดล่างจอ ฉากหลังเป็นผนังถ้ำเบลอ
            const fin = t >= this._cutEnd, W = this._W, H = this._H;
            // ช็อตรวมตอนจบ: ครึ่งตัว (ไม่เห็นขา/พื้น) ทุกคนเรียงกัน + ฉากหลังผนังเบลอ
            const grp = ci < 0;                  // ช็อตรวมครึ่งตัว: ตอนเริ่ม (เพลงขึ้น) และตอนจบ (กรอบสรุปผลทับ)
            this._fins.forEach(c => { c.visible = grp; });
            if (grp) {
                const t0 = fin ? this._cutEnd : 0, u = Math.min(1, (t - t0) / (fin ? 300 : 60)), e = 1 - Math.pow(1 - u, 2);
                if (this._snap.bitmap) { const sk = 1.62 + 0.06 * e; this._snap.scale.set(sk, sk); this._snap.x = W / 2; this._snap.y = -H * 0.03 * e; }
                this._fins.forEach((c, i) => {
                    const k = (c._back ? 0.92 : 1.02) + 0.04 * e; c.scale.set(k, k); c.showFrameAt(t); c.setColorTone(c._back ? [-34, -34, -34, 0] : [0, 0, 0, 0]);
                    if (!fin) { const a = Math.min(1, Math.max(0, (t - i * 6) / 14)); c.opacity = 255 * a; c.y = H + 40 * (1 - a); } else { c.opacity = 255; c.y = H; }
                });
            }
            const bgOn = !!this._snap.bitmap;
            this._snap.visible = bgOn;
            const d = t * 0.35;                                  // กล้องเลื่อนข้างช้า ๆ ต่อเนื่อง
            if (bgOn) this._snap.x += Math.sin(t / 220) * 14;   // ผนังไกลเลื่อนช้า
            const oe = ci >= 0 ? (this._orbE || 0) : 0;
            this._bokeh.forEach((b, i) => { b.visible = bgOn; b.origin.x = d * (i ? 2.4 : 0.9) + oe * (i ? 260 : 110) + (ci >= 0 ? ci * 300 : 0); b.origin.y = -t * (i ? 0.12 : 0.05); b.opacity = 255; });
            if (ci >= 0) this._dim.opacity = 70; else if (fin) this._dim.opacity = 80; else if (t >= C0) this._dim.opacity = 110;
            if (this._held) { this.captureUI(); if (t >= this._hold) this.holdWindows(false); }
            else for (const c of this._fadeList || []) if (c.alpha < 1) c.alpha = Math.min(1, c.alpha + 1 / 15);
        }
        updateIntroShort(t, vis) {            // v1.2 ศึกทั่วไป: เข้ามาตั้งท่าสั้น ๆ
            this._dim.opacity = Math.min(1, t / 10) * 90 * vis;
            this.updateActors(t, vis, false);
        }
        coverWait() {
            const W = this._W;
            if (!this._snap.bitmap) { if (this._bsnap) { const ss = SceneManager._scene._spriteset; try { this._bsnap.bitmap = Bitmap.snap(ss); } catch (e) {} } this.takeSnap(); }
            this._snap.visible = false; this._bokeh.forEach(b => b.visible = false);
            if (!this._black) { this._black = new Sprite(new Bitmap(W, this._H)); this._black.bitmap.fillAll("#000000"); this.addChild(this._black); }
            this._black.opacity = 255;       // v1.7b ระหว่างรอ: จอดำทับทั้งหมด แล้วค่อย Fade in เข้าโคลสอัปคนแรก
        }
        updateVictoryBack(t) {               // v1.8 คืน true = ยังอยู่ในช่วงทีวีเก่า/ช็อตหันหลัง
            const H = this._H, cut = VTV_CUT;
            const tk = t < cut ? t / cut : Math.max(0, 1 - (t - cut) / 18);
            this.setTv(tk * tk * (3 - 2 * tk), t);
            const on = t >= cut && t < this._cut0, pre = t < cut;
            this._bars.forEach((b, i) => { const k = on ? Math.min(1, (t - cut) / 8) : 0; b.y = i ? H - 46 * k : -46 + 46 * k; });
            if (!on && !pre) { this._bk.visible = this._bsnap.visible = false; return false; }
            if (this._held) this.captureUI();
            [this._snap].concat(this._bokeh, this._fins, this._cus).forEach(c => c.visible = false);
            this._actorLayer.visible = false; this._dim.opacity = 0; this._glow.opacity = 0;
            if (pre) { this._bk.visible = this._bsnap.visible = false; return true; }   // ยังเห็นฉากต่อสู้จริง (กระตุก)
            const lt = t - cut, u = Math.min(1, lt / BK_LEN), e = u * u * (3 - 2 * u);
            this.updateLiveBack();
            this._bk.visible = this._bsnap.visible = !!(this._bsnap.bitmap || this._live);
            this._bk.showFrameAt(Math.max(0, BK_LEN - 8 - lt)); this._bk.alpha = 1; this._bsnap.alpha = 1;   // เล่นย้อน = กล้องถอยออก
            const sc = 1.04 - 0.04 * e; this._bsnap.scale.set(sc, sc); this._bsnap.y = H / 2 - 8 * (1 - e);
            if (this._flash.opacity > 0) this._flash.opacity -= 16;
            return true;
        }
        updateLiveBack() {                   // v1.6 วาดฉากต่อสู้จริงลงเท็กซ์เจอร์ทุกเฟรม (ใช้ GPU) แทนภาพนิ่ง แล้วซูมได้
            if (this._liveFail) return;
            const ss = SceneManager._scene && SceneManager._scene._spriteset, r = Graphics.app && Graphics.app.renderer;
            if (!ss || !r) return;
            try {
                if (!this._live) {
                    this._liveRT = PIXI.RenderTexture.create({ width: this._W, height: this._H });
                    this._live = new PIXI.Sprite(this._liveRT); this._live.anchor.set(0.5, 0.5);
                    this._bsnap.addChild(this._live);
                    if (this._bsnap.bitmap) this._bsnap.setFrame(0, 0, 0, 0);     // ซ่อนภาพนิ่ง เหลือภาพสด (ลูกของ _bsnap จึงซูม/จางตามกัน)
                }
                r.render(ss, this._liveRT, true); ss.worldTransform.identity();
            } catch (e) { this._liveFail = true; if (this._live) { this._live.visible = false; } if (this._bsnap.bitmap) this._bsnap.setFrame(0, 0, this._W, this._H); }
        }
        setTv(k, t) {
            const sc = SceneManager._scene; if (!sc) return;
            if (k > 0.001) {
                if (!this._tv) { this._tv = makeTvFilter(); if (!this._tv) return; this._tvScene = sc; this._tvArea = sc.filterArea; sc.filters = (sc.filters || []).concat([this._tv]); sc.filterArea = new Rectangle(0, 0, this._W, this._H); }
                this._tv.uniforms.k = k; this._tv.uniforms.time = t / 60;
            } else this.clearTv();
        }
        clearTv() {
            if (!this._tv) return;
            const sc = this._tvScene; if (sc && sc.filters) { sc.filters = sc.filters.filter(f => f !== this._tv); sc.filterArea = this._tvArea || null; }
            this._tv = null; this._tvScene = null;
        }
        destroyLive() { if (this._live) { this._live.destroy(); this._live = null; } if (this._liveRT) { this._liveRT.destroy(true); this._liveRT = null; } }
        orbitShot(c, lt, idx, W) {          // v1.3 กล้องหมุนรอบตัว: ช็อตคี่หมุนสวนทาง (เล่นเฟรมย้อน) + ฉากหลังเลื่อนตามทิศ
            if (c.bitmap && c.bitmap.isReady() && c.bitmap.width / COLS !== c._cw) { c._cw = c.bitmap.width / COLS; c._fi = -1; }   // ชีตกว้างต่างกันได้ต่อคน
            const rev = idx % 2 === 1, u = Math.min(1, lt / CUT_LEN), e = u * u * (3 - 2 * u);
            c.scale.set(1.6, 1.6); c.showFrameAt(rev ? Math.max(0, (OR_NF - 1) * 2 - lt) : lt);
            const sk = 1.72 + 0.08 * e, lim = (sk - 1) * W / 2, dir = rev ? -1 : 1;
            this._snap.scale.set(sk, sk); this._snap.x = W / 2 + Math.max(-lim, Math.min(lim, dir * (lim * 0.45 - lim * 0.9 * e))); this._snap.y = -this._H * 0.03 * e;
            return dir * e;
        }
        updateIntro(t, vis) {
            const W = this._W, H = this._H;
            if (this._held) this.captureUI();
            if (!this._snap.bitmap) { if (this._bsnap) { const ss = SceneManager._scene._spriteset; try { this._bsnap.bitmap = Bitmap.snap(ss); } catch (e) {} } this.takeSnap(); }
            // ช่วงที่ 1: โฟกัสหน้าทีละคน
            const ci = t >= this._icut0 && t < this._icutEnd ? Math.floor((t - this._icut0) / CUT_LEN) : -1;
            if (ci !== this._ci) { const first = this._ci === -1 && ci === 0 && t <= 1; this._ci = ci; if (!first) this._flash.opacity = Math.max(this._flash.opacity, ci < 0 ? 235 : 170); }
            const close = ci >= 0 || t < this._icut0;
            this._snap.visible = close && !!this._snap.bitmap;
            let oe = 0;
            this._cus.forEach((c, i) => { c.visible = i === ci; if (c.visible) oe = this.orbitShot(c, (t - this._icut0) - ci * CUT_LEN, i, W); });
            this._names.forEach((n, i) => { if (i === ci) { const lt = (t - this._icut0) - ci * CUT_LEN; n.opacity = Math.min(255, lt * 25) * vis; n.x = 60 - 30 * Math.max(0, 1 - lt / 10); } else n.opacity = 0; });
            this._bokeh.forEach((b, i) => { b.visible = close; b.origin.x = t * 0.35 * (i ? 2.4 : 0.9) + oe * (i ? 260 : 110) + (ci >= 0 ? ci * 300 : 0); b.origin.y = -t * (i ? 0.12 : 0.05); });
            this._cuLayer.alpha = this._snap.alpha = vis; this._bokeh.forEach(b => b.alpha = vis);
            if (close) { this._snap.alpha = vis; this._dim.opacity = 60 * vis; if (this._black) this._black.opacity = 255 * Math.max(0, 1 - t / 16); this._actorLayer.visible = false; this._band.x = W * 2; if (this._flash.opacity > 0) this._flash.opacity -= 18; return; }
            // ช่วงที่ 2 (v1.5): ทีมหันหลังให้กล้อง เผชิญหน้าศัตรู แล้วจางเข้าฉากต่อสู้
            this._snap.visible = false; this._bokeh.forEach(b => b.visible = false); this._actorLayer.visible = false;
            this._dim.opacity = 0; this._band.x = W * 2; this._title.opacity = 0;
            const lt = t - this._icutEnd;
            if (this._bk) {
                const u = Math.min(1, lt / BK_LEN), e = u * u * (3 - 2 * u), ct = lt - BK_LEN, cut = ct >= TV_CUT;
                if (this._short && this._black) this._black.opacity = 255 * Math.max(0, 1 - lt / 14);   // v1.9 ศึกทั่วไป: Fade in จากดำเข้าช็อตหันหลังเลย
                if (!cut) this.updateLiveBack();     // v1.6 ฉากหลังสด: ศัตรูขยับ (ท่ายืน/หายใจ/ริก) ระหว่างช็อตหันหลัง
                this._bk.visible = this._bsnap.visible = !cut && !!(this._bsnap.bitmap || this._live);
                this._bk.showFrameAt(lt); this._bk.alpha = 1; this._bsnap.alpha = 1;
                const sc = 1 + 0.04 * e; this._bsnap.scale.set(sc, sc); this._bsnap.y = H / 2 - 8 * e;
                this._bars.forEach((b, i) => { const k = cut ? 0 : Math.min(1, lt / 10); b.y = i ? H - 46 * k : -46 + 46 * k; });
                if (cut && this._held) { this.holdWindows(false); for (const c of this._fadeList) c.alpha = 1; }
                // v1.6 เอฟเฟกต์ทีวีเก่า (เส้นสแกน + ภาพกระตุกเป็นแถบ + สีเหลื่อม + สัญญาณรบกวน) ครอบทั้งฉาก ก่อน/หลังตัดภาพ
                const tk = ct < -TV_PRE ? 0 : ct < 0 ? (ct + TV_PRE) / TV_PRE : ct < TV_CUT ? 1 : Math.max(0, 1 - (ct - TV_CUT) / (TV_LEN - TV_CUT - 3));
                this.setTv(tk * tk * (3 - 2 * tk), t);
                if (this._flash.opacity > 0) this._flash.opacity -= 16;
            } else {
                if (this._held) this.holdWindows(false);
                this._flash.opacity = 235 * vis;
            }
            for (const c of this._fadeList || []) if (c.alpha < 1) c.alpha = Math.min(1, c.alpha + 1 / 15);
        }
    }

    //-------------------------------------------------------------------------
    let playing = null;
    LR_Battle3D.isPlaying = () => !!playing;

    const startScene = (scene, kind, onEnd) => {
        const sp = new Sprite_B3DScene(kind, () => { if (sp.parent) sp.parent.removeChild(sp); playing = null; if (onEnd) onEnd(); });
        if (kind === "victory") {            // v1.1 วางใต้ชั้นหน้าต่าง → หน้าสรุปผลขึ้นทับ ; ไม่หยุดลำดับการต่อสู้
            const i = scene._windowLayer ? scene.children.indexOf(scene._windowLayer) : -1;
            if (i >= 0) scene.addChildAt(sp, i); else scene.addChild(sp);
            return sp;
        }
        playing = sp; scene.addChild(sp); return sp;
    };

    // โหลดภาพล่วงหน้าตอนสร้างฉากต่อสู้
    const _create = Scene_Battle.prototype.create;
    Scene_Battle.prototype.create = function () {
        _create.call(this);
        playing = null;
        if (!enabled()) return;
        for (const a of shownActors()) {
            if (USE_VIC) ImageManager.loadPicture("B3D_Win_" + SHEETS[a.actorId()]);
            if (USE_VIC) { ImageManager.loadPicture("B3D_WinCU_" + SHEETS[a.actorId()]); ImageManager.loadPicture("B3D_WinOrb_" + SHEETS[a.actorId()]); }
            if (USE_INTRO && USE_INTRO_NORMAL) ImageManager.loadPicture("B3D_Ready_" + SHEETS[a.actorId()]);
            if (USE_INTRO && bossEnemy()) ImageManager.loadPicture("B3D_RdyOrb_" + SHEETS[a.actorId()]);
        }
        if (backSet() && ((USE_INTRO && (bossEnemy() || USE_INTRO_NORMAL)) || USE_VIC)) ImageManager.loadPicture(backSet().pic);   // v1.8 ใช้ทั้งฉากเปิดบอสและฉากชนะ
    };

    const _start = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function () {
        _start.call(this);
        if (USE_INTRO && enabled() && shownActors().length) {
            if (bossEnemy()) startScene(this, "intro");
            else if (USE_INTRO_NORMAL && backSet() && !/<No B3D Intro>/i.test(troopName())) startScene(this, "introBack");
        }
    };

    const _terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function () { playing = null; victorySprite = null; _terminate.call(this); };

    // v1.2 เสียงตัวละครตอนชนะ (LR_Warcry → LR_Voice.play) เลื่อนไปขึ้นตอนตัดมุมแรก ให้เพลงชนะขึ้นก่อน
    const voicePlay = window.LR_Voice && window.LR_Voice.play;
    if (voicePlay) {
        window.LR_Voice.play = function (name, opts) {
            const v = victorySprite;
            if (v && v._voiceQ && v._t < (v._cut0 || CUT0) && /^VO_/.test(String(name))) { v._voiceQ.push([name, opts]); return null; }
            return voicePlay.apply(this, arguments);
        };
    }

    // หยุดลำดับการต่อสู้ระหว่างเล่นฉาก
    const _bmUpdate = BattleManager.update;
    BattleManager.update = function (timeActive) { if (playing) return; _bmUpdate.call(this, timeActive); };

    const _initMembers = BattleManager.initMembers;
    BattleManager.initMembers = function () { _initMembers.call(this); this._lrB3dVic = 0; };

    const _victory = BattleManager.processVictory;
    BattleManager.processVictory = function () {
        const scene = SceneManager._scene;
        if (!this._lrB3dVic && USE_VIC && enabled() && scene instanceof Scene_Battle && shownActors().length && !/<No B3D Victory>/i.test(troopName())) {
            this._lrB3dVic = 1;
            if (playing && playing.parent) { playing.parent.removeChild(playing); playing = null; }   // ฉากเปิดยังค้าง → ปิดก่อน
            victorySprite = startScene(scene, "victory");     // v1.1 ตัวละครออกมาพร้อมกัน แล้วสรุปผลขึ้นทับภายหลัง
        }
        _victory.call(this);                  // เพลงชนะ + เสียงตัวละคร (LR_Warcry) + สรุปผล เริ่มทันที
    };
})();
