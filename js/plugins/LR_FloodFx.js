/*:
 * @target MZ
 * @plugindesc v1.1 มหาอุทกภัย: คลื่นน้ำยักษ์ถาโถมทั้งจอ กวาดอีเวนต์ที่ติด <Flood Wash> หายไปกับสายน้ำ แล้วน้ำค่อยลด (วาดด้วยโค้ด)
 * @author LR
 *
 * @command GreatFlood
 * @text มหาอุทกภัย
 * @arg duration
 * @text ระยะเวลาทั้งหมด (เฟรม)
 * @type number
 * @default 480
 * @arg wait
 * @text รอจนจบ
 * @type boolean
 * @default true
 * @arg ground
 * @text เปลี่ยนภาพพื้นใต้น้ำ (ไม่บังคับ)
 * @desc ชื่อไฟล์ชั้น Ground (LR_ParallaxLayers) ที่จะสลับให้ตอนน้ำท่วมเต็มจอ เช่น Map023_Ground ; ว่าง = ไม่เปลี่ยน
 * @default
 *
 * @command MaraMist
 * @text ไอมารรอบอีเวนต์
 * @desc เปิด/ปิดควันม่วงดำรอบอีเวนต์ที่มี Note <Mara Mist>
 * @arg on
 * @type boolean
 * @default true
 *
 * @help
 * Note อีเวนต์:
 *   <Flood Wash>   ถูกคลื่นซัดหายไป (ลอยตามน้ำ หมุน จาง มีไอม่วงหลุดออก แล้ว Erase)
 *   <Mara Mist>    มีไอมารม่วงดำลอยรอบตัว (เมื่อสั่ง "ไอมารรอบอีเวนต์" เปิด และอีเวนต์มีภาพ)
 *                  อีเวนต์ไม่มีภาพ (วิญญาณมารล่องหน): Script  $gameMap.event(id)._lrWisp = true
 * ตัวละครที่ตั้ง Priority "เหนือตัวละคร" จะอยู่เหนือผิวน้ำ (เช่นผู้ร่ายที่ยืนบนน้ำ)
 * ลำดับมหาอุทกภัย:
 *   0–12%  แผ่นดินสะเทือน แนวฟองน้ำโผล่ขอบบนจอ
 *   12–45% กำแพงน้ำถาโถมจากบนลงล่าง ฟองกระเซ็น กวาดทุกอย่างที่ติด <Flood Wash>
 *   45–75% น้ำท่วมเต็มจอ กระแสน้ำเชี่ยว
 *   75–100% น้ำค่อยลด เหลือประกายน้ำ
 * รอ: wait mode "lrFlood"
 * v1.1 พื้นเปลี่ยนหลังน้ำลด: ใส่ "เปลี่ยนภาพพื้นใต้น้ำ" → ตอนน้ำเต็มจอ (60%) สลับชั้น Ground เป็นไฟล์นั้น
 *   Note แผนที่ <Flood Hide Water> = ซ่อนน้ำของ LR_WaterFx (บ่อแห้ง) จนกว่าน้ำท่วมจะเปลี่ยนพื้น แล้วค่อยเฟดน้ำกลับมา
 * Script: LR_FloodFx.start(480)
 */
