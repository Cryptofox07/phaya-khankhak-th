/*:
 * @target MZ
 * @plugindesc v1.1 เอฟเฟกต์อนุภาครอบอีเวนต์บนแมพ (คริสตัล: วงแสงทองหมุน + ประกายลอยขึ้น)
 * @author LR
 *
 * @help
 * ใส่ Comment ในหน้าอีเวนต์:
 *   <LR Fx: crystal>            วงแสงทองหมุนรอบ + ประกายลอยขึ้น (เหมือนภาพคริสตัล)
 *   <LR Fx Offset: 0, -48>      เลื่อนจุดศูนย์กลาง (px) จากเท้าอีเวนต์ (ค่าเริ่ม 0, -48)
 *   <LR Fx Size: 100>           ขนาด % (ค่าเริ่ม 100)
 *   <LR Fx Color: #ffd27a>      สีหลัก (ค่าเริ่ม ทอง)
 * เปลี่ยนหน้าอีเวนต์ที่ไม่มี Comment นี้ = เอฟเฟกต์หาย
 *
 * v1.1 (2026-10-17) <LR Fx: beacon>  สำหรับลูกศรนำทาง (!$Marker_Arrow…)
 *   วาดภาพอีเวนต์เหนือความมืดของแมพ (_Shadow ของ LR_ParallaxLayers + Lighting ของ VisuMZ) ไม่โดนกลืน
 *   + วงแสงอำพันนุ่ม ๆ เล็ก ๆ หลังลูกศร หายใจเข้า-ออกช้า ๆ (ไม่ทำให้พื้นสว่าง ไม่สร้างเงาตัวละคร)
 *   ค่าเริ่ม Offset 0, -22 (กลางช่องลูกศร 48×48) ; ใช้ <LR Fx Size> / <LR Fx Color> ปรับได้
 * วงแสงครึ่งหลังอยู่หลังอีเวนต์ ครึ่งหน้าอยู่หน้าอีเวนต์ (ดูเหมือนพันรอบ)
 */
