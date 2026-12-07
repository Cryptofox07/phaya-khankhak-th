/*:
 * @target MZ
 * @plugindesc v1.3 ตัวประกอบเดินทะลุได้ + เงาพื้นใต้วัตถุ + ออร่ารอบตัว + อีโมจิลอยเหนือหัว NPC ตัวประกอบ
 * @author LR
 * @orderAfter VisuMZ_1_EventsMoveCore
 *
 * @param EmojiFile
 * @text ภาพอีโมจิหน้า (img/system)
 * @desc ช่องละ 32x32 เรียงซ้าย→ขวา บน→ล่าง
 * @default NpcEmoji
 *
 * @param EmojiCols
 * @text จำนวนช่องต่อแถว (หน้า)
 * @type number
 * @default 14
 *
 * @param BubbleFile
 * @text ภาพกล่องคำพูด (img/system)
 * @desc ใช้ในแท็กด้วย b+เลข เช่น b4 = กล่อง ...
 * @default NpcBubble
 *
 * @param BubbleCols
 * @text จำนวนช่องต่อแถว (กล่องคำพูด)
 * @type number
 * @default 16
 *
 * @param ColorFile
 * @text ภาพอีโมจิสี (img/system)
 * @desc v1.2 ใช้ในแท็กด้วย c+เลข ช่องละ 32x32 แถวละ 16
 * @default NpcEmoji2
 *
 * @param AnimFile
 * @text ภาพกล่องอีโมจิเคลื่อนไหว (img/system)
 * @desc v1.2 ใช้ในแท็กด้วย a+เลข (เลขแถว) ช่องละ 48x48 แถวละ 8 เฟรม
 * @default NpcEmojiAnim
 *
 * @param CellSize
 * @text ขนาดช่อง (px)
 * @type number
 * @default 32
 *
 * @param Scale
 * @text ขนาดแสดง (%)
 * @type number
 * @default 75
 *
 * @param AutoAmbient
 * @text NPC <Ambient> แสดงอีโมจิอัตโนมัติ
 * @desc true = ตัวประกอบที่มี <Ambient> สุ่มอีโมจิชุด calm เองโดยไม่ต้องใส่ <Emoji>
 * @type boolean
 * @default true
 *
 * @param Range
 * @text ระยะที่เริ่มแสดง (ช่อง)
 * @desc แสดงเฉพาะเมื่อผู้เล่นอยู่ใกล้ไม่เกินนี้ (0 = ทั้งแมพ)
 * @type number
 * @default 6
 *
 * @param IntervalMin
 * @text เว้นระยะต่ำสุด (เฟรม)
 * @type number
 * @default 240
 *
 * @param IntervalMax
 * @text เว้นระยะสูงสุด (เฟรม)
 * @type number
 * @default 600
 *
 * @param Duration
 * @text เวลาแสดงต่อครั้ง (เฟรม)
 * @type number
 * @default 110
 *
 * @help
 * Note ของ Event:
 *   <Ambient>
 *     ตัวประกอบ (เดินไปมาในเมือง) — ผู้เล่นเดินทะลุได้ เหมือนเดินผ่านภาพ Parallax
 *     ตัว NPC เองยังเดินตามปกติ (หลบผู้เล่นเอง)
 *     v1.1: ถ้า AutoAmbient = true จะสุ่มอีโมจิชุด calm ให้เอง
 *
 *   <Ground Shadow: ไฟล์, offsetX, offsetY>
 *     วางเงาวงรีจาก img/system/ไฟล์.png ใต้เท้า Event (อยู่ใต้ตัวละคร)
 *
 *   <Aura: สี, ความฟุ้ง, ความเข้ม>   (v1.1 — v1.3 กู้คืนหลังรวมระบบอีโมจิ)
 *     ออร่าบาง ๆ ตามรูปทรงของภาพ Event (เรืองแสง กระพริบช้า ๆ)
 *     เช่น  <Aura: #ffd36b, 8, 170>   ความเข้ม 0–255
 *
 * ---- v1.1 อีโมจิลอยเหนือหัว (สำหรับ NPC ที่คุยด้วยไม่ได้) ----
 *   <Emoji>                  สุ่มจากชุด calm
 *   <Emoji: happy, love>     สุ่มจากชุดที่ตั้งชื่อไว้ (ผสมได้หลายชุด)
 *   <Emoji: 1, c5, b4, a2>   เลือกเอง: ตัวเลข = หน้าขาว (NpcEmoji) , c+เลข = หน้าสี (NpcEmoji2)
 *                            b+เลข = กล่องคำพูด (NpcBubble) , a+เลข = กล่องอีโมจิเคลื่อนไหว (NpcEmojiAnim)
 *   <Emoji Range: 4>         ระยะแสดงเฉพาะตัวนี้ (0 = ทั้งแมพ)
 *   <Emoji Interval: 120-300> เว้นระยะเฉพาะตัวนี้ (เฟรม)
 *   <No Emoji>               ปิด (ใช้กับ <Ambient> ที่ไม่อยากให้มีอีโมจิ)
 *
 * ชุดที่ตั้งชื่อไว้:
 *   calm happy grin sad cry cool evil dizzy blush sleepy bored wink dead sick
 *   silent love sweat shock devil angry angel talk question exclaim heart heartbreak
 *   (v1.2 ชุดส่วนใหญ่ใช้หน้าสีเหลือง c + กล่องเคลื่อนไหว a ; ชุด white = หน้าขาวแบบเดิม
 *    grey = หน้าสีเทา)
 *
 * เลขหน้า (NpcEmoji):
 *   1 ยิ้ม  2 เศร้า  3 แว่นดำ  4 ยิ้มเห็นฟัน  5 ตาแดงร้าย  6 ตาลาย  7 ยิ้ม
 *   8 เขิน  9 หลับตา  10 เบื่อ  11 เฉย  12 ยิ้มอ่อน  13 ร้องไห้  14 ขยิบตา
 *   15 ตาย(xx)  16 ป่วย  17 แว่นดำ  18 ปิดปาก  19 หัวเราะร้าย  20 มึน(ดาว)
 *   21 ตาหัวใจ  22 หลงรัก  23 ง่วง Zzz  24 เหงื่อตก  25 ตกใจ  26 ปีศาจโกรธ
 *   27 เหนื่อย  28 เฉย  29 ยิ้มกว้าง  30 โกรธ  31 ยิ้มเจ้าเล่ห์  32 ปีศาจ  33 นางฟ้า
 * หน้าสี (NpcEmoji2) — เหลือง:
 *   c1 เฉย  c2 ตาโต  c3 แอบรัก  c4 เขินแดง  c5 ขยิบตา  c6 ยิ้มหลับตา  c7 อึ้ง  c8 ร้องไห้
 *   c17 เซ็ง  c18 โกรธ  c19 ตกใจ  c20 สงสัย ?  c21 ตาหัวใจ  c22 เบื่อ  c23 ง่วง Zzz  c24 ป่วย
 *   สีเทา = เลขเดียวกัน +8 (c9-c16, c25-c32) ; c33 หัวใจ  c34 หัวใจร้าว  c35 หัวใจแตก
 * กล่องเคลื่อนไหว (NpcEmojiAnim): a1 ยิ้ม  a2 ขยิบตา  a3 สงสัย ?  a4 ตาหัวใจ  a5 ป่วย
 * กล่องคำพูด (NpcBubble):
 *   b1-b3 กล่องเปล่า  b4-b6 ...  b7-b12 ?  b13-b18 !  b19-b21 หัวใจ
 *
 * สั่งเองด้วย Script:  $gameMap.event(5).lrEmoji(21)   หรือ  $gamePlayer.lrEmoji("a4")
 * หยุดแสดงชั่วคราวระหว่างมีกล่องข้อความ ; แสดงเฉพาะแมพ 2D
 */