(() => {
    "use strict";
    const NAME = "LR_FloodFx";
    const rnd = (a, b) => a + Math.random() * (b - a);
    let TEX = null;
    const tex = () => {
        if (TEX) return TEX;
        // ผิวน้ำ: ไล่สีน้ำเงินเขียว + เส้นระลอก
        const w = new Bitmap(256, 256), c = w.context;
        const g = c.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, "#2f7f99"); g.addColorStop(0.5, "#3f97ad"); g.addColorStop(1, "#2a7290");
        c.fillStyle = g; c.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 70; i++) {
            const y = Math.random() * 256, x = Math.random() * 256, L = rnd(20, 70), a = rnd(0.25, 0.6);
            c.strokeStyle = "rgba(190,235,245," + a + ")"; c.lineWidth = rnd(1, 2.4);
            c.beginPath(); c.moveTo(x, y);
            c.bezierCurveTo(x + L * 0.3, y - 4, x + L * 0.7, y + 4, x + L, y); c.stroke();
            c.beginPath(); c.moveTo(x - 256, y); c.bezierCurveTo(x - 256 + L * 0.3, y - 4, x - 256 + L * 0.7, y + 4, x - 256 + L, y); c.stroke();
        }
        w.baseTexture.update();
        // ฟองเส้นกระแส
        const f = new Bitmap(256, 256), d = f.context;
        for (let i = 0; i < 46; i++) {
            const x = Math.random() * 256, y = Math.random() * 256, L = rnd(30, 90);
            d.strokeStyle = "rgba(255,255,255," + rnd(0.25, 0.6) + ")"; d.lineWidth = rnd(1.5, 3.5); d.lineCap = "round";
            for (const oy of [0, -256, 256]) { d.beginPath(); d.moveTo(x + rnd(-6, 6), y + oy); d.lineTo(x + rnd(-10, 10), y + L + oy); d.stroke(); }
        }
        f.baseTexture.update();
        // แนวคลื่นหน้า (หัวคลื่นฟองขาว)
        const cr = new Bitmap(256, 200), e = cr.context;
        const g2 = e.createLinearGradient(0, 0, 0, 200);
        g2.addColorStop(0, "rgba(40,110,140,0.95)"); g2.addColorStop(0.55, "rgba(120,190,205,0.95)"); g2.addColorStop(0.78, "rgba(235,250,255,1)"); g2.addColorStop(1, "rgba(255,255,255,0)");
        e.fillStyle = g2; e.fillRect(0, 0, 256, 200);
        for (let i = 0; i < 90; i++) {
            const x = Math.random() * 256, y = rnd(118, 168), r = rnd(6, 20);
            e.fillStyle = "rgba(255,255,255," + rnd(0.7, 1) + ")";
            for (const ox of [0, -256, 256]) { e.beginPath(); e.arc(x + ox, y, r, 0, Math.PI * 2); e.fill(); }
        }
        cr.baseTexture.update();
        // คลื่นลูกใหญ่ (แถบสว่าง-มืด) เลื่อนเร็ว ให้รู้สึกว่าน้ำไหลแรง
        const sw = new Bitmap(256, 256), q = sw.context;
        for (let y = 0; y < 256; y++) {
            const v = Math.sin(y / 256 * Math.PI * 4) * 0.5 + Math.sin(y / 256 * Math.PI * 10 + 1) * 0.25;
            q.fillStyle = v > 0 ? "rgba(210,245,255," + (v * 0.32) + ")" : "rgba(5,30,50," + (-v * 0.38) + ")";
            q.fillRect(0, y, 256, 1);
        }
        sw.baseTexture.update();
        const drop = new Bitmap(10, 10), h = drop.context, g3 = h.createRadialGradient(5, 5, 0, 5, 5, 5);
        g3.addColorStop(0, "rgba(255,255,255,1)"); g3.addColorStop(1, "rgba(200,240,255,0)"); h.fillStyle = g3; h.fillRect(0, 0, 10, 10); drop.baseTexture.update();
        const puff = new Bitmap(48, 48), k = puff.context, g4 = k.createRadialGradient(24, 24, 2, 24, 24, 23);
        g4.addColorStop(0, "rgba(120,50,160,0.55)"); g4.addColorStop(0.45, "rgba(75,25,110,0.32)"); g4.addColorStop(1, "rgba(30,0,50,0)");
        k.fillStyle = g4; k.fillRect(0, 0, 48, 48); puff.baseTexture.update();
        return (TEX = { water: w, foam: f, crest: cr, swell: sw, drop, puff });
    };

    class Sprite_LRFlood extends Sprite {
        constructor(dur, ground) {
            super();
            const T = tex(), W = Graphics.width, H = Graphics.height;
            this._dur = dur; this._t = 0; this._W = W; this._H = H; this._ground = String(ground || "").trim(); this._swapped = false;
            this._water = new TilingSprite(T.water); this._water.move(0, 0, W, 0); this._water.alpha = 0.9;
            this._foam = new TilingSprite(T.foam); this._foam.move(0, 0, W, 0); this._foam.alpha = 0.55; this._foam.blendMode = 1;
            this._swell = new TilingSprite(T.swell); this._swell.move(0, 0, W, 0);
            this._crest = new TilingSprite(T.crest); this._crest.move(0, -200, W, 200);
            this._fx = new Sprite();
            this.addChild(this._water); this.addChild(this._swell); this.addChild(this._foam); this.addChild(this._crest); this.addChild(this._fx);
            this._p = [];
        }
        front(u) { // ตำแหน่งหน้าคลื่น (px จากบนจอ)
            const H = this._H;
            if (u < 0.12) return -60 + (u / 0.12) * 70;
            if (u < 0.45) { const k = (u - 0.12) / 0.33; return 10 + (H + 140) * (k * k * (3 - 2 * k)); }
            return H + 160;
        }
        spawn(bmp, x, y, vx, vy, life, k, add) {
            const s = new Sprite(bmp); s.anchor.set(0.5, 0.5); s.x = x; s.y = y; s._vx = vx; s._vy = vy; s._l = 0; s._life = life;
            s.scale.set(k, k); if (add) s.blendMode = 1; this._fx.addChild(s); this._p.push(s); return s;
        }
        update() {
            super.update();
            const t = ++this._t, u = t / this._dur, W = this._W, H = this._H, T = tex();
            const fy = this.front(u);
            // น้ำลด: ระดับน้ำ (ความสูงจากบน) ค่อย ๆ หดลงไปทางล่าง + จาง
            let top = 0, alpha = 0.9;
            if (u > 0.75) { const k = (u - 0.75) / 0.25; top = H * k * k; alpha = 0.9 * (1 - k); }
            const bottom = Math.min(H, fy);
            this._water.y = top; this._water.height = Math.max(0, bottom - top); this._water.alpha = alpha;
            this._foam.y = top; this._foam.height = Math.max(0, bottom - top); this._foam.alpha = 0.6 * (alpha / 0.9);
            this._swell.y = top; this._swell.height = Math.max(0, bottom - top); this._swell.alpha = alpha / 0.9;
            this._swell.origin.y -= u < 0.75 ? 7 : 2;
            const flow = u < 0.75 ? 9 : 3;
            this._water.origin.y -= flow * 0.6; this._water.origin.x += Math.sin(t * 0.02) * 1.2;
            this._foam.origin.y -= flow * 1.4; this._foam.origin.x += Math.sin(t * 0.05) * 2;
            this._crest.y = fy - 160; this._crest.origin.x += 6; this._crest.visible = fy < H + 170 && u < 0.5;
            // ละอองหน้าคลื่น
            if (fy > -40 && fy < H + 40 && u < 0.47) {
                for (let i = 0; i < 6; i++) this.spawn(T.drop, rnd(0, W), fy + rnd(-10, 20), rnd(-2, 2), rnd(-6, -1), 30 + Math.randomInt(20), rnd(0.6, 1.6), true);
            }
            // ประกายตอนน้ำลด
            if (u > 0.78 && u < 0.98 && Math.random() < 0.6) this.spawn(T.drop, rnd(0, W), rnd(top, H), 0, -0.3, 40, rnd(0.4, 1), true);
            for (const s of this._p.slice()) {
                s._l++; s._vy += s.bitmap === T.drop ? 0.25 : -0.02; s.x += s._vx; s.y += s._vy;
                s.opacity = 255 * (1 - s._l / s._life);
                if (s._l >= s._life) { this._fx.removeChild(s); this._p.splice(this._p.indexOf(s), 1); }
            }
            // กวาดอีเวนต์ <Flood Wash>
            if (u < 0.6) for (const ev of $gameMap.events()) {
                if (ev._lrFlood || ev._erased || !ev.event().meta || !ev.event().meta["Flood Wash"]) continue;
                if (ev.screenY() - 24 < fy) {
                    ev._lrFlood = { dx: 0, dy: 0, vx: rnd(-1.5, 1.5), vy: rnd(5, 9), rot: 0, vr: rnd(-0.08, 0.08), op: 255 };
                    for (let i = 0; i < 8; i++) this.spawn(T.puff, ev.screenX() + rnd(-20, 20), ev.screenY() - rnd(10, 50), rnd(-1, 1), rnd(-2.5, -1), 50, rnd(0.6, 1.3), false);
                }
            }
            if (t % 50 === 1 && u < 0.6) $gameScreen.startShake(5, 7, 40);
            // v1.1 สลับพื้นตอนน้ำเต็มจอ (มองไม่เห็นรอยต่อ)
            if (!this._swapped && u >= 0.6) { this._swapped = true; api.swapGround(this._ground); }
            if (t >= this._dur) this._done = true;
        }
    }

    // ไอมารรอบอีเวนต์บนแผนที่
    class Sprite_LRMaraMist extends Sprite {
        constructor() { super(); this._p = []; }
        update() {
            super.update();
            const T = tex(), on = $gameMap._lrMaraMist;
            if (on) for (const ev of $gameMap.events()) {
                if (ev._erased || ev._lrFlood || ev.isTransparent() || !ev.event().meta || !ev.event().meta["Mara Mist"]) continue;
                if (!ev.characterName() && !ev._lrWisp) continue;   // หน้าที่ยังไม่ปรากฏตัว = ไม่มีไอ (ยกเว้นวิญญาณมารล่องหน _lrWisp)
                if (Math.random() < 0.1) {
                    const s = new Sprite(T.puff); s.anchor.set(0.5, 0.5);
                    s._ev = ev; s._ox = rnd(-18, 18); s._oy = -rnd(6, 46); s._vy = -rnd(0.3, 0.8); s._l = 0; s._life = 60 + Math.randomInt(30);
                    s.scale.set(rnd(0.5, 1), rnd(0.5, 1)); this.addChild(s); this._p.push(s);
                }
            }
            for (const s of this._p.slice()) {
                s._l++; s._oy += s._vy; s.x = s._ev.screenX() + s._ox; s.y = s._ev.screenY() + s._oy;
                const u = s._l / s._life; s.opacity = 170 * (u < 0.2 ? u / 0.2 : 1 - (u - 0.2) / 0.8);
                if (s._l >= s._life || s._ev._erased) { this.removeChild(s); this._p.splice(this._p.indexOf(s), 1); }
            }
        }
    }

    const api = window.LR_FloodFx = {
        swapGround(file) {
            if (!file) return;
            if ($gameMap.lrParallax) { const L = $gameMap.lrParallax().layers.Ground; if (L) L.name = file; }
            $gameMap._lrFloodRevealed = true;
        },
        start(dur, ground) {
            const sc = SceneManager._scene; if (!(sc instanceof Scene_Map) || !sc._spriteset) return;
            const ss = sc._spriteset, sp = new Sprite_LRFlood(Math.max(120, Number(dur) || 480), ground);
            // อยู่ใน tilemap z 4.5: ทับพื้น/ตัวละครปกติ แต่ใต้ตัวละครที่ "อยู่เหนือตัวละคร" (เช่นผีฟ้าลอยเหนือน้ำ)
            sp.z = 4.5; ss._tilemap.addChild(sp);
            ss._lrFlood = sp; $gameTemp._lrFloodBusy = true;
            AudioManager.playSe({ name: "Water5", volume: 90, pitch: 60, pan: 0 });
            AudioManager.playSe({ name: "Crash", volume: 70, pitch: 60, pan: 0 });
        }
    };
    const _cl = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _cl.call(this);
        $gameTemp._lrFloodBusy = false;   // ฉากใหม่ = ไม่มีน้ำท่วมค้าง (กันอีเวนต์รอค้างถ้าเปลี่ยนฉากกลางคัน)
        this._lrMaraMist = new Sprite_LRMaraMist();
        this.addChild(this._lrMaraMist);
    };
    const _up = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _up.call(this);
        const f = this._lrFlood;
        if (f && f._done) { if (f.parent) f.parent.removeChild(f); this._lrFlood = null; $gameTemp._lrFloodBusy = false; }
        // v1.1 <Flood Hide Water>: น้ำ LR_WaterFx ซ่อนจนกว่าน้ำท่วมจะเปลี่ยนพื้น แล้วเฟดเข้า
        const w = this._lrWater;
        if (w && $dataMap && $dataMap.meta && $dataMap.meta["Flood Hide Water"]) {
            if (!$gameMap._lrFloodRevealed) { w.visible = false; w.alpha = 0; }
            else { w.visible = true; if (w.alpha < 1) w.alpha = Math.min(1, w.alpha + 1 / 90); }
        }
    };
    // อีเวนต์ที่ถูกน้ำซัด
    const _upPos = Sprite_Character.prototype.updatePosition;
    Sprite_Character.prototype.updatePosition = function() {
        _upPos.call(this);
        const ch = this._character, f = ch && ch._lrFlood;
        if (!f) return;
        f.vy *= 0.985; f.dx += f.vx; f.dy += f.vy; f.rot += f.vr; f.op -= 4;
        this.x += f.dx; this.y += f.dy; this.rotation = f.rot; this.opacity = Math.max(0, f.op);
        this.z = 4.6;   // ลอยเหนือผิวน้ำให้เห็นตอนถูกซัด
        if (f.op <= 0 && ch.erase) { ch.erase(); }
    };
    PluginManager.registerCommand(NAME, "GreatFlood", function(a) {
        api.start(Number(a.duration || 480), a.ground);
        if (a.wait !== "false") this.setWaitMode("lrFlood");
    });
    PluginManager.registerCommand(NAME, "MaraMist", function(a) { $gameMap._lrMaraMist = a.on !== "false"; });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrFlood") { if ($gameTemp._lrFloodBusy) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };
    // ย้ายแมพ = ปิดไอมาร
    const _setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(id) { _setup.call(this, id); this._lrMaraMist = false; this._lrFloodRevealed = false; };
})();
