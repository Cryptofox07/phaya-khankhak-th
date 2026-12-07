/*:
 * @target MZ
 * @plugindesc v1.0 มินิเกมยิงธนูมุมบุคคลที่ 1 (แบบ light gun) — น้าวสาย ลม คอมโบ แข่งคะแนนกับคู่แข่ง
 * @author LR
 *
 * @param Background
 * @text ภาพฉากหลัง (img/pictures) ว่าง = วาดเอง
 * @type file
 * @dir img/pictures
 * @default
 *
 * @param Time
 * @text เวลาต่อเกม (วินาที)
 * @type number
 * @default 45
 *
 * @param SeShoot
 * @text เสียงยิง
 * @type file
 * @dir audio/se
 * @default Bow1
 *
 * @param SeHit
 * @text เสียงโดนเป้า
 * @type file
 * @dir audio/se
 * @default Blow1
 *
 * @param SeBull
 * @text เสียงกลางเป้า
 * @type file
 * @dir audio/se
 * @default Bell3
 *
 * @param SeBad
 * @text เสียงยิงผิด (ห้ามยิง)
 * @type file
 * @dir audio/se
 * @default Buzzer1
 *
 * @param Bgm
 * @text BGM ระหว่างเล่น (ว่าง = เพลงเดิม)
 * @type file
 * @dir audio/bgm
 * @default
 *
 * @command Start
 * @text เริ่มยิงธนู
 * @arg rival
 * @text ชื่อคู่แข่ง (ว่าง = ซ้อมคนเดียว)
 * @default
 * @arg rivalScore
 * @text คะแนนคู่แข่ง (0 = สุ่มตาม min-max)
 * @type number
 * @default 0
 * @arg rivalMin
 * @type number
 * @default 600
 * @arg rivalMax
 * @type number
 * @default 1000
 * @arg scoreVar
 * @text ตัวแปรเก็บคะแนน
 * @type variable
 * @default 0
 * @arg resultVar
 * @text ตัวแปรผล (1 ชนะ 2 เสมอ 3 แพ้)
 * @type variable
 * @default 0
 * @arg night
 * @text ฉากกลางคืน
 * @type boolean
 * @default false
 *
 * @help
 * มองมุมบุคคลที่ 1 เป้าเล็งตามเมาส์/นิ้ว หรือใช้ลูกศรเลื่อน
 * กดค้าง (คลิก/OK) = น้าวสาย → ปล่อย = ยิง
 *   น้าวจนเต็ม (วงสีเขียว) แม่นที่สุด ; ค้างนานเกินแขนจะสั่น (วงแดง)
 *   น้าวไม่เต็ม ลูกธนูตกต่ำและโดนลมพัดมากขึ้น
 * เป้า: เป้าฟาง (10/30/50 กลางเป้า), กระต่าย 60, นก 80, นกทอง 200
 *       ป้ายชาวบ้าน/ควาย = ห้ามยิง −100 และตัดคอมโบ
 * คอมโบ: ยิงโดนติดกัน 3 = ×1.5, 6 = ×2, 10 = ×3
 * 3 ช่วง: ลานฝึก → เป้าเคลื่อนที่ + กระต่าย → นกบิน + ป้ายห้ามยิง
 * Script: LR_Archery.start({ rival:"คำแพง", rivalMin:1200, rivalMax:1800, scoreVar:0, resultVar:0 })
 *   รอจบด้วย wait mode "lrArchery" (คำสั่ง Start รอให้อัตโนมัติ)
 */
