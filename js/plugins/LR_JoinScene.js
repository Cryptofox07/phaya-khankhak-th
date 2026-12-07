/*:
 * @target MZ
 * @plugindesc v2.7 คัตซีนสั้นตอนได้สมาชิกใหม่ + ป้ายแจ้งสมาชิกออกจากปาร์ตี้ + ป้ายแผ่นไม้ "เข้าร่วมทีมแล้ว!"
 * @author LR
 *
 * @param Me
 * @text ME ที่เล่น
 * @type file
 * @dir audio/me
 * @default Party Join Jingle
 *
 * @param Look
 * @text ภาพหันตามเมาส์ (v2.4)
 * @desc ชื่อภาพ=คอลัมน์xแถว*จำนวนมุม คั่นด้วย , — ภาพแผ่นนี้เรียงมุมซ้าย→ขวา ; เลื่อนเมาส์ = ตัวละครหันตาม (มือถือ = ส่ายเอง)
 * @default JoinFace_Kampang=3x3*7,JoinFace_Boonma=3x3*7
 *
 * @param FrameBlend
 * @text ผสมเฟรมให้ลื่น (v2.5)
 * @desc ภาพเคลื่อนไหวจากแผ่นภาพ (เช่น เดิน 15 fps) ค่อย ๆ ซ้อนเฟรมถัดไปก่อนสลับ 0 = ปิด, 1 = ผสมตลอดช่วงเฟรม, 0.6 = ผสมเฉพาะ 60% ท้ายของแต่ละเฟรม
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.6
 *
 * @param NoBlend
 * @text ภาพที่ไม่ผสมเฟรม (v2.5)
 * @desc ชื่อภาพคั่นด้วย , — ภาพที่ตัวละครเคลื่อนที่ไกลต่อเฟรม (เดินข้ามจอ) ผสมแล้วจะเห็นซ้อนสองตัว
 * @default JoinWalk_Profile,JoinWalk_BoonmaProfile
 *
 * @param PushIn
 * @text กล้องดันเข้าช้า ๆ ในฉากเต็มจอ (v2.5)
 * @desc ซูมเข้าเบา ๆ ระหว่างแต่ละช็อต (0.03 = 3% ใน ~6 วิ) ให้ภาพนิ่งดูมีชีวิต ; 0 = ปิด
 * @type number
 * @decimals 3
 * @min 0
 * @max 0.2
 * @default 0.03
 *
 * @param SheetSwap
 * @text แผ่นภาพสำรองสำหรับมือถือ (v2.5)
 * @desc ชื่อเดิม=ชื่อใหม่@คอลัมน์xแถว คั่นด้วย , — ใช้ภาพใหม่ (จัดเรียงเฟรมใหม่ไม่เกิน 4096px) ถ้าโหลดได้ ไม่งั้นใช้ภาพเดิม
 * @default JoinWalk_Profile=JoinWalk_Profile_m@4x6,JoinWalk_BoonmaProfile=JoinWalk_BoonmaProfile_m@4x6
 *
 * @param HideHud
 * @text ซ่อนป้ายชื่อแมพ/มินิแมพระหว่างฉากเต็มจอ (v2.5)
 * @type boolean
 * @default true
 *
 * @param LeaveMe
 * @text ME ตอนสมาชิกออก
 * @type file
 * @dir audio/me
 * @default Party leave
 *
 * @param CutDissolve
 * @text ช็อตแบบ cut → ค่อย ๆ จางต่อกัน (เฟรม, v2.6)
 * @desc ช็อตที่ตั้ง cut จะซ้อนภาพเก่าแล้วค่อย ๆ จางหายแทนการตัดทันที (กันจอมืด-สว่างกระพริบ) 0 = ตัดแบบเดิม
 * @type number
 * @min 0
 * @max 60
 * @default 14
 *
 * @param FadeDissolve
 * @text ช็อตแบบ fade → จางต่อกันแทนจุ่มดำ (เฟรม, v2.6)
 * @desc 0 = แบบเดิม (มืดลงก่อนแล้วค่อยสว่าง)
 * @type number
 * @min 0
 * @max 90
 * @default 26
 *
 * @param IntroBlack
 * @text เริ่มฉากเต็มจอจากจอดำ (v2.6)
 * @desc false = ค่อย ๆ จางจากแผนที่เข้าฉากเลย ไม่วูบดำ
 * @type boolean
 * @default false
 *
 * @param LookMode
 * @text ภาพหน้าตัวละครแบบหลายมุม (v2.6)
 * @desc still = หันตรงนิ่ง คมชัด (แนะนำ) / mouse = หันตามเมาส์แบบเดิม (ครอสเฟดระหว่างมุม อาจดูเบลอ/สั่น)
 * @type select
 * @option still
 * @option mouse
 * @default still
 *
 * @param ShotBright
 * @text ปรับความสว่างตามฉาก (v2.6)
 * @desc ชื่อภาพฉาก=ตัวคูณ คั่นด้วย , (ใช้กับฉาก+ตัวละครในช็อตนั้น) ให้ช็อตที่มืดกว่าเพื่อนสว่างใกล้กัน
 * @default JoinBG_ShrineProfile=1.25
 *
 * @param Wink
 * @text ขยิบตาหลังยิ้ม (v2.7)
 * @desc ภาพยิ้ม=ภาพขยิบตา คั่นด้วย , — หลังยิ้มเสร็จจะขยิบตาค้างครั้งเดียว แล้วกะพริบตาปกติ (ไม่มีไฟล์ = ข้าม ไม่ error)
 * @default JoinFace_Kampang_Smile=JoinFace_Kampang_SmileWink
 *
 * @param WinkTiming
 * @text จังหวะขยิบตา (v2.7)
 * @desc หน่วงหลังยิ้มเสร็จ,ค้างกี่เฟรม (60 = 1 วิ)
 * @default 24,32
 *
 * @param MaxFrames
 * @text เวลาสูงสุด (เฟรม, 60 = 1 วิ)
 * @type number
 * @default 480
 *
 * @param MinFrames
 * @text เวลาต่ำสุดก่อนกดข้ามได้ (เฟรม)
 * @type number
 * @default 90
 *
 * @command Show
 * @text แสดงคัตซีนได้สมาชิก
 * @arg picture
 * @text ภาพตัวละคร (img/pictures)
 * @type file
 * @dir img/pictures
 * @arg name
 * @text ชื่อ
 * @arg title
 * @text ฉายา
 * @default
 * @arg color
 * @text สีพื้น (CSS)
 * @default #c0396b
 *
 * @command Caption
 * @text ป้าย "เข้าร่วมทีมแล้ว!" (แทนกรอบข้อความ)
 * @desc ป้ายแผ่นภาพ (UIset_07) เลื่อนขึ้นมากลางล่างจอ ใช้คู่กับโคลสอัป — Event รอจนกด OK หรือ Jingle จบ
 * @arg name
 * @text ชื่อ (สีทอง)
 * @default คำแพง
 * @arg text
 * @text ข้อความต่อท้าย
 * @default เข้าร่วมทีมแล้ว!
 * @arg image
 * @text ภาพป้าย (img/pictures)
 * @type file
 * @dir img/pictures
 * @default Caption_01
 * @arg scale
 * @text ขนาดป้าย (%)
 * @type number
 * @default 210
 * @arg x
 * @text ตำแหน่ง X กึ่งกลาง (auto = ฝั่งตรงข้ามบัสต์โคลสอัป)
 * @default auto
 * @arg y
 * @text ตำแหน่ง Y กึ่งกลาง
 * @default 540
 *
 * @arg portrait
 * @text ภาพตัวละครในกรอบวงกลม (img/pictures)
 * @desc v1.4 ว่าง = ไม่มี ; ตัวละครอยู่ในกรอบวงกลมกลางจอ หัวโผล่พ้นกรอบด้านบน
 * @type file
 * @dir img/pictures
 * @default
 *
 * @arg frames
 * @text ภาพแบ่งเฟรม (คอลัมน์x แถว)
 * @desc ภาพบัสต์ 3x2 ใช้เฟรมแรก ; ภาพเดี่ยว 1x1 ; v1.6 เคลื่อนไหว: 8x6*48/10~18 = 48 เฟรม 10 fps เล่นครั้งเดียวแล้ววนจากเฟรม 18
 * @default 3x2
 *
 * @arg ring
 * @text ภาพกรอบวงกลม (img/pictures)
 * @type file
 * @dir img/pictures
 * @default Caption_Ring
 *
 * @arg ringSize
 * @text เส้นผ่านศูนย์กลางกรอบ (px)
 * @type number
 * @default 300
 *
 * @arg ringY
 * @text ตำแหน่ง Y กึ่งกลางกรอบ
 * @type number
 * @default 318
 *
 * @arg portraitScale
 * @text ขนาดตัวละคร (เท่าของกรอบ)
 * @desc ความสูงตัวละคร = เส้นผ่านศูนย์กลางกรอบ × ค่านี้ (มากขึ้น = หัวโผล่พ้นกรอบมากขึ้น)
 * @default 1.2
 *
 * @arg overflowRight
 * @text ให้ล้นกรอบด้านขวา (px)
 * @desc v1.5 ส่วนล่างขวาที่อยู่นอกวงกลมแสดงได้ (เช่น ธนู) ; 0 = ตัดตามวงกลม
 * @type number
 * @default 0
 *
 * @arg backdrop
 * @text ฉากเต็มจอ (img/pictures)
 * @desc v1.7 ใส่ภาพฉากหลังเต็มจอ (เช่น JoinBG_CaveFront) → ไม่มีกรอบวงกลม ตัวละครเคลื่อนไหวเต็มจอ ; ภาพตัวละครต้องเรนเดอร์ตรงกับกล้องฉาก
 * @type file
 * @dir img/pictures
 * @default
 *
 * @arg stageX
 * @text ตำแหน่ง X ภาพตัวละคร (โหมดเต็มจอ)
 * @type number
 * @default 312
 *
 * @arg stageY
 * @text ตำแหน่ง Y ภาพตัวละคร (โหมดเต็มจอ)
 * @type number
 * @default 12
 *
 * @arg backdrop2
 * @text ช็อตที่ 2: ฉากเต็มจอ (img/pictures)
 * @desc v1.8 ถ้าใส่: ช็อตแรกเล่นจบ → เฟดดำ → ช็อตที่ 2 (เช่นโคลสอัพหน้า) เฟดเข้า วนจนกดปุ่ม ; ป้ายชื่อขึ้นในช็อตที่ 2
 * @type file
 * @dir img/pictures
 * @default
 *
 * @arg portrait2
 * @text ช็อตที่ 2: ภาพตัวละคร (img/pictures)
 * @type file
 * @dir img/pictures
 * @default
 *
 * @arg frames2
 * @text ช็อตที่ 2: ภาพแบ่งเฟรม
 * @default 1x1
 *
 * @arg blink2
 * @text ช็อตที่ 2: ภาพหลับตา (กระพริบ)
 * @desc v1.9 แผ่นเฟรมเหมือน portrait2 แต่หลับตา ; สุ่มกระพริบทุก 2.5–5 วินาที
 * @type file
 * @dir img/pictures
 * @default
 *
 * @arg stage2X
 * @text ช็อตที่ 2: ตำแหน่ง X
 * @type number
 * @default 0
 *
 * @arg stage2Y
 * @text ช็อตที่ 2: ตำแหน่ง Y
 * @type number
 * @default 0
 *
 * @arg shots
 * @text หลายช็อต (ขั้นสูง)
 * @desc v2.0 แทน backdrop/backdrop2: ช็อตคั่นด้วย ; แต่ละช็อต = ฉาก|ภาพตัวละคร|เฟรม|x|y|ภาพหลับตา|fade หรือ cut|ภาพยิ้ม|ภาพยิ้มหลับตา|เฟรมก่อนยิ้ม (v2.1 ช็อตสุดท้าย: ค่อยๆ ยิ้ม)|แสง (v2.3: ชื่อชุด เช่น JoinFX_ShrineSide@0.8 = _Rays/_Rays2/_Glow + ฝุ่น)  เฟรม: 8x6*48/15+13 (+N = เริ่มที่เฟรม N) ~N = วนจากเฟรม N (ช็อตสุดท้าย)
 * @type multiline_string
 * @default
 *
 * @arg emo
 * @text อีโมในช็อตสุดท้าย (v2.2)
 * @desc ภาพ img/animations|เฟรม|x|y|ขนาด%|หน่วงหลังเริ่มยิ้ม|วนซ้ำทุกกี่เฟรม (0 = ครั้งเดียว) เช่น TOR_Emo_Note2|5x3*15/15|760|170|130|0|0
 * @default
 *
 * @arg dim
 * @text ความมืดฉากหลัง (0-255)
 * @desc v1.6 ทำให้แผนที่ด้านหลังมืดลง โฟกัสเฉพาะคนที่เข้าทีม ; 0 = ไม่มืด
 * @type number
 * @max 255
 * @default 0
 *
 * @arg overflowLeft
 * @text ให้ล้นกรอบด้านซ้าย (px)
 * @type number
 * @default 0
 *
 * @command Leave
 * @text แจ้งสมาชิกออกจากปาร์ตี้
 * @arg name
 * @text ชื่อ (เว้นว่าง = คนที่ออกล่าสุด)
 * @default
 * @arg note
 * @text ข้อความบรรทัดล่าง
 * @default
 *
 * @help
 * Plugin Command "แจ้งสมาชิกออกจากปาร์ตี้": จอมืดลง ชื่อเฟดขึ้นกลางจอ
 *   "ได้ออกจากปาร์ตี้แล้ว" + Jingle แล้วจางหาย (Event รอจนจบ)
 *   ชื่อว่าง = ใช้ชื่อสมาชิกที่ถูกเอาออกจากปาร์ตี้ล่าสุด
 * Plugin Command "แสดงคัตซีนได้สมาชิก" — Event จะรอจนคัตซีนจบ
 * ภาพตัวละครสไลด์เข้ามา หายใจ/โยกเบาๆ มีแสงหมุนด้านหลัง ประกายลอย
 * ชื่อ + "เข้าร่วมทีมแล้ว!" ขึ้นด้านขวา จบเมื่อ Jingle จบ (สูงสุด MaxFrames)
 * กด OK ข้ามได้หลัง MinFrames
 * Plugin Command "ป้าย เข้าร่วมทีมแล้ว!" (v1.3) — แผ่นป้ายภาพ Caption_01–04 (UIset_07)
 *   ชื่อสีทอง + ข้อความ ใช้แทนกล่องข้อความตอนได้สมาชิก วางฝั่งตรงข้ามกับบัสต์โคลสอัปอัตโนมัติ
 *   กด OK / แตะ เพื่อไปต่อ (หลัง 0.6 วิ) หรือรอ Jingle จบ
 * Script: LR_JoinScene.show("Join_Kampang", "คำแพง", "นักธนูแห่งหมู่บ้าน")
 *
 * v2.5: ภาพเคลื่อนไหวแผ่นภาพในฉากเต็มจอ (เดินเข้าศาล ฯลฯ ที่ 15 fps) ผสมเฟรมถัดไปแบบค่อย ๆ จาง
 *       → เคลื่อนไหวลื่นขึ้นที่ 60 fps โดยไม่ต้องเรนเดอร์ภาพใหม่ (ตั้งที่ FrameBlend)
 *       ซ่อนป้ายชื่อแมพ (LR_MapNameHud) และมินิแมพระหว่างฉากเต็มจอ แล้วคืนค่าเมื่อจบ
 *       กล้องดันเข้าช้า ๆ ระหว่างช็อต (PushIn) ให้ฉากนิ่งดูเป็นภาพยนตร์
 *       NoBlend: ภาพที่ตัวละครเดินข้ามจอ (ระยะต่อเฟรมไกล) ไม่ผสมเฟรม กันเห็นซ้อนสองตัว
 *       SheetSwap: แผ่นภาพกว้างเกิน 4096px (JoinWalk_Profile / JoinWalk_BoonmaProfile 4644px) มือถือหลายรุ่นแสดงไม่ได้
 *       → ใช้ไฟล์ *_m ที่จัดเฟรมใหม่ 4x6 (3096x2640) แทนอัตโนมัติเมื่อมีไฟล์ (ไม่มีไฟล์ = ใช้ของเดิม ไม่ error)
 * v2.7: ขยิบตา (ผู้ใช้: "มองมาที่คนดู blinking ตาข้างหนึ่ง") — ช็อตสุดท้ายที่มีภาพยิ้ม: ยิ้มเสร็จ → หน่วง → ขยิบตาค้างครั้งเดียว
 *       → กลับไปกะพริบสองตาตามปกติ ; ตั้งคู่ภาพที่ Wink (ภาพขยิบตาใช้เฟรมเดียวกับภาพยิ้ม) ; โหลดแบบไม่ผ่านแคช ไม่มีไฟล์ = ไม่ขยิบ ไม่ error
 */
