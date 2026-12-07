/*:
 * @target MZ
 * @plugindesc v1.0 ไอมาร: ควันม่วงดำลอยรอบศัตรูที่ถูกกิเลสครอบงำ + ไอมารพุ่งออกจากร่างตอนล้ม (วาดด้วยโค้ด)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_DragonbonesUnion
 *
 * @param PurgeSe
 * @text เสียงตอนไอมารหลุด
 * @type file
 * @dir audio/se
 * @default Darkness3
 *
 * @help
 * Note ศัตรู:
 *   <Mara Aura>            ควันม่วงดำลอยรอบตัวตลอดการต่อสู้ ; ตอนล้มไอมารพุ่งขึ้นแล้วสลาย
 *   <Mara Aura: purge>     ไอมารจาง ๆ (ถูกครอบงำแต่ยังเป็นตัวเอง เช่นบอสสัตว์)
 *                          ตอนแพ้ ไอมารหลุดออกจากร่างพุ่งขึ้นฟ้า + แฟลช = "ปลดปล่อย"
 *   <Mara Aura Size: 200, 260>   ขนาดพื้นที่ควัน (px) ถ้าไม่ใส่ ใช้ขนาดภาพศัตรู
 *
 * ใช้กับภาพนิ่งและ Dragonbones ได้ (ถ้าเป็น Dragonbones ควรใส่ Mara Aura Size)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_MaraFx");
    const SE = String(P.PurgeSe || "Darkness3");
    let PUFF = null, SPARK = null;
    const bmps = () => {
        if (PUFF) return;
        PUFF = new Bitmap(64, 64);
        let c = PUFF.context, g = c.createRadialGradient(32, 32, 2, 32, 32, 31);
        g.addColorStop(0, "rgba(105,35,140,0.85)"); g.addColorStop(0.45, "rgba(60,15,90,0.55)"); g.addColorStop(1, "rgba(25,0,40,0)");
        c.fillStyle = g; c.fillRect(0, 0, 64, 64); PUFF.baseTexture.update();
        SPARK = new Bitmap(16, 16);
        c = SPARK.context; g = c.createRadialGradient(8, 8, 0, 8, 8, 8);
        g.addColorStop(0, "rgba(255,180,255,1)"); g.addColorStop(0.35, "rgba(190,80,255,0.7)"); g.addColorStop(1, "rgba(120,0,200,0)");
        c.fillStyle = g; c.fillRect(0, 0, 16, 16); SPARK.baseTexture.update();
    };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const metaOf = enemy => (enemy && enemy.enemy && enemy.enemy().meta) || {};

    class Sprite_LRMaraAura extends Sprite {
        constructor(host, purge, w, h, front) {
            super();
            this._front = !!front;
            bmps();
            this._host = host; this._purge = purge; this._w = w; this._h = h; this._t = 0;
            this._p = [];
            this._dens = (purge ? 0.25 : 0.7) * (front ? 0.45 : 0.75);
            this._maxA = (purge ? 120 : 200) * (front ? 0.65 : 1);
        }
        spawn(burst) {
            const s = new Sprite(Math.random() < (burst ? 0.35 : 0.12) ? SPARK : PUFF);
            s.anchor.set(0.5, 0.5);
            const isSpark = s.bitmap === SPARK;
            if (isSpark) s.blendMode = 1;
            s.x = rnd(-0.42, 0.42) * this._w; s.y = -rnd(0.05, burst ? 0.75 : 0.85) * this._h;
            s._vx = rnd(-0.25, 0.25); s._vy = burst ? -rnd(2.5, 5.5) : -rnd(0.35, 0.9);
            s._k0 = isSpark ? rnd(0.3, 0.7) : rnd(0.5, 1.1) * (this._w / 220 + 0.5); s._grow = isSpark ? 0 : rnd(0.006, 0.014);
            s._life = burst ? Math.randomInt(40) + 45 : Math.randomInt(50) + 70; s._l = 0; s._ph = Math.random() * 6.28;
            s._a = isSpark ? 255 : this._maxA;
            s.scale.set(s._k0, s._k0); s.opacity = 0;
            this.addChild(s);
            this._p.push(s);
        }
        update() {
            super.update();
            const t = ++this._t, host = this._host, en = host && host._enemy;
            if (this._follow && host) { this.x = host.x; this.y = host.y; this.visible = host.visible; }
            const alive = en && en.isAlive() && !this._released && !this._isBurst;
            if (alive && Math.random() < this._dens) this.spawn(false);
            for (const s of this._p.slice()) {
                s._l++;
                s.x += s._vx + Math.sin(t * 0.05 + s._ph) * 0.35; s.y += s._vy;
                s._vy *= 0.995;
                const k = s._k0 + s._grow * s._l; s.scale.set(k, k);
                const u = s._l / s._life;
                s.opacity = s._a * (u < 0.2 ? u / 0.2 : 1 - (u - 0.2) / 0.8);
                if (s._l >= s._life) { this.removeChild(s); this._p.splice(this._p.indexOf(s), 1); }
            }
            if (this._isBurst && --this._autoKill <= 0 && !this._p.length && this.parent) this.parent.removeChild(this);
        }
    }

    // ไอมารพุ่งออกตอนล้ม — อยู่บนสนาม (ไม่จางตามร่างศัตรู)
    const releaseMara = (sprite) => {
        const aura = sprite._lrMara; if (!aura || aura._released) return;
        aura._released = true; if (sprite._lrMaraBack) sprite._lrMaraBack._released = true;
        const parent = sprite.parent; if (!parent) return;
        const burst = new Sprite_LRMaraAura(sprite, false, aura._w, aura._h, false);
        burst.x = sprite.x; burst.y = sprite.y; burst._isBurst = true; burst._autoKill = 130;
        for (let i = 0; i < 46; i++) burst.spawn(true);
        parent.addChild(burst);
        $gameScreen.startFlash([200, 120, 255, 150], 24);
        AudioManager.playSe({ name: SE, volume: 85, pitch: 70, pan: 0 });
    };

    const _setBattler = Sprite_Enemy.prototype.setBattler;
    Sprite_Enemy.prototype.setBattler = function(battler) {
        _setBattler.call(this, battler);
        try {
            if (this._lrMara) { this.removeChild(this._lrMara); this._lrMara = null; }
            if (this._lrMaraBack && this._lrMaraBack.parent) { this._lrMaraBack.parent.removeChild(this._lrMaraBack); this._lrMaraBack = null; }
            this._lrMaraCfg = null;
            const m = metaOf(battler)["Mara Aura"];
            if (m === undefined) return;
            const purge = /purge/i.test(String(m));
            const sz = String(metaOf(battler)["Mara Aura Size"] || "").split(",").map(Number);
            this._lrMaraCfg = { purge, w: sz[0] || 0, h: sz[1] || 0 };
            this._lrMaraWas = battler.isAlive();
        } catch (e) { console.warn("LR_MaraFx", e); }
    };
    const _upd = Sprite_Enemy.prototype.update;
    Sprite_Enemy.prototype.update = function() {
        _upd.call(this);
        const cfg = this._lrMaraCfg;
        if (!cfg || !this._enemy) return;
        if (!this._lrMara) {
            const b = this.bitmap;
            const ready = cfg.w || (b && b.isReady() && b.width > 8 && b.height > 8);
            if (!ready) return;
            const w = cfg.w || Math.min(420, b.width * Math.abs(this.scale.x || 1));
            const h = cfg.h || Math.min(520, b.height * Math.abs(this.scale.y || 1));
            this._lrMara = new Sprite_LRMaraAura(this, cfg.purge, w, h, true);
            this.addChild(this._lrMara);
            if (this.parent) {
                const back = this._lrMaraBack = new Sprite_LRMaraAura(this, cfg.purge, w, h, false);
                back._follow = true;
                this.parent.addChildAt(back, Math.max(0, this.parent.children.indexOf(this)));
            }
        }
        const alive = this._enemy.isAlive();
        if (this._lrMaraWas && !alive) releaseMara(this);
        if (alive && !this._lrMaraWas) { this._lrMara._released = false; if (this._lrMaraBack) this._lrMaraBack._released = false; }   // ชุบชีวิต
        this._lrMaraWas = alive;
    };
})();