(() => {
    "use strict";
    const hex = c => { const n = parseInt(String(c).replace("#", ""), 16); return isNaN(n) ? 0xffd27a : n; };

    const readFx = ev => {
        if (!ev || ev._erased || !ev.page()) return null;
        let type = null, ox = 0, oy = -48, size = 1, color = 0xffd27a, hasOff = false;
        for (const c of ev.list() || []) {
            if (c.code !== 108 && c.code !== 408) continue;
            const t = String(c.parameters[0]);
            let m;
            if ((m = t.match(/<LR Fx:\s*(\w+)\s*>/i))) type = m[1].toLowerCase();
            if ((m = t.match(/<LR Fx Offset:\s*(-?\d+)\s*,\s*(-?\d+)\s*>/i))) { ox = Number(m[1]); oy = Number(m[2]); hasOff = true; }
            if ((m = t.match(/<LR Fx Size:\s*(\d+)\s*%?\s*>/i))) size = Number(m[1]) / 100;
            if ((m = t.match(/<LR Fx Color:\s*(#[0-9a-f]{6})\s*>/i))) color = hex(m[1]);
        }
        if (type === "beacon" && !hasOff) { ox = 0; oy = -22; }
        return type ? { type, ox, oy, size, color } : null;
    };

    // ชั้นหลัง/หน้า ของอีเวนต์หนึ่งตัว
    class Sprite_LRFxLayer extends Sprite {
        constructor(host, front) {
            super();
            this._host = host; this._front = front;
            this.g = new PIXI.Graphics();
            this.g.blendMode = PIXI.BLEND_MODES.ADD;
            this.addChild(this.g);
        }
        update() {
            super.update();
            const ch = this._host._character;
            this.x = ch.screenX(); this.y = ch.screenY();
            this.z = ch.screenZ();
            this.y += this._front ? 1 : -1; // เรียงหน้า/หลังตัวละคร (Tilemap เรียงตาม z แล้ว y)
            this._host.lrFxDraw(this);
        }
    }

    // ---- v1.1 beacon: วาดสำเนาภาพอีเวนต์ + วงแสง บนชั้นเหนือความมืดทั้งหมด
    //      (เหนือ _Shadow ของ LR_ParallaxLayers และ Sprite_LightingEffects ของ VisuMZ แต่ยังอยู่ใต้ฟิลเตอร์จอ/เฟด)
    const beaconLayer = () => {
        const ss = SceneManager._scene && SceneManager._scene._spriteset;
        if (!ss) return new Sprite();
        if (!ss._lrBeaconLayer) ss._lrBeaconLayer = new Sprite();
        const base = ss._baseSprite;
        if (ss._lrBeaconLayer.parent !== base || base.children[base.children.length - 1] !== ss._lrBeaconLayer) base.addChild(ss._lrBeaconLayer);
        return ss._lrBeaconLayer;
    };
    class Sprite_LRBeacon extends Sprite {
        constructor(host) {
            super();
            this._host = host; this.cfg = null; this._t = Math.random() * 100;
            this.g = new PIXI.Graphics(); this.g.blendMode = PIXI.BLEND_MODES.ADD;
            this.img = new Sprite(); this.add = new Sprite(); this.add.blendMode = PIXI.BLEND_MODES.ADD;
            this.addChild(this.g); this.addChild(this.img); this.addChild(this.add);
        }
        update() {
            super.update();
            const h = this._host, cfg = this.cfg, ch = h._character;
            const on = !!cfg && !!h.parent && h.bitmap && !ch._erased && !ch.isTransparent();
            this.visible = on;
            if (!on) { h.opacity = h._lrBeaconHid ? 255 : h.opacity; h._lrBeaconHid = false; return; }
            beaconLayer();
            const tm = h.parent;
            this.x = h.x + tm.x; this.y = h.y + tm.y;
            // สำเนาภาพลูกศร (เฟรมเดียวกับต้นฉบับ) ; ซ่อนต้นฉบับใต้ความมืด
            this.img.bitmap = h.bitmap;
            const f = h._frame; this.img.setFrame(f.x, f.y, f.width, f.height);
            this.img.anchor.set(h.anchor.x, h.anchor.y);
            this.img.opacity = ch.opacity(); this.img.blendMode = ch.blendMode();
            this.add.bitmap = h.bitmap; this.add.setFrame(f.x, f.y, f.width, f.height); this.add.anchor.set(h.anchor.x, h.anchor.y);
            h.opacity = 0; h._lrBeaconHid = true;
            // วงแสงอำพันนุ่ม หายใจช้า ๆ
            this._t += 1;
            const k = 0.5 + 0.5 * Math.sin(this._t * 0.07), S = cfg.size, R = (13 + 3 * k) * S, g = this.g;
            this.add.opacity = Math.round(ch.opacity() * (0.25 + 0.2 * k));   // ภาพซ้อนแบบบวกแสง = ลูกศรเรืองขึ้น
            g.clear();
            for (let i = 6; i >= 1; i--) {
                const q = i / 6;
                g.beginFill(cfg.color, (0.05 + 0.04 * k) * (1.15 - q));
                g.drawCircle(cfg.ox, cfg.oy, R * q * 1.25);
                g.endFill();
            }
            g.beginFill(0xfff2c4, 0.10 + 0.08 * k); g.drawCircle(cfg.ox, cfg.oy, R * 0.45); g.endFill();
            if (!h._character || !SceneManager._scene || h.parent == null) this.visible = false;
        }
    }

    Sprite_Character.prototype.lrFxSetup = function(cfg) {
        this._lrFxCfg = cfg;
        if (!this._lrFxState) {
            this._lrFxState = { t: Math.random() * 1000, sparks: [] };
        }
        if (!this._lrFxBack && this.parent) {
            this._lrFxBack = new Sprite_LRFxLayer(this, false);
            this._lrFxFront = new Sprite_LRFxLayer(this, true);
            this.parent.addChild(this._lrFxBack);
            this.parent.addChild(this._lrFxFront);
        }
        if (this._lrFxBack) this._lrFxBack.visible = this._lrFxFront.visible = !!cfg;
    };

    // วาด: เรียกจากชั้นหลังก่อน (อัปเดตสถานะ) แล้วชั้นหน้า
    Sprite_Character.prototype.lrFxDraw = function(layer) {
        const cfg = this._lrFxCfg, st = this._lrFxState, g = layer.g;
        g.clear();
        if (!cfg || this._character._erased || this._character.isTransparent()) return;
        const S = cfg.size, col = cfg.color, cx = cfg.ox, cy = cfg.oy;
        if (cfg.type === "beacon") return;   // วาดใน Sprite_LRBeacon แทน
        if (!layer._front) {
            st.t += 1;
            // ประกาย: เกิดรอบฐาน ลอยขึ้น ส่ายเล็กน้อย กระพริบ
            if (st.sparks.length < 34 && Math.random() < 0.55) {
                const a = Math.random() * Math.PI * 2, r = (8 + Math.random() * 26) * S;
                st.sparks.push({ x: cx + Math.cos(a) * r, y: cy + 30 * S + Math.sin(a) * r * 0.35, vy: -(0.25 + Math.random() * 0.45) * S,
                    ph: Math.random() * 6.28, life: 0, max: 90 + Math.random() * 90, s: (1.0 + Math.random() * 1.8) * S,
                    back: Math.sin(a) < 0, warm: Math.random() < 0.4 });
            }
            for (const p of st.sparks) { p.life++; p.y += p.vy; p.x += Math.sin(p.ph + p.life * 0.05) * 0.18; }
            st.sparks = st.sparks.filter(p => p.life < p.max);
        }
        // ประกาย
        for (const p of st.sparks) {
            if (p.back === layer._front) continue;
            const k = p.life / p.max;
            const tw = 0.55 + 0.45 * Math.sin(p.ph * 3 + p.life * 0.25);
            const al = Math.min(1, k * 6) * (1 - k) * tw;
            const c = p.warm ? 0xffb347 : 0xfff2c4;
            g.beginFill(c, al * 0.5); g.drawCircle(p.x, p.y, p.s * 3); g.endFill();
            g.beginFill(0xffffff, al); g.drawCircle(p.x, p.y, p.s * 1.1); g.endFill();
        }
        // วงแสงหมุน 2 วง (ริบบิ้นเรียวหางจาง)
        const rings = [
            { rx: 40, ry: 11, tilt: -0.22, sp: 0.045, len: 2.6, dy: -6, ph: 0 },
            { rx: 46, ry: 13, tilt: 0.16, sp: -0.032, len: 2.2, dy: 12, ph: 2.1 }
        ];
        const seg = 22;
        for (const R of rings) {
            const head = st.t * R.sp + R.ph;
            const ct = Math.cos(R.tilt), stl = Math.sin(R.tilt);
            let prev = null;
            for (let i = 0; i <= seg; i++) {
                const f = i / seg;                       // 0 = หาง 1 = หัว
                const th = head - Math.sign(R.sp) * R.len * (1 - f);
                const ex = Math.cos(th) * R.rx * S, ey = Math.sin(th) * R.ry * S;
                const x = cx + ex * ct - ey * stl, y = cy + R.dy * S + ex * stl + ey * ct;
                const isFront = Math.sin(th) > 0;
                if (prev && isFront === layer._front) {
                    const al = Math.pow(f, 1.6);
                    g.lineStyle(6 * S * (0.4 + 0.6 * f), col, al * 0.6);
                    g.moveTo(prev[0], prev[1]); g.lineTo(x, y);
                    g.lineStyle(1.8 * S * (0.4 + 0.6 * f), 0xfff6dc, al);
                    g.moveTo(prev[0], prev[1]); g.lineTo(x, y);
                }
                prev = [x, y];
            }
            g.lineStyle(0);
        }
    };

    const _upd = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _upd.call(this);
        const ch = this._character;
        if (!(ch instanceof Game_Event)) return;
        const bc = this._lrFxCfg && this._lrFxCfg.type === "beacon" ? this._lrFxCfg : null;
        if (bc && !this._lrBeacon) { this._lrBeacon = new Sprite_LRBeacon(this); beaconLayer().addChild(this._lrBeacon); }
        if (this._lrBeacon) this._lrBeacon.cfg = bc;
        const key = ch._pageIndex + ":" + (ch._erased ? 1 : 0);
        if (this._lrFxKey !== key) {
            this._lrFxKey = key;
            const cfg = readFx(ch);
            if (cfg || this._lrFxBack) this.lrFxSetup(cfg);
        } else if (this._lrFxCfg && !this._lrFxBack && this.parent) {
            this.lrFxSetup(this._lrFxCfg);
        }
    };
})();