var LR_JoinScene = LR_JoinScene || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_JoinScene");
    // v2.4 ภาพหันตามเมาส์ (ค่าเริ่มอยู่ในโค้ด)
    const LOOK = {};
    String(P.Look === undefined ? "JoinFace_Kampang=3x3*7,JoinFace_Boonma=3x3*7" : P.Look).split(",").forEach(t => { const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v) LOOK[k] = v; });
    const ME = P.Me || "Party Join Jingle";
    const LEAVE_ME = P.LeaveMe || "Party leave";
    const MAXF = Number(P.MaxFrames || 480), MINF = Number(P.MinFrames || 90);
    let pending = null, active = null;

    LR_JoinScene.show = (pic, name, title, color) => { pending = { pic, name, title: title || "", color: color || "#c0396b" }; };
    LR_JoinScene.isBusy = () => !!pending || !!active;
    PluginManager.registerCommand("LR_JoinScene", "Show", function(a) {
        LR_JoinScene.show(a.picture, a.name, a.title, a.color);
        this.setWaitMode("lrJoin");
    });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrJoin") {
            if (LR_JoinScene.isBusy()) return true;
            this._waitMode = "";
            return false;
        }
        return _uwm.call(this);
    };

    const grad = (w, h, c) => {
        const b = new Bitmap(w, h), ctx = b.context;
        const g = ctx.createRadialGradient(w * 0.35, h * 0.5, 20, w * 0.35, h * 0.5, w * 0.8);
        g.addColorStop(0, "#fff1c4"); g.addColorStop(0.25, c); g.addColorStop(1, "#1a0610");
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); b.baseTexture.update(); return b;
    };
    const rays = () => {
        const s = 900, b = new Bitmap(s, s), ctx = b.context, c = s / 2;
        for (let i = 0; i < 18; i++) {
            const a0 = (i / 18) * Math.PI * 2, a1 = a0 + Math.PI / 30;
            const g = ctx.createRadialGradient(c, c, 0, c, c, c);
            g.addColorStop(0, "rgba(255,240,190,0.55)"); g.addColorStop(1, "rgba(255,240,190,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(c, c);
            ctx.arc(c, c, c, a0, a1); ctx.closePath(); ctx.fill();
        }
        b.baseTexture.update(); return b;
    };
    const spark = () => {
        const b = new Bitmap(24, 24), ctx = b.context, g = ctx.createRadialGradient(12, 12, 0, 12, 12, 12);
        g.addColorStop(0, "rgba(255,255,230,1)"); g.addColorStop(0.3, "rgba(255,220,120,0.8)"); g.addColorStop(1, "rgba(255,200,80,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, 24, 24); b.baseTexture.update(); return b;
    };

    class Sprite_LRJoin extends Sprite {
        constructor(d) {
            super();
            const W = Graphics.width, H = Graphics.height;
            this._t = 0; this._d = d;
            this._bg = new Sprite(grad(W, H, d.color)); this.addChild(this._bg);
            this._rays = new Sprite(rays()); this._rays.anchor.set(0.5); this._rays.x = W * 0.33; this._rays.y = H * 0.5;
            this._rays.blendMode = 1; this.addChild(this._rays);
            this._sparks = [];
            const sb = spark();
            for (let i = 0; i < 26; i++) {
                const s = new Sprite(sb); s.anchor.set(0.5); s.blendMode = 1; this.reset(s, true);
                this._sparks.push(s); this.addChild(s);
            }
            this._char = new Sprite(ImageManager.loadPicture(d.pic)); this._char.anchor.set(0.5, 1);
            this._char.y = H + 10; this.addChild(this._char);
            // banner
            const bw = 520, bm = new Bitmap(bw, 170);
            const ctx = bm.context, g = ctx.createLinearGradient(0, 0, bw, 0);
            g.addColorStop(0, "rgba(20,8,4,0)"); g.addColorStop(0.15, "rgba(20,8,4,0.8)"); g.addColorStop(1, "rgba(20,8,4,0.8)");
            ctx.fillStyle = g; ctx.fillRect(0, 30, bw, 110);
            ctx.fillStyle = "#e8c25a"; ctx.fillRect(60, 30, bw - 60, 3); ctx.fillRect(60, 137, bw - 60, 3);
            bm.baseTexture.update();
            bm.fontFace = $gameSystem.mainFontFace(); bm.outlineColor = "rgba(40,15,0,0.9)"; bm.outlineWidth = 6;
            bm.fontSize = 46; bm.textColor = "#fff4cf"; bm.drawText(d.name, 80, 36, bw - 100, 60, "left");
            bm.fontSize = 24; bm.textColor = "#ffd77a"; bm.drawText(d.title ? d.title + "  •  เข้าร่วมทีมแล้ว!" : "เข้าร่วมทีมแล้ว!", 82, 92, bw - 100, 40, "left");
            this._banner = new Sprite(bm); this._banner.y = H * 0.5 - 85; this.addChild(this._banner);
            this._flash = new Sprite(new Bitmap(W, H)); this._flash.bitmap.fillAll("white"); this._flash.opacity = 0; this.addChild(this._flash);
            this.opacity = 0;
            AudioManager.playMe({ name: ME, volume: 90, pitch: 100, pan: 0 });
        }
        reset(s, first) {
            const W = Graphics.width, H = Graphics.height;
            s.x = Math.random() * W * 0.75; s.y = first ? Math.random() * H : H + 20;
            s._vy = 0.4 + Math.random() * 1.2; s._ph = Math.random() * 6; s.scale.set(0.4 + Math.random() * 0.9);
        }
        meDone() {
            const b = AudioManager._meBuffer;
            return !b || (b.isReady() && !b.isPlaying());
        }
        isDone() {
            if (this._t >= MAXF) return true;
            if (this._t > 150 && this.meDone()) return true;
            return this._t > MINF && (Input.isTriggered("ok") || TouchInput.isTriggered());
        }
        update() {
            super.update();
            const t = ++this._t, W = Graphics.width, H = Graphics.height;
            const e = k => 1 - Math.pow(1 - Math.min(1, k), 3);
            if (this._ending) {
                this.opacity -= 16; if (this.opacity <= 0) this._finished = true; return;
            }
            this.opacity = Math.min(255, t * 16);
            this._rays.rotation += 0.004; this._rays.opacity = 150 + 60 * Math.sin(t / 30);
            const k = e((t - 6) / 34);
            this._char.x = W * 0.33 - 420 * (1 - k);
            const breathe = 1 + Math.sin(t / 28) * 0.012;
            this._char.scale.set(1 / breathe * 1.0 + (breathe - 1) * 0.3, breathe);
            this._char.rotation = Math.sin(t / 55) * 0.012;
            this._char.y = H + 10 - Math.sin(t / 40) * 3;
            const kb = e((t - 30) / 30);
            this._banner.x = W * 0.52 + 300 * (1 - kb); this._banner.opacity = 255 * kb;
            this._flash.opacity = t < 40 ? 0 : Math.max(0, 140 - (t - 40) * 10);
            for (const s of this._sparks) {
                s.y -= s._vy; s.x += Math.sin((t + s._ph * 30) / 40) * 0.4;
                s.opacity = 140 + 110 * Math.sin(t / 10 + s._ph);
                if (s.y < -20) this.reset(s, false);
            }
            if (this.isDone()) { this._ending = true; AudioManager.fadeOutMe(1); }
        }
    }

    const install = scene => {
        if (pending && !active) {
            active = new Sprite_LRJoin(pending); pending = null;
            scene.addChild(active);
        }
        if (active) {
            if (active._finished) { scene.removeChild(active); active.destroy(); active = null; }
        }
    };
    const _upd = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() { _upd.call(this); install(this); };
    const _busy = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() { return !active && _busy.call(this); };
    const _term = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { _term.call(this); if (active) { active = null; } };

    // ---- Leave banner (v1.1) ----
    const lastLeft = [];
    const _rm = Game_Party.prototype.removeActor;
    Game_Party.prototype.removeActor = function(id) {
        if (this._actors.includes(id) && $gameActors.actor(id)) lastLeft.push($gameActors.actor(id).name());
        _rm.call(this, id);
    };
    const _isetup = Game_Interpreter.prototype.setup;
    Game_Interpreter.prototype.setup = function(list, eventId) {
        if (this._depth === 0 && this === $gameMap._interpreter) lastLeft.length = 0;
        _isetup.call(this, list, eventId);
    };
    let pendingLeave = null, leaveSpr = null;
    LR_JoinScene.leave = (name, note) => {
        const n = name || lastLeft.splice(0).join(" และ ");
        pendingLeave = { name: n || "", note: note || "" };
    };
    PluginManager.registerCommand("LR_JoinScene", "Leave", function(a) {
        LR_JoinScene.leave(a.name, a.note);
        this.setWaitMode("lrJoin");
    });
    const _isBusy = LR_JoinScene.isBusy;
    LR_JoinScene.isBusy = () => _isBusy() || !!pendingLeave || !!leaveSpr;

    class Sprite_LRLeave extends Sprite {
        constructor(d) {
            super();
            const W = Graphics.width, H = Graphics.height;
            this._t = 0;
            this._dim = new Sprite(new Bitmap(W, H)); this._dim.bitmap.fillAll("black"); this._dim.opacity = 0;
            this.addChild(this._dim);
            const b = new Bitmap(W, 200);
            b.fontFace = $gameSystem.mainFontFace(); b.outlineColor = "rgba(0,0,0,0.9)"; b.outlineWidth = 6;
            b.fontSize = 44; b.textColor = "#fff4cf"; b.drawText(d.name, 0, 20, W, 60, "center");
            b.fontSize = 26; b.textColor = "#ffd77a"; b.drawText("ได้ออกจากปาร์ตี้แล้ว", 0, 84, W, 40, "center");
            if (d.note) { b.fontSize = 20; b.textColor = "#d8cbb0"; b.drawText(d.note, 0, 132, W, 32, "center"); }
            const ctx = b.context, g = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, 0);
            g.addColorStop(0, "rgba(232,194,90,0)"); g.addColorStop(0.5, "rgba(232,194,90,0.9)"); g.addColorStop(1, "rgba(232,194,90,0)");
            ctx.fillStyle = g; ctx.fillRect(W * 0.2, 80, W * 0.6, 2); b.baseTexture.update();
            this._text = new Sprite(b); this._text.y = H / 2 - 100; this._text.opacity = 0;
            this.addChild(this._text);
            AudioManager.playMe({ name: LEAVE_ME, volume: 90, pitch: 100, pan: 0 });
        }
        update() {
            super.update();
            const t = ++this._t;
            if (this._ending) {
                this._text.opacity -= 12; this._dim.opacity -= 8;
                if (this._dim.opacity <= 0 && this._text.opacity <= 0) this._finished = true;
                return;
            }
            this._dim.opacity = Math.min(150, t * 5);
            this._text.opacity = t < 20 ? 0 : Math.min(255, (t - 20) * 8);
            this._text.y = Graphics.height / 2 - 100 + Math.max(0, 20 - (t - 20) * 0.6);
            const b = AudioManager._meBuffer, done = !b || (b.isReady() && !b.isPlaying());
            if (t >= MAXF || (t > 150 && done) || (t > MINF && (Input.isTriggered("ok") || TouchInput.isTriggered()))) {
                this._ending = true; AudioManager.fadeOutMe(1);
            }
        }
    }
    const _upd2 = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _upd2.call(this);
        if (pendingLeave && !leaveSpr) { leaveSpr = new Sprite_LRLeave(pendingLeave); pendingLeave = null; this.addChild(leaveSpr); }
        if (leaveSpr && leaveSpr._finished) { this.removeChild(leaveSpr); leaveSpr.destroy(); leaveSpr = null; }
    };
    const _term2 = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { _term2.call(this); leaveSpr = null; };
    // ---- Caption plate (v1.3) ----
    // v2.0 รายการช็อตของโหมดเต็มจอ
    const lrShotsOf = d => {
        if (d.shots && d.shots.trim()) return d.shots.split(/;|\n/).map(x => x.trim()).filter(Boolean).map(x => {
            const p = x.split("|").map(v => (v || "").trim());
            return { bg: p[0], pic: p[1] || "", frames: p[2] || "1x1", x: Number(p[3] || 0), y: Number(p[4] || 0), blink: p[5] || "", trans: (p[6] || "fade").toLowerCase(), smile: p[7] || "", smileBlink: p[8] || "", smileAt: Number(p[9] || 60), fx: (p[10] || "").split("@")[0], fxK: Number((p[10] || "").split("@")[1] || 1) };
        });
        const out = [];
        if (d.backdrop) out.push({ bg: d.backdrop, pic: d.portrait, frames: d.frames, x: d.stageX, y: d.stageY, blink: "", trans: "fade" });
        if (d.backdrop && d.backdrop2) out.push({ bg: d.backdrop2, pic: d.portrait2, frames: d.frames2, x: d.stage2X, y: d.stage2Y, blink: d.blink2, trans: "fade" });
        return out;
    };
    const lrEmoOf = d => {   // v2.2 อีโม (แอนิเมชันแผ่นภาพ) ในช็อตสุดท้าย
        if (!d.emo || !d.emo.trim()) return null;
        const p = d.emo.split("|").map(v => (v || "").trim());
        return { name: p[0], frames: p[1] || "5x3*15/15", x: Number(p[2] || 760), y: Number(p[3] || 170), scale: Number(p[4] || 100) / 100, delay: Number(p[5] || 0), repeat: Number(p[6] || 0) };
    };
    let pendingCap = null, capSpr = null, lrDot = null;
    const P25 = PluginManager.parameters("LR_JoinScene");
    const FBLEND = Math.max(0, Math.min(1, P25.FrameBlend === undefined || P25.FrameBlend === "" ? 0.6 : Number(P25.FrameBlend)));
    const NOBLEND = new Set(String(P25.NoBlend === undefined ? "JoinWalk_Profile,JoinWalk_BoonmaProfile" : P25.NoBlend).split(",").map(t => t.trim()).filter(Boolean));
    const PUSH = Math.max(0, Math.min(0.2, P25.PushIn === undefined || P25.PushIn === "" ? 0.03 : Number(P25.PushIn)));
    // v2.6 ช็อต cut → จางต่อกัน + ปรับความสว่างรายฉาก
    const DISSOLVE = Math.max(0, Math.min(60, P25.CutDissolve === undefined || P25.CutDissolve === "" ? 14 : Number(P25.CutDissolve)));
    const FADE_DIS = Math.max(0, Math.min(90, P25.FadeDissolve === undefined || P25.FadeDissolve === "" ? 26 : Number(P25.FadeDissolve)));
    const INTRO_BLACK = P25.IntroBlack === "true";
    const LOOK_STILL = String(P25.LookMode || "still") !== "mouse";
    const SHOT_BRIGHT = {};
    String(P25.ShotBright === undefined ? "JoinBG_ShrineProfile=1.25" : P25.ShotBright).split(",").forEach(t => {
        const m = /^\s*([^=]+?)\s*=\s*([\d.]+)\s*$/.exec(t); if (m && Number(m[2]) > 0) SHOT_BRIGHT[m[1]] = Number(m[2]);
    });
    const brightFilter = k => {
        if (!k || k === 1 || !PIXI.filters || !PIXI.filters.ColorMatrixFilter) return null;
        const f = new PIXI.filters.ColorMatrixFilter(); f.brightness(k, false); return f;
    };
    // v2.5 แผ่นภาพสำรอง ≤4096px: โหลดล่วงหน้าแบบไม่ผ่านแคช (ไม่มีไฟล์ = ไม่ error, ใช้ภาพเดิม)
    const SWAP = {};
    String(P25.SheetSwap === undefined ? "JoinWalk_Profile=JoinWalk_Profile_m@4x6,JoinWalk_BoonmaProfile=JoinWalk_BoonmaProfile_m@4x6" : P25.SheetSwap)
        .split(",").forEach(t => { const m = /^\s*([^=]+?)\s*=\s*([^@]+?)\s*@\s*(\d+)\s*x\s*(\d+)\s*$/.exec(t); if (m) SWAP[m[1]] = { file: m[2], cols: +m[3], rows: +m[4], bmp: null }; });
    const swapOf = name => {
        const w = SWAP[name]; if (!w) return null;
        if (!w.bmp) { try { w.bmp = Bitmap.load("img/pictures/" + Utils.encodeURI(w.file) + ".png"); } catch (e) { delete SWAP[name]; return null; } }
        return w.bmp.isReady() && !w.bmp.isError() && w.bmp.width > 0 ? w : null;
    };
    // v2.7 ขยิบตาหลังยิ้ม: ภาพยิ้ม → ภาพขยิบ (โหลดไม่ผ่านแคช ไม่มีไฟล์ = ไม่ error)
    const WINK = {};
    String(P25.Wink === undefined ? "JoinFace_Kampang_Smile=JoinFace_Kampang_SmileWink" : P25.Wink).split(",").forEach(t => { const [k, v] = t.split("=").map(x => (x || "").trim()); if (k && v) WINK[k] = { file: v, bmp: null }; });
    const [WINK_DELAY, WINK_HOLD] = String(P25.WinkTiming || "24,32").split(",").map(x => Math.max(1, Number(x) || 0));
    const winkOf = name => {
        const w = WINK[name]; if (!w) return null;
        if (!w.bmp) { try { w.bmp = Bitmap.load("img/pictures/" + Utils.encodeURI(w.file) + ".png"); } catch (e) { delete WINK[name]; return null; } }
        return w.bmp.isReady() && !w.bmp.isError() && w.bmp.width > 0 ? w.bmp : null;
    };
    const lrPic = sh => { const w = swapOf(sh.pic); return w ? w.bmp : ImageManager.loadPicture(sh.pic); };
    const lrSpec = (sh, spec) => { const w = swapOf(sh.pic); return w ? String(spec).replace(/^\s*\d+\s*x\s*\d+/, w.cols + "x" + w.rows) : spec; };
    const HIDE_HUD = P25.HideHud === undefined || P25.HideHud === "" ? true : String(P25.HideHud) === "true";
    // v2.5 น้ำหนักผสมเฟรมถัดไป: เริ่มผสมในช่วงท้าย (1 - FBLEND) ของเฟรม แล้วไล่แบบ smoothstep
    const blendW = frac => { if (FBLEND <= 0) return 0; const a = 1 - FBLEND, x = Math.max(0, Math.min(1, (frac - a) / Math.max(0.0001, FBLEND))); return x * x * (3 - 2 * x); };
    PluginManager.registerCommand("LR_JoinScene", "Caption", function(a) {
        pendingCap = { name: String(a.name || ""), text: String(a.text === undefined ? "เข้าร่วมทีมแล้ว!" : a.text),
            image: String(a.image || "Caption_01"), scale: Math.max(20, Number(a.scale || 210)) / 100,
            x: String(a.x || "auto").trim(), y: Number(a.y || 540),
            portrait: String(a.portrait || ""), frames: String(a.frames || "3x2"), ring: String(a.ring || "Caption_Ring"),
            ringSize: Number(a.ringSize || 300), ringY: Number(a.ringY || 318), pScale: Number(a.portraitScale || 1.2),
            ovR: Number(a.overflowRight || 0), ovL: Number(a.overflowLeft || 0), dim: Math.max(0, Math.min(255, Number(a.dim || 0))), backdrop: String(a.backdrop || ""), stageX: Number(a.stageX === undefined || a.stageX === "" ? 312 : a.stageX), stageY: Number(a.stageY === undefined || a.stageY === "" ? 12 : a.stageY), backdrop2: String(a.backdrop2 || ""), portrait2: String(a.portrait2 || ""), frames2: String(a.frames2 || "1x1"), stage2X: Number(a.stage2X || 0), stage2Y: Number(a.stage2Y || 0), blink2: String(a.blink2 || ""), shots: String(a.shots || ""), emo: String(a.emo || "") };
        ImageManager.loadPicture(pendingCap.image);
        if (pendingCap.portrait) { ImageManager.loadPicture(pendingCap.portrait); ImageManager.loadPicture(pendingCap.ring); ImageManager.loadPicture(pendingCap.ring + "Line"); }
        if (pendingCap.backdrop) ImageManager.loadPicture(pendingCap.backdrop);
        if (lrEmoOf(pendingCap)) ImageManager.loadAnimation(lrEmoOf(pendingCap).name);
        lrShotsOf(pendingCap).forEach(sh => { ImageManager.loadPicture(sh.bg); if (sh.pic) { ImageManager.loadPicture(sh.pic); swapOf(sh.pic); } if (sh.blink) ImageManager.loadPicture(sh.blink); if (sh.smile) { ImageManager.loadPicture(sh.smile); winkOf(sh.smile); } if (sh.smileBlink) ImageManager.loadPicture(sh.smileBlink); if (sh.fx) ["_Rays", "_Rays2", "_Glow"].forEach(x => ImageManager.loadPicture(sh.fx + x)); });
        if (pendingCap.backdrop2) { ImageManager.loadPicture(pendingCap.backdrop2); if (pendingCap.portrait2) ImageManager.loadPicture(pendingCap.portrait2); if (pendingCap.blink2) ImageManager.loadPicture(pendingCap.blink2); }
        this.setWaitMode("lrJoin");
    });
    const _isBusy2 = LR_JoinScene.isBusy;
    LR_JoinScene.isBusy = () => _isBusy2() || !!pendingCap || !!capSpr;

    class Sprite_LRCaption extends Sprite {
        constructor(d) {
            super();
            this._t = 0; this._d = d;
            this._plate = new Sprite(ImageManager.loadPicture(d.image));
            this._plate.anchor.set(0.5);
            this.addChild(this._plate);
            this._text = new Sprite(); this._text.anchor.set(0.5); this.addChild(this._text);
            this._built = false;
            let cx = Graphics.width / 2;
            if (d.portrait || d.shots) { /* กรอบวงกลมกลางจอ → ป้ายกลางจอ */ }
            else if (d.x.toLowerCase() === "auto") {
                const cu = $gameTemp._lrCloseup;
                if (cu && cu.on && cu.bust) cx = cu.side === "left" ? Graphics.width * 0.64 : Graphics.width * 0.36;
            } else if (!isNaN(Number(d.x))) cx = Number(d.x);
            this.x = cx; this._y0 = d.y; this.y = d.y + 40;
            this.opacity = 0;
            if (d.dim > 0) {   // v1.6 ฉากหลังมืด โฟกัสคนที่เข้าทีม
                const W = Graphics.width, H = Graphics.height, b = new Bitmap(W, H), c = b.context;
                const g = c.createRadialGradient(W / 2, H * 0.5, 40, W / 2, H * 0.5, Math.max(W, H) * 0.7);
                g.addColorStop(0, "rgba(10,5,2,0.86)"); g.addColorStop(0.6, "rgba(4,2,1,0.93)"); g.addColorStop(1, "rgba(0,0,0,0.99)");
                c.fillStyle = g; c.fillRect(0, 0, W, H); b._baseTexture.update();
                this._dimSpr = new Sprite(b); this._dimSpr.opacity = 0;
            }
        }
        lrParseAnim(spec, pic) {
            const m = /(\d+)\s*x\s*(\d+)(?:\s*\*\s*(\d+)(?:\s*\/\s*(\d+))?)?(?:\s*\+\s*(\d+))?(?:\s*~\s*(\d+))?/i.exec(spec) || [0, 1, 1];
            const fw = Math.floor(pic.width / Number(m[1])), fh = Math.floor(pic.height / Number(m[2])), nf = Number(m[3] || 1);
            return { cols: Number(m[1]), fw, fh, n: nf, fps: Number(m[4] || 10), start: Number(m[5] || 0), loop: Math.min(nf - 1, Number(m[6] || 0)), cur: -1 };
        }
        buildStage() {   // v1.7 ฉากเต็มจอ ; v2.0 หลายช็อต (ตัด/เฟด) + เฟดจากดำ + กระพริบตา
            const d = this._d, shots = lrShotsOf(d);
            for (const sh of shots) {
                const bg = ImageManager.loadPicture(sh.bg); if (!bg.isReady()) return false;
                if (sh.pic && !ImageManager.loadPicture(sh.pic).isReady()) return false;
                if (sh.pic && SWAP[sh.pic]) { swapOf(sh.pic); const wb = SWAP[sh.pic] && SWAP[sh.pic].bmp; if (wb && !wb.isReady() && !wb.isError()) return false; }   // v2.5 รอแผ่นสำรอง
                if (sh.smile && WINK[sh.smile]) { winkOf(sh.smile); const kb = WINK[sh.smile] && WINK[sh.smile].bmp; if (kb && !kb.isReady() && !kb.isError()) return false; }   // v2.7 รอภาพขยิบตา
                for (const nm of [sh.blink, sh.smile, sh.smileBlink].concat(sh.fx ? ["_Rays", "_Rays2", "_Glow"].map(x => sh.fx + x) : [])) if (nm) { const bk = ImageManager.loadPicture(nm); if (!bk.isReady() && !bk.isError()) return false; }
            }
            // v2.3 ชั้นแสง: ลำแสง 2 ชั้นสลับกัน + แสงตะเกียงกะพริบ + ฝุ่นลอย (blend แบบบวกแสง)
            this._fxR1 = new Sprite(); this._fxR2 = new Sprite(); this._fxGl = new Sprite(); this._fxDust = new Sprite();
            [this._fxR1, this._fxR2, this._fxGl].forEach(sp => { sp.blendMode = 1; sp.visible = false; });
            if (!lrDot) { lrDot = new Bitmap(16, 16); const c = lrDot.context, g = c.createRadialGradient(8, 8, 0, 8, 8, 8); g.addColorStop(0, "rgba(255,236,200,1)"); g.addColorStop(0.4, "rgba(255,210,150,0.55)"); g.addColorStop(1, "rgba(255,200,140,0)"); c.fillStyle = g; c.fillRect(0, 0, 16, 16); lrDot._baseTexture.update(); }
            this._dust = [];
            for (let i = 0; i < 34; i++) { const ds = new Sprite(lrDot); ds.anchor.set(0.5); ds.blendMode = 1; ds._sd = Math.random(); this._fxDust.addChild(ds); this._dust.push(ds); }
            this._fxDust.visible = false; this._fxT = 0; this._flk = 1;
            const emo = lrEmoOf(d), eb = emo ? ImageManager.loadAnimation(emo.name) : null;
            if (eb && !eb.isReady() && !eb.isError()) return false;
            const st = new Sprite();
            this._stBack = new Sprite(); st.addChild(this._stBack);
            this._stBust = new Sprite(); st.addChild(this._stBust);
            this._stBust2 = new Sprite(); this._stBust2.visible = false; st.addChild(this._stBust2);   // v2.4 มุมถัดไป (ครอสเฟดตอนหัน)
            this._stSmile = new Sprite(); this._stSmile.visible = false; st.addChild(this._stSmile);   // v2.1 ภาพยิ้มซ้อนแล้วค่อยๆ เฟดขึ้น
            this._fxHolder = new Sprite(); st.addChild(this._fxHolder);   // v2.3 ชั้นแสง (ใส่ลูกใน buildStage)
            [this._fxR1, this._fxR2, this._fxGl, this._fxDust].forEach(sp => this._fxHolder.addChild(sp));
            if (emo && eb.isReady()) {   // v2.2
                const E = this.lrParseAnim(emo.frames, eb); E.def = emo; E.at = -1;
                this._stEmo = new Sprite(eb); this._stEmo.anchor.set(0.5); this._stEmo.visible = false; this._stEmo.scale.set(emo.scale);
                this._stEmo.x = emo.x; this._stEmo.y = emo.y; this._emo = E; st.addChild(this._stEmo);
            }
            const blk = new Sprite(new Bitmap(Graphics.width, Graphics.height)); blk.bitmap.fillAll("black"); blk.opacity = 255; st.addChild(blk);
            this._blk = blk; this._shots = shots; this._si = 0; this.lrSetShot(0);
            this._phase = -1; this._introT = 0;
            if (!INTRO_BLACK) { blk.opacity = 0; this._phase = shots.length <= 1 ? 2 : 0; }   // v2.6 จางจากแผนที่เข้าฉากเลย
            this._por = st; this._stageSpr = st; st.opacity = 0;
            if (shots.length > 1) { this._plate.visible = false; this._text.visible = false; }
            return true;
        }
        lrSetShot(i) {
            const sh = this._shots[i]; this._si = i;
            const bg = ImageManager.loadPicture(sh.bg), k = Graphics.width / bg.width;
            this._stBack.bitmap = bg; this._stBack.scale.set(k, k);
            if (sh.pic) {
                const pic = lrPic(sh), A = this.lrParseAnim(LOOK[sh.pic] || lrSpec(sh, sh.frames), pic);
                if (LOOK[sh.pic]) { A.look = true; A.start = Math.floor((A.n - 1) / 2); }
                this._stBust.visible = true; this._stBust.bitmap = pic; this._stBust.scale.set(k, k);
                this._stBust.x = sh.x * k; this._stBust.y = sh.y * k;
                const f0 = A.start; this._stBust.setFrame((f0 % A.cols) * A.fw, Math.floor(f0 / A.cols) * A.fh, A.fw, A.fh);
                this._anim = A; this._p2 = pic;
            } else { this._stBust.visible = false; this._anim = null; this._p2 = null; }
            this._blinkBmp = sh.blink ? ImageManager.loadPicture(sh.blink) : null; this._blinkAt = 90 + Math.randomInt(120); this._blinkT = 0;
            const okB = b => b && b.isReady() ? b : null;
            this._smileBmp = sh.smile && sh.pic ? okB(ImageManager.loadPicture(sh.smile)) : null;
            this._smileBlinkBmp = sh.smileBlink ? okB(ImageManager.loadPicture(sh.smileBlink)) : null;
            this._smileAt = sh.smileAt; this._smiled = false;
            this._winkBmp = this._smileBmp && sh.smile ? winkOf(sh.smile) : null; this._winkAt = -1; this._winkDone = false;   // v2.7
            if (this._fxR1) {   // v2.3
                const on = !!sh.fx, okb = n => { const b = ImageManager.loadPicture(n); return b.isReady() ? b : null; };
                const r1 = on ? okb(sh.fx + "_Rays") : null, r2 = on ? okb(sh.fx + "_Rays2") : null, gl = on ? okb(sh.fx + "_Glow") : null;
                [[this._fxR1, r1], [this._fxR2, r2], [this._fxGl, gl]].forEach(([sp, b]) => { sp.bitmap = b; sp.visible = !!b; if (b) sp.scale.set(Graphics.width / b.width, Graphics.width / b.width); });
                this._fxDust.visible = on; this._fxK = sh.fxK || 1;
                this._dust.forEach(ds => { ds.x = Math.random() * Graphics.width; ds.y = Math.random() * Graphics.height; ds._vx = 0.15 + Math.random() * 0.35; ds._vy = -0.05 - Math.random() * 0.2; ds.scale.set(0.35 + Math.random() * 0.9); });
            }
            this._stSmile.visible = false; this._stSmile.scale.set(this._stBust.scale.x, this._stBust.scale.y); this._stSmile.x = this._stBust.x; this._stSmile.y = this._stBust.y;
            if (this._stBust2) { this._stBust2.visible = false; this._stBust2.scale.set(this._stBust.scale.x, this._stBust.scale.y); this._stBust2.x = this._stBust.x; this._stBust2.y = this._stBust.y; }
            this._bgK = k; this._bgX0 = 0; this._look = 0; this._lookMx = undefined;
            if (this._anim && this._anim.look) { const k2 = k * 1.04; this._stBack.scale.set(k2, k2); this._bgX0 = (Graphics.width - bg.width * k2) / 2; this._stBack.x = this._bgX0; this._stBack.y = (Graphics.height - bg.height * k2) / 2; }
            else { this._stBack.x = 0; this._stBack.y = 0; }
            if (this._fxHolder) this._fxHolder.x = 0;
            this._stT = 0;
            // v2.6 ความสว่างรายฉาก (ฉาก + ตัวละครในช็อต)
            const bf = brightFilter(SHOT_BRIGHT[sh.bg]), fl = bf ? [bf] : null;
            [this._stBack, this._stBust, this._stBust2, this._stSmile].forEach(s => { if (s) s.filters = fl; });
        }
        lrMakeGhost(dur) {   // v2.6 ซ้อนภาพช็อตเดิมไว้บนสุด (ใต้ชั้นแสงใหม่) แล้วค่อย ๆ จางหาย
            const st = this._stageSpr; if (!st) return;
            if (this._ghost && this._ghost.parent) this._ghost.parent.removeChild(this._ghost);
            const g = new Sprite();
            const cp = (s, add) => {
                if (!s || !s.visible || !s.bitmap || s.opacity <= 0) return;
                const c = new Sprite(s.bitmap), fr = s._frame;
                if (fr) c.setFrame(fr.x, fr.y, fr.width, fr.height);
                c.x = s.x; c.y = s.y; c.scale.set(s.scale.x, s.scale.y); c.anchor.set(s.anchor.x, s.anchor.y);
                c.opacity = s.opacity; c.filters = s.filters; if (add) c.blendMode = 1;
                (add ? fx : g).addChild(c);
            };
            const fx = new Sprite();
            [this._stBack, this._stBust, this._stBust2, this._stSmile].forEach(s => cp(s, false));
            if (this._fxHolder) { fx.x = this._fxHolder.x; [this._fxR1, this._fxR2, this._fxGl].forEach(s => cp(s, true)); g.addChild(fx); }
            g.scale.set(st.scale.x, st.scale.y); g.x = st.x; g.y = st.y;   // คงขนาดซูมของช็อตเดิม (ช็อตใหม่เริ่มซูมจาก 1)
            const i = this._fxHolder ? st.children.indexOf(this._fxHolder) : -1;
            if (i >= 0) st.addChildAt(g, i); else st.addChild(g);
            this._ghost = g; this._ghostT = 0; this._ghostDur = Math.max(1, dur || DISSOLVE);
        }
        lrIsLast() { return this._si >= this._shots.length - 1; }
        lrShowPlate() { this._plate.visible = true; this._text.visible = true; this._plateT = 0; }
        buildPortrait() {
            const d = this._d;
            if (d.backdrop || (d.shots && d.shots.trim())) return this.buildStage();
            const pic = ImageManager.loadPicture(d.portrait), ring = ImageManager.loadPicture(d.ring);
            const line = ImageManager.loadPicture(d.ring + "Line");
            if (!pic.isReady() || !ring.isReady() || !(line.isReady() || line.isError())) return false;
            const D = d.ringSize, R = D / 2, rIn = R * 45.5 / 55;
            const g = new Sprite(); g.y = d.ringY - this._y0;   // พิกัดกึ่งกลางกรอบ (เทียบกับป้าย)
            const back = new Sprite(ring); back.anchor.set(0.5); back.scale.set(D / ring.width); g.addChild(back);
            // ตัวละคร: เฟรมแรก ฐานอยู่ขอบล่างในกรอบ
            const m = /(\d+)\s*x\s*(\d+)(?:\s*\*\s*(\d+)(?:\s*\/\s*(\d+))?)?(?:\s*~\s*(\d+))?/i.exec(d.frames) || [0, 1, 1];
            const fw = Math.floor(pic.width / Number(m[1])), fh = Math.floor(pic.height / Number(m[2]));
            const bust = new Sprite(pic); bust.setFrame(0, 0, fw, fh);
            const nf = Number(m[3] || 1);   // v1.6 ภาพเคลื่อนไหว
            this._anim = nf > 1 ? { cols: Number(m[1]), fw, fh, n: nf, fps: Number(m[4] || 10), loop: Math.min(nf - 1, Number(m[5] || 0)), cur: 0 } : null;
            const k = D * d.pScale / fh; bust.scale.set(k); bust.anchor.set(0.5, 1); bust.y = rIn * 0.98;
            // มาสก์: ในวงกลม + ทุกอย่างที่อยู่เหนือเส้นกึ่งกลางกรอบ (หัวโผล่พ้นกรอบ)
            const mask = new PIXI.Graphics();
            mask.beginFill(0xffffff); mask.drawCircle(0, 0, rIn); mask.drawRect(-Graphics.width, -Graphics.height, Graphics.width * 2, Graphics.height);
            // v1.5 ล้นกรอบด้านข้างครึ่งล่าง (เช่น ธนูของคำแพง)
            if (d.ovR > 0) mask.drawRect(rIn * 0.55, -1, R - rIn * 0.55 + d.ovR, rIn * 0.8);
            if (d.ovL > 0) mask.drawRect(-R - d.ovL, -1, R - rIn * 0.55 + d.ovL, rIn * 0.8);
            mask.endFill();
            g.addChild(mask); bust.mask = mask; g.addChild(bust);
            // ขอบกรอบครึ่งล่างทับตัวละคร (ให้ดูเหมือนตัวอยู่ในกรอบ)
            if (line.isReady()) {
                const front = new Sprite(line); front.anchor.set(0.5); front.scale.set(D / line.width);
                const fm = new PIXI.Graphics(); fm.beginFill(0xffffff); fm.drawRect(-R - 4, -2, D + 8, R + 8); fm.endFill();
                g.addChild(fm); front.mask = fm; g.addChild(front);
            }
            this._por = g; this._bust = bust; this._bustY = bust.y;
            this.addChildAt(g, 0);
            return true;
        }
        build() {
            if ((this._d.portrait || (this._d.shots && this._d.shots.trim())) && !this._por && !this.buildPortrait()) return;
            const pb = this._plate.bitmap; if (!pb.isReady()) return;
            const d = this._d, k = d.scale;
            this._plate.scale.set(k);
            const w = Math.round(pb.width * k), h = Math.round(pb.height * k);
            const b = new Bitmap(w, h);
            b.fontFace = $gameSystem.mainFontFace(); b.outlineColor = "rgba(30,12,2,0.95)"; b.outlineWidth = 6;
            b.fontSize = Math.round(h * 0.40);
            const nw = d.name ? b.measureTextWidth(d.name) : 0, gap = d.name && d.text ? b.fontSize * 0.35 : 0;
            const tw = d.text ? b.measureTextWidth(d.text) : 0, tot = nw + gap + tw;
            let x0 = (w - tot) / 2; const y0 = Math.round(h * 0.06);
            if (d.name) { b.textColor = "#ffd75e"; b.drawText(d.name, x0, y0, nw + 8, h * 0.88, "left"); x0 += nw + gap; }
            if (d.text) { b.textColor = "#fff6dc"; b.drawText(d.text, x0, y0, tw + 8, h * 0.88, "left"); }
            this._text.bitmap = b;
            this._built = true;
        }
        update() {
            super.update();
            if (!this._built) { this.build(); if (!this._built) return; }
            const t = ++this._t;
            if (this._ending) {
                this.opacity -= 20; this.y -= 1;
                if (this.opacity <= 0) this._finished = true;
                return;
            }
            const k = 1 - Math.pow(1 - Math.min(1, t / 18), 3);
            this.opacity = 255 * k; this.y = this._y0 + 40 * (1 - k);
            const pop = t < 18 ? 0.9 + 0.1 * k : 1 + Math.sin(t / 30) * 0.008;
            this.scale.set(pop);
            if (this._stageSpr) {   // v2.0 โหมดเต็มจอ: เล่นภาพ + สลับช็อต
                if (this._phase === -1) {   // จอดำก่อน แล้วค่อยเฟดเข้า
                    if (t > 20) { this._introT++; this._blk.opacity = Math.max(0, 255 - this._introT * 9); if (this._blk.opacity <= 0) this._phase = this.lrIsLast() ? 2 : 0; }
                    if (this._blk.opacity > 120) return;
                }
                const st = ++this._stT, A = this._anim, last = this.lrIsLast();
                if (PUSH > 0 && !(A && A.look && LOOK_STILL)) {   // v2.5 ดันกล้องเข้าช้า ๆ (easeInOut) ทั้งฉาก — v2.6 ไม่ซูมช็อตหน้านิ่ง (กันภาพสั่น)
                    const u = Math.min(1, st / 360), e = u * u * (3 - 2 * u), z = 1 + PUSH * e, S = this._stageSpr;
                    S.scale.set(z, z); S.x = (Graphics.width - Graphics.width * z) / 2; S.y = (Graphics.height - Graphics.height * z) * 0.4;
                }
                else if (A && A.look && LOOK_STILL && this._stageSpr.scale.x !== 1) { const S = this._stageSpr; S.scale.set(1, 1); S.x = 0; S.y = 0; }   // v2.6 ช็อตหน้านิ่ง: ไม่ซูม
                let fEnd = true;
                if (A) {
                    const f = A.start + Math.floor(st * A.fps / 60);
                    let i, frac = 0;
                    if (A.look) {   // v2.4 หันตามเมาส์ (มือถือ/ไม่ขยับเมาส์ = ส่ายเองช้าๆ)
                        const mx = TouchInput.x;
                        if (this._lookMx === undefined) { this._lookMx = mx; this._lookIdle = 999; }
                        if (mx !== this._lookMx) { this._lookMx = mx; this._lookIdle = 0; } else this._lookIdle++;
                        const auto = this._lookIdle > 240 || Utils.isMobileDevice();
                        const tgt = LOOK_STILL ? 0 : auto ? 0.42 * Math.sin(st / 160) : Math.max(-1, Math.min(1, (mx / Graphics.width) * 2 - 1));
                        if (LOOK_STILL) this._look = 0;   // v2.6 หันตรงนิ่ง: ใช้มุมกลางมุมเดียว ไม่ครอสเฟด
                        this._look += (tgt - this._look) * (auto ? 0.05 : 0.09);
                        const fp = (this._look + 1) / 2 * (A.n - 1);
                        i = Math.max(0, Math.min(A.n - 1, Math.floor(fp))); frac = i >= A.n - 1 ? 0 : fp - i;
                        this._stBack.x = this._bgX0 - this._look * 14;
                        if (this._fxHolder) this._fxHolder.x = -this._look * 9;
                        fEnd = st > 90;
                    }
                    else if (!last) { i = Math.min(f, A.n - 1); fEnd = f >= A.n; }
                    else i = f < A.n ? f : A.loop + (f - A.loop) % (A.n - A.loop);
                    // v2.5 ผสมเฟรมถัดไป (เฉพาะแผ่นภาพเคลื่อนไหวที่ไม่ใช่โหมดหันตามเมาส์)
                    let bj = -1, bw = 0;
                    const shNow = this._shots && this._shots[this._si];
                    if (!A.look && A.n > 1 && FBLEND > 0 && !(shNow && NOBLEND.has(shNow.pic))) {
                        const fpos = A.start + st * A.fps / 60, fr = fpos - Math.floor(fpos);
                        if (!last) bj = i + 1 < A.n && f < A.n - 1 ? i + 1 : -1;
                        else bj = i + 1 < A.n ? i + 1 : A.loop;
                        bw = bj >= 0 ? blendW(fr) : 0;
                    }
                    let blink = false;
                    if (last && this._blinkBmp && this._blinkBmp.isReady() && this._phase === 2) {
                        if (st >= this._blinkAt) { this._blinkT++; blink = true; if (this._blinkT > 7) { this._blinkT = 0; this._blinkAt = st + 150 + Math.randomInt(150); blink = false; } }
                    }
                    let wink = false;   // v2.7 ขยิบตาค้างครั้งเดียวหลังยิ้มเสร็จ
                    if (last && this._winkBmp && this._smiled && !this._winkDone && this._phase === 2) {
                        if (this._winkAt < 0) this._winkAt = st + WINK_DELAY;
                        if (st >= this._winkAt) { if (st < this._winkAt + WINK_HOLD) wink = true; else this._winkDone = true; }
                        if (blink && st >= this._winkAt - 8) { blink = false; this._blinkT = 0; }   // ไม่กะพริบชนกับขยิบ
                        this._blinkAt = Math.max(this._blinkAt, this._winkAt + WINK_HOLD + 90);
                    }
                    const want = wink ? this._winkBmp : blink ? this._blinkBmp : this._p2;
                    if (i !== A.cur || this._stBust.bitmap !== want) { A.cur = i; this._stBust.bitmap = want; this._stBust.setFrame((i % A.cols) * A.fw, Math.floor(i / A.cols) * A.fh, A.fw, A.fh); }
                    if (!A.look && this._stBust2) {   // v2.5 ซ้อนเฟรมถัดไป
                        const b2 = this._stBust2;
                        if (bw > 0.01 && bj >= 0 && !(this._stSmile && this._stSmile.visible)) {
                            b2.visible = true; if (b2.bitmap !== want) b2.bitmap = want;
                            if (b2._lrJ !== bj || b2._lrB !== want) { b2._lrJ = bj; b2._lrB = want; b2.setFrame((bj % A.cols) * A.fw, Math.floor(bj / A.cols) * A.fh, A.fw, A.fh); }
                            b2.opacity = 255 * bw;
                        } else b2.visible = false;
                    }
                    if (A.look) {   // v2.4 ครอสเฟดมุมถัดไป
                        const b2 = this._stBust2, j = i + 1;
                        if (frac > 0.02 && j < A.n) {
                            b2.visible = true; if (b2.bitmap !== want) b2.bitmap = want; if (b2._lrJ !== j || b2._lrB !== want) { b2._lrJ = j; b2._lrB = want; b2.setFrame((j % A.cols) * A.fw, Math.floor(j / A.cols) * A.fh, A.fw, A.fh); }
                            b2.opacity = 255 * frac;
                        } else b2.visible = false;
                    }
                    if (last && this._smileBmp && !this._smiled && st > this._smileAt) {   // v2.1 ค่อยๆ ยิ้ม (ครอสเฟด 30 เฟรม)
                        const sk = (st - this._smileAt) / 30, so = this._stSmile;
                        const sw = blink && this._smileBlinkBmp ? this._smileBlinkBmp : this._smileBmp;
                        if (sk < 1) { so.visible = true; so.bitmap = sw; so.setFrame((i % A.cols) * A.fw, Math.floor(i / A.cols) * A.fh, A.fw, A.fh); so.opacity = 255 * sk; }
                        else {   // จบครอสเฟด: สลับภาพหลักเป็นหน้ายิ้มถาวร
                            this._p2 = this._smileBmp; if (this._smileBlinkBmp) this._blinkBmp = this._smileBlinkBmp;
                            this._stBust.bitmap = sw; this._stBust.setFrame((i % A.cols) * A.fw, Math.floor(i / A.cols) * A.fh, A.fw, A.fh);
                            so.visible = false; this._smiled = true;
                        }
                    }
                }
                if (this._emo && last) {   // v2.2 เล่นอีโมตอนเริ่มยิ้ม (หรือเมื่อเข้าช็อตสุดท้าย)
                    const E = this._emo, so = this._stEmo;
                    if (E.at < 0) E.at = (this._smileBmp ? this._smileAt : 0) + E.def.delay;
                    const ef = Math.floor((st - E.at) * E.fps / 60);
                    if (ef < 0 || ef >= E.n) { so.visible = false; if (ef >= E.n && E.def.repeat > 0) E.at += Math.max(E.def.repeat, Math.ceil(E.n * 60 / E.fps)); }
                    else { so.visible = true; if (ef !== E.cur) { E.cur = ef; so.setFrame((ef % E.cols) * E.fw, Math.floor(ef / E.cols) * E.fh, E.fw, E.fh); } }
                }
                if (this._fxR1 && this._fxDust.visible) {   // v2.3 แสงเคลื่อนไหว
                    const ft = ++this._fxT, K = this._fxK;
                    this._fxR1.opacity = 255 * K * (0.62 + 0.22 * Math.sin(ft / 55));
                    this._fxR2.opacity = 255 * K * (0.62 + 0.22 * Math.sin(ft / 55 + Math.PI));
                    this._flk += (Math.random() - 0.5) * 0.18; this._flk = Math.max(0.55, Math.min(1, this._flk + (0.85 - this._flk) * 0.08));
                    this._fxGl.opacity = 255 * this._flk * Math.min(1, K + 0.2);
                    const W = Graphics.width, H = Graphics.height;
                    this._dust.forEach((ds, i) => {
                        ds.x += ds._vx + Math.sin(ft / 40 + i) * 0.25; ds.y += ds._vy + Math.cos(ft / 50 + i * 1.7) * 0.15;
                        if (ds.x > W + 10) ds.x = -10; if (ds.y < -10) ds.y = H + 10;
                        ds.opacity = (90 + 110 * (0.5 + 0.5 * Math.sin(ft / (18 + ds._sd * 20) + i))) * K;
                    });
                }
                if (this._ghost) {   // v2.6 จางช็อตเดิมออก (smoothstep)
                    const u = Math.min(1, ++this._ghostT / (this._ghostDur || Math.max(1, DISSOLVE)));
                    this._ghost.opacity = 255 * (1 - u * u * (3 - 2 * u));
                    if (u >= 1) { if (this._ghost.parent) this._ghost.parent.removeChild(this._ghost); this._ghost = null; }
                }
                if (this._phase === 0 && !last) {
                    const next = this._shots[this._si + 1];
                    if (next.trans === "cut" && fEnd) { if (DISSOLVE > 0) this.lrMakeGhost(DISSOLVE); this.lrSetShot(this._si + 1); if (this.lrIsLast()) { this._phase = 2; this.lrShowPlate(); } }
                    else if (fEnd && (!A || st > (A.n - A.start) * 60 / A.fps + 6)) {
                        if (FADE_DIS > 0) {   // v2.6 จางต่อกันแทนจุ่มดำ
                            this.lrMakeGhost(FADE_DIS); this.lrSetShot(this._si + 1);
                            if (this.lrIsLast()) { this._phase = 2; this.lrShowPlate(); }
                        } else { this._phase = 1; this._fadeT = 0; }
                    }
                }
                if (this._phase === 1) {
                    this._fadeT++; this._blk.opacity = Math.min(255, this._fadeT * 14);
                    if (this._fadeT === 22) { this.lrSetShot(this._si + 1); this._phase = 3; this._fadeT = 0; }
                } else if (this._phase === 3) {
                    this._fadeT++; this._blk.opacity = Math.max(0, 255 - this._fadeT * 10);
                    if (this._fadeT === 6 && this.lrIsLast()) this.lrShowPlate();
                    if (this._blk.opacity <= 0) this._phase = this.lrIsLast() ? 2 : 0;
                }
                if (this._plateT !== undefined && this._plateT < 20) { this._plateT++; const kp = this._plateT / 20; this._plate.opacity = this._text.opacity = 255 * kp; }
                const pressed = this._phase === 2 && st > 20 && (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered());
                if (pressed) this._ending = true;
                return;
            }
            if (this._bust && this._anim) {   // v1.6
                const A = this._anim, f = Math.floor(t * A.fps / 60);
                const i = f < A.n ? f : A.loop + (f - A.loop) % (A.n - A.loop);
                if (i !== A.cur) { A.cur = i; this._bust.setFrame((i % A.cols) * A.fw, Math.floor(i / A.cols) * A.fh, A.fw, A.fh); }
            }
            if (this._bust) {
                const kb = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 4) / 22)), 3);
                this._bust.y = this._bustY + 40 * (1 - kb) - Math.sin(t / 26) * 1.5;
            }
            const b = AudioManager._meBuffer, done = !b || (b.isReady() && !b.isPlaying());
            const pressed = t > 36 && (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered());
            if (this._d.backdrop) { if (pressed) this._ending = true; }   // v1.7 ฉากเต็มจอ: รอจนกดปุ่ม
            else if (t >= MAXF || (t > 150 && done) || pressed) this._ending = true;
        }
    }
    const _upd3 = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _upd3.call(this);
        if (pendingCap && !capSpr) {
            capSpr = new Sprite_LRCaption(pendingCap); pendingCap = null;
            const wl = this._windowLayer, idx = wl ? this.children.indexOf(wl) : -1;
            if (idx >= 0) this.addChildAt(capSpr, idx + 1); else this.addChild(capSpr);
            if (capSpr._dimSpr) this.addChildAt(capSpr._dimSpr, this.children.indexOf(capSpr));
        }
        if (capSpr && capSpr._dimSpr) capSpr._dimSpr.opacity = capSpr.opacity * capSpr._d.dim / 255;
        if (capSpr && capSpr._stageSpr) {
            if (!capSpr._stageSpr.parent) this.addChildAt(capSpr._stageSpr, this.children.indexOf(capSpr));
            capSpr._stageSpr.opacity = capSpr.opacity;
        }
        if (capSpr && capSpr._finished) { if (capSpr._dimSpr) { this.removeChild(capSpr._dimSpr); capSpr._dimSpr.destroy(); } if (capSpr._stageSpr) { this.removeChild(capSpr._stageSpr); capSpr._stageSpr.destroy(); } this.removeChild(capSpr); capSpr.destroy(); capSpr = null; }
        // v2.5 ซ่อน HUD แผนที่ระหว่างฉากเต็มจอ แล้วคืนค่าเดิมเมื่อจบ
        if (HIDE_HUD) {
            const on = !!(capSpr && capSpr._stageSpr);
            const huds = [this._lrMapName, this._lrMinimap].filter(Boolean);
            if (on) {
                if (!this._lrJoinHud) this._lrJoinHud = huds.map(h => [h, h.visible]);
                huds.forEach(h => { h.visible = false; });
            } else if (this._lrJoinHud) {
                this._lrJoinHud.forEach(([h, v]) => { if (h && !h._destroyed) h.visible = v; });
                this._lrJoinHud = null;
            }
        }
    };
    const _term3 = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { _term3.call(this); capSpr = null; pendingCap = null; };
})();
