/*:
 * @target MZ
 * @plugindesc v1.5 หน้าคำคมแบบ Persona + เสียงอ่าน: จอดำ (หรือทับวิดีโอหน้า Title) ข้อความค่อยๆ ขึ้นทีละบรรทัด
 * @orderAfter LR_VideoLayer
 * @author LR
 *
 * @param ShowOnNewGame
 * @text ขึ้นตอนกด New Game
 * @type boolean
 * @default true
 *
 * @param Lines
 * @text ข้อความ (บรรทัดละ 1 / บรรทัดสุดท้ายเป็นสีเน้น)
 * @type multiline_string
 * @default เทวดาปั้นข้าให้อัปลักษณ์
 * เพื่อให้ข้าก้มหน้าอยู่ใต้ฟ้า
 * แต่คางคกตัวนี้
 * จะเงยหน้า... และล้มฟ้าลงมาเอง
 *
 * @param Author
 * @text ผู้กล่าว
 * @default — พญาคันคาก
 *
 * @param FontSize
 * @text ขนาดตัวอักษร
 * @type number
 * @default 34
 *
 * @param AccentColor
 * @text สีบรรทัดเน้น
 * @default #e8483a
 *
 * @param AuthorColor
 * @text สีชื่อผู้กล่าว
 * @default #d9b45a
 *
 * @param LineDelay
 * @text เวลาระหว่างบรรทัด (เฟรม)
 * @type number
 * @default 55
 *
 * @param Hold
 * @text ค้างไว้หลังขึ้นครบ (เฟรม)
 * @type number
 * @default 170
 *
 * @param Voice
 * @text เสียงอ่าน (audio/se) ว่าง = ไม่มี
 * @type file
 * @dir audio/se
 * @default auttahi
 *
 * @param LineTimes
 * @text วินาทีที่แต่ละบรรทัดขึ้น (นับจากเสียงเริ่ม)
 * @desc คั่นด้วย , ว่าง = ใช้ LineDelay
 * @default 0,4.84,7.86,10.68
 *
 * @param Duration
 * @text ความยาวทั้งหน้า (วินาที) 0 = อัตโนมัติ
 * @type number
 * @decimals 1
 * @default 15
 *
 * @param VideoBackdrop
 * @text พื้นหลังเป็นวิดีโอ (ช่องของ LR_VideoLayer, 0 = จอดำ)
 * @type number
 * @min 0
 * @max 9
 * @desc ใช้กับ LR_TitleFlow: ถ้าวิดีโอหน้า Title ถูกส่งต่อมาในช่องนี้ คำคมจะขึ้นทับวิดีโอที่หรี่แสงแทนจอดำ
 * @default 1
 *
 * @param VideoDim
 * @text หรี่วิดีโอ (0–255)
 * @type number
 * @min 0
 * @max 255
 * @desc ความทึบของชั้นดำที่ทับวิดีโอให้อ่านตัวหนังสือง่าย (จะค่อยๆ หายตอนจบหน้า)
 * @default 150
 *
 * @param VideoKeepBgm
 * @text ไม่เฟดเพลงเมื่อพื้นหลังเป็นวิดีโอ
 * @type boolean
 * @default true
 *
 * @param EndToBlack
 * @text จบแล้วตัดวิดีโอ เข้าแมพจากจอดำ
 * @type boolean
 * @desc เฉพาะหลัง New Game: ตอนจบคำคมจอค้างดำ หยุดวิดีโอในช่อง VideoBackdrop และเฟดเพลงออก แล้วเข้าแมพแรกจากจอดำ
 * @default false
 *
 * @param EndFadeIn
 * @text เปิดแมพจากจอดำกี่เฟรม (EndToBlack)
 * @type number
 * @min 1
 * @desc แมพแรกค่อยๆ สว่างจากจอดำ (60 เฟรม = 1 วินาที)
 * @default 90
 *
 * @param BgmFadeFirst
 * @text เฟดเพลงก่อนเริ่มพูด (วินาที, v1.5)
 * @type number
 * @decimals 1
 * @min 0
 * @desc เฉพาะหลัง New Game: เพลงหน้า Title ค่อยๆ เฟดหายตามเวลานี้ แล้วจึงเริ่มเสียงอ่านและข้อความ 0 = ไม่รอ (แบบเดิม)
 * @default 3.5
 *
 * @param FadePause
 * @text เงียบหลังเพลงหายก่อนพูด (เฟรม, v1.5)
 * @type number
 * @min 0
 * @default 30
 *
 * @command Show
 * @text แสดงคำคม
 * @arg lines
 * @text ข้อความ (บรรทัดละ 1)
 * @type multiline_string
 * @arg author
 * @text ผู้กล่าว
 * @default
 * @arg voice
 * @text เสียงอ่าน (audio/se) v1.4
 * @desc ว่าง = ไม่มีเสียง
 * @type file
 * @dir audio/se
 * @default
 * @arg times
 * @text วินาทีที่แต่ละบรรทัดขึ้น v1.4
 * @desc นับจากเสียงเริ่ม คั่นด้วย ,  เช่น 0.5,5.4,11
 * @default
 * @arg duration
 * @text ความยาวทั้งหน้า (วินาที) v1.4
 * @desc 0 = อัตโนมัติ
 * @default 0
 *
 * @help
 * ขึ้นอัตโนมัติหลังกด New Game ก่อนเข้าแมพแรก (ปิดได้ที่ ShowOnNewGame)
 * Plugin Command "แสดงคำคม" ใช้ใน Event ได้ เช่น ก่อนสู้บอสใหญ่
 * กดปุ่ม OK / Cancel / คลิก เพื่อข้ามได้
 *
 * v1.2: พื้นหลังเป็นวิดีโอได้ — เมื่อใช้ LR_TitleFlow ส่งวิดีโอหน้า Title ต่อมา
 *       (ช่องตาม VideoBackdrop) คำคมจะขึ้นทับวิดีโอที่หรี่แสง ไม่มีจอดำ และไม่เฟดเพลง
 *       ถ้าไม่มีวิดีโอในช่องนั้น จะเป็นจอดำแบบเดิม
 * v1.5: BgmFadeFirst — หลังกด New Game เพลง Title ค่อยๆ เฟดหาย (วิดีโอค่อยๆ มืดไปพร้อมกัน)
 *       รอจนเพลงหายสนิท + เงียบสั้นๆ (FadePause) แล้วเสียงอ่านกับข้อความจึงเริ่ม
 *       (คำคมที่เรียกจาก Plugin Command ใน Event ไม่โดนผล)
 * v1.3: EndToBlack — หลัง New Game จบคำคมแล้วไม่เปิดให้เห็นวิดีโอ: จอค้างดำ,
 *       หยุดวิดีโอในช่องนั้น, เฟดเพลงออก แล้วเข้าแมพแรกจากจอดำ
 *       (คำคมที่เรียกจาก Plugin Command ใน Event ไม่โดนผล)
 *
 * ตัวเลือกประโยคอื่น:
 *   รูปกายเป็นของฟ้าลิขิต / แต่ชะตา... เป็นของข้า
 *   ไม่มีเทพองค์ใด / สูงเกินเสียงของผู้ที่ถูกเหยียบย่ำ
 */