(() => {
    "use strict";
    const noteOf = ev => (ev && ev.event && ev.event()) ? (ev.event().note || "") : "";
    const isAmbient = ev => {
        if (ev._lrAmbient === undefined) ev._lrAmbient = /<Ambient>/i.test(noteOf(ev));
        return ev._lrAmbient;
    };
    const _collided = Game_Player.prototype.isCollidedWithEvents;
    Game_Player.prototype.isCollidedWithEvents = function(x, y) {
        if (!_collided.call(this, x, y)) return false;
        const evs = $gameMap.eventsXyNt(x, y);
        if (!evs.some(isAmbient)) return true;                       // ไม่ใช่ตัวประกอบ = ชนตามเดิม
        return evs.some(ev => ev.isNormalPriority() && !isAmbient(ev));
    };

    // ---- เงาพื้น ----
    const shadowOf = ev => {
        if (ev._lrGShadow === undefined) {
            const m = noteOf(ev).match(/<Ground Shadow:\s*([^,>]+)(?:,\s*(-?\d+))?(?:,\s*(-?\d+))?\s*>/i);
            ev._lrGShadow = m ? { file: m[1].trim(), ox: Number(m[2] || 0), oy: Number(m[3] || 0) } : null;
        }
        return ev._lrGShadow;
    };

    // ---- ออร่า (v1.1) ----
    const auraOf = ev => {
        if (ev._lrAura === undefined) {
            const m = noteOf(ev).match(/<Aura:\s*([^,>]+)(?:,\s*(\d+))?(?:,\s*(\d+))?\s*>/i);
            ev._lrAura = m ? { color: m[1].trim(), blur: Number(m[2] || 8), op: Number(m[3] || 160) } : null;
        }
        return ev._lrAura;
    };
    const auraBitmap = (src, f, au) => {
        const pad = au.blur * 2 + 4, w = f.width + pad * 2, h = f.height + pad * 2;
        const b = new Bitmap(w, h), x = b.context, img = src._canvas || src._image;
        x.save(); x.shadowColor = au.color; x.shadowBlur = au.blur; x.shadowOffsetX = 10000;
        for (let i = 0; i < 2; i++) x.drawImage(img, f.x, f.y, f.width, f.height, pad - 10000, pad, f.width, f.height);
        x.restore(); b.baseTexture.update(); b._lrPad = pad; return b;
    };

    // ---- v1.1 อีโมจิ ----
    const P = PluginManager.parameters("LR_AmbientNPC");
    const N = (k, d) => (P[k] === undefined || P[k] === "") ? d : Number(P[k]);
    const FACE = String(P.EmojiFile || "NpcEmoji"), BUB = String(P.BubbleFile || "NpcBubble");
    const FCOLS = N("EmojiCols", 14), BCOLS = N("BubbleCols", 16), CELL = N("CellSize", 32);
    const SHEETS = {
        "": { file: FACE, cols: FCOLS, cell: CELL },
        b: { file: BUB, cols: BCOLS, cell: CELL },
        c: { file: String(P.ColorFile || "NpcEmoji2"), cols: 16, cell: 32 },
        a: { file: String(P.AnimFile || "NpcEmojiAnim"), cols: 8, cell: 48, anim: 8 }
    };
    const ANIM_SPEED = 3; // เฟรมเกมต่อ 1 เฟรมภาพ
    const SCALE = N("Scale", 75) / 100, AUTO = String(P.AutoAmbient) !== "false";
    const RANGE = N("Range", 6), IMIN = N("IntervalMin", 240), IMAX = Math.max(N("IntervalMax", 600), N("IntervalMin", 240));
    const DUR = Math.max(30, N("Duration", 110));
    const SETS = {
        calm: "c1,c2,c6,c22,c23,a1,a2,b4,b6", happy: "c6,c5,a1,a2", grin: "4,29", sad: "c8,c17", cry: "c8",
        cool: "3,17", evil: "5,19,31", dizzy: "6,20", blush: "c4,c3", sleepy: "c23", bored: "c22,c17",
        wink: "c5,a2", dead: "15", sick: "c24,a5", silent: "18", love: "c21,c3,c33,a4,b19", sweat: "24,27",
        shock: "c19,c7,b13", devil: "26,32", angry: "c18", angel: "33", talk: "b4,b5,b6",
        question: "c20,a3,b7,b9", exclaim: "c19,b13,b14,b16", heart: "c33,b19,b20,b21", heartbreak: "c34,c35",
        white: "1,7,9,12,14,23,28", grey: "c9,c10,c14,c13,c30,c31"
    };
    const parseList = s => {
        const out = [];
        String(s).split(/[,\s]+/).filter(Boolean).forEach(t => {
            const k = t.toLowerCase();
            if (SETS[k]) out.push(...parseList(SETS[k]));
            else if (/^[abc]\d+$/.test(k)) out.push(k);
            else if (/^\d+$/.test(k)) out.push(Number(k));
        });
        return out;
    };
    const emoCfg = ev => {
        if (ev._lrEmoCfg !== undefined) return ev._lrEmoCfg;
        const note = noteOf(ev);
        let list = null;
        if (!/<No Emoji>/i.test(note)) {
            const m = note.match(/<Emoji(?::\s*([^>]*))?>/i);
            if (m) list = parseList(m[1] && m[1].trim() ? m[1] : "calm");
            else if (AUTO && isAmbient(ev)) list = parseList("calm");
        }
        if (!list || !list.length) return (ev._lrEmoCfg = null);
        const r = note.match(/<Emoji Range:\s*(\d+)\s*>/i);
        const iv = note.match(/<Emoji Interval:\s*(\d+)\s*(?:-\s*(\d+))?\s*>/i);
        const a = iv ? Number(iv[1]) : IMIN, b = iv && iv[2] ? Math.max(a, Number(iv[2])) : (iv ? a : IMAX);
        return (ev._lrEmoCfg = { list, range: r ? Number(r[1]) : RANGE, imin: a, imax: b });
    };
    // ตัวที่มีไอคอนลอยของ MOG_EventIndicators อยู่แล้ว (คุยได้) = ไม่ต้องมีอีโมจิซ้อน
    const hasIndicator = ch => {
        const d = ch && ch._indData;
        return !!(d && d.enable && d.visible !== false && (!$gameSystem || $gameSystem._eventIndVis !== false));
    };
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

    Game_CharacterBase.prototype.lrEmoji = function(id) {
        const v = typeof id === "string" && /^[abc]\d+$/i.test(id) ? id.toLowerCase() : Number(id);
        this._lrEmoCur = { id: v, age: 0, seq: (this._lrEmoCur ? this._lrEmoCur.seq : 0) + 1 };
    };

    const _evUpd = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _evUpd.call(this);
        if (this._lrEmoCur) { if (++this._lrEmoCur.age > DUR) this._lrEmoCur = null; }
        const c = emoCfg(this);
        if (!c || this._erased || !this.characterName() || this.isTransparent()) return;
        if (hasIndicator(this)) { this._lrEmoCur = null; return; }
        if (this._lrEmoT === undefined) this._lrEmoT = rnd(30, c.imax);   // ไม่ให้ทุกตัวขึ้นพร้อมกัน
        if (this._lrEmoCur || $gameMessage.isBusy()) return;
        if (--this._lrEmoT > 0) return;
        this._lrEmoT = rnd(c.imin, c.imax);
        if (c.range > 0 && $gameMap.distance(this.x, this.y, $gamePlayer.x, $gamePlayer.y) > c.range) return;
        this.lrEmoji(c.list[Math.floor(Math.random() * c.list.length)]);
    };
    const _plUpd = Game_Player.prototype.update;
    Game_Player.prototype.update = function(active) {
        _plUpd.call(this, active);
        if (this._lrEmoCur && ++this._lrEmoCur.age > DUR) this._lrEmoCur = null;
    };

    // ที่ว่างเหนือหัวในเฟรมปัจจุบัน (px ในภาพ) — ให้อีโมจิชิดหัวจริง ไม่ลอยสูงเกิน
    const padCache = new Map();
    const topPad = spr => {
        const b = spr && spr.bitmap, f = spr && spr._frame;
        if (!b || !b.isReady() || !f || f.width <= 0 || f.height <= 0) return 0;
        const key = (b._url || "") + "|" + f.x + "," + f.y + "," + f.width + "," + f.height;
        if (padCache.has(key)) return padCache.get(key);
        let pad = 0;
        try {
            const d = b.context.getImageData(f.x, f.y, f.width, f.height).data;
            pad = f.height;
            outer: for (let y = 0; y < f.height; y++) for (let x = 0; x < f.width; x++) {
                if (d[(y * f.width + x) * 4 + 3] > 40) { pad = y; break outer; }
            }
            if (pad >= f.height) pad = 0;
        } catch (e) { pad = 0; }
        if (padCache.size > 500) padCache.clear();
        padCache.set(key, pad);
        return pad;
    };
    const easeBack = t => { const s = 2.2; t -= 1; return t * t * ((s + 1) * t + s) + 1; };
    const _upd = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _upd.call(this);
        const ch = this._character;
        const sh = ch instanceof Game_Event ? shadowOf(ch) : null;
        if (sh) {
            if (!this._lrGShadow && this.parent) {
                const s = new Sprite(ImageManager.loadSystem(sh.file));
                s.anchor.set(0.5, 0.5); s.z = 0.5; this._lrGShadow = s; this.parent.addChild(s);
            }
            const s = this._lrGShadow;
            if (s) {
                s.x = this.x + sh.ox; s.y = this.y + sh.oy; s.visible = this.visible && !ch.isTransparent() && !!ch.characterName();
                s.opacity = this.opacity;
            }
        }
        const au = ch instanceof Game_Event ? auraOf(ch) : null;
        if (au && this.bitmap && this.bitmap.isReady() && this.parent) {
            const f = this._frame, key = [f.x, f.y, f.width, f.height, this._characterName].join(",");
            if (!this._lrAuraSpr) { const a = new Sprite(); a.anchor.set(0.5, 1); a.blendMode = 1; this._lrAuraSpr = a; this.parent.addChild(a); }
            const a = this._lrAuraSpr;
            if (a._key !== key && f.width > 0) { a._key = key; a.bitmap = auraBitmap(this.bitmap, f, au); a.anchor.y = (a.bitmap.height - a.bitmap._lrPad) / a.bitmap.height; }
            a.x = this.x; a.y = this.y - 0.01; a.z = this.z;   // อยู่หลังตัวละคร (เรียงตาม y)
            a.visible = this.visible && !ch.isTransparent() && !!ch.characterName();
            a.opacity = au.op * (0.7 + 0.3 * Math.sin(Graphics.frameCount * 0.04)) * this.opacity / 255;
        }
        this.lrUpdateEmoji();
    };
    Sprite_Character.prototype.lrUpdateEmoji = function() {
        const cur = this._character && this._character._lrEmoCur;
        let e = this._lrEmo;
        if (!cur) { if (e) e.visible = false; return; }
        if (!e) {
            if (!this.parent) return;
            e = this._lrEmo = new Sprite();
            e.anchor.set(0.5, 1); e.z = 7; this.parent.addChild(e);
        }
        if (e._seq !== cur.seq) {
            e._seq = cur.seq;
            const str = String(cur.id), pre = /^[abc]/.test(str) ? str[0] : "";
            const sh = SHEETS[pre], n = Number(pre ? str.slice(1) : str) - 1;
            e._sheet = sh; e._n = n; e._af = -1;
            e.bitmap = ImageManager.loadSystem(sh.file);
            if (!sh.anim) e.setFrame((n % sh.cols) * sh.cell, Math.floor(n / sh.cols) * sh.cell, sh.cell, sh.cell);
        }
        if (e._sheet && e._sheet.anim) {
            const sh = e._sheet, f = Math.min(sh.anim - 1, Math.floor(cur.age / ANIM_SPEED));
            if (f !== e._af) { e._af = f; e.setFrame(f * sh.cell, e._n * sh.cell, sh.cell, sh.cell); }
        }
        const t = cur.age, fadeIn = 10, fadeOut = 14;
        const k = (e._sheet && e._sheet.anim) ? 1 : (t < fadeIn ? easeBack(t / fadeIn) : 1);
        const sc = SCALE * Math.max(0, k);
        e.scale.set(sc, sc);
        const busy = $gameMessage.isBusy();
        const a = busy ? 0 : (t > DUR - fadeOut ? (DUR - t) / fadeOut : Math.min(1, t / 4));
        e.opacity = 255 * Math.max(0, a);
        const sy = Math.abs(this.scale.y || 1);
        const src = this._frame && this._frame.width === 0 && this._upperBody ? this._upperBody : this;
        const ph = this.patternHeight ? this.patternHeight() : 48;
        const h = Math.max(16, ph - topPad(src)) * sy;
        const bob = t >= fadeIn ? Math.sin((t - fadeIn) * 0.12) * 2 : 0;
        e.x = this.x; e.y = this.y - h + 2 + bob;
        e.visible = this.visible && !this._character.isTransparent();
    };
})();
