//=============================================================================
// LR_PoseCompat.js  v1.3  (2026-11-01)
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [LR] เสริม MOG_CharacterPoses: ให้ใช้ได้บนเว็บ/มือถือ (ไม่ใช้ fs)
 * @author LightRuk
 * @base MOG_CharacterPoses
 * @orderAfter MOG_CharacterPoses
 *
 * @param PoseFiles
 * @text รายชื่อไฟล์ท่า (สำหรับเว็บ/มือถือ)
 * @desc ชื่อไฟล์ใน img/characters ที่มีอยู่จริง คั่นด้วย , (บนเว็บเช็กไฟล์ไม่ได้ จึงใช้รายการนี้แทน)
 * @default
 *
 * @param IdleTiming
 * @text จังหวะท่ายืนนิ่ง (Idle)
 * @desc ช่อง:เฟรม คั่นด้วย , ; แยกรายไฟล์ด้วย ; (*=ค่าเริ่ม) เช่น *=0:90,1:36,0:90,2:40
 * @default *=0:90,1:36,0:90,2:40;$Boonma_Idle=0:110,1:8,0:70,1:8;$Khankhak_FrogKing_Idle=0:120,2:40,0:150
 *
 * @param Specials
 * @text ท่าพิเศษเมื่อยืนนิ่งนาน (v1.2)
 * @desc ไฟล์ภาพ=ท่า:เฟรม คั่นด้วย ; ท่า: laugh หัวเราะ / look มองซ้ายขวา / pray สวดมนต์ / sleep หลับ / train ฝึกหอก / smell ดมดอกไม้ (600 เฟรม = 10 วิ)
 * @default $Khankhak_FrogKing_Idle=laugh:600;$Kampang_Idle=look:720;$Kampang=look:720;$Boonma_Idle=pray:840;$Boonma=pray:840;$TermiteSoldier=sleep:900;$ShieldGuard=train:780;$HerbDoctor=smell:660
 *
 * @param LaughSe
 * @text เสียงหัวเราะ (audio/se)
 * @type file
 * @dir audio/se
 * @default Laugh
 *
 * @param LaughSeVolume
 * @text ความดังเสียงหัวเราะ
 * @type number
 * @default 60
 *
 * @param LaughSePitch
 * @text ระดับเสียงหัวเราะ (pitch)
 * @type number
 * @default 135
 *
 * @param LaughText
 * @text ป้ายตอนหัวเราะ (ว่าง = ไม่แสดง)
 * @default ฮ่า ฮ่า!
 *
 * @param PrayFile
 * @text ชีตท่าสวดมนต์ (img/characters)
 * @desc 3 ช่อง แถวบนหันหน้า: 0 พนมมือหลับตา / 1 ปากขยับ / 2 ก้มหน้าเล็กน้อย
 * @default $Boonma_Pray
 *
 * @param TrainFile
 * @text ชีตฝึกหอก (v1.3)
 * @desc 3 ช่อง: 0 ตั้งท่า / 1 ยกหอกเหนือหัว / 2 ย่อเข่า
 * @default $ShieldGuard_Train
 *
 * @param SmellFile
 * @text ชีตดมดอกไม้ (v1.3)
 * @desc 3 ช่อง: 0 ถือดอกไม้ / 1 ดม หลับตา / 2 ดม ยิ้ม
 * @default $HerbDoctor_Smell
 *
 * @param PrayWords
 * @text อักษรคาถาลอย (คั่นด้วย ,)
 * @default โอม,นะโม,สวาหะ
 *
 * @help
 * MOG_CharacterPoses เช็กว่ามีไฟล์ _Idle / _Dash ด้วย require('fs') ซึ่งใช้ได้เฉพาะเวอร์ชัน PC
 * ปลั๊กอินนี้: บน PC ใช้ fs ตามเดิม ; บนเว็บ/มือถือ ใช้รายการ PoseFiles แทน (ไม่ error)
 * ⚠ ใส่เฉพาะไฟล์ที่มีจริง (ใส่ชื่อที่ไม่มีไฟล์ = ตัวละครหายบนเว็บ)
 * ตัวอย่าง: $Kampang_Idle,$Khankhak_FrogKing_Idle
 *
 * v1.1: ท่ายืนนิ่งเล่นตามจังหวะ IdleTiming แทนการวนเร็วแบบเดิน
 *  (ช่อง 0 ค้างนาน แล้วสลับไปช่อง 1 / ช่อง 2 สั้น ๆ เช่น ชูมือ/เกาหัว/กะพริบตา)
 *
 * v1.2: ยืนนิ่งนานแล้วเล่นท่าพิเศษ (ผู้เล่น + ผู้ติดตาม) เหลื่อมเวลากัน
 *  - คันคาก 10 วิ: หัวเราะ ชูแขน (ช่อง 1 ของ _Idle) ตัวเด้ง + เสียง Laugh + ป้าย "ฮ่า ฮ่า!"
 *    (ก่อนครบ 10 วิ ท่ายืนนิ่งของคันคากใช้แค่ช่อง 0/2 เก็บท่าชูแขนไว้ตอนหัวเราะ)
 *  - คำแพง 12 วิ: มองซ้าย…ขวา (ใช้แถวซ้าย/ขวาของชีตเดินเดิม)
 *  - บุญมา 14 วิ: พนมมือสวดมนต์ (ชีต PrayFile) + แสงทองจาง ๆ + อักษรคาถาลอยขึ้น
 *  - แสนปลวก 15 วิ: หลับ (Zzz + หายใจช้า ๆ) จนกว่าจะขยับ
 *  - v1.3 ทิดคูณ 13 วิ: ถือหอกออกกำลัง (ชีต TrainFile + เสียงลมหวด) · ดอกจาน 11 วิ: ดมดอกไม้ (ชีต SmellFile + บับเบิลหัวใจ)
 *  ใช้กับผู้เล่น ผู้ติดตาม และอีเวนต์ที่มี <Camp Member: n> (LR_CampParty) หรือ Comment <Idle Fx>
 *  เล่นจบแล้วนับใหม่ ; ไม่เล่นระหว่างคัตซีน/ข้อความ/ย้ายแมพ ; ผู้เล่นขยับ = ยกเลิกทันที
 *  สคริปต์ทดสอบ: $gamePlayer.lrIdleSpecial()  /  $gamePlayer.followers().follower(0).lrIdleSpecial()
 */