var LR_Quote = LR_Quote || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_QuoteScreen");
    const ml = v => { v = v === undefined ? "" : String(v); if (/^".*"$/s.test(v)) { try { return JSON.parse(v); } catch (e) {} } return v; };
    const ON_NEW = P.ShowOnNewGame !== "false";
    const DEF_LINES = String(ml(P.Lines) || "เทวดาปั้นข้าให้อัปลักษณ์\nเพื่อให้ข้าก้มหน้าอยู่ใต้ฟ้า\nแต่คางคกตัวนี้\nจะเงยหน้า... และล้มฟ้าลงมาเอง");
    const DEF_AUTHOR = String(P.Author === undefined ? "— พญาคันคาก" : P.Author);
    const FS = Number(P.FontSize || 34);
    const ACC = P.AccentColor || "#e8483a", AUC = P.AuthorColor || "#d9b45a";
    const GAP = Number(P.LineDelay || 55), HOLD = Number(P.Hold || 170);
    const VOICE = P.Voice === undefined ? "auttahi" : String(P.Voice);
    const TIMES = String(P.LineTimes === undefined ? "0,4.84,7.86,10.68" : P.LineTimes).split(",").map(s => s.trim()).filter(s => s !== "").map(Number);
    const DURATION = Number(P.Duration === undefined ? 15 : P.Duration);
    const VIDEO_SLOT = Math.max(0, Number(P.VideoBackdrop === undefined ? 1 : P.VideoBackdrop) || 0);
    const VIDEO_DIM = Math.max(0, Math.min(255, Number(P.VideoDim === undefined ? 150 : P.VideoDim)));
    const VIDEO_KEEP_BGM = P.VideoKeepBgm !== "false";
    const END_BLACK = P.EndToBlack === "true";
    const END_FADE_IN = Math.max(1, Number(P.EndFadeIn || 90) || 90);
    const VOICE_AT = 30;   // เริ่มเสียงหลังจอดำ 0.5 วินาที
    const BGM_FADE_FIRST = Math.max(0, Number(P.BgmFadeFirst === undefined || P.BgmFadeFirst === "" ? 3.5 : P.BgmFadeFirst) || 0);
    const FADE_PAUSE = Math.max(0, Number(P.FadePause === undefined || P.FadePause === "" ? 30 : P.FadePause) || 0);
    const bgmPlaying = () => !!(AudioManager._currentBgm && AudioManager._bgmBuffer && AudioManager._bgmBuffer.isPlaying && AudioManager._bgmBuffer.isPlaying());

    class Scene_LRQuote extends Scene_Base {
        prepare(lines, author, next, opt) { this._lines = lines; this._author = author; this._next = next; this._opt = opt || null; }
        create() {
            super.create();
            const W = Graphics.width, H = Graphics.height;
            const lines = (this._lines || DEF_LINES).split(/\n/).filter(s => s.trim() !== "");
            // v1.5 เส้นทาง New Game: เฟดเพลงให้หายก่อน แล้วค่อยเริ่มพูด
            this._fadeFrames = (this._next && BGM_FADE_FIRST > 0 && bgmPlaying()) ? Math.round(BGM_FADE_FIRST * 60) : 0;
            const D = this._fadeFrames ? this._fadeFrames + FADE_PAUSE : 0;
            this._delay = D; this._voiceAt = VOICE_AT + D;
            const author = this._author === undefined ? DEF_AUTHOR : this._author;
            // v1.2 พื้นหลัง: วิดีโอที่รับช่วงมาจากหน้า Title (ถ้ามี) หรือจอดำ
            this._videoBg = !!(VIDEO_SLOT && window.LR_VideoLayer && LR_VideoLayer.attach && LR_VideoLayer.isActive(VIDEO_SLOT) && LR_VideoLayer.isReady(VIDEO_SLOT));
            if (this._videoBg) {
                this._bg = LR_VideoLayer.attach(this, VIDEO_SLOT);
                this._dim = new Sprite(new Bitmap(W, H)); this._dim.bitmap.fillAll("#000000"); this._dim.opacity = 0; this.addChild(this._dim);
            } else {
                this._bg = new Sprite(new Bitmap(W, H)); this._bg.bitmap.fillAll("#000000"); this.addChild(this._bg);
            }
            // vignette + เส้นสีเน้น
            const v = new Sprite(new Bitmap(W, H)), c = v.bitmap.context;
            const g = c.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W * 0.7);
            g.addColorStop(0, "rgba(40,6,6,0.55)"); g.addColorStop(1, "rgba(0,0,0,0)");
            c.fillStyle = g; c.fillRect(0, 0, W, H); v.bitmap.baseTexture.update(); this.addChild(v); this._vig = v; v.opacity = 0;
            // v1.4 เสียงอ่านเฉพาะคำสั่ง (voice/times/duration)
            const o = this._opt;
            this._voice = o && o.voice ? o.voice : VOICE;
            const times = o && o.voice ? o.times : TIMES, dur = o && o.voice ? o.duration : DURATION;
            this._useVoice = !!this._voice && (this._lines === undefined || !!(o && o.voice));
            const lh = Math.round(FS * 1.7), total = lines.length * lh + (author ? lh : 0);
            let y = Math.round(H / 2 - total / 2);
            this._items = [];
            lines.forEach((t, i) => {
                const last = i === lines.length - 1;
                const b = new Bitmap(W, lh);
                b.fontFace = $gameSystem.mainFontFace(); b.fontSize = last ? FS + 4 : FS;
                b.textColor = last ? ACC : "#f2f2f2"; b.outlineWidth = 0;
                b.drawText(t, 0, 0, W, lh, "center");
                const s = new Sprite(b); s.y = y; s.opacity = 0; this.addChild(s);
                const at = D + (this._useVoice && times[i] !== undefined ? VOICE_AT + Math.round(times[i] * 60) : 40 + i * GAP);
                this._items.push({ s, y, at, slide: last ? 0 : 10 });
                if (last) {
                    const bar = new Sprite(new Bitmap(4, 4)); bar.bitmap.fillAll(ACC);
                    bar.anchor.set(0.5, 0.5); bar.x = W / 2; bar.y = y + lh + 2; bar.scale.set(0, 0.5); this.addChild(bar);
                    this._bar = bar; this._barAt = this._items[this._items.length - 1].at + 20;
                }
                y += lh;
            });
            if (author) {
                const b = new Bitmap(W, lh);
                b.fontFace = $gameSystem.mainFontFace(); b.fontSize = Math.round(FS * 0.62); b.textColor = AUC; b.outlineWidth = 0;
                b.drawText(author, 0, 0, W * 0.5 + 220, lh, "right");
                const s = new Sprite(b); s.y = y + 8; s.opacity = 0; this.addChild(s);
                const lastAt = this._items[this._items.length - 1].at;
                this._items.push({ s, y: y + 8, at: lastAt + 50, slide: 0 });
            }
            const lastShown = this._items.length ? this._items[this._items.length - 1].at : 40;
            this._end = this._useVoice && dur > 0 ? D + Math.round(dur * 60) : lastShown + HOLD;
            this._t = 0; this._out = -1;
            this._endBlack = END_BLACK && !!this._next;   // v1.3 เฉพาะเส้นทาง New Game → แมพแรก
        }
        // v1.3 หยุดวิดีโอพื้นหลังก่อนไปแมพ (ไม่ให้วิดีโอโผล่บนแมพ)
        lrEndVideo() {
            // LR_TitleFlow: ไม่ต้องข้ามเฟดดำ/ข้ามเพลงแมพ เพราะวิดีโอไม่ได้ต่อไปถึงแมพแล้ว
            const f = $gameTemp && $gameTemp._lrTitleFlow;
            if (f) { f.skipFade = false; f.keepBgm = false; }
            if ($gameTemp) $gameTemp._lrQuoteFadeIn = END_FADE_IN;   // Scene_Map.start ค่อยๆ เปิดจากดำ
            if (!VIDEO_SLOT || !window.LR_VideoLayer || !LR_VideoLayer.stop) return;
            if (LR_VideoLayer.isActive && !LR_VideoLayer.isActive(VIDEO_SLOT)) return;
            if (this._videoBg && this._bg) this._bg.visible = false;
            LR_VideoLayer.stop(VIDEO_SLOT, 0);
        }
        start() {
            super.start();
            if (this._fadeFrames) AudioManager.fadeOutBgm(this._fadeFrames / 60);   // v1.5
            else if (!(this._videoBg && VIDEO_KEEP_BGM)) AudioManager.fadeOutBgm(2);
        }
        update() {
            super.update();
            const t = ++this._t;
            if (this._useVoice && t === this._voiceAt) AudioManager.playSe({ name: this._voice, volume: 100, pitch: 100, pan: 0 });
            if (this._out < 0) {
                if (t > 30 && (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered())) { this._out = 0; if (this._useVoice) AudioManager.stopSe(); }
                if (t >= this._end) this._out = 0;
            }
            const dimT = Math.max(30, this._fadeFrames || 0);   // v1.5 วิดีโอมืดลงพร้อมเพลงที่เฟด
            this._vig.opacity = Math.min(255, Math.round(t * 255 / Math.max(64, dimT)));
            if (this._dim && this._out < 0) this._dim.opacity = Math.min(VIDEO_DIM, Math.round(t * VIDEO_DIM / dimT));
            for (const it of this._items) {
                const k = Math.max(0, Math.min(1, (t - it.at) / 30));
                it.s.opacity = 255 * k; it.s.y = it.y + (1 - k) * it.slide;
            }
            if (this._bar) { const k = Math.max(0, Math.min(1, (t - this._barAt) / 25)); this._bar.scale.x = k * 120; }
            if (this._out >= 0) {
                const k = ++this._out / 40;
                const keep = this._endBlack ? this._dim : null;
                for (const ch of this.children) if (ch !== this._bg && ch !== keep) ch.opacity = Math.min(ch.opacity, 255 * (1 - k));
                if (keep) keep.opacity = Math.max(keep.opacity, Math.round(255 * Math.min(1, k * 2)));
                if (this._out === 1 && this._endBlack && this._videoBg && VIDEO_KEEP_BGM) AudioManager.fadeOutBgm(0.6);
                if (k >= 1 && !this._gone) {
                    this._gone = true;
                    if (this._endBlack) this.lrEndVideo();
                    this._next ? SceneManager.goto(this._next) : SceneManager.pop();
                }
            }
        }
    }
    window.Scene_LRQuote = Scene_LRQuote;

    // v1.3 แมพแรกหลังคำคม (EndToBlack): เฟดทั้งฉากจากดำ — ไม่ใช้ $gameScreen เพื่อไม่ชนกับ Fadein Screen ของอีเวนต์
    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        const n = $gameTemp && $gameTemp._lrQuoteFadeIn;
        if (n) { $gameTemp._lrQuoteFadeIn = 0; this.startFadeIn(n, false); }
    };

    LR_Quote.show = (lines, author, opt) => { SceneManager.push(Scene_LRQuote); SceneManager.prepareNextScene(lines, author, null, opt); };
    PluginManager.registerCommand("LR_QuoteScreen", "Show", function(a) {
        const opt = a.voice ? { voice: String(a.voice), times: String(a.times || "").split(",").map(x => x.trim()).filter(x => x !== "").map(Number), duration: Number(a.duration || 0) } : null;
        LR_Quote.show(ml(a.lines) || undefined, a.author, opt);
        this.wait(10);
    });
    const _sgoto = SceneManager.goto;
    SceneManager.goto = function(sceneClass) {
        if (LR_Quote._pendingNew && sceneClass === Scene_Map) {
            LR_Quote._pendingNew = false;
            _sgoto.call(this, Scene_LRQuote);
            this.prepareNextScene(undefined, undefined, Scene_Map);
            return;
        }
        _sgoto.call(this, sceneClass);
    };
    if (ON_NEW) {
        const _newGame = Scene_Title.prototype.commandNewGame;
        Scene_Title.prototype.commandNewGame = function() {
            LR_Quote._pendingNew = true;
            _newGame.call(this);
        };
    }
})();
