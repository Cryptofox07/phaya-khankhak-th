/*:
 * @target MZ
 * @plugindesc v1.5 เอฟเฟกต์ใต้เท้าตามพื้น: เดินบนหญ้ามีเศษใบไม้ปลิว / เดินบนโคลนมีโคลนกระเด็น (ตาม Region)
 * @author LR
 * @orderAfter LR_ParallaxLayers
 *
 * @param Followers
 * @text ผู้ติดตามมีเอฟเฟกต์ด้วย
 * @type boolean
 * @default true
 *
 * @param Events
 * @text อีเวนต์ (NPC/ศัตรูบนแมพ) มีเอฟเฟกต์ด้วย
 * @type boolean
 * @default true
 *
 * @param MaxParticles
 * @text จำนวนอนุภาคสูงสุดบนจอ
 * @type number
 * @default 160
 *
 * @help
 * Note แผนที่:
 *   <Step FX: 25 = leaf, 26 = mud>
 *     Region 25 = เศษใบไม้ปลิวตอนเดิน , Region 26 = โคลนกระเด็น + รอยโคลนจาง ๆ
 *   ชนิดที่มี: leaf, mud, dust, splash (น้ำตื้น), grass (v1.1 เศษหญ้าเรียวเล็กกระเซ็น)
 * v1.2 โคลน (mud): ตัวละครจมลงไปในโคลน (ซ่อนเท้า) ค่อย ๆ ยุบลง ; พอก้าวขาจะกระเซ็น
 *   ความลึก: <Mud Sink: 7> (px, ค่าเริ่ม 7 ; 0 = ไม่จม)
 * v1.3 โคลนเดินช้าลงเล็กน้อย (<Mud Slow: 0.3>) ; หลุมโคลนลึก (deepmud): วิ่งไม่ได้ เดินช้า จมลึก
 *   <Deep Mud Sink: 22> (px) ; <Deep Mud Slow: 1> ; กระเซ็นหนักกว่า
 * v1.4 ลุยน้ำตื้น (wade):  <Step FX: 29 = wade>
 *   ยืน/เดินใน Region นั้น = น้ำกระเซ็นรอบเท้าต่อเนื่อง (TRP_ParticleMZ กลุ่ม splash_cp จาก ExPreset)
 *   ติดทั้งผู้เล่น ผู้ติดตาม และอีเวนต์ ; ก้าวเดินมีหยดน้ำกระเด็นเพิ่ม ; เท้าจมน้ำเล็กน้อย
 *   ความลึก <Wade Sink: 8> (px, ค่าเริ่ม 8) ; เปลี่ยนเอฟเฟกต์ <Wade Particle: ชื่อกลุ่ม>
 *   ความถี่ <Wade Interval: 40, 20> (เฟรม: ยืนนิ่ง, ตอนเดิน)
 *   ไม่มี TRP / ไม่มีกลุ่มนั้น = ใช้หยดน้ำวาดด้วยโค้ดกระเซ็นเป็นจังหวะแทน
 * อีเวนต์ที่ไม่ต้องการ: Note อีเวนต์ <No Step FX>
 * v1.5 (2026-10-17) เสียงเดินของอีเวนต์: Note อีเวนต์ <Step SE: ชื่อไฟล์, ความดัง, pitch>
 *   เช่น <Step SE: Hammer, 30, 75>  ดังทุกก้าว ค่อย ๆ เบาลงตามระยะห่างจากผู้เล่น (เงียบเมื่อไกลเกิน 8 ช่อง)
 *   pitch สุ่ม ±6 ให้ไม่ซ้ำจังหวะ ; อีเวนต์ที่ล่องหน/ลบแล้วไม่มีเสียง
 * ภาพอนุภาควาดด้วยโค้ด ไม่ต้องมีไฟล์ภาพ
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_StepFx");
    const FOLLOW = String(P.Followers) !== "false";
    const EVENTS = String(P.Events) !== "false";
    const MAXP = Number(P.MaxParticles || 160);

    // ---- อ่าน Note แมพ ----
    let _cacheMap = null, _cache = {};
    const mapFx = () => {
        if ($dataMap !== _cacheMap) {
            _cacheMap = $dataMap; _cache = {};
            const m = /<Step FX:\s*([^>]+)>/i.exec(($dataMap && $dataMap.note) || "");
            if (m) for (const part of m[1].split(",")) {
                const kv = part.split("=").map(s => s.trim().toLowerCase());
                if (kv.length === 2 && Number(kv[0]) > 0) _cache[Number(kv[0])] = kv[1];
            }
        }
        return _cache;
    };

    // ---- จับตอนก้าว ----
    const queue = [];
    const wants = ch => {
        if (ch === $gamePlayer) return true;
        if (ch instanceof Game_Follower) return FOLLOW && ch.isVisible();
        if (ch instanceof Game_Event) {
            if (!EVENTS || ch._erased || !ch.characterName()) return false;
            const ev = ch.event();
            return !(ev && /<No Step FX>/i.test(ev.note || ""));
        }
        return false;
    };
    const _incSteps = Game_CharacterBase.prototype.increaseSteps;
    Game_CharacterBase.prototype.increaseSteps = function() {
        _incSteps.call(this);
        this.lrStepFx();
    };
    Game_CharacterBase.prototype.lrStepFx = function() {
        if (!$gameMap || this.isTransparent() || this.isJumping()) return;
        const fx = mapFx(); const r = $gameMap.regionId(this.x, this.y);
        const type = fx[r];
        if (!type || !wants(this)) return;
        queue.push({ x: this._realX, y: this._realY, tx: this.x, ty: this.y, type, ch: this });
        if (queue.length > 40) queue.shift();
    };

    // ---- v1.2 จมโคลน ----
    let _sinkMap = null, _sinkPx = 7;
    const sinkDepth = () => {
        if ($dataMap !== _sinkMap) {
            _sinkMap = $dataMap;
            const m = /<Mud Sink:\s*(\d+)>/i.exec(($dataMap && $dataMap.note) || "");
            _sinkPx = m ? Number(m[1]) : 7;
            const d = /<Deep Mud Sink:\s*(\d+)>/i.exec(($dataMap && $dataMap.note) || "");
            _deepPx = d ? Number(d[1]) : 22;
            const ms = /<Mud Slow:\s*([\d.]+)>/i.exec(($dataMap && $dataMap.note) || "");
            _mudSlow = ms ? Number(ms[1]) : 0.3;
            const ds = /<Deep Mud Slow:\s*([\d.]+)>/i.exec(($dataMap && $dataMap.note) || "");
            _deepSlow = ds ? Number(ds[1]) : 1;
        }
        return _sinkPx;
    };
    let _deepPx = 22, _mudSlow = 0.3, _deepSlow = 1;
    const groundType = ch => {
        if (!ch || !$gameMap || !$dataMap) return null;
        return mapFx()[$gameMap.regionId(ch.x, ch.y)] || null;
    };
    const _rms = Game_CharacterBase.prototype.realMoveSpeed;
    Game_CharacterBase.prototype.realMoveSpeed = function() {
        const t = (this === $gamePlayer || this instanceof Game_Follower) ? groundType(this) : null;
        if (t === "deepmud") { sinkDepth(); return this._moveSpeed - _deepSlow; }
        const v = _rms.call(this);
        if (t === "mud") { sinkDepth(); return v - _mudSlow; }
        return v;
    };
    const _isDash = Game_Player.prototype.isDashing;
    Game_Player.prototype.isDashing = function() {
        return groundType(this) === "deepmud" ? false : _isDash.call(this);
    };
    const _updFrame = Sprite_Character.prototype.updateCharacterFrame;
    Sprite_Character.prototype.updateCharacterFrame = function() {
        _updFrame.call(this);
        const ch = this._character;
        let target = 0;
        if (ch && $gameMap && !this._tileId && ch._characterName && !ch.isObjectCharacter() && !ch.isJumping() && wants(ch)) {
            const fx = mapFx();
            const gt = fx[$gameMap.regionId(ch.x, ch.y)];
            if (gt === "mud") target = sinkDepth();
            else if (gt === "deepmud") { sinkDepth(); target = _deepPx; }
            else if (gt === "wade") target = wadeCfg().sink;
        }
        this._lrSink = (this._lrSink || 0) + (target - (this._lrSink || 0)) * 0.18;
        const s = Math.round(this._lrSink);
        if (s > 0) {
            const f = this._frame;
            this.setFrame(f.x, f.y, f.width, Math.max(1, f.height - s));
        }
        this._lrSinkPx = s;
    };
    const _updPos = Sprite_Character.prototype.updatePosition;
    Sprite_Character.prototype.updatePosition = function() {
        _updPos.call(this);
        if (this._lrSinkPx > 0) this.y += this._lrSinkPx;
    };

    // ---- v1.4 ลุยน้ำตื้น ----
    let _wadeMap = null, _wade = { sink: 8, name: "splash_cp" };
    const wadeCfg = () => {
        if ($dataMap !== _wadeMap) {
            _wadeMap = $dataMap;
            const n = ($dataMap && $dataMap.note) || "";
            const a = /<Wade Sink:\s*(\d+)>/i.exec(n), b = /<Wade Particle:\s*([^>]+)>/i.exec(n);
            const g = /<Wade Interval:\s*(\d+)(?:\s*,\s*(\d+))?>/i.exec(n);
            _wade = { sink: a ? Number(a[1]) : 8, name: b ? b[1].trim() : "splash_cp",
                gap: g ? Number(g[1]) : 40, gapMove: g && g[2] ? Number(g[2]) : 20 };
        }
        return _wade;
    };
    const WADE_PREFIX = "lrwade_";
    let _wadeSeq = 0;
    const trpOk = name => !!(window.Game_Particle && $gameScreen && $gameScreen._particle &&
        Game_Particle.prototype.particleGroupSet && Game_Particle.groupDataWithName && Game_Particle.groupDataWithName(name));
    const wadeTarget = ch => {
        if (ch === $gamePlayer) return "player";
        if (ch instanceof Game_Follower) { const i = $gamePlayer.followers()._data.indexOf(ch); return i >= 0 ? "follower:" + (i + 1) : null; }
        if (ch instanceof Game_Event) return String(ch.eventId());
        return null;
    };
    const wadeChars = () => {
        const list = [$gamePlayer];
        if (FOLLOW) for (const f of $gamePlayer.followers()._data) if (f.isVisible()) list.push(f);
        if (EVENTS) for (const e of $gameMap.events()) if (wants(e)) list.push(e);
        return list;
    };
    const purgeWade = () => {                    // ล้างของค้าง (เช่น โหลดเซฟ / เปลี่ยนแมพ)
        const P2 = $gameScreen && $gameScreen._particle;
        if (!P2 || !P2._groupKeys) return;
        for (const k of P2._groupKeys.slice()) if (k.indexOf(WADE_PREFIX) === 0) P2.particleGroupClear(k, true);
    };
    Spriteset_Map.prototype.lrWadeUpdate = function() {
        if (!this._lrWade) this._lrWade = new Map();
        const fx = mapFx(); let any = false;
        for (const k in fx) if (fx[k] === "wade") { any = true; break; }
        const active = this._lrWade;
        if (!any && !active.size) return;
        if ((this._lrWadeT = (this._lrWadeT || 0) + 1) % 6 !== 0) return;
        const cfg = wadeCfg(), useTrp = trpOk(cfg.name), P2 = $gameScreen._particle;
        const seen = new Set();
        if (any) for (const ch of wadeChars()) {
            if (ch.isTransparent() || ch.isJumping() || $gameMap.regionId(ch.x, ch.y) <= 0 || fx[$gameMap.regionId(ch.x, ch.y)] !== "wade") continue;
            seen.add(ch);
            // splash_cp เป็นชุดเล่นครั้งเดียว (~1 วิ) → ยิงซ้ำเป็นจังหวะตลอดที่ยังยืนในน้ำ (เดินอยู่ = ถี่ขึ้น)
            const now = Graphics.frameCount, last = active.get(ch) || -9999;
            const gap = ch.isMoving() ? cfg.gapMove : cfg.gap;
            if (now - last < gap) continue;
            active.set(ch, now);
            if (useTrp) {
                const tg = wadeTarget(ch); if (!tg) continue;
                try { P2.particleGroupSet(0, WADE_PREFIX + (++_wadeSeq), tg, "", cfg.name); } catch (e) { /* ignore */ }
            } else {                                  // สำรอง: หยดน้ำวาดด้วยโค้ด
                this.lrStepBurst({ x: ch._realX, y: ch._realY, tx: ch._realX, ty: ch._realY, type: "splash" });
            }
        }
        for (const ch of [...active.keys()]) if (!seen.has(ch)) active.delete(ch);
    };

    // ---- ภาพอนุภาค (สร้างครั้งเดียว) ----
    let BMP = null;
    const makeBitmaps = () => {
        const mk = (w, h, draw) => { const b = new Bitmap(w, h); draw(b.context, w, h); b.baseTexture.update(); return b; };
        const leaf = col => mk(14, 9, (c, w, h) => {
            c.fillStyle = col; c.beginPath(); c.ellipse(w / 2, h / 2, w / 2 - 0.5, h / 2 - 0.5, 0, 0, Math.PI * 2); c.fill();
            c.strokeStyle = "rgba(60,40,10,0.7)"; c.lineWidth = 0.8; c.beginPath(); c.moveTo(1, h / 2); c.lineTo(w - 1, h / 2); c.stroke();
        });
        const drop = (col, r) => mk(r * 2 + 2, r * 2 + 2, (c, w, h) => {
            c.fillStyle = col; c.beginPath(); c.arc(w / 2, h / 2, r, 0, Math.PI * 2); c.fill();
        });
        const mdrop = (col, r) => mk(r * 2 + 3, r * 2 + 3, (c, w, h) => {
            c.fillStyle = "rgba(20,12,4,0.6)"; c.beginPath(); c.arc(w / 2, h / 2, r + 0.8, 0, Math.PI * 2); c.fill();
            c.fillStyle = col; c.beginPath(); c.arc(w / 2, h / 2, r, 0, Math.PI * 2); c.fill();
            c.fillStyle = "rgba(255,235,200,0.55)"; c.beginPath(); c.arc(w / 2 - r * 0.35, h / 2 - r * 0.35, r * 0.35, 0, Math.PI * 2); c.fill();
        });
        const splat = mk(34, 12, (c, w, h) => {
            const g = c.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
            g.addColorStop(0, "rgba(30,20,10,0.75)"); g.addColorStop(0.6, "rgba(40,28,14,0.45)"); g.addColorStop(1, "rgba(40,28,14,0)");
            c.fillStyle = g; c.save(); c.scale(1, h / w); c.beginPath(); c.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2); c.fill(); c.restore();
        });
        const blade = (col, len) => mk(len + 2, 4, (c, w, h) => {
            c.fillStyle = col; c.beginPath(); c.ellipse(w / 2, h / 2, len / 2, 0.75, 0, 0, Math.PI * 2); c.fill();
            c.fillStyle = "rgba(255,255,220,0.35)"; c.beginPath(); c.ellipse(w / 2 - len * 0.15, h / 2 - 0.3, len * 0.25, 0.3, 0, 0, Math.PI * 2); c.fill();
        });
        BMP = {
            grass: [blade("#7fb24a", 5), blade("#94c457", 4), blade("#6a9a3c", 6), blade("#a9c96a", 4), blade("#5e8a34", 5), blade("#b8b860", 3)],
            leaf: [leaf("#d8c25a"), leaf("#e0a040"), leaf("#b8d060"), leaf("#c98a3a")],
            mud: [mdrop("#5a3c20", 3), mdrop("#6e4a28", 2.5), mdrop("#4a3018", 3.5), drop("rgba(150,130,105,0.85)", 2)],
            dust: [drop("rgba(190,160,120,0.7)", 2), drop("rgba(170,140,100,0.6)", 3)],
            splash: [drop("rgba(200,225,240,0.85)", 1.5), drop("rgba(170,205,230,0.8)", 2)],
            splat
        };
    };

    class Sprite_LRStep extends Sprite {
        constructor(bmp, o) {
            super(bmp); this.anchor.set(0.5, 0.5);
            Object.assign(this, { _mx: o.mx, _my: o.my, _vx: o.vx, _vy: o.vy, _g: o.g, _life: o.life, _t: 0,
                _spin: o.spin || 0, _ground: o.ground, _h: 0, _vh: o.vh || 0, _fade: o.fade || 12, _a0: o.a0 || 255 });
            this.rotation = Math.random() * Math.PI * 2;
            this.z = o.z;
        }
        update() {
            super.update();
            this._t++;
            if (this._ground) { this._h = 0; }
            else {
                this._mx += this._vx; this._vh += this._g; this._h -= this._vh;
                if (this._h < 0) { this._h = 0; this._vx *= 0.6; this._vh = -this._vh * 0.25; }
                this._vx *= 0.97; this.rotation += this._spin;
            }
            const left = this._life - this._t;
            this.opacity = this._a0 * Math.min(1, left / this._fade);
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this.x = Math.round($gameMap.adjustX(this._mx) * tw);
            this.y = Math.round($gameMap.adjustY(this._my) * th - this._h);
        }
        isDone() { return this._t >= this._life; }
    }

    const _createChars = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _createChars.call(this);
        if (!BMP) makeBitmaps();
        this._lrStep = [];
        queue.length = 0;
        this._lrWade = new Map();
        purgeWade();
    };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = a => a[Math.floor(Math.random() * a.length)];
    Spriteset_Map.prototype.lrStepBurst = function(q) {
        // จุดเท้า: กลางช่อง ใกล้ขอบล่าง
        const mx = (q.x + q.tx) / 2 + 0.5, my = (q.y + q.ty) / 2 + 0.82;   // กลางทางก้าว ระดับเท้า
        const add = (bmp, o) => {
            if (this._lrStep.length >= MAXP) return;
            const s = new Sprite_LRStep(bmp, Object.assign({ mx: mx + rnd(-0.15, 0.15), my: my + rnd(-0.05, 0.05) }, o));
            this._lrStep.push(s); this._tilemap.addChild(s);
        };
        const z = 2.9;
        if (q.type === "leaf") {
            const n = 2 + Math.floor(Math.random() * 3);
            for (let i = 0; i < n; i++) add(pick(BMP.leaf), { vx: rnd(-0.025, 0.025), vh: rnd(-2.6, -1.4), g: 0.12, spin: rnd(-0.25, 0.25), life: Math.floor(rnd(34, 50)), fade: 14, z });
        } else if (q.type === "grass") {
            const n = 6 + Math.floor(Math.random() * 5);
            for (let i = 0; i < n; i++) add(pick(BMP.grass), { vx: rnd(-0.03, 0.03), vh: rnd(-2.2, -0.9), g: 0.16, spin: rnd(-0.35, 0.35), life: Math.floor(rnd(20, 32)), fade: 10, z });
        } else if (q.type === "deepmud") {
            add(BMP.splat, { vx: 0, vh: 0, g: 0, ground: true, life: 120, fade: 70, z: 0.9, a0: 240 });
            const n = 6 + Math.floor(Math.random() * 4);
            for (let i = 0; i < n; i++) add(pick(BMP.mud), { vx: rnd(-0.05, 0.05), vh: rnd(-3.2, -1.6), g: 0.22, life: Math.floor(rnd(20, 30)), fade: 6, z });
        } else if (q.type === "mud") {
            add(BMP.splat, { vx: 0, vh: 0, g: 0, ground: true, life: 90, fade: 50, z: 0.9, a0: 220 });
            const n = 3 + Math.floor(Math.random() * 3);
            for (let i = 0; i < n; i++) add(pick(BMP.mud), { vx: rnd(-0.035, 0.035), vh: rnd(-2.4, -1.2), g: 0.2, life: Math.floor(rnd(18, 26)), fade: 6, z });
        } else if (q.type === "splash" || q.type === "wade") {
            const n = 4 + Math.floor(Math.random() * 3);
            for (let i = 0; i < n; i++) add(pick(BMP.splash), { vx: rnd(-0.04, 0.04), vh: rnd(-2.8, -1.6), g: 0.22, life: Math.floor(rnd(16, 24)), fade: 6, z });
        } else if (q.type === "dust") {
            const n = 2 + Math.floor(Math.random() * 2);
            for (let i = 0; i < n; i++) add(pick(BMP.dust), { vx: rnd(-0.02, 0.02), vh: rnd(-0.8, -0.3), g: 0.01, life: Math.floor(rnd(24, 36)), fade: 18, z, a0: 180 });
        }
    };
    const _upd = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _upd.call(this);
        if (!this._lrStep) return;
        while (queue.length) this.lrStepBurst(queue.shift());
        this.lrWadeUpdate();
        for (let i = this._lrStep.length - 1; i >= 0; i--) {
            const s = this._lrStep[i];
            if (s.isDone()) { this._tilemap.removeChild(s); this._lrStep.splice(i, 1); }
        }
    };

    // ---- v1.5 เสียงเดินของอีเวนต์ ----
    const SE_RANGE = 8;
    const stepSeOf = ev => {
        const d = ev.event && ev.event();
        if (!d) return null;
        if (d._lrStepSe === undefined) {
            const m = /<Step SE:\s*([^,>]+)\s*(?:,\s*(\d+))?\s*(?:,\s*(\d+))?\s*>/i.exec(d.note || "");
            d._lrStepSe = m ? { name: m[1].trim(), volume: Number(m[2] || 30), pitch: Number(m[3] || 100) } : null;
        }
        return d._lrStepSe;
    };
    const _incSe = Game_Event.prototype.increaseSteps;
    Game_Event.prototype.increaseSteps = function() {
        _incSe.call(this);
        const se = stepSeOf(this);
        if (!se || this._erased || this.isTransparent() || !this.characterName()) return;
        const dist = Math.hypot(this._realX - $gamePlayer._realX, this._realY - $gamePlayer._realY);
        if (dist > SE_RANGE) return;
        const k = 1 - dist / SE_RANGE;
        const pan = Math.max(-60, Math.min(60, Math.round(($gameMap.deltaX(this.x, $gamePlayer.x)) * 10)));
        AudioManager.playSe({ name: se.name, volume: Math.round(se.volume * (0.35 + 0.65 * k)), pitch: se.pitch + Math.round(Math.random() * 12 - 6), pan });
    };
})();