(() => {
    "use strict";
    if (!window.Game_Temp || !Game_Temp.prototype.fileExist) return;
    const P = PluginManager.parameters("LR_PoseCompat");
    const LIST = new Set(String(P.PoseFiles || "")
        .split(",").map(s => s.trim()).filter(Boolean));
    const _fe = Game_Temp.prototype.fileExist;
    const cache = {};
    Game_Temp.prototype.fileExist = function(fileName, folder) {
        const key = folder + "/" + fileName;
        if (key in cache) return cache[key];
        let r = false;
        if (Utils.isNwjs()) { try { r = _fe.call(this, fileName, folder); } catch (e) { r = LIST.has(String(fileName)); } }
        else r = String(folder) === "characters" && LIST.has(String(fileName));
        return (cache[key] = r);
    };
})();

(() => {
    "use strict";
    if (!window.Game_CharacterBase || !Game_CharacterBase.prototype.updatePoses) return;
    const P = PluginManager.parameters("LR_PoseCompat");
    const RAW = String(P.IdleTiming === undefined || P.IdleTiming === "" ?
        "*=0:90,1:36,0:90,2:40;$Boonma_Idle=0:110,1:8,0:70,1:8;$Khankhak_FrogKing_Idle=0:120,2:40,0:150" : P.IdleTiming);
    const TBL = {};
    RAW.split(";").forEach(s => {
        const m = s.split("="); if (m.length < 2) return;
        const seq = m[1].split(",").map(t => t.split(":").map(Number))
            .filter(a => a.length === 2 && a[0] >= 0 && a[0] <= 2 && a[1] > 0);
        if (seq.length) TBL[m[0].trim()] = seq;
    });
    const seqFor = name => TBL[name] || TBL["*"] || null;
    const _upd = Game_CharacterBase.prototype.update;
    Game_CharacterBase.prototype.update = function() {
        _upd.apply(this, arguments);
        const idle = !!(this._pose && this._pose.pose === 0 && this._pose.enabled && /_Idle$/.test(this._characterName || ""));
        if (idle) {
            const seq = seqFor(this._characterName);
            if (!seq) return;
            if (!this._lrIdle || this._lrIdle.seq !== seq) this._lrIdle = { seq, i: 0, t: 0 };
            const st = this._lrIdle, cur = st.seq[st.i];
            this._pattern = cur[0]; this._animationCount = 0;
            if (++st.t >= cur[1]) { st.t = 0; st.i = (st.i + 1) % st.seq.length; }
        } else if (this._lrIdle) {
            this._lrIdle = null;
            if (!this.isMoving()) this._pattern = 1;
        }
    };
})();

