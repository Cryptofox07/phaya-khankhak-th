/*:
 * @target MZ
 * @plugindesc v1.0 คัตซีนสัตว์ยักษ์บินผ่าน (เงาพญานาคพาดผ่านแผนที่ / ร่างทองบนฟ้า) วาดด้วยโค้ด ไม่ต้องใช้ภาพ
 * @author LR
 *
 * @command Flyover
 * @text บินผ่าน
 * @arg kind
 * @text แบบ
 * @type select
 * @option เงาพญานาคพาดผ่านพื้น
 * @value shadow
 * @option ร่างพญานาคสีทองเรืองบนฟ้า
 * @value gold
 * @default shadow
 * @arg duration
 * @text ระยะเวลา (เฟรม)
 * @type number
 * @default 260
 * @arg size
 * @text ขนาด (1 = ปกติ)
 * @default 1
 * @arg from
 * @text ทิศทาง
 * @type select
 * @option ล่างซ้าย → ขวาบน
 * @value bl
 * @option ล่างขวา → ซ้ายบน
 * @value br
 * @option ซ้าย → ขวา
 * @value l
 * @default bl
 * @arg shake
 * @text จอสั่นตอนผ่าน
 * @type boolean
 * @default true
 * @arg wait
 * @text รอจนจบ
 * @type boolean
 * @default true
 *
 * @help
 * คำสั่ง Flyover: ร่างงูยักษ์ (หัวแผ่แม่เบี้ย 5 เศียร + ลำตัวคดยาว) เคลื่อนผ่านจอ
 *   shadow = เงาดำโปร่งพาดผ่านพื้นและตัวละคร (เหมือนบินผ่านเหนือหัว)
 *   gold   = ร่างสีทองเรืองแสง (มองขึ้นไปเห็นบนฟ้า)
 * Script: LR_SkyFlyover.start({ kind:"shadow", duration:260, size:1, from:"bl", shake:true })
 * รอ: wait mode "lrFlyover"
 */
