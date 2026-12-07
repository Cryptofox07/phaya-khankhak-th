/*:
 * @target MZ
 * @plugindesc v1.0 ผึ้งตัวจิ๋วบินวนรอบรัง + ผึ้งบินไป-กลับ + หยดน้ำผึ้งหยดจากรวง + ละอองเกสรทอง (วาดด้วยโค้ด ไม่ต้องใช้ภาพ)
 * @author LR
 *
 * @param Size
 * @text ขนาดผึ้ง (1 = ปกติ ~7px)
 * @default 1
 *
 * @param MaxBees
 * @text จำนวนผึ้งสูงสุดต่อแผนที่
 * @type number
 * @default 90
 *
 * @help
 * ใส่ใน Note แผนที่ (หน่วยเป็น "ช่อง" ทศนิยมได้ ; 0,0 = มุมซ้ายบนของแผนที่):
 *
 *   <Bee Swarm: x,y,rx,ry,จำนวน | x,y,rx,ry,จำนวน ...>
 *      ผึ้งบินวนซิกแซกในวงรีกลาง (x,y) รัศมี rx,ry
 *      ผู้เล่นเดินเข้าใกล้ ผึ้งจะบินเร็วขึ้น (ตื่นตัว)
 *
 *   <Bee Path: x1,y1,x2,y2,จำนวน | ...>
 *      ผึ้งบินไป-กลับระหว่างสองจุด (เช่น ปากรัง ↔ บ่อน้ำผึ้ง/ดอกไม้) หายเข้าไปที่ปลายทางแล้วบินกลับ
 *
 *   <Honey Drip: x,y,ระยะตก,ช่วงเฟรม | ...>
 *      หยดน้ำผึ้งค่อย ๆ โป่งที่ปลายสาย (x,y) แล้วหลุดตกลง "ระยะตก" ช่อง กระเซ็นเป็นแอ่งเล็ก ๆ
 *      ช่วงเฟรม = ความถี่เฉลี่ย (สุ่ม ±40%)
 *
 *   <Pollen: 40>        ละอองเกสร/แสงทองลอยช้า ๆ ทั่วจอ (จำนวนเม็ด)
 *
 *   <Bee Size: 1.2>     ขนาดผึ้งเฉพาะแผนที่
 *   <Bee Fx: Off>       ปิดทั้งแผนที่
 *
 * Note อีเวนต์:  <Bee Swarm: rx,ry,จำนวน>   ฝูงผึ้งจิ๋วบินตามอีเวนต์นั้น (เช่น ศัตรูผึ้งบนแผนที่)
 *
 * ผึ้งและหยดน้ำผึ้งอยู่เหนือตัวละคร (กำลังบิน) ใต้สภาพอากาศ ; ไม่ชนอะไร ไม่มีผลต่อเกม
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BeeFx");
    const SIZE = Number(P.Size || 1), MAXB = Number(P.MaxBees || 90);
    const TW = () => $gameMap.tileWidth(), TH = () => $gameMap.tileHeight();
    const rnd = (a, b) => a + Math.random() * (b - a);
    const nums = s => String(s).split(",").map(v => Number(v.trim()));
    const segs = s => String(s || "").split("|").map(nums).filter(v => v.every(n => !isNaN(n)));

    // ---------- ภาพวาด ----------
    let BMP = null;
    const bitmaps = () => {
        if (BMP) return BMP;
        const beeAtlas = (() => {
            // 2 เฟรมในภาพเดียว: x 0 = ปีกยก, x 16 = ปีกลด (หันขวา)
            const b = new Bitmap(32, 12), c = b.context;
            for (const [ox, up] of [[0, true], [16, false]]) {
                c.save(); c.translate(ox, 0);
                c.fillStyle = "rgba(235,245,255,0.75)";
                c.beginPath(); c.ellipse(7, up ? 2.6 : 4.4, 3.2, up ? 2.4 : 1.4, up ? -0.5 : -0.2, 0, Math.PI * 2); c.fill();
                c.fillStyle = "rgba(255,255,255,0.55)";
                c.beginPath(); c.ellipse(9.2, up ? 3 : 4.6, 2.4, up ? 1.8 : 1.1, up ? 0.4 : 0.15, 0, Math.PI * 2); c.fill();
                const g = c.createLinearGradient(0, 4, 0, 10); g.addColorStop(0, "#ffd75a"); g.addColorStop(1, "#c98a12");
                c.fillStyle = g; c.beginPath(); c.ellipse(7.5, 7, 4.6, 2.7, 0, 0, Math.PI * 2); c.fill();
                c.fillStyle = "#2a1806";
                c.fillRect(5.2, 4.6, 1.3, 4.8); c.fillRect(7.8, 4.4, 1.3, 5.2);
                c.beginPath(); c.arc(12.2, 6.8, 1.9, 0, Math.PI * 2); c.fill();          // หัว
                c.beginPath(); c.moveTo(3, 6.4); c.lineTo(1, 7); c.lineTo(3, 7.6); c.fill(); // เหล็กใน
                c.fillStyle = "rgba(255,255,255,0.8)"; c.fillRect(7, 5.2, 2, 0.8);           // แสงสะท้อน
                c.restore();
            }
            b.baseTexture.update(); return b;
        })();
        const drop = (() => {
            const b = new Bitmap(10, 14), c = b.context;
            const g = c.createRadialGradient(4, 9, 0.5, 5, 9, 5.5);
            g.addColorStop(0, "#fff0b0"); g.addColorStop(0.35, "#ffbe2e"); g.addColorStop(1, "#b86a06");
            c.fillStyle = g;
            c.beginPath(); c.moveTo(5, 0.5);
            c.bezierCurveTo(6.2, 4, 9.5, 6.5, 9.5, 9.2); c.arc(5, 9.2, 4.5, 0, Math.PI); c.bezierCurveTo(0.5, 6.5, 3.8, 4, 5, 0.5);
            c.fill();
            c.fillStyle = "rgba(255,255,255,0.9)"; c.beginPath(); c.ellipse(3.6, 8.2, 1.1, 1.6, -0.3, 0, Math.PI * 2); c.fill();
            b.baseTexture.update(); return b;
        })();
        const blob = (() => {
            const b = new Bitmap(18, 8), c = b.context;
            const g = c.createRadialGradient(8, 3.5, 0.5, 9, 4, 8.5);
            g.addColorStop(0, "rgba(255,236,150,0.95)"); g.addColorStop(0.5, "rgba(240,160,30,0.85)"); g.addColorStop(1, "rgba(170,95,10,0)");
            c.fillStyle = g; c.beginPath(); c.ellipse(9, 4, 8.5, 3.6, 0, 0, Math.PI * 2); c.fill();
            b.baseTexture.update(); return b;
        })();
        const dot = (() => {
            const b = new Bitmap(4, 4), c = b.context;
            c.fillStyle = "#ffc73a"; c.beginPath(); c.arc(2, 2, 1.6, 0, Math.PI * 2); c.fill();
            c.fillStyle = "rgba(255,255,230,0.9)"; c.fillRect(1, 1, 1, 1);
            b.baseTexture.update(); return b;
        })();
        const mote = (() => {
            const b = new Bitmap(16, 16), c = b.context, g = c.createRadialGradient(8, 8, 0, 8, 8, 8);
            g.addColorStop(0, "rgba(255,250,215,1)"); g.addColorStop(0.3, "rgba(255,214,110,0.75)"); g.addColorStop(1, "rgba(255,190,60,0)");
            c.fillStyle = g; c.fillRect(0, 0, 16, 16); b.baseTexture.update(); return b;
        })();
        return (BMP = { bee: beeAtlas, drop, blob, dot, mote });
    };

    // ---------- ชั้นเอฟเฟกต์ ----------
    class Sprite_LRBeeFx extends Sprite {
        constructor() {
            super();
            this.z = 6;
            this._t = 0;
            const meta = $dataMap.meta || {};
            const size = Number(meta["Bee Size"] || 1) * SIZE;
            this._size = size;
            this._bees = []; this._drips = []; this._fx = [];
            const B = bitmaps();
            const T = TW();
            const mkBee = () => {
                const s = new Sprite(B.bee); s.setFrame(0, 0, 16, 12); s.anchor.set(0.5, 0.6);
                const k = size * rnd(0.42, 0.56); s._k = k; s.scale.set(k, k);
                s._ph = Math.random() * 6.28; s._flap = Math.randomInt(2);
                this.addChild(s); return s;
            };
            let n = 0;
            for (const v of segs(meta["Bee Swarm"])) {
                const [x, y, rx, ry, c] = v;
                for (let i = 0; i < c && n < MAXB; i++, n++) {
                    const b = { sp: mkBee(), kind: "swarm", cx: x * T, cy: y * T, rx: rx * T, ry: ry * T, ev: 0 };
                    this.initSwarm(b); this._bees.push(b);
                }
            }
            for (const ev of $gameMap.events()) {
                const m = ev.event().meta && ev.event().meta["Bee Swarm"];
                if (!m) continue;
                const [rx, ry, c] = nums(m);
                for (let i = 0; i < (c || 4) && n < MAXB; i++, n++) {
                    const b = { sp: mkBee(), kind: "swarm", cx: 0, cy: 0, rx: (rx || 0.8) * T, ry: (ry || 0.6) * T, ev: ev.eventId() };
                    this.anchorEv(b); this.initSwarm(b); this._bees.push(b);
                }
            }
            for (const v of segs(meta["Bee Path"])) {
                const [x1, y1, x2, y2, c] = v;
                for (let i = 0; i < c && n < MAXB; i++, n++) {
                    const b = { sp: mkBee(), kind: "path", a: [x1 * T, y1 * T], b: [x2 * T, y2 * T], u: Math.random(), dir: Math.random() < 0.5 ? 1 : -1, wait: 0, sp0: rnd(0.9, 1.5), wob: rnd(8, 18), ph2: Math.random() * 6.28 };
                    this._bees.push(b);
                }
            }
            for (const v of segs(meta["Honey Drip"])) {
                const [x, y, fall, iv] = v;
                const s = new Sprite(B.drop); s.anchor.set(0.5, 0.05); s.visible = false; this.addChild(s);
                const d = { sp: s, x: x * T, y: y * T, gy: (y + fall) * T, iv: iv || 150, st: "wait", f: Math.randomInt(iv || 150), dur: 0, vy: 0, py: 0 };
                this._drips.push(d);
            }
            this._motes = [];
            const pc = Math.min(120, Number(meta["Pollen"] || 0));
            for (let i = 0; i < pc; i++) {
                const s = new Sprite(B.mote); s.anchor.set(0.5, 0.5); s.blendMode = 1;
                const m = { sp: s, x: Math.random() * Graphics.width, y: Math.random() * Graphics.height, vx: rnd(0.08, 0.35), vy: rnd(-0.18, -0.03), ph: Math.random() * 6.28, k: rnd(0.25, 0.7), depth: rnd(0.75, 1.1) };
                s.scale.set(m.k, m.k); this.addChild(s); this._motes.push(m);
            }
            this._dx0 = $gameMap.displayX(); this._dy0 = $gameMap.displayY();
        }
        anchorEv(b) {
            const ev = $gameMap.event(b.ev); if (!ev) return false;
            b.cx = (ev._realX + 0.5) * TW(); b.cy = (ev._realY + 0.1) * TH();
            return !ev._erased && ev.characterName() !== undefined;
        }
        initSwarm(b) {
            const a = Math.random() * 6.28, r = Math.sqrt(Math.random());
            b.x = b.cx + Math.cos(a) * b.rx * r; b.y = b.cy + Math.sin(a) * b.ry * r;
            b.vx = rnd(-1, 1); b.vy = rnd(-1, 1); b.tx = b.x; b.ty = b.y; b.tm = 0; b.hover = 0;
        }
        pickTarget(b) {
            const a = Math.random() * 6.28, r = Math.sqrt(Math.random());
            if (Math.random() < 0.22) { b.hover = Math.randomInt(50) + 25; b.tx = b.x + rnd(-6, 6); b.ty = b.y + rnd(-5, 5); }
            else { b.hover = 0; b.tx = b.cx + Math.cos(a) * b.rx * r; b.ty = b.cy + Math.sin(a) * b.ry * r; }
            b.tm = Math.randomInt(70) + 30;
        }
        playerNear(cx, cy, rad) {
            const px = ($gamePlayer._realX + 0.5) * TW(), py = ($gamePlayer._realY + 0.5) * TH();
            return Math.hypot(px - cx, py - cy) < rad;
        }
        // map px -> หน้าจอ (พิกัดเดียวกับตัวละครใน Tilemap)
        sx(x) { return $gameMap.adjustX(x / TW()) * TW(); }
        sy(y) { return $gameMap.adjustY(y / TH()) * TH(); }
        update() {
            super.update();
            const t = ++this._t, B = bitmaps();
            for (const b of this._bees) {
                const s = b.sp;
                if (b.kind === "swarm") {
                    if (b.ev && !this.anchorEv(b)) { s.visible = false; continue; }
                    s.visible = true;
                    if (t % 20 === 0) b.agit = this.playerNear(b.cx, b.cy, Math.max(b.rx, b.ry) + TW() * 2.5);
                    const spd = b.agit ? 1.8 : 1;
                    if (--b.tm <= 0 || Math.hypot(b.tx - b.x, b.ty - b.y) < 3) this.pickTarget(b);
                    const k = b.hover ? 0.002 : 0.0045 * spd;
                    b.vx = b.vx * 0.9 + (b.tx - b.x) * k + rnd(-0.25, 0.25) * spd;
                    b.vy = b.vy * 0.9 + (b.ty - b.y) * k + rnd(-0.25, 0.25) * spd;
                    const v = Math.hypot(b.vx, b.vy), mx = 2.3 * spd;
                    if (v > mx) { b.vx *= mx / v; b.vy *= mx / v; }
                    b.x += b.vx; b.y += b.vy;
                    s.x = this.sx(b.x) + Math.sin(t * 0.9 + s._ph) * 0.6;
                    s.y = this.sy(b.y) + Math.cos(t * 1.3 + s._ph) * 0.6;
                    if (Math.abs(b.vx) > 0.15) s.scale.x = (b.vx > 0 ? 1 : -1) * s._k;
                    s.rotation = Math.max(-0.5, Math.min(0.5, b.vy * 0.25)) * Math.sign(s.scale.x);
                    s.opacity = 235;
                } else {
                    if (b.wait > 0) { b.wait--; s.visible = false; continue; }
                    s.visible = true;
                    const dx = b.b[0] - b.a[0], dy = b.b[1] - b.a[1], L = Math.hypot(dx, dy) || 1;
                    b.u += b.dir * b.sp0 / L;
                    if (b.u >= 1 || b.u <= 0) { b.u = b.u >= 1 ? 1 : 0; b.dir *= -1; b.wait = Math.randomInt(160) + 40; b.sp0 = rnd(0.9, 1.5); continue; }
                    const nx = -dy / L, ny = dx / L, w = Math.sin(b.u * 9 + b.ph2 + t * 0.05) * b.wob * Math.sin(b.u * Math.PI);
                    const x = b.a[0] + dx * b.u + nx * w, y = b.a[1] + dy * b.u + ny * w;
                    s.x = this.sx(x) + Math.sin(t * 0.9 + s._ph) * 0.6; s.y = this.sy(y) + Math.cos(t * 1.2 + s._ph) * 0.6;
                    const vx = dx * b.dir;
                    s.scale.x = (vx >= 0 ? 1 : -1) * s._k;
                    const edge = Math.min(b.u, 1 - b.u) * L;
                    s.opacity = Math.min(235, edge * 9);
                }
                // กระพือปีก
                const fr = ((t + s._flap) >> 1) % 2;
                if (fr !== s._fr) { s._fr = fr; s.setFrame(fr * 16, 0, 16, 12); }
            }
            for (const d of this._drips) this.updateDrip(d, B);
            if (this._motes.length) {
                const dx = ($gameMap.displayX() - this._dx0) * TW(), dy = ($gameMap.displayY() - this._dy0) * TH();
                this._dx0 = $gameMap.displayX(); this._dy0 = $gameMap.displayY();
                const W = Graphics.width + 40, H = Graphics.height + 40;
                for (const m of this._motes) {
                    m.x += m.vx + Math.sin(t * 0.013 + m.ph) * 0.25 - (Math.abs(dx) < 200 ? dx * m.depth : 0);
                    m.y += m.vy + Math.cos(t * 0.011 + m.ph) * 0.18 - (Math.abs(dy) < 200 ? dy * m.depth : 0);
                    m.x = ((m.x + 20) % W + W) % W - 20; m.y = ((m.y + 20) % H + H) % H - 20;
                    m.sp.x = m.x; m.sp.y = m.y;
                    m.sp.opacity = 90 + 110 * (0.5 + 0.5 * Math.sin(t * 0.03 + m.ph * 3));
                }
            }
            for (const f of this._fx.slice()) {
                f.l++;
                if (f.k === "blob") { const p = f.l / f.max; f.sp.scale.set(f.s * (0.6 + p * 0.6), f.s * (0.6 + p * 0.5)); f.sp.opacity = 230 * (1 - p); }
                else { f.vy += 0.18; f.x += f.vx; f.y += f.vy; f.sp.opacity = 255 * (1 - f.l / f.max); }
                f.sp.x = this.sx(f.x); f.sp.y = this.sy(f.y);
                if (f.l >= f.max) { this.removeChild(f.sp); this._fx.splice(this._fx.indexOf(f), 1); }
            }
        }
        updateDrip(d, B) {
            const s = d.sp, base = 0.55 * Math.max(0.8, this._size);
            if (d.st === "wait") {
                s.visible = false;
                if (--d.f <= 0) { d.st = "grow"; d.f = 0; d.dur = Math.round(d.iv * rnd(0.35, 0.6)); }
                return;
            }
            s.visible = true; s.x = this.sx(d.x);
            if (d.st === "grow") {
                const p = ++d.f / d.dur;
                const sc = base * (0.2 + 0.8 * p), st = 1 + 0.6 * p * p;
                s.scale.set(sc / Math.sqrt(st), sc * st);
                s.y = this.sy(d.y) + Math.sin(this._t * 0.15) * 0.3 * p;
                s.opacity = 255;
                if (d.f >= d.dur) { d.st = "fall"; d.vy = 0.4; d.py = d.y; }
            } else if (d.st === "fall") {
                d.vy += 0.22; d.py += d.vy;
                const st = 1 + Math.min(0.9, d.vy * 0.12);
                s.scale.set(base / Math.sqrt(st), base * st);
                s.y = this.sy(d.py);
                if (d.py >= d.gy) { this.splash(d.x, d.gy, B); d.st = "wait"; d.f = Math.round(d.iv * rnd(0.6, 1.4)); s.visible = false; }
            }
        }
        splash(x, y, B) {
            const add = (bmp, k, o) => { const sp = new Sprite(bmp); sp.anchor.set(0.5, 0.5); this.addChild(sp); this._fx.push(Object.assign({ sp, k, l: 0, x, y }, o)); return sp; };
            add(B.blob, "blob", { max: 46, s: 0.55 * Math.max(0.8, this._size) });
            const n = 2 + Math.randomInt(3);
            for (let i = 0; i < n; i++) {
                const sp = add(B.dot, "dot", { max: 16 + Math.randomInt(8), vx: rnd(-1.1, 1.1), vy: rnd(-2.2, -1.1) });
                const k = rnd(0.6, 1); sp.scale.set(k, k);
            }
        }
    }

    const _ct = Spriteset_Map.prototype.createTilemap;
    Spriteset_Map.prototype.createTilemap = function() {
        _ct.call(this);
        try {
            const meta = $dataMap && $dataMap.meta || {};
            if (/off/i.test(String(meta["Bee Fx"] || ""))) return;
            const any = meta["Bee Swarm"] || meta["Bee Path"] || meta["Honey Drip"] || meta["Pollen"] || $gameMap.events().some(e => e.event().meta && e.event().meta["Bee Swarm"]);
            if (!any) return;
            this._lrBeeFx = new Sprite_LRBeeFx();
            this._tilemap.addChild(this._lrBeeFx);
        } catch (e) { console.warn("LR_BeeFx", e); }
    };
})();