(() => {
    "use strict";
    const NAME = "LR_Archery";
    const P = PluginManager.parameters(NAME);
    const TIME = Math.max(15, Number(P.Time || 45));
    const se = (n, v, p) => { if (n) AudioManager.playSe({ name: n, volume: v || 90, pitch: p || 100, pan: 0 }); };
    const SE = { shoot: P.SeShoot || "Bow1", hit: P.SeHit || "Blow1", bull: P.SeBull || "Bell3", bad: P.SeBad || "Buzzer1" };
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const rnd = (a, b) => a + Math.random() * (b - a);

    // ------------------------------------------------------------ drawings
    const cache = {};
    const mk = (key, w, h, draw) => {
        if (cache[key]) return cache[key];
        const b = new Bitmap(w, h); draw(b.context, w, h); b.baseTexture.update(); cache[key] = b; return b;
    };
    const hayBmp = () => mk("hay", 120, 150, (c) => {
        c.fillStyle = "#6b4a2a"; c.fillRect(54, 90, 12, 60);
        c.fillStyle = "#c9a35a"; c.beginPath(); c.arc(60, 60, 56, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "rgba(120,90,40,0.6)"; c.lineWidth = 2;
        for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, r = Math.random() * 50; c.beginPath(); c.moveTo(60 + Math.cos(a) * r, 60 + Math.sin(a) * r); c.lineTo(60 + Math.cos(a + 0.4) * (r + 8), 60 + Math.sin(a + 0.4) * (r + 8)); c.stroke(); }
        const ring = (r, col) => { c.fillStyle = col; c.beginPath(); c.arc(60, 60, r, 0, Math.PI * 2); c.fill(); };
        ring(44, "#f3ead6"); ring(34, "#b5322b"); ring(24, "#f3ead6"); ring(14, "#e0a21c"); ring(6, "#b5322b");
    });
    const birdBmp = (f, gold) => mk("bird" + f + (gold ? "g" : ""), 64, 40, (c) => {
        c.fillStyle = gold ? "#ffcf3a" : "#2b2622"; if (gold) { c.shadowColor = "#fff2a0"; c.shadowBlur = 12; }
        c.beginPath(); c.ellipse(32, 22, 12, 6, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(43, 19, 5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.moveTo(47, 19); c.lineTo(54, 21); c.lineTo(47, 22); c.fill();
        c.beginPath(); c.moveTo(22, 21); c.lineTo(12, 18); c.lineTo(14, 26); c.fill();
        c.beginPath();
        if (f) { c.moveTo(30, 20); c.quadraticCurveTo(22, 2, 10, 4); c.quadraticCurveTo(24, 12, 36, 21); }
        else { c.moveTo(30, 23); c.quadraticCurveTo(22, 38, 12, 37); c.quadraticCurveTo(26, 30, 36, 23); }
        c.fill();
    });
    const rabbitBmp = (f) => mk("rab" + f, 64, 48, (c) => {
        c.fillStyle = "#8a6a4a";
        c.beginPath(); c.ellipse(28, 32, 17, 11, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(46, 25, 8, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(46, 10, 3, 9, 0.2, 0, Math.PI * 2); c.ellipse(51, 11, 3, 9, 0.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#f1e7d6"; c.beginPath(); c.arc(11, 30, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#6e5236";
        if (f) { c.fillRect(14, 38, 12, 5); c.fillRect(34, 38, 10, 5); } else { c.fillRect(20, 40, 8, 6); c.fillRect(30, 40, 8, 6); }
        c.fillStyle = "#111"; c.beginPath(); c.arc(49, 23, 1.6, 0, Math.PI * 2); c.fill();
    });
    const noBmp = (kind) => mk("no" + kind, 100, 150, (c) => {
        c.fillStyle = "#6b4a2a"; c.fillRect(44, 110, 12, 40);
        c.fillStyle = "#d8c29a"; c.strokeStyle = "#5a3d22"; c.lineWidth = 4;
        c.beginPath(); c.roundRect ? c.roundRect(6, 6, 88, 108, 10) : c.rect(6, 6, 88, 108); c.fill(); c.stroke();
        if (kind === 0) { // ชาวบ้าน
            c.fillStyle = "#3d6a8c"; c.beginPath(); c.moveTo(30, 108); c.lineTo(36, 60); c.lineTo(64, 60); c.lineTo(70, 108); c.fill();
            c.fillStyle = "#e0b48a"; c.beginPath(); c.arc(50, 44, 14, 0, Math.PI * 2); c.fill();
            c.fillStyle = "#d9b25a"; c.beginPath(); c.moveTo(28, 36); c.lineTo(50, 18); c.lineTo(72, 36); c.fill();
        } else { // ควาย
            c.fillStyle = "#4a4a50"; c.beginPath(); c.ellipse(50, 78, 34, 22, 0, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.ellipse(50, 50, 14, 16, 0, 0, Math.PI * 2); c.fill();
            c.strokeStyle = "#e8e2d0"; c.lineWidth = 5; c.beginPath(); c.arc(50, 40, 22, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        }
        c.strokeStyle = "rgba(200,30,30,0.85)"; c.lineWidth = 6;
        c.beginPath(); c.arc(50, 60, 40, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.moveTo(22, 32); c.lineTo(78, 88); c.stroke();
    });
    const arrowBmp = () => mk("arrow", 80, 12, (c) => {
        c.strokeStyle = "#5a3d22"; c.lineWidth = 3; c.beginPath(); c.moveTo(6, 6); c.lineTo(68, 6); c.stroke();
        c.fillStyle = "#9aa0a6"; c.beginPath(); c.moveTo(68, 1); c.lineTo(80, 6); c.lineTo(68, 11); c.fill();
        c.fillStyle = "#e8e2d0"; c.beginPath(); c.moveTo(2, 1); c.lineTo(14, 6); c.lineTo(2, 11); c.fill();
    });
    const bitBmp = (col) => mk("bit" + col, 8, 4, (c) => { c.fillStyle = col; c.fillRect(0, 0, 8, 3); });

    const drawBackground = (b, night) => {
        const c = b.context, W = b.width, H = b.height, hz = H * 0.52;
        let g = c.createLinearGradient(0, 0, 0, hz);
        g.addColorStop(0, night ? "#0b1530" : "#8fc6e8"); g.addColorStop(1, night ? "#2a3560" : "#f3dfb0");
        c.fillStyle = g; c.fillRect(0, 0, W, hz);
        if (night) { c.fillStyle = "#f4f0dc"; c.beginPath(); c.arc(W * 0.78, H * 0.16, 26, 0, Math.PI * 2); c.fill(); }
        const hills = (y, col, amp, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 8) c.lineTo(x, y - Math.sin(x * 0.006 + seed) * amp - Math.sin(x * 0.017 + seed * 2) * amp * 0.4); c.lineTo(W, H); c.fill(); };
        hills(hz - 30, night ? "#1d2a44" : "#7fa38a", 22, 1); hills(hz - 6, night ? "#18263a" : "#5d8a5e", 16, 3);
        for (let i = 0; i < 14; i++) { // แนวไม้
            const x = (i / 13) * W + rnd(-20, 20), h = rnd(90, 160), y = hz + 10;
            c.fillStyle = night ? "#101a26" : "#3e6a42"; c.beginPath(); c.ellipse(x, y - h * 0.65, h * 0.32, h * 0.45, 0, 0, Math.PI * 2); c.fill();
            c.fillStyle = night ? "#0c121c" : "#4a3626"; c.fillRect(x - 5, y - h * 0.3, 10, h * 0.32);
        }
        g = c.createLinearGradient(0, hz, 0, H);
        g.addColorStop(0, night ? "#1f2f2a" : "#9db66a"); g.addColorStop(1, night ? "#121c18" : "#6f8a42");
        c.fillStyle = g; c.fillRect(0, hz, W, H - hz);
        c.fillStyle = night ? "rgba(0,0,0,0.25)" : "rgba(60,80,30,0.25)";
        for (let i = 0; i < 120; i++) { const y = rnd(hz, H), s = (y - hz) / (H - hz); c.fillRect(rnd(0, W), y, 2 + s * 3, 6 + s * 10); }
        c.fillStyle = night ? "#162018" : "#557a36";
        for (let i = 0; i < 6; i++) { const x = rnd(0, W), y = hz + rnd(20, 60); c.beginPath(); c.ellipse(x, y, 50, 18, 0, 0, Math.PI * 2); c.fill(); }
    };

    // ------------------------------------------------------------ scene
    class Scene_LRArchery extends Scene_Base {
        prepare(o) { this._o = o; }
        create() {
            super.create();
            const W = Graphics.width, H = Graphics.height, o = this._o || {};
            this._W = W; this._H = H; this._hz = H * 0.52;
            if (P.Background) { this._bg = new Sprite(ImageManager.loadPicture(P.Background)); }
            else { const b = new Bitmap(W, H); drawBackground(b, !!o.night); this._bg = new Sprite(b); }
            this.addChild(this._bg);
            this._tLayer = new Sprite(); this.addChild(this._tLayer);
            this._fx = new Sprite(); this.addChild(this._fx);
            this._bow = new Sprite(new Bitmap(W, 200)); this._bow.y = H - 200; this.addChild(this._bow);
            this._cross = new Sprite(new Bitmap(96, 96)); this._cross.anchor.set(0.5, 0.5); this.addChild(this._cross);
            this._hud = new Sprite(new Bitmap(W, H)); this.addChild(this._hud);
            this._targets = []; this._arrows = [];
            this._t = -150; this._score = 0; this._combo = 0; this._best = 0; this._hits = 0; this._shots = 0;
            this._cx = W / 2; this._cy = H * 0.45; this._draw = 0; this._held = false; this._nock = 0;
            this._wind = 0; this._phase = -1; this._spawnCd = 30; this._mouse = { x: TouchInput.x, y: TouchInput.y };
            this._rival = o.rival || ""; this._rscore = o.rivalScore > 0 ? o.rivalScore : Math.round(rnd(o.rivalMin || 900, o.rivalMax || 1500) / 10) * 10;
            this._state = "count";
            this._hudKey = "";
            if (P.Bgm) { this._savedBgm = AudioManager.saveBgm(); AudioManager.playBgm({ name: P.Bgm, volume: 80, pitch: 100, pan: 0 }); }
        }
        start() { super.start(); this.startFadeIn(20, false); }
        get total() { return TIME * 60; }
        // ---------------- spawn
        phaseOf(t) { const T = this.total; return t < T / 3 ? 0 : t < T * 2 / 3 ? 1 : 2; }
        spawn() {
            const ph = this._phase, W = this._W, hz = this._hz;
            const add = (type, s, opt) => {
                const t = Object.assign({ type, k: 0, alive: true, life: 200, z: 1 }, opt);
                const sp = new Sprite(s); sp.anchor.set(0.5, type === "hay" || type === "no" ? 0.4 : 0.5);
                t.sp = sp; this._tLayer.addChild(sp); this._targets.push(t); return t;
            };
            const r = Math.random();
            if (ph === 0 || (ph >= 1 && r < 0.35)) {
                const z = rnd(0.45, 1.0), x = rnd(90, W - 90), y = hz + 20 + (z - 0.45) * 220;
                add("hay", hayBmp(), { x, y, z, rad: 56 * z, life: rnd(150, 230) - ph * 30, rise: 0, vx: ph >= 1 && Math.random() < 0.6 ? rnd(-1.6, 1.6) * z : 0 });
            } else if (ph === 1 || (ph === 2 && r < 0.55)) {
                const dir = Math.random() < 0.5 ? 1 : -1, z = rnd(0.6, 1.0);
                add("rab", rabbitBmp(0), { x: dir > 0 ? -40 : W + 40, y: hz + 60 + (z - 0.6) * 260, z, rad: 26 * z, vx: dir * rnd(2.6, 4.2) * z, life: 600, dir, hop: Math.random() * 6 });
            } else {
                const dir = Math.random() < 0.5 ? 1 : -1, gold = Math.random() < 0.12, z = rnd(0.6, 1.0);
                add(gold ? "gold" : "bird", birdBmp(0, gold), { x: dir > 0 ? -40 : W + 40, y: rnd(60, hz - 60), z, rad: 24 * z, vx: dir * rnd(3.0, 5.0) * (gold ? 1.4 : 1), life: 700, dir, wav: Math.random() * 6 });
            }
            if (ph === 2 && Math.random() < 0.33) {
                const z = rnd(0.5, 1.0);
                add("no", noBmp(Math.random() < 0.5 ? 0 : 1), { x: rnd(90, W - 90), y: hz + 20 + (z - 0.5) * 220, z, rad: 50 * z, life: rnd(160, 220), rise: 0 });
            }
        }
        // ---------------- input
        updateAim() {
            const W = this._W, H = this._H;
            if (TouchInput.x !== this._mouse.x || TouchInput.y !== this._mouse.y) { this._mouse = { x: TouchInput.x, y: TouchInput.y }; this._pointer = true; }
            const k = Input.dir8 || (Input.isPressed("left") || Input.isPressed("right") || Input.isPressed("up") || Input.isPressed("down"));
            if (k) this._pointer = false;
            if (this._pointer) { this._cx += (this._mouse.x - this._cx) * 0.55; this._cy += (this._mouse.y - this._cy) * 0.55; }
            else {
                const sp = this._draw > 0 ? 5 : 8;
                if (Input.isPressed("left")) this._cx -= sp; if (Input.isPressed("right")) this._cx += sp;
                if (Input.isPressed("up")) this._cy -= sp; if (Input.isPressed("down")) this._cy += sp;
            }
            this._cx = clamp(this._cx, 20, W - 20); this._cy = clamp(this._cy, 20, H - 60);
            const press = TouchInput.isPressed() || Input.isPressed("ok");
            if (this._nock > 0) { this._nock--; this._draw = 0; this._held = press; return; }
            if (press) {
                if (!this._held || this._draw > 0) this._draw++;
            } else if (this._draw > 0) { this.shoot(); this._draw = 0; }
            this._held = press;
        }
        power() { return clamp(this._draw / 40, 0, 1); }
        sway() { const d = this._draw; return d < 40 ? (1 - d / 40) * 10 + 2 : d < 100 ? 1.2 : Math.min(26, 1.2 + (d - 100) * 0.22); }
        shoot() {
            const pw = this.power(), sw = this.sway(), t = this._t;
            const jx = Math.sin(t * 0.21) * sw + rnd(-sw, sw) * 0.6, jy = Math.cos(t * 0.17) * sw * 0.8 + rnd(-sw, sw) * 0.5;
            const tx = this._cx + jx + this._wind * (1.25 - pw) * 18, ty = this._cy + jy + (1 - pw) * 46;
            se(SE.shoot, 85, 100 + Math.round(pw * 15)); this._shots++; this._nock = 16;
            const a = new Sprite(arrowBmp()); a.anchor.set(0.5, 0.5);
            const sx = this._W / 2 + 40, sy = this._H - 40;
            Object.assign(a, { _sx: sx, _sy: sy, _tx: tx, _ty: ty, _k: 0, _dur: 10 + Math.round((1 - pw) * 4) });
            a.rotation = Math.atan2(ty - sy, tx - sx); this._fx.addChild(a); this._arrows.push(a);
        }
        impact(x, y) {
            // เป้าหน้าสุด (z มาก) ก่อน
            const list = this._targets.filter(t => t.alive && !t.dying).sort((a, b) => b.z - a.z);
            for (const t of list) {
                const d = Math.hypot(x - t.sp.x, y - t.sp.y);
                const live = t.rise === undefined ? 1 : t.rise;
                if (live < 0.5 || d > t.rad) continue;
                return this.hit(t, d / t.rad, x, y);
            }
            // พลาด: ปักพื้น
            this._combo = 0; se("Miss", 60, 100);
            if (y > this._hz) { const s = new Sprite(arrowBmp()); s.anchor.set(0.9, 0.5); s.x = x; s.y = y; s.rotation = -1.2; s.scale.set(0.5, 0.5); s._stick = 90; this._fx.addChild(s); }
        }
        hit(t, rel, x, y) {
            let pts = 0, label = "", col = "#ffffff";
            if (t.type === "no") { pts = -100; this._combo = 0; label = "ห้ามยิง! −100"; col = "#ff6b6b"; se(SE.bad, 90, 100); }
            else {
                this._combo++; this._hits++; this._best = Math.max(this._best, this._combo);
                if (t.type === "hay") { pts = rel < 0.25 ? 50 : rel < 0.62 ? 30 : 10; if (pts === 50) { label = "กลางเป้า!"; se(SE.bull, 90, 110); } else se(SE.hit, 80, 110); }
                else if (t.type === "rab") { pts = 60; se(SE.hit, 85, 120); }
                else if (t.type === "bird") { pts = 80; se(SE.hit, 85, 130); }
                else { pts = 200; label = "นกทอง!"; col = "#ffe066"; se(SE.bull, 100, 130); }
                const m = this.mult(); pts = Math.round(pts * m);
                if (!label) label = "+" + pts; else label += " +" + pts;
                if (m > 1) label += ` ×${m}`;
            }
            this._score = Math.max(0, this._score + pts);
            t.dying = 1;
            this.popText(label, x, y - 20, col);
            this.burst(x, y, t.type === "hay" ? "#d9b56a" : t.type === "no" ? "#c8a070" : t.type === "gold" ? "#ffe066" : "#6b5a4a");
            if (t.type === "hay") { const s = new Sprite(arrowBmp()); s.anchor.set(0.9, 0.5); s.rotation = -0.25 + rnd(-0.1, 0.1); s.scale.set(0.45 * t.z, 0.45 * t.z); s._on = t; s._ox = x - t.sp.x; s._oy = y - t.sp.y; t.sp.addChild(s); s.x = s._ox / t.sp.scale.x; s.y = s._oy / t.sp.scale.y; }
        }
        mult() { const c = this._combo; return c >= 10 ? 3 : c >= 6 ? 2 : c >= 3 ? 1.5 : 1; }
        popText(text, x, y, col) {
            const b = new Bitmap(260, 40); b.fontSize = 26; b.outlineWidth = 5; b.textColor = col || "#fff"; b.drawText(text, 0, 0, 260, 40, "center");
            const s = new Sprite(b); s.anchor.set(0.5, 0.5); s.x = x; s.y = y; s._pop = 60; this._fx.addChild(s);
        }
        burst(x, y, col) {
            for (let i = 0; i < 10; i++) { const s = new Sprite(bitBmp(col)); s.anchor.set(0.5, 0.5); s.x = x; s.y = y; s._vx = rnd(-3, 3); s._vy = rnd(-4, 0.5); s._bit = 30 + Math.randomInt(20); s.rotation = rnd(0, 6); this._fx.addChild(s); }
        }
        // ---------------- update
        update() {
            super.update();
            this._t++;
            if (this._state === "count") { if (this._t >= 0) { this._state = "play"; se("Bell1", 80, 110); } }
            else if (this._state === "play") {
                const ph = this.phaseOf(this._t);
                if (ph !== this._phase) { this._phase = ph; this._wind = ph === 0 ? 0 : rnd(-1.6, 1.6); this._banner = 90; }
                if (--this._spawnCd <= 0) { this.spawn(); this._spawnCd = [70, 52, 44][this._phase] + Math.randomInt(30); }
                this.updateAim();
                if (this._t >= this.total) { this._state = "result"; this._rt = 0; this._draw = 0; se("Bell3", 90, 90); this.finishResult(); }
            } else if (this._state === "result") {
                this._rt++;
                if (this._rt > 50 && (Input.isTriggered("ok") || TouchInput.isTriggered() || Input.isTriggered("cancel"))) this.finish();
            }
            this.updateTargets(); this.updateArrows(); this.updateFx(); this.drawBow(); this.drawCross(); this.drawHud();
        }
        updateTargets() {
            for (const t of this._targets) {
                t.k++; const s = t.sp;
                if (t.type === "hay" || t.type === "no") {
                    const up = t.dying ? 0 : (t.k < 14 ? t.k / 14 : t.k > t.life - 14 ? Math.max(0, (t.life - t.k) / 14) : 1);
                    t.rise = up; t.x += t.vx || 0; if (t.x < 60 || t.x > this._W - 60) t.vx = -(t.vx || 0);
                    s.x = t.x; s.y = t.y + (1 - up) * 70 * t.z; s.scale.set(t.z, t.z * Math.max(0.05, up));
                    if (t.dying) { t.dying++; s.rotation = Math.sin(t.dying * 0.8) * 0.05 * Math.max(0, 1 - t.dying / 20); if (t.dying > 30) { s.opacity -= 18; s.y += (t.dying - 30) * 0.8; } if (s.opacity <= 0) t.alive = false; }
                    else if (t.k >= t.life) t.alive = false;
                } else if (t.type === "rab") {
                    if (t.dying) { t.dying++; s.opacity -= 14; s.y += 1; if (s.opacity <= 0) t.alive = false; continue; }
                    t.x += t.vx; const hop = Math.abs(Math.sin(t.k * 0.16 + t.hop));
                    s.x = t.x; s.y = t.y - hop * 18 * t.z; s.scale.set(t.z * t.dir, t.z); s.bitmap = rabbitBmp(hop > 0.5 ? 1 : 0);
                    if (t.x < -80 || t.x > this._W + 80) t.alive = false;
                } else {
                    if (t.dying) { t.dying++; s.y += t.dying * 0.6; s.rotation += 0.2 * t.dir; s.opacity -= 8; if (s.opacity <= 0) t.alive = false; continue; }
                    t.x += t.vx; s.x = t.x; s.y = t.y + Math.sin(t.k * 0.05 + t.wav) * 18; s.scale.set(t.z * t.dir, t.z);
                    s.bitmap = birdBmp(Math.floor(t.k / 7) % 2, t.type === "gold");
                    if (t.x < -80 || t.x > this._W + 80) t.alive = false;
                }
            }
            for (const t of this._targets.filter(t => !t.alive)) this._tLayer.removeChild(t.sp);
            this._targets = this._targets.filter(t => t.alive);
            this._tLayer.children.sort((a, b) => a.y - b.y);
        }
        updateArrows() {
            for (const a of this._arrows.slice()) {
                a._k++; const u = a._k / a._dur, e = 1 - Math.pow(1 - u, 2);
                a.x = a._sx + (a._tx - a._sx) * e; a.y = a._sy + (a._ty - a._sy) * e - Math.sin(u * Math.PI) * 30;
                const sc = 1.1 - u * 0.75; a.scale.set(sc, sc);
                if (u >= 1) { this._fx.removeChild(a); this._arrows.splice(this._arrows.indexOf(a), 1); this.impact(a._tx, a._ty); }
            }
        }
        updateFx() {
            for (const s of this._fx.children.slice()) {
                if (s._pop !== undefined) { s._pop--; s.y -= 0.8; s.opacity = Math.min(255, s._pop * 8); if (s._pop <= 0) this._fx.removeChild(s); }
                else if (s._bit !== undefined) { s._bit--; s.x += s._vx; s.y += s._vy; s._vy += 0.2; s.rotation += 0.2; s.opacity = s._bit * 8; if (s._bit <= 0) this._fx.removeChild(s); }
                else if (s._stick !== undefined) { s._stick--; s.opacity = Math.min(255, s._stick * 6); if (s._stick <= 0) this._fx.removeChild(s); }
            }
        }
        drawBow() {
            const b = this._bow.bitmap, c = b.context, W = this._W; b.clear();
            if (this._state !== "play") return;
            const pw = this.power(), bx = W / 2 + 60 + (this._cx - W / 2) * 0.12, by = 120;
            c.save(); c.translate(bx, by); c.rotate((this._cx - W / 2) * 0.0006);
            c.strokeStyle = "#5a3a1e"; c.lineWidth = 9; c.lineCap = "round";
            c.beginPath(); c.moveTo(-6, -110); c.quadraticCurveTo(-42 - pw * 6, 0, -6, 110); c.stroke();
            c.strokeStyle = "#c9a35a"; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, -60); c.lineTo(-10, -50); c.stroke();
            c.strokeStyle = "rgba(240,235,220,0.9)"; c.lineWidth = 2;
            const pull = 6 + pw * 46;
            c.beginPath(); c.moveTo(-6, -110); c.lineTo(pull, 6); c.lineTo(-6, 110); c.stroke();
            if (this._nock <= 0) { c.strokeStyle = "#6b4a2a"; c.lineWidth = 4; c.beginPath(); c.moveTo(pull, 6); c.lineTo(-70 - pw * 10, -4); c.stroke(); c.fillStyle = "#9aa0a6"; c.beginPath(); c.moveTo(-70 - pw * 10, -10); c.lineTo(-84 - pw * 10, -4); c.lineTo(-70 - pw * 10, 2); c.fill(); }
            c.fillStyle = "#c48a62"; c.beginPath(); c.ellipse(-12, 4, 14, 20, 0, 0, Math.PI * 2); c.fill();
            c.restore(); b.baseTexture.update();
        }
        drawCross() {
            const s = this._cross, b = s.bitmap, c = b.context; b.clear();
            s.visible = this._state === "play";
            const sw = this.sway(), t = this._t;
            s.x = this._cx + (this._draw > 0 ? Math.sin(t * 0.21) * sw * 0.7 : 0); s.y = this._cy + (this._draw > 0 ? Math.cos(t * 0.17) * sw * 0.6 : 0);
            const d = this._draw, col = d === 0 ? "#ffffff" : d < 40 ? "#ffe066" : d < 100 ? "#7dff8a" : "#ff6b6b";
            c.strokeStyle = "rgba(0,0,0,0.5)"; c.lineWidth = 4; c.beginPath(); c.arc(48, 48, 18, 0, Math.PI * 2); c.stroke();
            c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(48, 48, 18, 0, Math.PI * 2); c.stroke();
            c.beginPath(); c.moveTo(48, 22); c.lineTo(48, 38); c.moveTo(48, 58); c.lineTo(48, 74); c.moveTo(22, 48); c.lineTo(38, 48); c.moveTo(58, 48); c.lineTo(74, 48); c.stroke();
            if (d > 0) { c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(48, 48, 26, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.power()); c.stroke(); }
            c.fillStyle = col; c.beginPath(); c.arc(48, 48, 2, 0, Math.PI * 2); c.fill();
            b.baseTexture.update();
        }
        drawHud() {
            const left = Math.max(0, Math.ceil((this.total - Math.max(0, this._t)) / 60));
            const key = [this._state, this._score, this._combo, left, Math.round(this._wind * 10), this._banner > 0 ? this._banner : 0, this._rt > 0 ? 1 : 0, this._t < 0 ? Math.ceil(-this._t / 50) : 0].join("|");
            if (this._banner > 0) this._banner--;
            if (key === this._hudKey) return; this._hudKey = key;
            const b = this._hud.bitmap, W = this._W, H = this._H; b.clear();
            b.fontFace = $gameSystem.mainFontFace(); b.outlineWidth = 5; b.outlineColor = "rgba(0,0,0,0.7)";
            b.fillRect(0, 0, W, 44, "rgba(0,0,0,0.45)");
            b.fontSize = 24; b.textColor = "#ffe7a0"; b.drawText(`คะแนน ${this._score}`, 16, 6, 260, 32, "left");
            b.textColor = left <= 10 ? "#ff8080" : "#ffffff"; b.drawText(`เวลา ${left}`, 0, 6, W, 32, "center");
            if (this._rival) { b.textColor = "#bcd8ff"; b.drawText(`${this._rival} ${this._rscore}`, W - 276, 6, 260, 32, "right"); }
            if (this._combo >= 2 && this._state === "play") { b.fontSize = 22; b.textColor = "#ffd060"; b.drawText(`คอมโบ ${this._combo}` + (this.mult() > 1 ? ` ×${this.mult()}` : ""), 16, 46, 260, 30, "left"); }
            if (this._state === "play" && this._phase > 0) {
                const w = this._wind; b.fontSize = 20; b.textColor = "#ffffff";
                b.drawText("ลม " + (Math.abs(w) < 0.2 ? "สงบ" : (w > 0 ? "→" : "←").repeat(Math.min(3, Math.ceil(Math.abs(w) * 2)))), W - 216, 46, 200, 30, "right");
            }
            if (this._state === "count") {
                const n = Math.ceil(-this._t / 50); b.fontSize = 72; b.textColor = "#ffffff";
                b.drawText(n > 0 ? String(n) : "ยิง!", 0, H / 2 - 60, W, 90, "center");
                b.fontSize = 22; b.drawText("กดค้าง = น้าวสาย  ปล่อย = ยิง  (เมาส์/นิ้ว หรือ ลูกศร + OK)", 0, H / 2 + 40, W, 32, "center");
                if (this._rival) b.drawText(`แข่งกับ ${this._rival}: ต้องได้มากกว่า ${this._rscore} คะแนน`, 0, H / 2 + 76, W, 32, "center");
            }
            if (this._banner > 0 && this._state === "play") {
                b.fontSize = 34; b.textColor = "#ffffff";
                b.drawText(["ช่วงที่ 1: ลานฝึก", "ช่วงที่ 2: เป้าเคลื่อนที่ + กระต่าย", "ช่วงที่ 3: นกบิน — ระวังป้ายห้ามยิง!"][this._phase], 0, 90, W, 44, "center");
            }
            if (this._state === "result") {
                b.fillRect(W / 2 - 260, H / 2 - 130, 520, 260, "rgba(10,8,20,0.82)");
                b.fontSize = 40; const r = this._result;
                b.textColor = r === 1 ? "#ffe066" : r === 2 ? "#ffffff" : "#ff9a9a";
                b.drawText(this._rival ? (r === 1 ? "ชนะ!" : r === 2 ? "เสมอ" : "แพ้...") : "จบเกม", W / 2 - 260, H / 2 - 118, 520, 50, "center");
                b.fontSize = 24; b.textColor = "#ffffff";
                b.drawText(`คะแนนของท่าน ${this._score}`, W / 2 - 260, H / 2 - 56, 520, 32, "center");
                if (this._rival) b.drawText(`${this._rival} ${this._rscore}`, W / 2 - 260, H / 2 - 22, 520, 32, "center");
                const acc = this._shots ? Math.round(this._hits / this._shots * 100) : 0;
                b.fontSize = 20; b.textColor = "#cfd6e0";
                b.drawText(`ยิง ${this._shots} ดอก · แม่น ${acc}% · คอมโบสูงสุด ${this._best}`, W / 2 - 260, H / 2 + 22, 520, 30, "center");
                b.drawText("กด OK", W / 2 - 260, H / 2 + 78, 520, 30, "center");
            }
        }
        finishResult() {
            this._result = !this._rival ? 1 : this._score > this._rscore ? 1 : this._score === this._rscore ? 2 : 3;
            const o = this._o || {};
            if (o.scoreVar > 0) $gameVariables.setValue(o.scoreVar, this._score);
            if (o.resultVar > 0) $gameVariables.setValue(o.resultVar, this._result);
            if (this._result === 1) AudioManager.playMe({ name: "Victory1", volume: 80, pitch: 100, pan: 0 });
            const st = $gameSystem._lrArch = $gameSystem._lrArch || { best: 0, plays: 0 };
            st.plays++; st.best = Math.max(st.best, this._score);
        }
        finish() {
            if (this._done) return; this._done = true;
            $gameTemp._lrArcheryBusy = false;
            if (this._savedBgm) AudioManager.replayBgm(this._savedBgm);
            this.popScene();
        }
        terminate() { super.terminate(); $gameTemp._lrArcheryBusy = false; }
    }
    window.Scene_LRArchery = Scene_LRArchery;

    window.LR_Archery = {
        start(o = {}) {
            const opt = { rival: o.rival || "", rivalScore: Number(o.rivalScore || 0), rivalMin: Number(o.rivalMin || 600), rivalMax: Number(o.rivalMax || 1000),
                scoreVar: Number(o.scoreVar || 0), resultVar: Number(o.resultVar || 0), night: o.night === true || o.night === "true" };
            $gameTemp._lrArcheryBusy = true;
            SceneManager.push(Scene_LRArchery);
            SceneManager.prepareNextScene(opt);
        },
        best() { return ($gameSystem._lrArch && $gameSystem._lrArch.best) || 0; }
    };
    PluginManager.registerCommand(NAME, "Start", function(a) { LR_Archery.start(a); this.setWaitMode("lrArchery"); });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrArchery") { if ($gameTemp._lrArcheryBusy) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };
})();
