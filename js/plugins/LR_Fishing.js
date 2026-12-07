/*:
 * @target MZ
 * @plugindesc v1.4 ตกปลา: เหวี่ยงเบ็ด → ปลาตอด → ฮุก → ฉากใต้น้ำสู้กับปลา (เกจสายตึง) → ดึงขึ้น → ผล
 * @author LR
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @param Fish
 * @text รายชื่อปลา
 * @type multiline_string
 * @desc 1 บรรทัด/ตัว: ชื่อ|ภาพใต้น้ำ|ปากx,y|ขนาดซม.min-max|แรง|สเกล|น้ำหนักสุ่ม|ไอเทมID|ภาพห้อย|จุดเกี่ยวx,y|สเกลห้อย
 * @default ปลาช่อน|Fish_Chon_Hook|1,261|25-70|1.4|0.5|40|0|Fish_Chon_Caught|103,0|0.3
 *
 * @param Frames
 * @text เฟรมตอนสู้ (v1.1)
 * @type multiline_string
 * @desc 1 บรรทัด/ปลา: ชื่อ|ภาพ@ปากx,y|ภาพ@x,y|... เฟรม 1-2 = ว่ายดิ้น, เฟรมสุดท้าย = พุ่ง
 * @default ปลาช่อน|Fish_Chon_Hook@1,261|Fish_Chon_Fight1@4,74|Fish_Chon_Fight2@5,198
 *
 * @param SpotImage
 * @text ภาพฉากเหนือน้ำ (pictures)
 * @default Fish_Spot_Market
 *
 * @param UnderImage
 * @text ภาพใต้น้ำ (pictures, ต่อกันซ้าย-ขวาได้)
 * @default Fish_Under_Market
 *
 * @param Poses
 * @text ภาพท่าคันคาก นั่ง|กระตุก|ดึง
 * @default Fish_Kankak_Sit|Fish_Kankak_Jerk|Fish_Kankak_Pull
 *
 * @param RodTips
 * @text ปลายคันเบ็ดของแต่ละท่า (x,y ในภาพ)
 * @default 645,131|648,66|680,97
 *
 * @param PoseXY
 * @text ตำแหน่งภาพท่าบนจอ x,y
 * @default 0,-80
 *
 * @param WaterY
 * @text ระดับผิวน้ำบนจอ (px)
 * @type number
 * @default 214
 *
 * @param HookWindow
 * @text เวลากดฮุกหลังทุ่นจม (เฟรม)
 * @type number
 * @default 40
 *
 * @command Start
 * @text เริ่มตกปลา
 * @arg fish
 * @text ปลาที่ตกได้ (ชื่อหรือลำดับ คั่นด้วย , ; ว่าง = ทุกตัว)
 * @default
 * @arg spot
 * @text ภาพฉากเหนือน้ำ (ว่าง = ค่าปลั๊กอิน)
 * @default
 * @arg under
 * @text ภาพใต้น้ำ (ว่าง = ค่าปลั๊กอิน)
 * @default
 * @arg repeat
 * @text ตกต่อได้เรื่อย ๆ (false = จบหลังได้ 1 ตัว/แพ้ 1 ครั้ง)
 * @type boolean
 * @default true
 * @arg canLose
 * @text สายขาดได้ (false = ขาดแล้วเริ่มสู้ใหม่)
 * @type boolean
 * @default true
 * @arg difficulty
 * @text ความยาก 1-5
 * @type number
 * @default 2
 * @arg switchId
 * @text Switch ผล (ON = จับได้)
 * @type switch
 * @default 0
 * @arg sizeVar
 * @text Variable ขนาดปลา (ซม.)
 * @type variable
 * @default 0
 * @arg weightVar
 * @text Variable น้ำหนักปลา (กรัม) (v1.3)
 * @type variable
 * @default 0
 * @arg fishVar
 * @text Variable ลำดับปลาที่ได้ (1,2,..)
 * @type variable
 * @default 0
 *
 * @help
 * ฉากตกปลาแบบ 川のぬし釣り:
 *  1) เหวี่ยง: เกจแรงวิ่งไป-กลับ กด OK/แตะจอ → ทุ่นตกไกลตามแรง
 *  2) รอ: เงาปลาว่ายเข้าหาเหยื่อ ตอด 1-3 ครั้ง (อย่าเพิ่งกด) → ทุ่นจม → กด OK ทันที = ติดเบ็ด
 *  3) สู้ (ฉากใต้น้ำ): กดค้าง = ดึงสาย (ปลาเข้าใกล้, สายตึงขึ้น) ปล่อย = ผ่อนสาย
 *     ปลามี "!" แดง = กำลังจะพุ่ง → ปล่อยมือ ; สายตึงเต็ม = ขาด ; ดึงถึงฝั่ง = ได้ปลา
 *  4) ดึงขึ้น: ปลาห้อยปลายสาย → หน้าต่างผล (ขนาด, สถิติใหม่, ไอเทม)
 *  Esc / ปุ่ม ✕ มุมขวาบน = เลิก (ตอนเหวี่ยง/รอ)
 *
 * ปลา (พารามิเตอร์ Fish) 1 บรรทัดต่อ 1 ตัว:
 *  ชื่อ|ภาพใต้น้ำ|ปากx,y|ขนาด min-max|แรง|สเกล|น้ำหนักสุ่ม|ไอเทมID|ภาพห้อย|จุดเกี่ยวx,y|สเกลห้อย
 *  - ภาพใต้น้ำหันหัวไปทางซ้าย ; ปากx,y = จุดเกี่ยวเบ็ดในภาพ
 *  - ภาพห้อย (ไม่บังคับ) = ปลาห้อยหัวขึ้น ; ว่าง = หมุนภาพใต้น้ำให้หัวขึ้นแทน
 *  - ไอเทมID 0 = ไม่ได้ไอเทม (บันทึกสถิติอย่างเดียว)
 *
 * Script: LR_Fishing.start({ fish:"1,2", repeat:false, canLose:false, switchId:5 })
 *         LR_Fishing.record("ปลาช่อน") → {count, max}
 * ภาพเสริม (ไม่มีก็ไม่ error): img/system/WaterNoise.png (น้ำบิด), img/particles/bubble1.png (ฟอง)
 * v1.4 ดึงปลาขึ้นจากน้ำ: น้ำแตกกระจายเป็นพัด (แบบ splash_sp ของ TRP) + ละอองหมอก + น้ำหยดจากตัวปลา
 *       ปลายิ่งใหญ่ (ขนาดเทียบช่วง min-max) ยิ่งกระเซ็นแรงและเยอะ ; ภาพหยดน้ำวาดด้วยโค้ด
 * เสียง RTP: Wind7 Water1 Water2 Water5 Splash Parry Dive Twine Break Item3 Jump1 Buzzer1
 */