// v1.2 ยืนนิ่งนาน → ท่าพิเศษ (หัวเราะ / มองซ้ายขวา / สวดมนต์)
(() => {
    "use strict";
    if (!window.Game_CharacterBase || !Game_CharacterBase.prototype.updatePoses) return;
    const P = PluginManager.parameters("LR_PoseCompat");
    const def = (v, d) => (v === undefined ? d : v);
    const SPEC = {};
    String(def(P.Specials, "$Khankhak_FrogKing_Idle=laugh:600;$Kampang_Idle=look:720;$Kampang=look:720;$Boonma_Idle=pray:840;$Boonma=pray:840;$TermiteSoldier=sleep:900;$ShieldGuard=train:780;$HerbDoctor=smell:660"))
        .split(";").forEach(s => {
            const m = s.match(/^\s*([^=]+?)\s*=\s*(laugh|look|pray|sleep|train|smell)\s*:\s*(\d+)\s*$/i);
            if (m && Number(m[3]) > 0) SPEC[m[1]] = { type: m[2].toLowerCase(), after: Number(m[3]) };
        });
    if (!Object.keys(SPEC).length) return;
    const LAUGH_SE = String(def(P.LaughSe, "Laugh"));
    const LAUGH_VOL = Number(def(P.LaughSeVolume, 60)), LAUGH_PITCH = Number(def(P.LaughSePitch, 135));
    const LAUGH_TEXT = String(def(P.LaughText, "ฮ่า ฮ่า!"));
    const PRAY = String(def(P.PrayFile, "$Boonma_Pray"));
    const WORDS = String(def(P.PrayWords, "โอม,นะโม,สวาหะ")).split(",").map(s => s.trim()).filter(Boolean);
    const TRAIN = String(def(P.TrainFile, "$ShieldGuard_Train"));
    const SMELL = String(def(P.SmellFile, "$HerbDoctor_Smell"));
    // PC: เช็กว่ามีไฟล์จริง (กันจอ error ถ้ายังไม่ได้ใส่ชีต)
    const fileOk = name => {
        if (!name) return false;
        if (!Utils.isNwjs()) return true;
        try {
            const path = require("path"), fs = require("fs");
            const p = path.join(path.dirname(process.mainModule.filename), "img/characters", name + ".png");
            return fs.existsSync(p) || fs.existsSync(p + "_");   // build เข้ารหัส = .png_
        } catch (e) { return true; }
    };
    const prayOk = fileOk(PRAY);
    const SHEET = { train: TRAIN, smell: SMELL };
    const sheetOk = { pray: prayOk, train: fileOk(TRAIN), smell: fileOk(SMELL) };
    const TRAIN_SEQ = [[0, 20], [1, 26], [0, 12], [2, 26], [0, 12], [1, 26], [0, 12], [2, 26], [0, 20]];
    const SMELL_SEQ = [[0, 30], [1, 70], [2, 46], [1, 40], [0, 30]];
    const DUR = { laugh: 160, look: 170, pray: 260, sleep: Infinity, train: 180, smell: 216 };
    // มองซ้ายขวา: [แถว (null = ท่ายืนนิ่งเดิม), เฟรม]
    const LOOK = [[1, 50], [null, 12], [2, 50], [null, 12], [1, 34], [null, 12]];
    const PRAY_SEQ = [[0, 34], [1, 18], [0, 18], [1, 18], [0, 34], [2, 50], [0, 34], [1, 18], [0, 36]];

    const party = ch => ch === $gamePlayer || (window.Game_Follower && ch instanceof Game_Follower) || !!ch._lrIdleFx;
    const busy = () => $gameMap.isEventRunning() || $gameMessage.isBusy() || $gamePlayer.isTransferring() ||
        $gamePlayer.isInVehicle() || $gameTemp.isDestinationValid();
    const specFor = ch => {
        const n = ch._characterName || "", sp = SPEC[n];
        if (!sp) return null;
        if (/_Idle$/.test(n)) return (ch._pose && ch._pose.pose === 0 && ch._pose.enabled) ? sp : null;
        return sp;
    };
    const visible = ch => (typeof ch.isVisible === "function" ? ch.isVisible() : true) && !ch.isTransparent() && !ch._erased;

    const _spe = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        _spe.call(this);
        if (!this._lrCampSlot) this._lrIdleFx = (this.list() || []).some(c => (c.code === 108 || c.code === 408) && /<Idle Fx>/i.test(String(c.parameters[0])));
        this.lrStopIdleSpecial(); this._lrStill = 0;
    };
    Game_CharacterBase.prototype.lrIdleSpecial = function() {
        const sp = specFor(this);
        if (!sp || (sheetOk[sp.type] === false)) return false;
        this._lrSp = { type: sp.type, t: 0, name: null, row: null, dy: 0 };
        if (sp.type === "laugh" && LAUGH_SE) AudioManager.playSe({ name: LAUGH_SE, volume: LAUGH_VOL, pitch: LAUGH_PITCH, pan: 0 });
        return true;
    };
    Game_CharacterBase.prototype.lrStopIdleSpecial = function() {
        if (this._lrSp) { this._lrSp = null; if (this._lrIdle) { this._lrIdle.i = 0; this._lrIdle.t = 0; } }
    };
    const seqAt = (seq, t) => { let a = 0; for (const s of seq) { a += s[1]; if (t < a) return s; } return seq[seq.length - 1]; };

    const _upd = Game_CharacterBase.prototype.update;
    Game_CharacterBase.prototype.update = function() {
        _upd.apply(this, arguments);
        if (!party(this)) return;
        const sp = specFor(this);
        const inParty = this === $gamePlayer || (window.Game_Follower && this instanceof Game_Follower);
        if (!sp || this.isMoving() || (inParty && $gamePlayer.isMoving()) || busy() || !visible(this)) {
            this._lrStill = 0; this.lrStopIdleSpecial(); return;
        }
        const S = this._lrSp;
        if (!S) {
            this._lrStill = (this._lrStill || 0) + 1;
            if (this._lrStill >= sp.after && !this.lrIdleSpecial()) this._lrStill = 0;
            return;
        }
        const t = ++S.t;
        if (S.type === "laugh") {
            this._pattern = 1; this._animationCount = 0;
            const amp = t < 96 ? 3 : (t < 136 ? 2 : 1);
            S.dy = Math.floor(t / 6) % 2 ? -amp : 0;
        } else if (S.type === "look") {
            const st = seqAt(LOOK, t);
            if (st[0] === null) { S.name = null; S.row = null; }
            else { S.name = (this._pose && this._pose.originalFileName) || this._characterName.replace(/_Idle$/, ""); S.row = st[0]; this._pattern = 1; this._animationCount = 0; }
        } else if (S.type === "pray") {
            S.name = PRAY; S.row = 0;
            this._pattern = seqAt(PRAY_SEQ, t)[0]; this._animationCount = 0;
        } else if (S.type === "train" || S.type === "smell") {
            const seq = S.type === "train" ? TRAIN_SEQ : SMELL_SEQ;
            const f = seqAt(seq, t)[0];
            S.name = SHEET[S.type]; S.row = 0;
            if (S.type === "train" && f !== 0 && S.lastF === 0) AudioManager.playSe({ name: "Wind7", volume: 35, pitch: 130 + (f === 2 ? -20 : 0), pan: 0 });
            if (S.type === "smell" && t === 32) $gameTemp.requestBalloon(this, 4);
            S.lastF = f;
            this._pattern = f; this._animationCount = 0;
        } else if (S.type === "sleep") {
            this._pattern = 1; this._animationCount = 0;
            S.breath = Math.sin(t * 0.05);
            if (t % 150 === 1) $gameTemp.requestBalloon(this, 10);
        }
        if (t >= DUR[S.type]) { this.lrStopIdleSpecial(); this._lrStill = 0; }
    };

    // แสดงผล: เปลี่ยนชีต/แถวชั่วคราว (ไม่แตะ _characterName ของ MOG)
    const _cn = Game_CharacterBase.prototype.characterName;
    Game_CharacterBase.prototype.characterName = function() {
        return (this._lrSp && this._lrSp.name) || _cn.call(this);
    };
    const _py = Sprite_Character.prototype.characterPatternY;
    Sprite_Character.prototype.characterPatternY = function() {
        const S = this._character && this._character._lrSp;
        return S && S.row !== null && S.name ? S.row : _py.call(this);
    };
    // หลับ: หายใจช้า ๆ (ยืด-หดตัวเล็กน้อย)
    const _uo = Sprite_Character.prototype.updateOther;
    Sprite_Character.prototype.updateOther = function() {
        _uo.call(this);
        const S = this._character && this._character._lrSp;
        if (S && S.type === "sleep") { this.scale.y = 1 - 0.035 * (0.5 + 0.5 * (S.breath || 0)); this._lrSleepScale = true; }
        else if (this._lrSleepScale) { this.scale.y = 1; this._lrSleepScale = false; }
    };
    const _sy = Game_CharacterBase.prototype.screenY;
    Game_CharacterBase.prototype.screenY = function() {
        return _sy.call(this) + ((this._lrSp && this._lrSp.dy) || 0);
    };

    // ---------- เอฟเฟกต์ประกอบ ----------
    const roundBox = (c, x, y, w, h, r) => {
        c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    };
    let laughBmp = null, glowBmp = null;
    const wordBmp = {};
    const laughLabel = () => {
        if (laughBmp) return laughBmp;
        const w = 112, h = 38, b = new Bitmap(w, h), c = b.context;
        c.save(); roundBox(c, 2, 2, w - 4, h - 4, 10);
        c.fillStyle = "rgba(255,250,235,0.92)"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#78501e"; c.stroke(); c.restore();
        b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 22; b.textColor = "#6e3200"; b.outlineWidth = 0;
        b.drawText(LAUGH_TEXT, 0, 1, w, h - 2, "center");
        return (laughBmp = b);
    };
    const glow = () => {
        if (glowBmp) return glowBmp;
        const S = 96, b = new Bitmap(S, S), c = b.context, g = c.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
        g.addColorStop(0, "rgba(255,226,140,0.85)"); g.addColorStop(0.45, "rgba(255,196,90,0.35)"); g.addColorStop(1, "rgba(255,180,60,0)");
        c.fillStyle = g; c.fillRect(0, 0, S, S); b.baseTexture.update();
        return (glowBmp = b);
    };
    const word = s => {
        if (wordBmp[s]) return wordBmp[s];
        const b = new Bitmap(90, 30);
        b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 17; b.textColor = "#ffe39a";
        b.outlineColor = "rgba(70,40,0,0.85)"; b.outlineWidth = 4;
        b.drawText(s, 0, 0, 90, 30, "center");
        return (wordBmp[s] = b);
    };

    class Sprite_LRIdleFx extends Sprite {
        constructor(ch) {
            super();
            this._ch = ch; this.z = 9;
            this._label = new Sprite(LAUGH_TEXT ? laughLabel() : null); this._label.anchor.set(0, 1); this._label.visible = false;
            this._glow = new Sprite(glow()); this._glow.anchor.set(0.5, 0.5); this._glow.blendMode = 1; this._glow.visible = false;
            this._words = [];
            this.addChild(this._glow); this.addChild(this._label);
        }
        update() {
            super.update();
            const ch = this._ch, S = ch && ch._lrSp;
            const x = ch.screenX(), y = ch.screenY();
            // หัวเราะ
            if (S && S.type === "laugh" && LAUGH_TEXT) {
                const t = S.t, L = this._label;
                L.visible = true;
                L.opacity = t < 12 ? t * 21 : (t > DUR.laugh - 20 ? Math.max(0, (DUR.laugh - t) * 12) : 255);
                const s = t < 8 ? 0.6 + t * 0.05 : 1; L.scale.set(s, s);
                L.x = Math.round(x + 6); L.y = Math.round(y - 64 - Math.min(t, 24) * 0.4);
            } else this._label.visible = false;
            // สวดมนต์
            const praying = S && S.type === "pray";
            const G = this._glow;
            if (praying) {
                const t = S.t, D = DUR.pray;
                G.visible = true;
                G.opacity = (t < 30 ? t / 30 : (t > D - 30 ? Math.max(0, (D - t) / 30) : 1)) * (110 + Math.sin(t * 0.08) * 30);
                G.x = Math.round(x); G.y = Math.round(y - 30);
                const s = 0.9 + Math.sin(t * 0.06) * 0.06; G.scale.set(s, s);
                if (WORDS.length && t % 64 === 20 && t < D - 40) {
                    const w = new Sprite(word(WORDS[Math.floor(t / 64) % WORDS.length]));
                    w.anchor.set(0.5, 1); w._t = 0; w._dx = (Math.floor(t / 64) % 2 ? 1 : -1) * 14;
                    this._words.push(w); this.addChild(w);
                }
            } else G.visible = false;
            for (let i = this._words.length - 1; i >= 0; i--) {
                const w = this._words[i]; w._t++;
                w.x = Math.round(x + w._dx + Math.sin(w._t * 0.07) * 4); w.y = Math.round(y - 62 - w._t * 0.45);
                w.opacity = w._t < 15 ? w._t * 14 : Math.max(0, 255 - (w._t - 15) * 3.4);
                if (w._t > 90 || (!praying && w.opacity <= 0)) { this.removeChild(w); this._words.splice(i, 1); }
            }
        }
    }
    const _cc = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _cc.call(this);
        if (prayOk) ImageManager.loadCharacter(PRAY);
        for (const k in SHEET) if (sheetOk[k]) ImageManager.loadCharacter(SHEET[k]);
        const list = [$gamePlayer].concat($gamePlayer.followers()._data || [], $gameMap.events().filter(e => e._lrIdleFx));
        for (const ch of list) this._tilemap.addChild(new Sprite_LRIdleFx(ch));
    };
})();
