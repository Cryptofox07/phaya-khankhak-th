/*:
 * @target MZ
 * @plugindesc v1.3 ได้ของ: ประกายอนุภาคระเบิดจากจุดที่เก็บ + แถบหรี่พร้อมไอคอนด้านขวาจอ (หรือแบบป้าย GET! เดิม)
 * @author LR
 *
 * @param GoldIcon
 * @text ไอคอนเงิน
 * @type number
 * @default 314
 *
 * @param Sparkle
 * @text ประกายรอบไอคอน
 * @type boolean
 * @default true
 *
 * @param ToastLog
 * @text ป้าย GET! มุมขวาล่าง
 * @type boolean
 * @default true
 *
 * @param ToastMax
 * @text จำนวนป้ายสูงสุด
 * @type number
 * @default 5
 *
 * @param ToastDuration
 * @text ป้ายค้างกี่เฟรม
 * @type number
 * @default 240
 *
 * @param ToastFontSize
 * @text ขนาดตัวอักษรป้าย
 * @type number
 * @default 15
 *
 * @param ToastFormat
 * @text ข้อความป้าย (%1 = ชื่อของ)
 * @desc ใช้กับแบบ classic เท่านั้น (แบบ bar แสดงชื่อของอย่างเดียว)
 * @default ได้รับ %1
 *
 * @param ToastStyle
 * @text แบบป้าย
 * @type select
 * @option bar (แถบหรี่ + ไอคอนเพชร ด้านขวากลางจอ)
 * @value bar
 * @option classic (ป้าย GET! มุมขวาล่าง แบบเดิม)
 * @value classic
 * @default bar
 *
 * @param ToastY
 * @text ตำแหน่งแนวตั้งแถบ (% ของจอ)
 * @desc แบบ bar: ขอบล่างของแถบอันใหม่สุดอยู่ที่กี่ % ของความสูงจอ
 * @type number
 * @default 62
 *
 * @param Burst
 * @text ประกายอนุภาคตอนเก็บ
 * @type boolean
 * @default true
 *
 * @param PickupOnly
 * @text เฉพาะของที่ "เก็บ" ได้
 * @desc true = เอฟเฟกต์+แถบ เฉพาะหีบ/ของวางบนพื้น/ขุดเจอ  ของที่ NPC ให้ รางวัลเควส ฯลฯ ไม่แสดง
 * @type boolean
 * @default true
 *
 * @param PopLabel
 * @text ชื่อของลอยเหนือหัว
 * @desc แบบ bar ปิดไว้ (ชื่อไปอยู่ที่แถบแล้ว)  แบบ classic เปิด
 * @type select
 * @option auto
 * @option true
 * @option false
 * @default auto
 *
 * @help
 * ทุกครั้งที่ Event บนแมพใช้คำสั่ง Change Items / Weapons / Armors / Gold (เพิ่ม)
 * ไอคอนของจะเด้งออกจาก Event นั้นเป็นโค้ง ลอยค้างพร้อมชื่อ แล้วค่อยๆ จางหาย
 * ได้หลายชิ้นพร้อมกันจะเด้งเรียงกันไปทีละอัน
 *
 * ปิดเฉพาะ Event: ใส่ <No Item Pop> ใน Note ของ Event
 * v1.1: ใช้สีและแสงตามระดับ <Rarity> (LR_Rarity) ระดับ 3 ขึ้นไปมีลำแสงตอนดรอป
 * Script: LR_ItemPop.show(iconIndex, "ข้อความ", eventId)
 * v1.2: ป้าย "GET! ได้รับ ..." เรียงซ้อนมุมขวาล่าง (อันใหม่ล่างสุด อันเก่าเลื่อนขึ้นและจางลง)
 *       สีตาม <Rarity>  ระหว่างคัตซีน (แถบดำ) ป้ายจะยกขึ้นพ้นแถบ
 *       ของที่ได้จาก Event ย่อย (เช่น ขุดสมบัติ LR_FieldSkills) เด้งจากจุดนั้นถูกต้อง
 * v1.3: ToastStyle = bar (ค่าเริ่มต้น) แถบดำโปร่งไล่เฉด + ไอคอนในกรอบเพชร ด้านขวากลางจอ
 *       ตอนเก็บมีประกายอนุภาคระเบิดแล้วลอยขึ้น (สีตาม <Rarity>)  ไอคอนลอยขึ้นแล้วสลายเป็นประกาย
 *       ตั้ง ToastStyle = classic เพื่อกลับไปใช้ป้าย GET! แบบ v1.2
 *       PickupOnly (ค่าเริ่มต้น true) = แสดงเฉพาะของที่ "เก็บ" ได้ ได้แก่ Event ที่
 *         - ใช้รูปตัวละครชื่อขึ้นต้นด้วย ! (เช่น !Chest หีบสมบัติ) หรือใช้รูปจาก Tileset
 *         - มี <Hidden Treasure: ...> (ขุดเจอด้วย LR_FieldSkills)
 *         - หรือใส่ <Pickup> ใน Note / Comment ของหน้า Event เอง
 *       ของที่ NPC ให้ / รางวัลเควส / ได้จาก Common Event หรือ Script ทั่วไป = ไม่แสดง
 *       Script LR_ItemPop.show(...) ยังแสดงเสมอ
 */