(() => {
    "use strict";
    const NAME = "LR_Fishing";
    const P = PluginManager.parameters(NAME);
    const S = (k, d) => (P[k] !== undefined && String(P[k]).trim() !== "") ? String(P[k]).trim() : d;
    const N = (k, d) => { const v = Number(P[k]); return (P[k] === undefined || P[k] === "" || isNaN(v)) ? d : v; };
    // เพิ่มตะเพียนภายหลัง: ปลาตะเพียน|Fish_Barb_Hook|18,205|15-35|1.0|0.5|60|0||0,0|0.5
    const FISH_DEFAULT = "ปลาช่อน|Fish_Chon_Hook|1,261|25-70|1.4|0.5|40|0|Fish_Chon_Caught|103,0|0.3";
    const pair = (s, d) => { const a = String(s || "").split(",").map(Number); return [isNaN(a[0]) ? d[0] : a[0], isNaN(a[1]) ? d[1] : a[1]]; };
    function parseFish(src) {
        return String(src).split(/[\n;]/).map(t => t.trim()).filter(t => t && t.includes("|")).map(t => {
            const a = t.split("|").map(x => x.trim());
            const m = pair(a[2], [0, 0]), sz = String(a[3] || "10-30").split("-").map(Number);
            const ca = pair(a[9], [0, 0]);
            return { name: a[0], image: a[1], mx: m[0], my: m[1], min: sz[0] || 10, max: sz[1] || sz[0] || 30,
                power: Number(a[4]) || 1, scale: Number(a[5]) || 0.5, weight: Number(a[6]) || 10, item: Number(a[7]) || 0,
                caught: a[8] || "", cx: ca[0], cy: ca[1], cscale: Number(a[10]) || 0.3,
                wa: Number(String(a[11] || "").split(",")[0]) || 0.0098, wb: Number(String(a[11] || "").split(",")[1]) || 3.0 };
        });
    }
    let FISH = parseFish(S("Fish", ""));
    if (!FISH.length) FISH = parseFish(FISH_DEFAULT);
    const FRAMES = {};
    S("Frames", "ปลาช่อน|Fish_Chon_Hook@1,261|Fish_Chon_Fight1@4,74|Fish_Chon_Fight2@5,198").split(/[\n;]/).forEach(t => {
        const a = t.split("|").map(x => x.trim()); if (a.length < 2) return;
        FRAMES[a[0]] = a.slice(1).map(x => { const [img, xy] = x.split("@"); const m = pair(xy, [0, 0]); return { image: img.trim(), x: m[0], y: m[1] }; }).filter(f => f.image);
    });
    const SPOT = S("SpotImage", "Fish_Spot_Market");
    const UNDER = S("UnderImage", "Fish_Under_Market");
    const POSES = S("Poses", "Fish_Kankak_Sit|Fish_Kankak_Jerk|Fish_Kankak_Pull").split("|").map(s => s.trim());
    const TIPS = S("RodTips", "645,131|648,66|680,97").split("|").map(s => pair(s, [640, 100]));
    const PXY = pair(S("PoseXY", "0,-80"), [0, -80]);
    const WY = N("WaterY", 214);
    const HOOKWIN = N("HookWindow", 40);

    const se = (name, vol = 80, pitch = 100) => AudioManager.playSe({ name, volume: vol, pitch, pan: 0 });
    const rnd = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lerpColor = (c1, c2, t) => {
        const r = ((c1 >> 16) & 255) + (((c2 >> 16) & 255) - ((c1 >> 16) & 255)) * t;
        const g = ((c1 >> 8) & 255) + (((c2 >> 8) & 255) - ((c1 >> 8) & 255)) * t;
        const b = (c1 & 255) + ((c2 & 255) - (c1 & 255)) * t;
        return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b);
    };

    window.LR_Fishing = {
        fish: FISH,
        record(name) { const r = ($gameSystem && $gameSystem._lrFish) || {}; return r[name] || { count: 0, max: 0 }; },
        start(o = {}) {
            const sel = String(o.fish || "").split(",").map(s => s.trim()).filter(Boolean);
            let list = FISH.map((f, i) => Object.assign({ index: i + 1 }, f));
            if (sel.length) list = list.filter(f => sel.includes(f.name) || sel.includes(String(f.index)));
            if (!list.length) list = FISH.map((f, i) => Object.assign({ index: i + 1 }, f));
            const opt = {
                fishes: list, spot: o.spot || SPOT, under: o.under || UNDER,
                repeat: o.repeat === undefined ? true : (o.repeat === true || o.repeat === "true"),
                canLose: o.canLose === undefined ? true : (o.canLose === true || o.canLose === "true"),
                diff: clamp(Number(o.difficulty || 2) || 2, 1, 5),
                switchId: Number(o.switchId || 0), sizeVar: Number(o.sizeVar || 0), fishVar: Number(o.fishVar || 0), weightVar: Number(o.weightVar || 0)
            };
            $gameTemp._lrFishBusy = true;
            SceneManager.push(Scene_LRFishing);
            SceneManager.prepareNextScene(opt);
        }
    };

    PluginManager.registerCommand(NAME, "Start", function(a) {
        LR_Fishing.start(a);
        this.setWaitMode("lrFishing");
    });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrFishing") { if ($gameTemp._lrFishBusy) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };

    //-------------------------------------------------------------------------
    // v1.2 ปลาตัวอ่อน: ภาพบนตาข่าย mesh (PIXI.SimplePlane) ดัดเป็นคลื่นจากหัวไปหาง
    //  axis "x" = หัวอยู่ซ้าย หางขวา (ว่าย/สู้) ; "y" = หัวบน หางล่าง (ห้อยสาย)
    class Sprite_LRWave extends Sprite {
        constructor(axis) {
            super(); this._axis = axis || "x"; this._plane = null; this._amp = 10; this._speed = 0.15; this._k = 1.3; this._ph = Math.random() * 6; this._tintC = null;
        }
        setImage(bmp, ax, ay) {
            if (!bmp) return;
            if (!bmp.isReady()) { this._pending = [bmp, ax, ay]; return; }
            this._pending = null;
            const tex = new PIXI.Texture(bmp.baseTexture);
            if (!PIXI.SimplePlane) { this.bitmap = bmp; this.anchor.set(ax / bmp.width, ay / bmp.height); return; }
            if (!this._plane) { this._plane = new PIXI.SimplePlane(tex, 13, 6); this.addChild(this._plane); }
            else if (this._plane.texture.baseTexture !== tex.baseTexture) this._plane.texture = tex;
            this._w = bmp.width; this._h = bmp.height; this._plane.x = -ax; this._plane.y = -ay;
            if (this._tintC !== null) this._plane.tint = this._tintC;
        }
        setTint(c) { this._tintC = c; if (this._plane) this._plane.tint = c; }
        update() {
            super.update();
            if (this._pending && this._pending[0].isReady()) this.setImage(...this._pending);
            this.wave();
        }
        wave() {
            const pl = this._plane; if (!pl || !this._w) return;
            const buf = pl.geometry.getBuffer("aVertexPosition"); const d = buf.data; if (!d || d.length !== 13 * 6 * 2) return;
            this._ph += this._speed;
            const w = this._w, h = this._h, A = this._amp, K = this._k * Math.PI * 2, X = this._axis === "x";
            for (let j = 0; j < 6; j++) for (let i = 0; i < 13; i++) {
                const n = (j * 13 + i) * 2, x = i / 12 * w, y = j / 5 * h;
                const u = X ? i / 12 : j / 5, f = Math.pow(u, 1.5) * A * Math.sin(u * K - this._ph);
                // หางแกว่งเข้า-ออกจอ = หางแคบลงเล็กน้อยเป็นจังหวะ
                const sq = 1 - 0.06 * u * u * (0.5 + 0.5 * Math.cos(u * K - this._ph));
                if (X) { d[n] = x; d[n + 1] = h * 0.5 + (y - h * 0.5) * sq + f; }
                else { d[n] = w * 0.5 + (x - w * 0.5) * sq + f; d[n + 1] = y; }
            }
            buf.update();
        }
    }

    class Scene_LRFishing extends Scene_Base {
        prepare(o) { this._o = o; }
        create() {
            super.create();
            const o = this._o || LR_Fishing._lastOpt || { fishes: FISH.map((f, i) => Object.assign({ index: i + 1 }, f)), spot: SPOT, under: UNDER, repeat: true, canLose: true, diff: 2 };
            this._o = o;
            this._W = Graphics.width; this._H = Graphics.height;
            this._fishes = o.fishes;
            this._fishes.forEach(f => {
                f.bmp = ImageManager.loadPicture(f.image);
                f.cbmp = f.caught ? ImageManager.loadPicture(f.caught) : null;
                f.frames = (FRAMES[f.name] || [{ image: f.image, x: f.mx, y: f.my }]).map(fr => Object.assign({ bmp: ImageManager.loadPicture(fr.image) }, fr));
            });
            this._poseBmp = POSES.map(n => ImageManager.loadPicture(n));
            this._noiseBmp = Bitmap.load("img/system/WaterNoise.png");
            this._bubBmp = Bitmap.load("img/particles/bubble1.png");
            this.createSpot(); this.createUnder(); this.createUi();
            this._caughtAny = false; this._last = null;
        }
        createSpot() {
            const W = this._W;
            this._spot = new Sprite(); this.addChild(this._spot);
            this._spot.addChild(new Sprite(ImageManager.loadPicture(this._o.spot)));
            this._shadowLayer = new Sprite(); this._spot.addChild(this._shadowLayer);
            this._uwLine = new PIXI.Graphics(); this._spot.addChild(this._uwLine);
            this._kk = new Sprite(this._poseBmp[0]); this._kk.x = PXY[0]; this._kk.y = PXY[1]; this._spot.addChild(this._kk);
            this._hang = new Sprite_LRWave("y"); this._hang.visible = false; this._spot.addChild(this._hang);
            this._lineG = new PIXI.Graphics(); this._spot.addChild(this._lineG);
            this._fxG = new PIXI.Graphics(); this._spot.addChild(this._fxG);
            this._sprayL = new Sprite(); this._spot.addChild(this._sprayL); this._spray = [];   // v1.4
            this._ripples = [];
            this._shadows = [];
            this._W = W;
        }
        createUnder() {
            const W = this._W, H = this._H;
            this._under = new Sprite(); this._under.visible = false; this.addChild(this._under);
            this._uWorld = new Sprite(); this._under.addChild(this._uWorld);
            this._uBg = new TilingSprite(ImageManager.loadPicture(this._o.under)); this._uBg.move(0, 0, W, H); this._uWorld.addChild(this._uBg);
            this._bubLayer = new Sprite(); this._uWorld.addChild(this._bubLayer);
            this._uLine = new PIXI.Graphics(); this._under.addChild(this._uLine);
            this._big = new Sprite_LRWave("x"); this._under.addChild(this._big);
            this._warn = new Sprite(new Bitmap(60, 70)); this._warn.anchor.set(0.5, 1); this._warn.visible = false; this._under.addChild(this._warn);
            const wb = this._warn.bitmap; wb.fontFace = $gameSystem.mainFontFace(); wb.fontSize = 56; wb.outlineWidth = 8; wb.outlineColor = "rgba(0,0,0,0.9)"; wb.textColor = "#ff4040";
            wb.drawText("!", 0, 0, 60, 70, "center");
            this._bubbles = [];
        }
        createUi() {
            const W = this._W, H = this._H;
            this._gauge = new Sprite(new Bitmap(W, 130)); this._gauge.y = H - 130; this.addChild(this._gauge);
            this._msg = new Sprite(new Bitmap(W, 90)); this._msg.anchor.set(0.5, 0.5); this._msg.x = W / 2; this._msg.y = 150; this.addChild(this._msg);
            this._msgT = 0;
            this._help = new Sprite(new Bitmap(W, 44)); this._help.y = 8; this.addChild(this._help);
            this._close = new Sprite(new Bitmap(56, 56)); this._close.x = W - 66; this._close.y = 8; this.addChild(this._close);
            const cb = this._close.bitmap; const c = cb.context;
            c.fillStyle = "rgba(0,0,0,0.55)"; c.beginPath(); c.arc(28, 28, 24, 0, Math.PI * 2); c.fill();
            c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.moveTo(18, 18); c.lineTo(38, 38); c.moveTo(38, 18); c.lineTo(18, 38); c.stroke(); cb.baseTexture.update();
            this._panel = new Sprite(new Bitmap(W, H)); this._panel.visible = false; this.addChild(this._panel);
            this._flash = new ScreenSprite(); this._flash.setWhite(); this._flash.opacity = 0; this.addChild(this._flash);
        }
        start() {
            super.start();
            this.startFadeIn(24, false);
            this.setupNoise();
            this.enterCast();
        }
        isBusy() { return super.isBusy(); }
        terminate() { super.terminate(); $gameTemp._lrFishBusy = false; }

        // ---------- helpers ----------
        tip() { const i = this._kk.bitmap === this._poseBmp[1] ? 1 : this._kk.bitmap === this._poseBmp[2] ? 2 : 0; return [this._kk.x + TIPS[i][0], this._kk.y + TIPS[i][1]]; }
        setPose(i) { this._kk.bitmap = this._poseBmp[i]; }
        okTrig() { return Input.isTriggered("ok") || (TouchInput.isTriggered() && !this.inClose()); }
        holding() { return Input.isPressed("ok") || (TouchInput.isPressed() && !this.inClose()); }
        inClose() { return TouchInput.x > this._W - 76 && TouchInput.y < 72; }
        cancelTrig() { return Input.isTriggered("cancel") || TouchInput.isCancelled() || (TouchInput.isTriggered() && this.inClose()); }
        showMsg(text, color = "#ffffff", dur = 90) {
            const b = this._msg.bitmap; b.clear(); b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 46; b.outlineWidth = 8; b.outlineColor = "rgba(0,0,0,0.85)"; b.textColor = color;
            b.drawText(text, 0, 0, this._W, 90, "center"); this._msgT = dur; this._msg.scale.set(1.35); this._msg.opacity = 255;
        }
        setHelp(text) {
            if (this._helpText === text) return; this._helpText = text;
            const b = this._help.bitmap; b.clear(); if (!text) return;
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 24; b.outlineWidth = 5; b.outlineColor = "rgba(0,0,0,0.85)";
            b.drawText(text, 0, 0, this._W, 44, "center");
        }
        setupNoise() {
            this._dispOk = false;
        }
        tryDisp() {
            if (this._dispOk || !this._noiseBmp.isReady() || this._noiseBmp.isError() || !PIXI.filters || !PIXI.filters.DisplacementFilter) return;
            try {
                const tex = new PIXI.Texture(this._noiseBmp.baseTexture);
                tex.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT;
                this._disp = new PIXI.Sprite(tex); this._disp.scale.set(3, 3); this._disp.renderable = false;
                this._under.addChild(this._disp);
                this._dfilter = new PIXI.filters.DisplacementFilter(this._disp, 7);
                this._uWorld.filters = [this._dfilter];
                this._uWorld.filterArea = new PIXI.Rectangle(0, 0, this._W, this._H);
                const sd = new PIXI.Texture(this._noiseBmp.baseTexture);
                this._disp2 = new PIXI.Sprite(sd); this._disp2.scale.set(2, 2); this._disp2.renderable = false; this._spot.addChild(this._disp2);
            } catch (e) { console.warn(NAME, e); }
            this._dispOk = true;
        }
        pickFish() {
            const tot = this._fishes.reduce((s, f) => s + f.weight, 0); let r = Math.random() * tot;
            for (const f of this._fishes) { r -= f.weight; if (r <= 0) return f; }
            return this._fishes[0];
        }

        // ---------- phases ----------
        enterCast() {
            this._phase = "cast"; this._t = 0; this.setPose(0); this._hang.visible = false; this._panel.visible = false; this.resetZoom();
            this._bob = null; this._spot.visible = true; this._under.visible = false; this._close.visible = true;
            this.setHelp("กด OK / แตะจอ ตอนเกจได้ที่ เพื่อเหวี่ยงเบ็ด   (Esc = เลิก)");
            if (!this._shadows.length) for (let i = 0; i < 4; i++) this.spawnShadow();
        }
        spawnShadow() {
            const f = this.pickFish();
            const sp = new Sprite_LRWave("x"); sp.setTint(0x0a141e); sp.setImage(f.bmp, f.mx, f.my); sp._amp = 16; sp._speed = 0.12; sp.opacity = 0;
            const s = 0.13 * (f.scale / 0.5); sp.scale.set(s, s);
            const sh = { f, sp, x: rnd(460, 1040), y: rnd(300, 500), vx: 0, vy: 0, tx: 0, ty: 0, timer: 0, state: "roam", s, fade: 0 };
            sh.tx = sh.x; sh.ty = sh.y;
            this._shadowLayer.addChild(sp); this._shadows.push(sh);
            return sh;
        }
        updateShadows() {
            for (const sh of this._shadows.slice()) {
                const f = sh.f, sp = sh.sp;
                sp._speed = sh.state === "flee" ? 0.4 : sh.state === "bite" ? 0.5 : sh.state === "nibble" ? 0.25 : 0.12 + Math.hypot(sh.vx, sh.vy) * 0.08;
                let spd = 0.55;
                if (sh.state === "roam") {
                    if (--sh.timer <= 0 || Math.hypot(sh.tx - sh.x, sh.ty - sh.y) < 6) { sh.tx = rnd(440, 1060); sh.ty = rnd(290, 510); sh.timer = rnd(120, 260); }
                } else if (sh.state === "approach" || sh.state === "nibble" || sh.state === "bite") {
                    sh.tx = this._hx + (sh.side || 1) * 2; sh.ty = this._hy; spd = sh.state === "approach" ? 0.8 : 2;
                    if (sh.state === "nibble") { sh.tx += Math.sin(this._t * 0.5) * 3 * (sh.side || 1); }
                    if (sh.state === "bite") { sh.tx = this._hx + (sh.side || 1) * 10; sh.ty = this._hy + 14; }
                } else if (sh.state === "flee") { spd = 3.2; }
                const dx = sh.tx - sh.x, dy = sh.ty - sh.y, d = Math.hypot(dx, dy);
                if (d > 0.5) { sh.vx += (dx / d * spd - sh.vx) * 0.06; sh.vy += (dy / d * spd - sh.vy) * 0.06; } else { sh.vx *= 0.8; sh.vy *= 0.8; }
                sh.x += sh.vx; sh.y += sh.vy;
                if (Math.abs(sh.vx) > 0.15) sp.scale.x = sh.vx > 0 ? -sh.s : sh.s;
                sp.x = sh.x; sp.y = sh.y + Math.sin((this._t + sh.s * 999) * 0.05) * 2;
                sp.rotation = Math.sin(this._t * 0.15 + sh.s * 50) * 0.04;
                const targetOp = sh.state === "flee" ? 0 : 120; sp.opacity += (targetOp - sp.opacity) * 0.05;
                if (sh.state === "flee" && (sp.opacity < 4 || sh.x < 380 || sh.x > 1110)) { this._shadowLayer.removeChild(sp); this._shadows.splice(this._shadows.indexOf(sh), 1); this.spawnShadow(); }
            }
        }
        castLand() {
            se("Water1", 80, 100); this.ripple(this._bx, WY, 1);
            this._phase = "wait"; this._t = 0; this._waitT = rnd(90, 220); this._target = null;
            this.setHelp("รอปลากิน... ปลาตอดอย่าเพิ่งกด — ทุ่นจมเมื่อไรกด OK ทันที!");
        }
        // ---- v1.4 น้ำกระเซ็นตอนปลาขึ้นน้ำ ----
        sprayBmp() {
            if (Scene_LRFishing._dropBmp) return Scene_LRFishing._dropBmp;
            const b = new Bitmap(24, 24), c = b.context, g = c.createRadialGradient(12, 12, 0, 12, 12, 12);
            g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.85)"); g.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = g; c.fillRect(0, 0, 24, 24); b.baseTexture.update();
            const m = new Bitmap(64, 64), d = m.context, g2 = d.createRadialGradient(32, 32, 0, 32, 32, 32);
            g2.addColorStop(0, "rgba(255,255,255,0.55)"); g2.addColorStop(1, "rgba(255,255,255,0)");
            d.fillStyle = g2; d.fillRect(0, 0, 64, 64); m.baseTexture.update();
            return (Scene_LRFishing._dropBmp = { drop: b, mist: m });
        }
        addDrop(x, y, vx, vy, sc, life, tint, mist, g) {
            if (this._spray.length > 420) return;
            const B = this.sprayBmp(), sp = new Sprite(mist ? B.mist : B.drop);
            sp.anchor.set(0.5); sp.x = x; sp.y = y; sp.tint = tint; sp.scale.set(sc, sc * (mist ? 0.7 : 1.25));
            sp.blendMode = mist ? 0 : (Math.random() < 0.3 ? 1 : 0);
            this._sprayL.addChild(sp);
            this._spray.push({ sp, vx, vy, life, t: 0, g: g === undefined ? (mist ? -0.02 : 0.32) : g, mist, a0: mist ? 150 : 235 });
        }
        splashBurst(x, y, power) {
            const tints = [0xffffff, 0xe6f8ff, 0xbfebfb, 0xa9c4ff, 0x8fa0ff];
            const n = Math.round(62 * power);
            for (let i = 0; i < n; i++) {
                const a = rnd(-160, -20) * Math.PI / 180, sp = rnd(3.2, 9.5) * Math.sqrt(power);
                this.addDrop(x + rnd(-14, 14) * power, y + rnd(-4, 4), Math.cos(a) * sp, Math.sin(a) * sp,
                    rnd(0.2, 0.62) * (0.8 + power * 0.35), Math.round(rnd(40, 76)), tints[Math.floor(Math.random() * tints.length)], false);
            }
            // เสาน้ำตรงกลาง (ปลาใหญ่)
            const m = Math.round(14 * Math.max(0, power - 0.6));
            for (let i = 0; i < m; i++) this.addDrop(x + rnd(-8, 8), y, rnd(-0.8, 0.8), -rnd(8, 13) * Math.sqrt(power), rnd(0.35, 0.7), Math.round(rnd(40, 60)), 0xe6f8ff, false);
            for (let i = 0; i < Math.round(6 * power); i++)
                this.addDrop(x + rnd(-40, 40) * power, y - rnd(0, 20), rnd(-0.6, 0.6), -rnd(0.2, 0.9), rnd(1.2, 2.4) * power, Math.round(rnd(50, 80)), 0xdff4ff, true);
        }
        updateSpray() {
            if (!this._spray || !this._spray.length) return;
            for (const d of this._spray) {
                d.t++; d.vx *= d.mist ? 0.98 : 0.985; d.vy += d.g; d.sp.x += d.vx; d.sp.y += d.vy;
                if (!d.mist && d.sp.y > WY + 6 && d.vy > 0) { d.t = d.life; if (Math.random() < 0.25) this.ripple(d.sp.x, WY, 0.25); }
                const left = d.life - d.t;
                d.sp.opacity = d.a0 * Math.min(1, left / (d.mist ? 30 : 10)) * (d.mist ? Math.min(1, d.t / 8) : 1);
                if (d.mist) d.sp.scale.x *= 1.006, d.sp.scale.y *= 1.006;
            }
            for (const d of this._spray.filter(d => d.t >= d.life)) this._sprayL.removeChild(d.sp);
            this._spray = this._spray.filter(d => d.t < d.life);
        }
        ripple(x, y, k) { this._ripples.push({ x, y, r: 4, a: 0.9 * k, k }); }
        flee(text) {
            if (this._target) { const sh = this._target; sh.state = "flee"; sh.tx = sh.x + (sh.x > this._hx ? 400 : -400) * (Math.random() < 0.5 ? 1 : -1); sh.ty = sh.y + rnd(-40, 60); }
            this._target = null; this._dip = 0;
            if (text) this.showMsg(text, "#ffd0a0", 80);
            this._phase = "wait"; this._t = 0; this._waitT = rnd(120, 260);
            this.setHelp("รอปลากิน... ปลาตอดอย่าเพิ่งกด — ทุ่นจมเมื่อไรกด OK ทันที!");
        }
        hooked() {
            const sh = this._target; this._fish = sh.f;
            const f = sh.f; const u = Math.pow(Math.random(), 1.6);
            this._size = Math.round((f.min + (f.max - f.min) * u) * 10) / 10;
            this._sizeK = 0.8 + 0.45 * ((this._size - f.min) / Math.max(1, f.max - f.min));
            se("Parry", 90, 110); this.setPose(1); this._flash.opacity = 140;
            this.showMsg("ติดเบ็ด!", "#ffe14d", 70);
            this._shadowLayer.removeChild(sh.sp); this._shadows.splice(this._shadows.indexOf(sh), 1);
            this._target = null; this._phase = "hooked"; this._t = 0; this.setHelp("");
        }
        enterFight() {
            const W = this._W, H = this._H, f = this._fish;
            this._spot.visible = false; this._under.visible = true; this._close.visible = false;
            this._D = 72; this._T = 0; this._Sx = 100; this._dashT = rnd(150, 240); this._warnT = 0; this._dashF = 0; this._snap = false;
            const k = 0.7 + 0.15 * (this._o.diff || 2); this._pw = f.power * k;
            this._frame = -1; this.setFrame(0);
            const s = f.scale * this._sizeK; this._big.scale.set(s, s); this._bigS = s; this._big.opacity = 255;
            this._fx = 300 + this._D * 6.2; this._fy = 330; this._fvx = 0;
            this._phase = "fight"; this._t = 0;
            this.setHelp("กดค้าง = ดึงสาย   ปล่อย = ผ่อนสาย   เห็น ! แดง = ปลาจะพุ่ง ปล่อยมือ!");
            for (let i = 0; i < 14; i++) this.spawnBubble(rnd(0, W), rnd(80, H), true);
        }
        setFrame(i) {
            const fr = this._fish.frames, k = clamp(i, 0, fr.length - 1);
            if (k === this._frame) return; this._frame = k;
            const F = fr[k]; this._big.setImage(F.bmp, F.x, F.y);
        }
        spawnBubble(x, y, small) {
            const sp = new Sprite(this._bubBmp.isReady() && !this._bubBmp.isError() ? this._bubBmp : this.circleBmp());
            sp.anchor.set(0.5, 0.5); const s = small ? rnd(0.15, 0.45) : rnd(0.35, 0.8); sp.scale.set(s, s); sp.opacity = rnd(120, 220);
            this._bubLayer.addChild(sp);
            this._bubbles.push({ sp, x, y, vy: -rnd(0.8, 2.2) * (small ? 0.8 : 1.3), ph: rnd(0, 6) });
        }
        circleBmp() {
            if (!this._cb) { this._cb = new Bitmap(24, 24); const c = this._cb.context; c.strokeStyle = "rgba(220,250,255,0.9)"; c.lineWidth = 2; c.beginPath(); c.arc(12, 12, 9, 0, Math.PI * 2); c.stroke(); c.fillStyle = "rgba(255,255,255,0.8)"; c.fillRect(7, 6, 3, 3); this._cb.baseTexture.update(); }
            return this._cb;
        }
        updateBubbles() {
            if (this._t % 9 === 0) this.spawnBubble(rnd(0, this._W), this._H + 20, true);
            for (const b of this._bubbles.slice()) {
                b.y += b.vy; b.x += Math.sin(this._t * 0.06 + b.ph) * 0.5 - (this._fvx || 0) * 0.3;
                b.sp.x = b.x; b.sp.y = b.y;
                if (b.y < 18) { b.sp.opacity -= 25; }
                if (b.y < 0 || b.sp.opacity <= 0) { this._bubLayer.removeChild(b.sp); this._bubbles.splice(this._bubbles.indexOf(b), 1); }
            }
        }
        updateFight() {
            const W = this._W;
            const hold = !this._snap && this.holding();
            if (!this._snap) {
                if (this._warnT > 0) { if (--this._warnT === 0) { this._dashF = Math.round(rnd(45, 85) * (0.55 + 0.45 * this._Sx / 100)); se("Water5", 70, 70); for (let i = 0; i < 8; i++) this.spawnBubble(this._fx + rnd(0, 120), this._fy + rnd(-40, 40), false); } }
                else if (this._dashF > 0) { this._dashF--; if (this._dashF === 0) this._dashT = rnd(140, 260); }
                else if (--this._dashT <= 0) { this._warnT = 36; se("Buzzer1", 50, 150); }
                const sf = 0.35 + 0.65 * this._Sx / 100;
                const pull = (this._dashF > 0 ? 1.4 : 0.35) * this._pw * sf;
                if (hold) {
                    this._D -= 0.4 - pull * 0.15;
                    this._T += 0.25 + pull * 1.1;
                    this._Sx -= this._dashF > 0 ? 0.38 : 0.2;
                    if (this._t % 16 === 0) se("Twine", 40, 140 + Math.round(this._T * 0.4));
                } else {
                    this._D += pull * 0.35;
                    this._T -= 1.6;
                    this._Sx += 0.03;
                }
                this._D = clamp(this._D, 0, 100); this._T = clamp(this._T, 0, 100); this._Sx = clamp(this._Sx, 0, 100);
                if (this._T >= 100) this.snapLine();
                else if (this._D <= 0) { this.landFish(); return; }
            }
            // fish motion
            const tx = this._snap ? W + 400 : 260 + this._D * 6.4 + (this._dashF > 0 ? 60 : 0);
            const ty = 300 + Math.sin(this._t * 0.025) * 70 + Math.sin(this._t * 0.071) * 25 + this._D * 0.6;
            const ox = this._fx;
            this._fx += (tx - this._fx) * (this._snap ? 0.03 : 0.06); this._fy += (ty - this._fy) * 0.05;
            this._fvx = this._fx - ox;
            let sx = 0, sy = 0;
            if (this._warnT > 0) { sx = Math.sin(this._t * 2.1) * 5; }
            if (this._dashF > 0) { sx = Math.sin(this._t * 1.3) * 3; sy = Math.cos(this._t * 1.7) * 3; }
            this._big.x = this._fx + sx; this._big.y = this._fy + sy;
            // v1.1 เฟรม: ปกติสลับ 0/1 (ดึงอยู่ = เร็วขึ้น) ; จะพุ่ง/พุ่ง = สลับเฟรมสุดท้ายกับ 0
            const nF = this._fish.frames.length;
            if (this._warnT > 0 || this._dashF > 0) this.setFrame(Math.floor(this._t / 6) % 2 ? nF - 1 : 0);
            else this.setFrame(nF > 1 ? Math.floor(this._t / (hold ? 12 : 20)) % Math.min(2, nF) : 0);
            this._big.rotation = Math.sin(this._t * (this._dashF > 0 ? 0.6 : 0.18)) * (this._dashF > 0 ? 0.12 : 0.05) + (this._snap ? 0 : (hold ? -0.06 : 0.03));
            // v1.2 คลื่นลำตัว: ปกติช้า, ดึงอยู่ = ดิ้นแรงขึ้น, จะพุ่ง/พุ่ง = สะบัดแรง, สายขาด = ว่ายหนี
            const wv = this._snap ? [22, 0.32] : this._dashF > 0 ? [34, 0.55] : this._warnT > 0 ? [28, 0.45] : hold ? [20, 0.3] : [14, 0.16];
            this._big._amp += (wv[0] - this._big._amp) * 0.15; this._big._speed += (wv[1] - this._big._speed) * 0.15;
            if (this._snap) { this._big.scale.x = -this._bigS; this._big.opacity -= 3; }
            this._warn.visible = this._warnT > 0 && (this._t % 8 < 6); this._warn.x = this._big.x + 60; this._warn.y = this._big.y - 60;
            // background parallax
            this._uBg.origin.x += 0.4 + this._fvx * 0.5;
            if (this._disp) { this._disp.x += 1.2; this._disp.y += 0.6; }
            this.updateBubbles();
            // line
            const g = this._uLine; g.clear();
            if (!this._snap) {
                const lx = 120, ly = -4, mx = this._big.x, my = this._big.y;
                const sag = (1 - this._T / 100) * 90 + 6;
                const col = lerpColor(0xf4f4f4, 0xff3030, Math.pow(this._T / 100, 1.5));
                const blink = this._T > 82 && this._t % 6 < 3;
                g.lineStyle(blink ? 3 : 2, blink ? 0xffffff : col, 0.95);
                const vib = this._T > 70 ? Math.sin(this._t * 3) * (this._T - 70) * 0.08 : 0;
                g.moveTo(lx, ly); g.quadraticCurveTo((lx + mx) / 2 + vib, (ly + my) / 2 + sag, mx, my);
            }
            this.drawFightGauge(hold);
            if (this._snap && --this._snapT <= 0) this.afterSnap();
        }
        snapLine() {
            this._snap = true; this._snapT = 100; se("Break", 90, 110); this._flash.opacity = 120;
            this._warnT = 0; this._dashF = 0; this._warn.visible = false;
            this.showMsg("สายขาด!", "#ff6060", 100);
            this._uLine.clear(); this.setHelp("");
        }
        afterSnap() {
            if (!this._o.canLose) {
                this._snap = false; this._T = 0; this._D = 72; this._big.scale.x = this._bigS; this._big.opacity = 255; this._fx = 900;
                this._dashT = rnd(150, 240);
                this.showMsg("ผูกสายใหม่... สู้อีกครั้ง!", "#ffffff", 90);
                this.setHelp("กดค้าง = ดึงสาย   ปล่อย = ผ่อนสาย   เห็น ! แดง = ปลาจะพุ่ง ปล่อยมือ!");
                return;
            }
            this._last = { ok: false, fish: this._fish, size: 0 };
            this.backToSpot();
            this.showMsg("ปลาหลุดไปแล้ว...", "#d0e0ff", 90);
            this._phase = "lost"; this._t = 0;
        }
        backToSpot() {
            this._under.visible = false; this._spot.visible = true; this._flash.opacity = 200; this._gauge.bitmap.clear();
            this._bob = null; this.setPose(0); this._close.visible = true;
            for (const b of this._bubbles) this._bubLayer.removeChild(b.sp); this._bubbles = [];
        }
        landFish() {
            se("Water5", 90, 100); se("Item3", 70, 110);
            this.backToSpot(); this.setPose(2); this.setHelp(""); this._uwLine.clear();
            const f = this._fish;
            this._hang.visible = true; this._hang.opacity = 255;
            if (f.cbmp) { this._hang._axis = "y"; this._hang.setImage(f.cbmp, f.cx, f.cy); this._hangRot = 0; const s = f.cscale * this._sizeK; this._hang.scale.set(s, s); }
            else { this._hang._axis = "x"; this._hang.setImage(f.bmp, f.mx, f.my); this._hangRot = Math.PI / 2; const s = f.scale * 0.6 * this._sizeK; this._hang.scale.set(s, s); }
            this._hx0 = this._bx; this._phase = "land"; this._t = 0;
            this.ripple(this._bx, WY, 1.4); this.ripple(this._bx, WY, 0.8);
            // v1.4 น้ำแตกกระจาย: แรงตามขนาดปลา (0 = เล็กสุด, 1 = ใหญ่สุดของชนิดนั้น)
            const big = clamp((this._size - f.min) / Math.max(1, f.max - f.min), 0, 1);
            this._splashP = 0.7 + big * 0.9;
            this.splashBurst(this._bx, WY, this._splashP);
            se("Splash", 70 + Math.round(big * 25), 100 - Math.round(big * 25));
            if (big >= 0.6) { this.ripple(this._bx, WY, 2.2); se("Water2", 75, 80); }
            this.showMsg("ได้ปลาแล้ว!", "#ffe14d", 80);
        }
        updateLand() {
            const t = this._t, [tx, ty] = this.tip();
            const u = clamp(t / 50, 0, 1), e = 1 - Math.pow(1 - u, 3);
            // ปลาลอยจากผิวน้ำขึ้นไปห้อยที่ปลายคัน (สายยาว 40px)
            const endX = tx, endY = ty + 40;
            const hx = this._hx0 + (endX - this._hx0) * e, hy = (WY + 30) + (endY - WY - 30) * e - Math.sin(u * Math.PI) * 60;
            const swing = Math.sin(t * 0.09) * 0.35 * Math.exp(-t / 140);
            this._hang.x = hx; this._hang.y = hy; this._hang.rotation = this._hangRot + swing;
            // ดิ้นแรงตอนเพิ่งขึ้นจากน้ำ แล้วค่อย ๆ อ่อนลง (ดิ้นเป็นพัก ๆ)
            const burst = (t % 90) < 30 ? 1 : 0.35;
            this._hang._amp = (10 + 40 * Math.exp(-t / 70)) * burst * (this._fish.cbmp ? 1 : 0.6); this._hang._speed = 0.22 + 0.3 * Math.exp(-t / 70);
            if (t === 1) se("Jump1", 80, 90);
            const g = this._lineG; g.clear(); g.lineStyle(2, 0xf8f8f0, 0.95); g.moveTo(tx, ty); g.lineTo(hx, hy);
            if (t > 30 && t % 6 === 0 && t < 120) { this.drops = true; }
            // v1.4 ระลอกสองตอนหางพ้นน้ำ + น้ำหยดจากตัวปลา
            if (t === 10) this.splashBurst(hx, WY, (this._splashP || 1) * 0.45);
            if (t < 110 && t % 3 === 0) {
                const k = this._splashP || 1, nd = t < 40 ? 3 : 1;
                for (let i = 0; i < nd; i++) this.addDrop(hx + rnd(-18, 18) * k, hy + rnd(-30, 30) * k, rnd(-0.4, 0.4), rnd(0, 1.2), rnd(0.18, 0.4), 50, 0xe6f8ff, false, 0.3);
            }
            if (t === 70) this.showResult(true);
        }
        showResult(ok) {
            const f = this._fish, size = this._size;
            this._weight = f.wa * Math.pow(size, f.wb) * (0.92 + Math.random() * 0.16);
            $gameSystem._lrFish = $gameSystem._lrFish || {};
            const rec = $gameSystem._lrFish[f.name] || { count: 0, max: 0 };
            const isNew = this._weight > (rec.maxW || 0);
            rec.count++; rec.max = Math.max(rec.max, size); rec.maxW = Math.max(rec.maxW || 0, this._weight); $gameSystem._lrFish[f.name] = rec;
            let itemName = "";
            if (f.item > 0 && $dataItems[f.item]) { $gameParty.gainItem($dataItems[f.item], 1); itemName = $dataItems[f.item].name; }
            this._caughtAny = true; this._last = { ok: true, fish: f, size, weight: this._weight };
            this.applyResult();
            // v1.3 ซูมไปที่ปลา + บอกน้ำหนัก
            const W = this._W, H = this._H, b = this._panel.bitmap; b.clear();
            const hg = this._hang, hb = hg.bitmap || (f.cbmp || f.bmp);
            const hH = f.cbmp ? f.cbmp.height * hg.scale.y : f.bmp.width * hg.scale.x;
            this._zoomZ = clamp(430 / Math.max(60, hH), 1.15, 2.3);
            this._zoomC = [hg.x, hg.y + hH * 0.5]; this._zoomT = [W * 0.34, H * 0.52]; this._zoomK = 0;
            const wt = this._weight, wtxt = wt >= 1000 ? (wt / 1000).toFixed(2) + " กก." : Math.round(wt) + " กรัม";
            const c = b.context, gx = W * 0.6;
            const gr = c.createLinearGradient(gx - 60, 0, W, 0); gr.addColorStop(0, "rgba(5,12,20,0)"); gr.addColorStop(0.35, "rgba(5,12,20,0.6)"); gr.addColorStop(1, "rgba(5,12,20,0.75)");
            c.fillStyle = gr; c.fillRect(gx - 60, 0, W - gx + 60, H); b.baseTexture.update();
            const tx = gx + 10, tw = W - tx - 30; let y = H * 0.5 - 150;
            b.fontFace = $gameSystem.mainFontFace(); b.outlineWidth = 7; b.outlineColor = "rgba(0,0,0,0.85)";
            b.fontSize = 40; b.textColor = "#ffffff"; b.drawText(f.name, tx, y, tw, 52, "left"); y += 58;
            b.fontSize = 22; b.textColor = "#cfd8dc"; b.drawText("น้ำหนัก", tx, y, tw, 30, "left"); y += 28;
            b.fontSize = 64; b.textColor = "#ffd34d"; b.drawText(wtxt, tx, y, tw, 76, "left"); y += 80;
            b.fontSize = 28; b.textColor = "#bfe8ff"; b.drawText("ยาว " + size.toFixed(1) + " ซม.", tx, y, tw, 38, "left"); y += 42;
            b.fontSize = 20; b.textColor = "#e0e0e0"; b.drawText("ได้ทั้งหมด " + rec.count + " ตัว · หนักสุด " + ((rec.maxW || 0) >= 1000 ? (rec.maxW / 1000).toFixed(2) + " กก." : Math.round(rec.maxW || 0) + " กรัม"), tx, y, tw, 30, "left"); y += 34;
            if (isNew && rec.count > 1) { b.fontSize = 30; b.textColor = "#ff9a5a"; b.drawText("สถิติใหม่!", tx, y, tw, 40, "left"); y += 42; }
            if (itemName) { b.fontSize = 24; b.textColor = "#a8ff9a"; b.drawText("ได้รับ: " + itemName, tx, y, tw, 32, "left"); }
            b.fontSize = 19; b.textColor = "#cccccc"; b.drawText(this._o.repeat ? "OK = ตกต่อ   Esc = เลิก" : "กด OK", tx, H - 44, tw, 28, "right");
            this._panel.visible = true; this._panel.opacity = 0;
            if (isNew && rec.count > 1) se("Item3", 90, 130);
            this._phase = "result"; this._t = 0;
        }
        updateZoom() {
            if (!this._zoomZ) return;
            this._zoomK = Math.min(1, this._zoomK + 1 / 28); const e = 1 - Math.pow(1 - this._zoomK, 3);
            const sp = this._spot, [cx, cy] = this._zoomC, [tx, ty] = this._zoomT;
            const z = 1 + (this._zoomZ - 1) * e, W = this._W, H = this._H;
            let px = cx + (tx - cx) * e, py = cy + (ty - cy) * e;
            // ไม่ให้ขอบภาพหลุดจนเห็นพื้นดำ
            px = Math.min(px, cx * z); px = Math.max(px, W - (W - cx) * z);
            py = Math.min(py, cy * z); py = Math.max(py, H - (H - cy) * z);
            sp.pivot.set(cx, cy); sp.position.set(px, py); sp.scale.set(z, z);
        }
        resetZoom() { this._zoomZ = 0; this._spot.pivot.set(0, 0); this._spot.position.set(0, 0); this._spot.scale.set(1, 1); }
        applyResult() {
            const o = this._o, L = this._last || {};
            if (o.switchId > 0) $gameSwitches.setValue(o.switchId, !!L.ok);
            if (o.sizeVar > 0) $gameVariables.setValue(o.sizeVar, L.ok ? Math.round(L.size) : 0);
            if (o.fishVar > 0) $gameVariables.setValue(o.fishVar, L.ok && L.fish ? L.fish.index : 0);
            if (o.weightVar > 0) $gameVariables.setValue(o.weightVar, L.ok ? Math.round(L.weight || 0) : 0);
        }
        finish() {
            if (this._phase === "exit") return;
            this.applyResult();
            this._phase = "exit"; this._t = 0; this.startFadeOut(20, false);
        }

        // ---------- update ----------
        update() {
            super.update();
            this.tryDisp();
            this._t++;
            if (this._flash.opacity > 0) this._flash.opacity -= 8;
            if (this._msgT > 0) { this._msgT--; this._msg.scale.x += (1 - this._msg.scale.x) * 0.25; this._msg.scale.y = this._msg.scale.x; if (this._msgT < 20) this._msg.opacity = this._msgT * 12; } else this._msg.opacity = 0;
            if (this._disp2) { this._disp2.x += 0.8; }
            switch (this._phase) {
                case "cast": this.updateCast(); break;
                case "fly": this.updateFly(); break;
                case "wait": case "nibble": case "bite": this.updateWait(); break;
                case "hooked": this.updateSpotCommon(); if (this._t === 30) { se("Dive", 80, 100); } if (this._t > 30) this._flash.opacity = Math.min(255, (this._t - 30) * 14); if (this._t === 50) { this.enterFight(); this._flash.opacity = 255; } break;
                case "fight": this.updateFight(); break;
                case "land": this.updateSpotCommon(true); this.updateLand(); break;
                case "result": this.updateSpotCommon(true); this.updateLand(); this.updateZoom(); this._panel.opacity = Math.min(255, this._panel.opacity + 14);
                    if (this._t > 20 && this.okTrig()) { se("Decision2", 70, 100); this._hang.visible = false; this._lineG.clear(); if (this._o.repeat) this.enterCast(); else this.finish(); }
                    else if (this._t > 20 && this.cancelTrig()) { SoundManager.playCancel(); this.finish(); }
                    break;
                case "lost": this.updateSpotCommon(); this._lineG.clear(); if (this._t > 80) { if (this._o.repeat) this.enterCast(); else this.finish(); } break;
                case "exit": if (this._t > 22) SceneManager.pop(); break;
            }
            if (this._phase !== "fight" && this._phase !== "exit") this.drawSpotGauge();
        }
        updateSpotCommon(noLine) {
            this.updateSpray();
            this.updateShadows();
            // ripples
            const g = this._fxG; g.clear();
            for (const r of this._ripples.slice()) {
                r.r += 0.9 * r.k; r.a -= 0.012;
                if (r.a <= 0) { this._ripples.splice(this._ripples.indexOf(r), 1); continue; }
                g.lineStyle(2, 0xffffff, r.a); g.drawEllipse(r.x, r.y, r.r, r.r * 0.28);
            }
            if (!noLine) this.drawBobberLine();
        }
        drawBobberLine() {
            const g = this._lineG; g.clear(); const u = this._uwLine; u.clear();
            if (!this._bob) return;
            const [tx, ty] = this.tip();
            const bx = this._bx, by = this._by;
            g.lineStyle(1.5, 0xf8f8f0, 0.9);
            const sag = this._phase === "fly" ? 10 : 40;
            g.moveTo(tx, ty); g.quadraticCurveTo((tx + bx) / 2, Math.max(ty, by) - 10 + sag, bx, by - 6);
            // ทุ่น
            if (this._phase !== "fly" || true) {
                const sub = clamp(this._dip / 18, 0, 1);
                g.lineStyle(0); g.beginFill(0xd8382c, 1 - sub * 0.6); g.drawEllipse(bx, by - 8 + this._dip * 0.5, 5, 7); g.endFill();
                g.beginFill(0xffffff, 1 - sub * 0.7); g.drawRect(bx - 1.5, by - 17 + this._dip * 0.5, 3, 6); g.endFill();
            }
            if (this._phase !== "fly" && by >= WY - 2) {
                u.lineStyle(1, 0xe8f4ff, 0.45); u.moveTo(bx, by); u.lineTo(this._hx, this._hy);
                u.lineStyle(2, 0xc8c8c8, 0.8); u.arc(this._hx + 3, this._hy, 3, Math.PI, Math.PI * 0.1, true);
                u.lineStyle(0); u.beginFill(0xc06a50, 0.9); u.drawCircle(this._hx + 6, this._hy - 1, 2.5); u.endFill();
            }
        }
        updateCast() {
            this.updateSpotCommon();
            this._power = 0.5 - 0.5 * Math.cos(this._t * 0.055);
            if (this.cancelTrig()) { SoundManager.playCancel(); this.finish(); return; }
            if (this._t > 10 && this.okTrig()) {
                this._castP = this._power; this.setPose(1); se("Wind7", 80, 110);
                const [tx, ty] = this.tip(); this._sx = tx; this._sy = ty;
                this._bx2 = 470 + this._castP * 570; this._bob = true; this._dip = 0;
                this._hx = this._bx2 + 2; this._hy = WY + 110 + this._castP * 110;
                this._phase = "fly"; this._t = 0; this.setHelp("");
            }
        }
        updateFly() {
            const u = clamp(this._t / 34, 0, 1);
            this._bx = this._sx + (this._bx2 - this._sx) * u;
            this._by = this._sy + (WY + 2 - this._sy) * u - Math.sin(u * Math.PI) * 150;
            if (this._t === 12) this.setPose(0);
            this.updateSpotCommon();
            if (u >= 1) { this._bx = this._bx2; this._by = WY + 2; this._hx = this._bx + 2; this.castLand(); }
        }
        updateWait() {
            this._by = WY + 2 + Math.sin(this._t * 0.07) * 1.2 + this._dip;
            if (this._phase === "wait") {
                this._dip *= 0.85;
                if (this.cancelTrig()) { SoundManager.playCancel(); this.finish(); return; }
                if (this.okTrig() && this._t > 20) { this._bob = null; this._lineG.clear(); this._uwLine.clear(); this.enterCast(); return; }
                if (!this._target && --this._waitT <= 0) {
                    let best = null, bd = 1e9;
                    for (const sh of this._shadows) { if (sh.state !== "roam") continue; const d = Math.hypot(sh.x - this._hx, sh.y - this._hy) * rnd(0.6, 1.4); if (d < bd) { bd = d; best = sh; } }
                    if (best) { this._target = best; best.state = "approach"; best.side = best.x > this._hx ? 1 : -1; }
                    else this._waitT = 60;
                }
                if (this._target && this._target.state === "approach" && Math.hypot(this._target.x - this._hx, this._target.y - this._hy) < 8) {
                    this._target.state = "nibble"; this._phase = "nibble"; this._t = 0;
                    this._nibs = Math.floor(rnd(1, 4)); this._nibT = rnd(20, 50);
                }
            } else if (this._phase === "nibble") {
                this._dip *= 0.82;
                if (this.cancelTrig()) { SoundManager.playCancel(); this.finish(); return; }
                if (this.okTrig()) { se("Miss", 70, 100); this.flee("เร็วไป! ปลาตกใจหนี"); return; }
                if (--this._nibT <= 0) {
                    if (this._nibs > 0) { this._nibs--; this._dip = 5; se("Water2", 55, 145); this.ripple(this._bx, WY, 0.5); this._nibT = rnd(40, 90); }
                    else { this._phase = "bite"; this._t = 0; this._target.state = "bite"; se("Splash", 85, 100); this.ripple(this._bx, WY, 1.2); this._dip = 18; }
                }
            } else if (this._phase === "bite") {
                this._dip = 18 + Math.sin(this._t * 0.8) * 2;
                if (this.okTrig()) { this.hooked(); return; }
                if (this._t > HOOKWIN) { this.flee("ช้าไป... ปลาคายเหยื่อ"); return; }
            }
            this.updateSpotCommon();
        }

        // ---------- gauges ----------
        bar(b, x, y, w, h, v, col, label, danger) {
            const c = b.context;
            c.fillStyle = "rgba(0,0,0,0.6)"; c.fillRect(x - 2, y - 2, w + 4, h + 4);
            c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(x, y, w, h);
            if (danger) { c.fillStyle = "rgba(255,40,40,0.25)"; c.fillRect(x + w * danger, y, w * (1 - danger), h); }
            c.fillStyle = col; c.fillRect(x, y, w * clamp(v, 0, 1), h);
            b.baseTexture.update();
            b.fontSize = 22; b.textColor = "#ffffff"; b.outlineWidth = 4; b.outlineColor = "rgba(0,0,0,0.9)";
            b.drawText(label, x - 130, y - 6, 120, h + 12, "right");
        }
        drawSpotGauge() {
            const b = this._gauge.bitmap; b.clear(); b.fontFace = $gameSystem.mainFontFace();
            if (this._phase !== "cast") return;
            const w = 420, x = (this._W - w) / 2 + 60, y = 70;
            const p = this._power || 0;
            const col = p > 0.8 ? "#ff8a3d" : p > 0.45 ? "#ffd34d" : "#7fd6ff";
            this.bar(b, x, y, w, 22, p, col, "แรงเหวี่ยง");
            const c = b.context; c.fillStyle = "#fff"; c.fillRect(x + w * p - 2, y - 6, 4, 34); b.baseTexture.update();
            b.fontSize = 18; b.textColor = "#dddddd"; b.drawText("ใกล้", x, y + 26, 100, 24, "left"); b.drawText("ไกล (ปลาใหญ่กว่า)", x + w - 220, y + 26, 220, 24, "right");
        }
        drawFightGauge(hold) {
            const b = this._gauge.bitmap; b.clear(); b.fontFace = $gameSystem.mainFontFace();
            const c = b.context; c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(0, 0, this._W, 130); b.baseTexture.update();
            const x = 170, w = 520;
            const t = this._T / 100;
            const tcol = t > 0.82 ? (this._t % 8 < 4 ? "#ff3030" : "#ff9090") : t > 0.55 ? "#ffd34d" : "#6fe07a";
            this.bar(b, x, 16, w, 24, t, tcol, "สายตึง", 0.82);
            this.bar(b, x, 54, w, 20, 1 - this._D / 100, "#7fd6ff", "ระยะเข้าฝั่ง");
            this.bar(b, x, 88, w, 20, this._Sx / 100, "#ff9a5a", "แรงปลา");
            b.fontSize = 30; b.outlineWidth = 6; b.textColor = hold ? "#ffe14d" : "#ffffff";
            b.drawText(hold ? "ดึง!" : "ผ่อนสาย", x + w + 30, 30, 200, 40, "left");
            b.fontSize = 22; b.textColor = "#ffffff";
            b.drawText(this._fish ? this._fish.name : "", x + w + 30, 76, 300, 30, "left");
        }
    }
    window.Scene_LRFishing = Scene_LRFishing;
})();