(() => {
    "use strict";
    const NAME = "LR_SkyFlyover";
    let segBmp = {}, headBmp = {};
    const seg = kind => {
        if (segBmp[kind]) return segBmp[kind];
        const b = new Bitmap(64, 64), c = b.context, g = c.createRadialGradient(32, 32, 4, 32, 32, 32);
        if (kind === "gold") { g.addColorStop(0, "rgba(255,240,180,1)"); g.addColorStop(0.55, "rgba(230,180,60,0.85)"); g.addColorStop(1, "rgba(200,140,30,0)"); }
        else { g.addColorStop(0, "rgba(0,0,0,0.95)"); g.addColorStop(0.65, "rgba(0,0,0,0.75)"); g.addColorStop(1, "rgba(0,0,0,0)"); }
        c.fillStyle = g; c.beginPath(); c.arc(32, 32, 32, 0, Math.PI * 2); c.fill();
        if (kind === "gold") {   // ลายเกล็ด + ครีบหลัง
            c.strokeStyle = "rgba(150,90,20,0.55)"; c.lineWidth = 3;
            c.beginPath(); c.arc(32, 32, 17, -1.2, 1.2); c.stroke();
            c.beginPath(); c.arc(32, 32, 10, -1.0, 1.0); c.stroke();
            c.fillStyle = "rgba(255,120,60,0.55)"; c.beginPath(); c.moveTo(26, 6); c.lineTo(32, -2); c.lineTo(38, 6); c.fill();
        }
        b.baseTexture.update(); return (segBmp[kind] = b);
    };
    const head = kind => {
        if (headBmp[kind]) return headBmp[kind];
        const b = new Bitmap(200, 200), c = b.context;
        c.fillStyle = kind === "gold" ? "rgba(240,200,90,0.95)" : "rgba(0,0,0,0.85)";
        if (kind === "gold") { c.shadowColor = "#fff2b0"; c.shadowBlur = 24; }
        // แม่เบี้ย 5 เศียร (มองจากบน หันไปทางขวา)
        c.beginPath(); c.ellipse(96, 100, 52, 64, 0, 0, Math.PI * 2); c.fill();
        for (let i = -2; i <= 2; i++) {
            const a = i * 0.42, hx = 100 + Math.cos(a) * 70, hy = 100 + Math.sin(a) * 70;
            c.beginPath(); c.ellipse(hx, hy, 24, 16, a, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.moveTo(hx - 6, hy - 12); c.quadraticCurveTo(hx - 30, hy - 40, hx - 46, hy - 30); c.lineTo(hx - 12, hy - 4); c.fill();
        }
        b.baseTexture.update(); return (headBmp[kind] = b);
    };
    class Sprite_LRFlyover extends Sprite {
        constructor(o) {
            super();
            this._o = o; this._t = 0; this._hist = [];
            const W = Graphics.width, H = Graphics.height, s = Number(o.size) || 1;
            const dirs = { bl: [[-300, H + 260], [W + 300, -260]], br: [[W + 300, H + 260], [-300, -260]], l: [[-400, H * 0.4], [W + 400, H * 0.3]] };
            [this._p0, this._p1] = dirs[o.from] || dirs.bl;
            this._n = Math.round(46 * s); this._lag = 4; this._s = s;
            const kind = o.kind === "gold" ? "gold" : "shadow";
            this._segs = [];
            for (let i = 0; i < this._n; i++) {
                const sp = new Sprite(seg(kind)); sp.anchor.set(0.5, 0.5);
                const r = (1 - i / this._n) * 1.9 + 0.35; sp.scale.set(r * s, r * s);
                if (kind === "gold") sp.blendMode = 1;
                this._segs.push(sp); this.addChildAt(sp, 0);
            }
            this._head = new Sprite(head(kind)); this._head.anchor.set(0.45, 0.5); this._head.scale.set(0.9 * s, 0.9 * s);
            if (kind === "gold") this._head.blendMode = 1;
            this.addChild(this._head);
            this.opacity = kind === "gold" ? 230 : 130;
            if (PIXI.filters && PIXI.filters.BlurFilter) this.filters = [new PIXI.filters.BlurFilter(kind === "gold" ? 1.5 : 5)];
        }
        update() {
            super.update();
            const o = this._o, D = Number(o.duration) || 260, t = ++this._t;
            const u = Math.min(1.25, t / D);
            const dx = this._p1[0] - this._p0[0], dy = this._p1[1] - this._p0[1], len = Math.hypot(dx, dy);
            const nx = -dy / len, ny = dx / len, w = Math.sin(t * 0.07) * 70 * this._s;
            const hx = this._p0[0] + dx * u + nx * w, hy = this._p0[1] + dy * u + ny * w;
            this._hist.unshift([hx, hy]); if (this._hist.length > this._n * this._lag + 2) this._hist.pop();
            this._head.x = hx; this._head.y = hy;
            const h1 = this._hist[Math.min(3, this._hist.length - 1)];
            this._head.rotation = Math.atan2(hy - h1[1], hx - h1[0]);
            this._segs.forEach((sp, i) => {
                const p = this._hist[Math.min(this._hist.length - 1, (i + 1) * this._lag)];
                sp.x = p[0]; sp.y = p[1];
            });
            if (o.shake && t === Math.round(D * 0.35)) $gameScreen.startShake(4, 6, Math.round(D * 0.3));
            if (o.kind === "gold") {   // ประกายทองโปรยตามหลัง
                if (!this._spBmp) { const b = new Bitmap(12, 12), c = b.context, g = c.createRadialGradient(6, 6, 0, 6, 6, 6); g.addColorStop(0, "rgba(255,255,230,1)"); g.addColorStop(1, "rgba(255,200,80,0)"); c.fillStyle = g; c.fillRect(0, 0, 12, 12); b.baseTexture.update(); this._spBmp = b; this._sparks = []; }
                for (let k = 0; k < 3; k++) {
                    const p = this._hist[Math.min(this._hist.length - 1, Math.randomInt(this._n * this._lag))];
                    const sp = new Sprite(this._spBmp); sp.anchor.set(0.5, 0.5); sp.blendMode = 1;
                    sp.x = p[0] + (Math.random() - 0.5) * 60 * this._s; sp.y = p[1] + (Math.random() - 0.5) * 60 * this._s;
                    sp._v = [(Math.random() - 0.5) * 1.5, -0.5 - Math.random()]; sp._k = 0; const sc = 0.6 + Math.random() * 1.4; sp.scale.set(sc, sc);
                    this.addChild(sp); this._sparks.push(sp);
                }
                for (const sp of this._sparks.slice()) {
                    sp._k++; sp.x += sp._v[0]; sp.y += sp._v[1]; sp.opacity = 255 * (1 - sp._k / 50);
                    if (sp._k >= 50) { this.removeChild(sp); this._sparks.splice(this._sparks.indexOf(sp), 1); }
                }
                if (t % 70 === 20) { $gameScreen.startFlash([255, 250, 220, 120], 12); AudioManager.playSe({ name: "Thunder" + (9 + Math.randomInt(3)), volume: 60, pitch: 90, pan: 0 }); }
            }
            if (t > D * 1.25 + this._n * this._lag) this._done = true;
        }
    }
    const api = window.LR_SkyFlyover = {
        start(o) {
            const sc = SceneManager._scene; if (!(sc instanceof Scene_Map) || !sc._spriteset) return;
            const opt = Object.assign({ kind: "shadow", duration: 260, size: 1, from: "bl", shake: true }, o || {});
            opt.shake = opt.shake === true || opt.shake === "true";
            const sp = new Sprite_LRFlyover(opt);
            sc._spriteset.addChild(sp);
            sc._spriteset._lrFly = sc._spriteset._lrFly || [];
            sc._spriteset._lrFly.push(sp);
            $gameTemp._lrFlyBusy = true;
            AudioManager.playSe({ name: "Wind7", volume: 70, pitch: 70, pan: 0 });
        }
    };
    const _up = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _up.call(this);
        if (this._lrFly && this._lrFly.length) {
            for (const sp of this._lrFly.slice()) if (sp._done) { this.removeChild(sp); this._lrFly.splice(this._lrFly.indexOf(sp), 1); }
            if (!this._lrFly.length) $gameTemp._lrFlyBusy = false;
        }
    };
    PluginManager.registerCommand(NAME, "Flyover", function(a) {
        api.start({ kind: a.kind, duration: Number(a.duration || 260), size: Number(a.size || 1), from: a.from, shake: a.shake });
        if (a.wait !== "false") this.setWaitMode("lrFlyover");
    });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrFlyover") { if ($gameTemp._lrFlyBusy) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };
})();