var LR_ItemPop = LR_ItemPop || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_ItemPop");
    const GOLD_ICON = Number(P.GoldIcon || 314);
    const SPARKLE = P.Sparkle !== "false";
    const queue = [];
    const TOAST = P.ToastLog !== "false";
    const T_MAX = Math.max(1, Number(P.ToastMax || 5));
    const T_DUR = Math.max(30, Number(P.ToastDuration || 240));
    const T_FS = Math.max(8, Number(P.ToastFontSize || 15));
    const T_FMT = String(P.ToastFormat || "ได้รับ %1");
    const toastQueue = [];
    const BAR = String(P.ToastStyle || "bar") !== "classic";
    const T_Y = Math.min(95, Math.max(20, Number(P.ToastY || 62))) / 100;
    const BURST = P.Burst !== "false";
    const PICKUP_ONLY = P.PickupOnly !== "false";
    const POP_LABEL = (P.PopLabel || "auto") === "auto" ? !BAR : P.PopLabel === "true";

    LR_ItemPop.show = (icon, text, eventId, tier) => {
        const d = { icon, text, eventId: eventId || 0, tier: tier === undefined ? -1 : tier };
        queue.push(d);
        if (TOAST) toastQueue.push(d);
    };
    LR_ItemPop.toast = (icon, text, tier) => toastQueue.push({ icon, text, tier: tier === undefined ? -1 : tier });

    // v1.2: จำ Event ของ interpreter ที่กำลังสั่งให้ของ (รวม Event ย่อย/Common Event ซ้อน)
    let execEventId = null;
    for (const code of [125, 126, 127, 128]) {
        const k = "command" + code, f = Game_Interpreter.prototype[k];
        Game_Interpreter.prototype[k] = function(params) {
            const prev = execEventId; execEventId = this.eventId();
            try { return f.call(this, params); } finally { execEventId = prev; }
        };
    }
    const currentEventId = () => {
        if (execEventId !== null) return execEventId;
        const it = $gameMap && $gameMap._interpreter;
        return it && it.isRunning() ? it.eventId() : 0;
    };
    const allowed = id => {
        const ev = id && $gameMap.event(id);
        return !(ev && ev.event().note && /<No Item Pop>/i.test(ev.event().note));
    };
    // v1.3: Event นี้เป็น "จุดเก็บของ" ไหม
    const PICK_RE = /<(Pickup|Hidden Treasure)\b/i;
    const isPickup = id => {
        const ev = id && $gameMap.event(id);
        if (!ev) return false;
        if (PICK_RE.test(ev.event().note || "")) return true;
        for (const pg of ev.event().pages)
            for (const c of pg.list) if ((c.code === 108 || c.code === 408) && PICK_RE.test(String(c.parameters[0]))) return true;
        if (ev.tileId() > 0) return true;
        return /^!/.test(ev.characterName() || "");
    };
    const pickupOk = id => !PICKUP_ONLY || isPickup(id);
    const onGain = (item, n) => {
        if (!(SceneManager._scene instanceof Scene_Map) || n <= 0 || !item) return;
        const id = currentEventId(); if (!allowed(id) || !pickupOk(id)) return;
        const tier = window.LR_Rarity ? LR_Rarity.tierOf(item) : -1;
        LR_ItemPop.show(item.iconIndex, item.name + (n > 1 ? " ×" + n : ""), id, tier);
    };
    const _gainItem = Game_Party.prototype.gainItem;
    Game_Party.prototype.gainItem = function(item, amount, includeEquip) {
        _gainItem.call(this, item, amount, includeEquip);
        if ($gameParty.inBattle()) return;
        onGain(item, amount);
    };
    const _gainGold = Game_Party.prototype.gainGold;
    Game_Party.prototype.gainGold = function(amount) {
        _gainGold.call(this, amount);
        if ($gameParty.inBattle() || amount <= 0 || !(SceneManager._scene instanceof Scene_Map)) return;
        const id = currentEventId(); if (!allowed(id) || !pickupOk(id)) return;
        LR_ItemPop.show(GOLD_ICON, amount + " " + TextManager.currencyUnit, id);
    };

    class Sprite_LRItemPop extends Sprite {
        constructor(data, delay, row) {
            super();
            this._d = data; this._t = -delay; this.visible = false; this._row = row || 0;
            const ev = data.eventId && $gameMap.event(data.eventId);
            this._src = ev || $gamePlayer;
            this._dx = (Math.random() * 2 - 1) * 10;
            this._icon = new Sprite(ImageManager.loadSystem("IconSet"));
            const pw = ImageManager.iconWidth, ph = ImageManager.iconHeight, ic = data.icon;
            this._icon.setFrame((ic % 16) * pw, Math.floor(ic / 16) * ph, pw, ph);
            this._icon.anchor.set(0.5, 0.5);
            this.addChild(this._icon);
            const tier = data.tier;
            this._fx = null;
            if (tier >= 1 && window.LR_Rarity) {
                this._fx = new LR_Rarity.Fx(tier, ImageManager.iconWidth);
                this.addChildAt(this._fx.back, 0); this._icon.addChild(this._fx.front);
                this._fx.front.scale.set(1);
            }
            if (tier >= 3 && window.LR_Rarity) {
                const c = LR_Rarity.color(tier).replace("#", "");
                const rgb = [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)).join(",");
                const bb = new Bitmap(48, 240), cx = bb.context, g = cx.createLinearGradient(0, 0, 0, 240);
                g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.75, `rgba(${rgb},0.55)`); g.addColorStop(1, `rgba(${rgb},0)`);
                cx.fillStyle = g; cx.fillRect(0, 0, 48, 240);
                const g2 = cx.createLinearGradient(0, 0, 48, 0);
                g2.addColorStop(0, "rgba(0,0,0,1)"); g2.addColorStop(0.5, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(0,0,0,1)");
                cx.globalCompositeOperation = "destination-out"; cx.fillStyle = g2; cx.fillRect(0, 0, 48, 240);
                bb.baseTexture.update();
                this._beam = new Sprite(bb); this._beam.anchor.set(0.5, 0.85); this._beam.blendMode = 1; this._beam.opacity = 0;
                this.addChildAt(this._beam, 0);
            }
            if (SPARKLE && !(tier >= 1)) {
                this._glow = new Sprite(new Bitmap(64, 64));
                const c = this._glow.bitmap.context, g = c.createRadialGradient(32, 32, 2, 32, 32, 32);
                g.addColorStop(0, "rgba(255,240,170,0.95)"); g.addColorStop(0.4, "rgba(255,200,80,0.45)"); g.addColorStop(1, "rgba(255,180,40,0)");
                c.fillStyle = g; c.fillRect(0, 0, 64, 64); this._glow.bitmap.baseTexture.update();
                this._glow.anchor.set(0.5, 0.5); this._glow.blendMode = 1;
                this.addChildAt(this._glow, 0);
            }
            const tb = new Bitmap(320, 32);
            tb.fontFace = $gameSystem.mainFontFace(); tb.fontSize = 18; tb.outlineWidth = 4; tb.outlineColor = "rgba(60,30,0,0.9)";
            tb.textColor = data.tier >= 1 && window.LR_Rarity ? LR_Rarity.color(data.tier) : "#fff2c0"; tb.drawText(data.text, 0, 0, 320, 32, "center");
            this._label = new Sprite(tb); this._label.anchor.set(0.5, 0); this._label.y = 18; this._label.opacity = 0;
            if (POP_LABEL) this.addChild(this._label);
        }
        update() {
            super.update();
            const t = ++this._t; if (t < 0) return;
            this.visible = true;
            const s = this._src;
            const bx = s.screenX() + this._dx, by = s.screenY() - 30 - this._row * 40;
            if (t <= 24) {                      // arc up
                const k = t / 24;
                this.x = bx; this.y = by - Math.sin(k * Math.PI * 0.5) * 46 - (1 - k) * 0;
                this._icon.scale.set(0.4 + k * 0.8); this._icon.rotation = (1 - k) * 2.5;
                if (t === 1) {
                    AudioManager.playSe({ name: "Coin", volume: 70, pitch: 120, pan: 0 });
                    if (BURST && this.parent) this.parent.addChild(new Sprite_LRBurst(this._src, this._dx, this._d.tier));
                }
            } else if (t <= 34) {               // bounce settle
                const k = (t - 24) / 10;
                this.y = by - 46 + Math.sin(k * Math.PI) * 6; this._icon.scale.set(1.2 - k * 0.2); this._icon.rotation = 0;
            } else {                            // hover + fade
                const k = (t - 34);
                this.x = bx; this.y = by - 46 - k * 0.25 + Math.sin(k / 8) * 1.5;
                this._label.opacity = Math.min(255, k * 25);
                if (!POP_LABEL) {                // v1.3: ไอคอนลอยขึ้นแล้วสลายเป็นประกาย
                    this.y -= k * 0.35;
                    if (k > 22) { this.opacity = Math.max(0, 255 - (k - 22) * 14); this._icon.scale.set(1 + (k - 22) * 0.02); }
                    if (k === 26 && BURST && this.parent) this.parent.addChild(new Sprite_LRBurst(this._src, this._dx, this._d.tier, this.y - (this._src.screenY() - 30), true));
                } else if (k > 60) this.opacity = Math.max(0, 255 - (k - 60) * 12);
                if (this.opacity <= 0) this._done = true;
            }
            if (this._fx) this._fx.update();
            if (this._beam) { this._beam.opacity = t < 20 ? t * 12 : Math.max(0, 240 - (t - 20) * 3); this._beam.scale.x = 1 + Math.sin(t / 6) * 0.1; }
            if (this._glow) { this._glow.rotation += 0.05; this._glow.scale.set(0.9 + Math.sin(t / 5) * 0.15); this._glow.opacity = 200; }
        }
    }

    //-------------------------------------------------------------------------
    // v1.3 ประกายอนุภาค (วาดด้วยโค้ด ไม่ต้องใช้ไฟล์ภาพ)
    let texStar = null, texDot = null;
    const makeTex = () => {
        if (texStar) return;
        texStar = new Bitmap(24, 24);
        let c = texStar.context;
        const g = c.createRadialGradient(12, 12, 0, 12, 12, 12);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, 24, 24);
        c.fillStyle = "rgba(255,255,255,0.95)";
        c.beginPath(); c.moveTo(12, 0); c.lineTo(13.2, 10.8); c.lineTo(24, 12); c.lineTo(13.2, 13.2);
        c.lineTo(12, 24); c.lineTo(10.8, 13.2); c.lineTo(0, 12); c.lineTo(10.8, 10.8); c.closePath(); c.fill();
        texStar.baseTexture.update();
        texDot = new Bitmap(10, 10); c = texDot.context;
        const g2 = c.createRadialGradient(5, 5, 0, 5, 5, 5);
        g2.addColorStop(0, "rgba(255,255,255,1)"); g2.addColorStop(0.5, "rgba(255,255,255,0.5)"); g2.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g2; c.fillRect(0, 0, 10, 10); texDot.baseTexture.update();
    };
    const hexNum = h => parseInt(String(h).replace("#", ""), 16);
    class Sprite_LRBurst extends Sprite {
        // src = Game_Character, dx = เลื่อนแนวนอน, small = ประกายเล็ก (ตอนไอคอนสลาย)
        constructor(src, dx, tier, oy, small) {
            super();
            makeTex();
            this._src = src; this._dx = dx || 0; this._oy = oy || 0; this._t = 0; this._small = !!small;
            const tint = tier >= 1 && window.LR_Rarity ? hexNum(LR_Rarity.color(tier)) : 0xfff3c8;
            this._tints = [0xffffff, 0xffffff, tint];
            this._ps = [];
            this.blendMode = 1;
            const n = small ? 14 : 34;
            for (let i = 0; i < n; i++) this._spawn(true);
            this._emit = small ? 0 : 56;           // ประกายลอยขึ้นต่อเนื่อง ~0.7 วิ
            if (!small) {                           // แสงวาบตรงจุดเก็บ
                this._flash = new Sprite(texDot); this._flash.anchor.set(0.5); this._flash.blendMode = 1;
                this._flash.scale.set(7); this._flash.tint = tint; this.addChild(this._flash);
            }
            this._place();
        }
        _spawn(burst) {
            const star = Math.random() < (burst ? 0.55 : 0.4);
            const s = new Sprite(star ? texStar : texDot);
            s.anchor.set(0.5); s.blendMode = 1;
            s.tint = this._tints[Math.floor(Math.random() * this._tints.length)];
            let vx, vy;
            if (burst) {
                const a = -Math.PI / 2 + (Math.random() * 2 - 1) * Math.PI * 0.75;
                const sp = (this._small ? 0.8 : 1.4) + Math.random() * (this._small ? 1.6 : 3.2);
                vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
                s.x = (Math.random() * 2 - 1) * 4; s.y = (Math.random() * 2 - 1) * 4;
            } else {
                vx = (Math.random() * 2 - 1) * 0.35; vy = -0.4 - Math.random() * 0.9;
                s.x = (Math.random() * 2 - 1) * 20; s.y = 8 - Math.random() * 30;
            }
            const sc = (star ? 0.35 : 0.5) + Math.random() * (star ? 0.55 : 0.6);
            s._p = { vx, vy, life: 34 + Math.floor(Math.random() * 46), age: 0, sc: sc * (this._small ? 0.8 : 1), tw: Math.random() * 6, rot: (Math.random() * 2 - 1) * 0.08 };
            s.scale.set(s._p.sc);
            this.addChild(s); this._ps.push(s);
        }
        _place() {
            const s = this._src;
            this.x = s.screenX() + this._dx; this.y = s.screenY() - 30 + this._oy;
        }
        update() {
            super.update();
            this._t++; this._place();
            if (this._emit > 0) { this._emit--; if (this._t % 2 === 0) this._spawn(false); }
            if (this._flash) {
                const k = this._t / 14;
                this._flash.opacity = Math.max(0, 255 * (1 - k)); this._flash.scale.set(4 + k * 5);
                if (k >= 1) { this.removeChild(this._flash); this._flash = null; }
            }
            for (const p of this._ps) {
                const d = p._p; d.age++;
                d.vx *= 0.93; d.vy = d.vy * 0.93 - 0.035;     // หน่วงแล้วลอยขึ้นเบาๆ
                p.x += d.vx; p.y += d.vy; p.rotation += d.rot;
                const lifeK = 1 - d.age / d.life;
                const twinkle = 0.6 + 0.4 * Math.sin(d.age * 0.5 + d.tw);
                p.opacity = Math.max(0, 255 * Math.min(1, lifeK * 2.2) * twinkle);
                p.scale.set(d.sc * (0.6 + 0.4 * lifeK));
            }
            for (const p of this._ps.filter(p => p._p.age >= p._p.life)) { this.removeChild(p); }
            this._ps = this._ps.filter(p => p._p.age < p._p.life);
            if (this._emit <= 0 && !this._ps.length && !this._flash) this._done = true;
        }
    }

    //-------------------------------------------------------------------------
    // v1.3 แถบหรี่ + ไอคอนกรอบเพชร (ติดจอ)
    class Sprite_LRToastBar extends Sprite {
        constructor(d) {
            super();
            const fs = T_FS + 3, h = Math.max(34, fs + 18), iw = ImageManager.iconWidth;
            const text = String(d.text);
            const meas = new Bitmap(1, 1); meas.fontFace = $gameSystem.mainFontFace(); meas.fontSize = fs;
            const tw = Math.ceil(meas.measureTextWidth(text)); meas.destroy();
            const lead = 34, dia = h - 8, textX = lead + dia + 12;
            const w = Math.min(460, textX + tw + 70);
            const b = new Bitmap(w, h), c = b.context, col = tierColor(d.tier);
            // แถบดำโปร่ง: ปลายซ้ายเฟดเข้า ปลายขวาเฟดออก
            const g = c.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(8,8,10,0)"); g.addColorStop(0.12, "rgba(8,8,10,0.62)");
            g.addColorStop(0.7, "rgba(8,8,10,0.62)"); g.addColorStop(1, "rgba(8,8,10,0)");
            c.fillStyle = g; c.fillRect(0, 4, w, h - 8);
            // เส้นบาง บน/ล่าง
            const gl = c.createLinearGradient(0, 0, w, 0);
            gl.addColorStop(0, "rgba(255,255,255,0)"); gl.addColorStop(0.2, "rgba(255,255,255,0.22)"); gl.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = gl; c.fillRect(0, 4, w, 1); c.fillRect(0, h - 5, w, 1);
            // กรอบเพชร
            const cx = lead + dia / 2, cy = h / 2, r = dia / 2;
            c.save(); c.translate(cx, cy); c.rotate(Math.PI / 4);
            const q = r * 0.72;
            c.fillStyle = "rgba(20,20,24,0.92)"; c.fillRect(-q, -q, q * 2, q * 2);
            c.strokeStyle = d.tier >= 1 && window.LR_Rarity ? col : "rgba(235,228,210,0.9)"; c.lineWidth = 1.5;
            c.strokeRect(-q, -q, q * 2, q * 2);
            c.restore();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = fs; b.outlineWidth = 3; b.outlineColor = "rgba(0,0,0,0.65)";
            b.textColor = d.tier >= 1 && window.LR_Rarity ? col : "#f2efe8";
            b.drawText(text, textX, 0, tw + 8, h, "left");
            this.bitmap = b;
            const ic = new Sprite(ImageManager.loadSystem("IconSet")), pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
            ic.setFrame((d.icon % 16) * pw, Math.floor(d.icon / 16) * ph, pw, ph);
            const isc = Math.min(1, (q * 1.75) / pw);
            ic.scale.set(isc); ic.anchor.set(0.5);
            ic.x = cx - w; ic.y = cy - h;                 // anchor (1,1)
            this.addChild(ic); this._ic = ic; this._isc = isc;
            this.anchor.set(1, 1);
            this._t = 0; this._h = h + 2; this._slot = 0; this._y = null;
        }
        update() {
            super.update();
            if (this._done) { this.opacity -= 20; return; }
            this._t++;
            const inK = Math.min(1, this._t / 12), ease = 1 - Math.pow(1 - inK, 3);
            const life = T_DUR - this._t, outK = Math.min(1, Math.max(0, life / 30));
            const fadeBySlot = Math.max(0.35, 1 - this._slot * 0.16);
            this.opacity = 255 * inK * outK * fadeBySlot;
            this.x = Math.round(Graphics.width * 0.985 + (1 - ease) * 36);
            if (this._t < 16) this._ic.scale.set(this._isc * (1 + 0.35 * Math.sin(this._t / 16 * Math.PI)));
            if (life <= 0) this._done = true;
        }
    }

    //-------------------------------------------------------------------------
    // v1.2 ป้าย GET! (ติดจอ ไม่ซูมตามกล้อง)
    const tierColor = t => (t >= 1 && window.LR_Rarity ? LR_Rarity.color(t) : "#f3e6c4");
    class Sprite_LRToast extends Sprite {
        constructor(d) {
            super();
            const fs = T_FS, h = fs + 14, iw = ImageManager.iconWidth;
            const text = T_FMT.format(d.text);
            const meas = new Bitmap(1, 1); meas.fontFace = $gameSystem.mainFontFace(); meas.fontSize = fs;
            const tw = Math.ceil(meas.measureTextWidth(text)); meas.destroy();
            const w = Math.min(420, 52 + Math.round(iw * 0.75) + tw + 14);
            const b = new Bitmap(w, h), c = b.context, col = tierColor(d.tier);
            const g = c.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "rgba(20,14,8,0)"); g.addColorStop(0.18, "rgba(20,14,8,0.72)"); g.addColorStop(1, "rgba(20,14,8,0.82)");
            c.fillStyle = g; c.fillRect(0, 0, w, h);
            c.fillStyle = col; c.globalAlpha = 0.9; c.fillRect(w - 3, 2, 3, h - 4); c.globalAlpha = 1;
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = Math.max(8, fs - 5); b.outlineWidth = 3; b.outlineColor = "rgba(0,0,0,0.8)";
            b.textColor = "#ffd75a"; b.drawText("GET!", 12, 0, 40, 12, "left");
            b.fontSize = fs; b.textColor = col;
            b.drawText(text, 48 + Math.round(iw * 0.75), 1, tw + 8, h - 2, "left");
            this.bitmap = b;
            const ic = new Sprite(ImageManager.loadSystem("IconSet")), pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
            ic.setFrame((d.icon % 16) * pw, Math.floor(d.icon / 16) * ph, pw, ph);
            ic.scale.set(0.75); ic.x = 40 - w; ic.y = (h - ph * 0.75) / 2 - h;   // anchor (1,1): ลูกนับจากมุมขวาล่าง
            this.addChild(ic);
            this.anchor.set(1, 1);
            this._t = 0; this._h = h + 3; this._slot = 0; this._y = null;
        }
        update() {
            super.update();
            if (this._done) { this.opacity -= 20; return; }
            this._t++;
            const inK = Math.min(1, this._t / 14);
            const life = T_DUR - this._t, outK = Math.min(1, Math.max(0, life / 30));
            // อันบนสุดจางกว่า: slot 0 = ล่างสุด (ใหม่สุด)
            const fadeBySlot = Math.max(0.25, 1 - this._slot * 0.18);
            this.opacity = 255 * inK * outK * fadeBySlot;
            this.x = Graphics.width - 12 + (1 - inK) * 40;
            if (life <= 0) this._done = true;
        }
    }
    class Sprite_LRToastBox extends Sprite {
        update() {
            super.update();
            while (toastQueue.length && this.children.length < T_MAX + 2) {
                const d = toastQueue.shift();
                if (d.icon !== undefined) { const s = BAR ? new Sprite_LRToastBar(d) : new Sprite_LRToast(d); this.addChild(s); }
            }
            const live = this.children.filter(c => !c._done);
            while (live.length > T_MAX) { const old = live.shift(); old._done = true; }
            const cine = window.LR_Cinematic && LR_Cinematic.isActive && LR_Cinematic.isActive();
            let y = BAR ? Math.min(Graphics.height * T_Y, Graphics.height - (cine ? Graphics.height * 0.16 + 10 : 70))
                        : Graphics.height - (cine ? Graphics.height * 0.16 + 10 : 70);
            for (let i = live.length - 1, slot = 0; i >= 0; i--, slot++) {
                const s = live[i]; s._slot = slot;
                s._y = s._y === null ? y : s._y + (y - s._y) * 0.25;
                s.y = Math.round(s._y); y -= s._h;
            }
            for (const c of this.children.slice()) if (c._done && c.opacity <= 0) { this.removeChild(c); c.bitmap && c.bitmap.destroy(); }
        }
    }
    if (TOAST) {
        const _cdo = Scene_Map.prototype.createDisplayObjects;
        Scene_Map.prototype.createDisplayObjects = function() {
            _cdo.call(this);
            this._lrToastBox = new Sprite_LRToastBox();
            const i = this.children.indexOf(this._windowLayer);
            if (i >= 0) this.addChildAt(this._lrToastBox, i); else this.addChild(this._lrToastBox);
        };
    }

    const _createUpper = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        _createUpper.call(this);
        this._lrPopLayer = new Sprite();
        this.addChild(this._lrPopLayer);
    };
    const _update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _update.call(this);
        const L = this._lrPopLayer; if (!L) return;
        let delay = 0, row = L.children.filter(c => !c._done && c instanceof Sprite_LRItemPop).length;
        while (queue.length) { L.addChild(new Sprite_LRItemPop(queue.shift(), delay, row++)); delay += 14; }
        for (const c of L.children.slice()) if (c._done) { L.removeChild(c); c.destroy(); }
    };
})();
