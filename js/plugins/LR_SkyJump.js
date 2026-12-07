//=============================================================================
// LR_SkyJump.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.0 ศัตรูกระโดดขึ้นฟ้าข้ามเทิร์น: ตีไม่โดนตอนลอย · จอกลมท้องฟ้าหมุน · สกิลที่กำหนดยิงให้ร่วง (ท่าเจ็บ ตกกระแทก จอสั่น แฟลช ดาเมจตก)
 * @author LR
 * @base VisuMZ_2_DragonbonesUnion
 * @orderAfter VisuMZ_2_DragonbonesUnion
 * @orderAfter LR_EnemyMotion
 *
 * @param X
 * @text ตำแหน่งจอกลม X (จุดกลาง)
 * @type number
 * @default 110
 *
 * @param Y
 * @text ตำแหน่งจอกลม Y (จุดกลาง)
 * @type number
 * @default 106
 *
 * @param Radius
 * @text รัศมีจอกลม
 * @type number
 * @default 84
 *
 * @param Label
 * @text ข้อความใต้จอ
 * @default ลอยอยู่บนฟ้า
 *
 * @param AimLabel
 * @text ข้อความตอนเล็งเป้า (เทิร์นที่ 2)
 * @default เล็งเป้า!
 *
 * @param DiveLabel
 * @text ข้อความตอนพุ่งลง
 * @default พุ่งลง!
 *
 * @param DiveDelay
 * @text หน่วงท่าพุ่งลงในฉาก (เฟรม) ให้เห็นในจอกลมก่อน
 * @type number
 * @default 26
 *
 * @param SkyImage
 * @text ภาพท้องฟ้า (img/system)
 * @default LR_SkySwirl
 *
 * @param FallState
 * @text สถานะหลังร่วง (0 = ไม่ใส่)
 * @type state
 * @default 13
 *
 * @param FallPercent
 * @text ดาเมจตก (% ของ HP สูงสุด) ถ้าสกิลไม่ระบุ
 * @type number
 * @default 12
 *
 * @help
 * ใช้กับศัตรู Dragonbones ที่ไฟล์มีท่า: jumpup · air · fall · airidle · airhurt
 * (ตอนนี้มีตัวเดียวคือ ผีทหารหอก GhostChan)
 *
 * Note ของ "สถานะ":   <LR Airborne>
 *     ศัตรูที่มีสถานะนี้ = ลอยอยู่บนฟ้า → การโจมตีทุกอย่างพลาด ยกเว้นสกิลที่มี <LR Skyfall>
 *     ตัวในฉากหายไป มีจอกลมมุมซ้ายบนแสดงตัวที่ลอยอยู่ วงแหวนรอบจอ = เวลาที่เหลือก่อนลง
 *
 * Note ของ "สกิล/ไอเทม":   <LR Skyfall>   หรือ   <LR Skyfall: 15>
 *     ตีโดนศัตรูที่ลอยอยู่ และทำให้ร่วง: โดนฟ้าผ่าในจอกลม → ท่าเจ็บ → ตกลงมากระแทกพื้น
 *     เสียสถานะลอยฟ้า + ติดสถานะ "หลังร่วง" + ดาเมจตก (ตัวเลข = % ของ HP สูงสุด)
 *     ตอนกระแทกพื้น ควันบังตัวแล้วกลับมายืนเป็นร่างเดิม · ระหว่างติดสถานะหลังร่วงเล่นท่า dazed (ยืนโงนเงน) ไม่เปลี่ยนเป็นร่างอ่อนแรง
 *
 * Note ของ "สถานะ":   <LR Sky Aim>     (เทิร์นที่ 2 ของท่า 3 เทิร์น) จอกลมขึ้นวงแดงเต้น + ประกายปลายหอก + ป้าย "เล็งเป้า!"
 *
 * วิธีตั้งให้ศัตรูกระโดดข้ามเทิร์น (2 สกิล · ถ้าจะให้เป็น 3 เทิร์น เพิ่มสกิลกลาง "เล็งเป้า" ที่ใส่สถานะ <LR Sky Aim>):
 *   สกิล ก (ทะยาน): ขอบเขต = ผู้ใช้ · Effect: Add State "ลอยฟ้า"
 *   สกิล ข (พุ่งลง): โจมตีศัตรู 1 ตัว (ปลั๊กอินถอดสถานะลอยฟ้าของผู้ใช้ให้เองเมื่อสกิลนี้ลงเป้า)
 *   Note ศัตรู:   <Skill Motion: ก, jumpup>   <Skill Motion: ข, skill>   (ปลั๊กอิน LR_EnemyMotion v1.1)
 *   การกระทำของศัตรู: สกิล ข เรตติ้งสูง เงื่อนไข "มีสถานะลอยฟ้า" · สกิล ก เรตติ้งปกติ
 * ระยะเวลาที่ลอย = เวลาที่เกจของศัตรูเต็มอีกรอบ
 */
(() => {
    "use strict";
    const pp = PluginManager.parameters("LR_SkyJump");
    const P = { x: Number(pp.X || 110), y: Number(pp.Y || 106), r: Number(pp.Radius || 84), label: String(pp.Label || "ลอยอยู่บนฟ้า"), sky: String(pp.SkyImage || "LR_SkySwirl"),
                fallState: Number(pp.FallState === undefined ? 13 : pp.FallState), fallPct: Number(pp.FallPercent || 12), aimLabel: String(pp.AimLabel || "เล็งเป้า!"), diveLabel: String(pp.DiveLabel || "พุ่งลง!"), diveDelay: Number(pp.DiveDelay || 26) };
    const ACTS = ["attack", "thrust", "swing", "missile", "skill", "spell", "item"];
    const GOLD = 0xdeb054, GOLD2 = 0x966c2c, DARK = 0x1a1014, RED = 0x961c22;

    // ---------- ข้อมูล ----------
    const airCache = {};
    const isAirState = id => { if (airCache[id] === undefined) airCache[id] = !!($dataStates[id] && /<LR Airborne>/i.test($dataStates[id].note || "")); return airCache[id]; };
    Game_BattlerBase.prototype.lrAirborne = function() { return (this._states || []).some(isAirState); };
    const aimCache = {};
    const isAimState = id => { if (aimCache[id] === undefined) aimCache[id] = !!($dataStates[id] && /<LR Sky Aim>/i.test($dataStates[id].note || "")); return aimCache[id]; };
    Game_BattlerBase.prototype.lrSkyAiming = function() { return (this._states || []).some(isAimState); };
    const clearSky = b => b.states().filter(s => isAirState(s.id) || isAimState(s.id)).forEach(s => b.removeState(s.id));
    const skyfall = item => { if (!item) return null; const m = /<LR Skyfall(?:\s*:\s*(\d+))?\s*>/i.exec(item.note || ""); return m ? Number(m[1] || P.fallPct) : null; };

    const _apply = Game_Action.prototype.apply;
    Game_Action.prototype.apply = function(target) {
        if (target && target.lrAirborne && target.lrAirborne() && this.subject() !== target) {
            const pct = skyfall(this.item());
            if (pct === null) {                                                     // ตีไม่ถึง
                const r = target.result(); r.clear(); r.used = true; r.missed = true; r.physical = this.isPhysical();
                return;
            }
            _apply.call(this, target);
            if (target.isAlive()) {                                                 // ยิงร่วง
                clearSky(target);
                target._lrSkyFall = { pct: pct, t: 0 };
                if (P.fallState > 0) target.addState(P.fallState);
            }
            return;
        }
        const sub = this.subject();
        _apply.call(this, target);
        if (sub && sub !== target && sub.lrAirborne && sub.lrAirborne()) clearSky(sub);   // ผู้ที่ลอยอยู่ลงมือใส่คนอื่น = ลงถึงพื้นแล้ว
    };

    // ---------- จอกลม ----------
    const play = (name, o) => { try { AudioManager.playSe({ name: name, volume: (o && o.v) || 90, pitch: (o && o.p) || 100, pan: 0 }); } catch (e) { /* ไม่มีไฟล์เสียงก็ข้าม */ } };
    class SkyInset extends PIXI.Container {
        constructor(dbName) {
            super(); const R = P.r; this._R = R; this._t = 0; this._mode = "idle"; this._k = 0; this._target = 1; this.gauge = 1; this._closing = false;
            const back = new PIXI.Graphics(); back.beginFill(DARK, 0.96).lineStyle(3, GOLD, 1).drawCircle(0, 0, R + 20).endFill(); back.lineStyle(1, GOLD2, 1).drawCircle(0, 0, R + 6); this.addChild(back);
            const ticks = this._ticks = new PIXI.Graphics(); ticks.beginFill(GOLD, 1);
            for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, r0 = R + 8, r1 = R + 17; ticks.drawPolygon([r0 * Math.cos(a - 0.05), r0 * Math.sin(a - 0.05), r0 * Math.cos(a + 0.05), r0 * Math.sin(a + 0.05), r1 * Math.cos(a), r1 * Math.sin(a)]); }
            ticks.endFill(); this.addChild(ticks);
            const inner = this._inner = new PIXI.Container(); this.addChild(inner);
            const sky = this._sky = new Sprite(ImageManager.loadSystem(P.sky)); sky.anchor.set(0.5); sky.scale.set((R * 2 + 40) / 512 * 1.42); inner.addChild(sky);
            const base = new PIXI.Graphics(); base.beginFill(0x3a2450, 1).drawCircle(0, 0, R).endFill(); inner.addChildAt(base, 0);          // สีรองพื้นระหว่างภาพโหลด
            this._wind = new PIXI.Graphics(); inner.addChild(this._wind);
            this._holder = new PIXI.Container(); inner.addChild(this._holder);
            this._bolt = new PIXI.Graphics(); inner.addChild(this._bolt);
            this._flash = new PIXI.Graphics(); this._flash.beginFill(0xffffff, 1).drawCircle(0, 0, R).endFill(); this._flash.alpha = 0; inner.addChild(this._flash);
            const mask = new PIXI.Graphics(); mask.beginFill(0xffffff, 1).drawCircle(0, 0, R).endFill(); this.addChild(mask); inner.mask = mask;
            const ring = new PIXI.Graphics(); ring.lineStyle(2, GOLD, 1).drawCircle(0, 0, R); this.addChild(ring);
            this._gaugeG = new PIXI.Graphics(); this.addChild(this._gaugeG);
            const studs = new PIXI.Graphics();
            for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, x = (R + 20) * Math.cos(a), y = (R + 20) * Math.sin(a); studs.lineStyle(1, DARK, 1).beginFill(GOLD, 1).drawCircle(x, y, 7).endFill(); studs.lineStyle(0).beginFill(0xc8282e, 1).drawCircle(x, y, 3).endFill(); }
            this.addChild(studs);
            const plate = new PIXI.Graphics(); plate.lineStyle(2, GOLD, 1).beginFill(RED, 1).drawPolygon([-78, R + 10, 84, R + 10, 72, R + 38, -90, R + 38]).endFill(); this.addChild(plate);
            const bmp = this._bmp = new Bitmap(176, 30); bmp.fontFace = $gameSystem.mainFontFace(); bmp.fontSize = 17; bmp.outlineColor = "rgba(30,12,10,0.9)"; bmp.outlineWidth = 4;
            const txt = this._txt = new Sprite(bmp); txt.anchor.set(0.5); txt.x = -3; txt.y = R + 24; this.addChild(txt); this.setLabel(P.label, "#ffe8b4");
            this._pulse = new PIXI.Graphics(); this.addChild(this._pulse); this._glint = new PIXI.Graphics(); inner.addChild(this._glint);
            try {                                                                   // ตัวที่ลอยอยู่ในจอ = โครง Dragonbones อีกตัวจากข้อมูลเดียวกัน
                const arm = dragonBones.PixiFactory.factory.buildArmatureDisplay(dbName, dbName);
                if (arm) { const s = (R * 1.62) / 986; arm.scale.set(s); arm.x = 54.6 * s; arm.y = 492.6 * s + 4; arm.animation.play("airidle", 0); this._arm = arm; this._armS = s; this._holder.addChild(arm); }
            } catch (e) { console.warn("LR_SkyJump: สร้างตัวในจอกลมไม่ได้", e); }
            this.scale.set(0);
        }
        setLabel(text, color) { const b = this._bmp; b.clear(); b.textColor = color; b.drawText(text, 0, 0, 176, 30, "center"); }
        aim() { if (this._mode !== "idle") return; this._mode = "aim"; this._t = 0; this.setLabel(P.aimLabel, "#ffb0a0"); }                 // เทิร์นที่ 2: เล็งเป้า
        dive() { this._mode = "dive"; this._t = 0; this.setLabel(P.diveLabel, "#fff2a0"); if (this._arm) { this._arm.tint = 0xffffff; try { this._arm.animation.play("airdive", 1); } catch (e) { /* */ } } }
        hurt() { this._mode = "hurt"; this._t = 0; if (this._arm) { const s = this._armS; this._arm.animation.play("airhurt", 0); this._arm.x = -10.1 * s; this._arm.y = 280 * s; } }
        drop() { this._mode = "drop"; this._t = 0; this._vy = 0; }
        close(instant) { this._target = 0; this._closing = true; if (instant) this._k = 0; }
        update() {
            this._t++; const R = this._R;
            this._k += (this._target - this._k) * 0.25; if (Math.abs(this._target - this._k) < 0.01) this._k = this._target;
            const sh = this._mode === "hurt" && this._t < 14 ? 5 : 0; this.pivot.set(sh ? (Math.random() - 0.5) * sh * 2 : 0, sh ? (Math.random() - 0.5) * sh * 2 : 0);
            this.scale.set(this._k * (2 - this._k) * (this._target ? 1 + 0.12 * (1 - this._k) : 1));
            this._sky.rotation += 0.006; this._ticks.rotation += 0.004;
            const w = this._wind; w.clear(); w.lineStyle(1, 0xfff0ff, 0.75);
            for (let q = 0; q < 7; q++) { const ly = ((q * 53 + Graphics.frameCount * 5) % (R * 2 + 60)) - R - 30, lx = -R + 24 + q * (R * 2 / 7); w.moveTo(lx, ly).lineTo(lx - 5, ly + 30); }
            const g = this._gaugeG; g.clear(); const v = Math.max(0, Math.min(1, this.gauge));
            if (v > 0.002 && (this._mode === "idle" || this._mode === "aim")) { g.lineStyle(4, 0xffd66e, 1); g.arc(0, 0, R + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); }
            const b = this._bolt; b.clear();
            const pu = this._pulse, gl = this._glint; pu.clear(); gl.clear();
            if (this._mode === "aim") {                                             // วงแดงเต้น + ประกายที่ปลายหอก + ตัวกะพริบแดง
                const q = (this._t % 40) / 40; pu.lineStyle(3, 0xff5040, 0.9 * (1 - q)).drawCircle(0, 0, R - 6 - q * (R - 20));
                const s2 = 6 + 5 * Math.sin(this._t * 0.35), gx = 22, gy = -R * 0.72; gl.lineStyle(2, 0xffffff, 0.95).moveTo(gx - s2 * 2, gy).lineTo(gx + s2 * 2, gy).moveTo(gx, gy - s2 * 2).lineTo(gx, gy + s2 * 2); gl.lineStyle(0).beginFill(0xfff0c0, 0.9).drawCircle(gx, gy, s2 * 0.5).endFill();
                if (this._arm) this._arm.tint = (this._t % 24) < 5 ? 0xffb0a0 : 0xffffff;
            } else if (this._mode === "dive") {                                     // ง้าง 8 เฟรม (แฟลช + เส้นลมเร็ว) แล้วพุ่งทะลุกรอบลงล่างซ้าย
                this._flash.alpha = this._t < 4 ? 0.55 - this._t * 0.12 : (this._t >= 20 && this._t < 23 ? 0.6 : Math.max(0, this._flash.alpha - 0.2));
                w.lineStyle(2, 0xffffff, 0.9); for (let q2 = 0; q2 < 10; q2++) { const o = ((q2 * 47 + this._t * 23) % (R * 3)) - R * 1.5; w.moveTo(R + o * 0.4, -R + o).lineTo(R + o * 0.4 - 46, -R + o + 62); }
                this._sky.rotation += 0.03;
            }
            if (this._mode === "hurt") {
                if (this._t < 16) for (let k = 0; k < 2; k++) {                     // สายฟ้า 2 เส้น เปลี่ยนรูปทุก 2 เฟรม
                    let x = (k ? -60 : 46) + (Math.random() - 0.5) * 20, y = -R; const tx = k ? -8 : 4, ty = -10; b.lineStyle(6, 0x78beff, 0.7).moveTo(x, y); const pts = [[x, y]];
                    for (let i = 1; i <= 8; i++) { const t = i / 8; pts.push([x + (tx - x) * t + (Math.random() - 0.5) * 26, y + (ty - y) * t]); }
                    pts.forEach(p => b.lineTo(p[0], p[1])); b.lineStyle(2, 0xffffee, 1).moveTo(pts[0][0], pts[0][1]); pts.forEach(p => b.lineTo(p[0], p[1]));
                }
                this._flash.alpha = this._t < 3 ? 0.7 : Math.max(0, this._flash.alpha - 0.12);
                if (this._arm) this._arm.tint = (this._t >> 1) % 2 === 0 ? 0xa8f0ff : 0xffffff;
            } else if (this._mode === "drop") {
                this._flash.alpha = 0; this._vy += 1.5; this._holder.y += this._vy; this._holder.rotation -= 0.07; if (this._arm) this._arm.tint = 0xffffff;
            }
            if (this._closing && this._k <= 0.01) { if (this.parent) this.parent.removeChild(this); if (this._arm) { try { this._arm.dispose(true); } catch (e) { /* */ } this._arm = null; } this._dead = true; }
        }
    }
    // ---------- เอฟเฟกต์ตอนกระแทกพื้น: วงคลื่นกระแทก + เส้นแรง + เศษหินกระเด็น (ควันบังตัวอยู่ในท่า fall ของ Dragonbones) ----------
    class ImpactFx extends PIXI.Container {
        constructor() {
            super(); this._t = 0; this._g = new PIXI.Graphics(); this.addChild(this._g); this._bits = [];
            for (let i = 0; i < 22; i++) this._bits.push({ x: (Math.random() - 0.5) * 60, y: -6, vx: (Math.random() - 0.5) * 17, vy: -5 - Math.random() * 12, s: 2 + Math.random() * 4, c: i % 3 ? 0x8a7866 : 0x4e4038, r: Math.random() * 3 });
        }
        update() {
            const t = ++this._t, g = this._g; g.clear();
            if (t <= 5) { g.lineStyle(3, 0xffffff, 0.9 - t * 0.15); for (let i = 0; i < 18; i++) { const a = Math.PI + i * Math.PI / 17; g.moveTo(70 * Math.cos(a), 30 * Math.sin(a)).lineTo((230 + t * 26) * Math.cos(a), (150 + t * 16) * Math.sin(a)); } }
            for (let k = 0; k < 2; k++) { const r = 50 + (t - k * 5) * 15; if (t > k * 5 && t < 30 + k * 5) g.lineStyle(k ? 2 : 4, 0xf2e6d0, Math.max(0, 0.9 - (t - k * 5) / 30)).drawEllipse(0, 2, r, r * 0.2); }
            this._bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.vy += 0.9; if (b.y < 14 && t < 50) g.lineStyle(0).beginFill(b.c, Math.max(0, 1 - t / 50)).drawRect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s).endFill(); });
            if (t > 55) { if (this.parent) this.parent.removeChild(this); this._dead = true; }
        }
    }
    const openInset = spr => {
        if (spr._lrInset && !spr._lrInset._dead && !spr._lrInset._closing) return spr._lrInset;
        const b = spr._battler, name = b.dragonbonesData ? (b.dragonbonesData().battler || "") : ""; if (!name || !spr.parent) return null;
        const ins = new SkyInset(name), par = spr.parent; let idx = par.children.length;
        par.children.forEach((c, i) => { if (c instanceof Sprite_Enemy && i < idx) idx = i; });                           // วางไว้ "ข้างหลัง" ศัตรูทุกตัว
        par.addChildAt(ins, Math.max(0, idx)); ins.x = P.x - par.x; ins.y = P.y - par.y; spr._lrInset = ins; return ins;
    };

    // ---------- ภาพศัตรู ----------
    const anim = spr => { const d = spr._dragonbones; return d && d.animation ? d.animation : null; };
    const hasSky = a => !!a && (a.animationNames || []).includes("air");
    const OWN = ["air", "dazed", "jumpup", "fall"];
    const restore = spr => {                                                        // คืนท่าให้เกมเลือกตามปกติ ; ถ้าเกมไม่เปลี่ยน (คิดว่ายังเล่นท่ายืนอยู่) ก็เลือกให้เอง
        const a = anim(spr), b = spr._battler; if (!a || !b) return;
        if (spr.refreshMotionDragonbones) spr.refreshMotionDragonbones();
        const st0 = a.lastAnimationState;
        if (OWN.includes(a.lastAnimationName) || (st0 && st0.isCompleted)) { const m = b.stateMotionIndex(); a.play(m === 2 ? "sleep" : m === 1 ? "abnormal" : b.isDying() ? "dying" : "idle", 0); }
    };
    const _pdm = Sprite_Enemy.prototype.playDragonbonesMotion;
    Sprite_Enemy.prototype.playDragonbonesMotion = function(motion) {
        const b = this._battler, a = anim(this), key = String(motion).toLowerCase();
        if (b && b.isEnemy && b.isEnemy() && hasSky(a)) {
            if (key === "dead") { b._lrSkyFall = null; this._lrSkyUp = false; this._lrSkyDown = 0; if (this._lrInset) this._lrInset.close(true); return _pdm.call(this, motion); }
            if (b._lrSkyFall || this._lrSkyDown || this._lrDivePend || this._lrDiveHold) return;   // กำลังร่วง / ยืนเสียหลัก / กำลังพุ่งลง: ลำดับภาพเป็นของปลั๊กอินนี้
            const act = BattleManager._subject === b ? BattleManager._action : null;
            if (b.lrAirborne() && this._lrSkyUp && act && act.isForUser && act.isForUser()) return;   // สกิลใส่ตัวเองตอนลอย (เล็งเป้า) ไม่ใช่การพุ่งลง
            if (b.lrAirborne() && !this._lrSkyLanding) {
                if (!ACTS.includes(key)) return;                                    // ลอยอยู่ (หรือกำลังทะยานขึ้น): ไม่เล่นท่ายืน/โดนตี/หลบ
                if (this._lrSkyUp) {                                                // ถึงตาพุ่งลง: จอกลมโชว์ท่าเหินลงก่อน แล้วค่อยเล่นท่าในฉาก
                    this._lrSkyLanding = true; play("Wind7", { v: 90, p: 140 });
                    const ins0 = this._lrInset && !this._lrInset._dead ? this._lrInset : null;
                    if (ins0 && P.diveDelay > 0) { ins0.dive(); this._lrDivePend = { motion: motion, t: P.diveDelay }; return; }
                    this._lrDiveT = 1; if (ins0) ins0.close();
                }
            }
        }
        this._lrSkyAllow = true;
        try { return _pdm.call(this, motion); } finally { this._lrSkyAllow = false; }
    };
    // VisuMZ สั่งท่า "attack" ตรง ๆ ตอนเริ่มแอ็กชัน (ไม่ผ่าน playDragonbonesMotion) → ตอนลอยอยู่ต้องกันไว้ ไม่งั้นตัวจะโผล่มาแทงที่พื้น
    if (Sprite_Enemy.prototype.playDragonbonesAnimation) {
        const _pda = Sprite_Enemy.prototype.playDragonbonesAnimation;
        Sprite_Enemy.prototype.playDragonbonesAnimation = function(name) {
            const b = this._battler, a = anim(this), key = String(name).toLowerCase();
            if (b && b.isEnemy && b.isEnemy() && hasSky(a) && !this._lrSkyAllow && key !== "dead") {
                if (b._lrSkyFall || this._lrSkyDown || this._lrDivePend || this._lrDiveHold || b.lrAirborne()) return;
                const act = BattleManager._subject === b ? BattleManager._action : null, it = act && act.isSkill() ? act.item() : null;   // สกิลที่ตั้ง <Skill Motion: id, jumpup> ไว้: ไม่ให้ท่าอื่นแทรก
                if (it && key !== "jumpup" && new RegExp("<Skill Motion:\\s*" + it.id + "\\s*,\\s*jumpup\\s*>", "i").test(b.enemy().note || "")) return;
            }
            return _pda.apply(this, arguments);
        };
    }
    if (Sprite_Enemy.prototype.playDragonbonesIdleAnimation) {
        const _idle = Sprite_Enemy.prototype.playDragonbonesIdleAnimation;
        Sprite_Enemy.prototype.playDragonbonesIdleAnimation = function() {
            const b = this._battler;
            if (b && hasSky(anim(this)) && (b._lrSkyFall || this._lrSkyDown || this._lrDivePend || this._lrDiveHold || (b.lrAirborne && b.lrAirborne() && !this._lrSkyLanding))) return;
            return _idle.apply(this, arguments);
        };
    }
    const _upd = Sprite_Enemy.prototype.update;
    Sprite_Enemy.prototype.update = function() {
        _upd.apply(this, arguments);
        const b = this._battler, a = anim(this); if (!b || !hasSky(a)) return;
        const ins = this._lrInset && !this._lrInset._dead ? this._lrInset : null; if (ins) ins.update();
        if (this._lrImpact) { if (this._lrImpact._dead) this._lrImpact = null; else this._lrImpact.update(); }
        if (this._lrDivePend) {                                                     // รอให้จอกลมโชว์ท่าเหินลงจบ
            const dp = this._lrDivePend;
            if (--dp.t <= 0) { this._lrDivePend = null; if (ins) ins.close(); this._lrDiveT = 1; this._lrStreak = 1; this._lrDiveHold = 1; $gameScreen.startFlash([255, 255, 255, 120], 6); a.play("skill", 1); }
        }
        if (this._lrDiveHold) {                                                     // ท่าพุ่งลงต้องเล่นจนจบ แม้แอ็กชันของเกมจบไปก่อน
            const c0 = a.lastAnimationState;
            if (++this._lrDiveHold > 90 || !(c0 && c0.name === "skill") || c0.isCompleted) { this._lrDiveHold = 0; this._lrSkyUp = false; this._lrSkyLanding = false; restore(this); }
        }
        if (this._lrStreak) {                                                       // เส้นความเร็วตามแนวพุ่ง (ขวาบน → จุดยืน) 14 เฟรม
            if (!this._lrStreakG) { this._lrStreakG = new PIXI.Graphics(); if (this.parent) this.parent.addChild(this._lrStreakG); }
            const g2 = this._lrStreakG, k2 = this._lrStreak++; g2.clear(); g2.x = this.x; g2.y = this.y;
            if (k2 <= 14) for (let i = 0; i < 9; i++) { const o = (i - 4) * 26, a2 = Math.max(0, 0.85 - k2 * 0.06); g2.lineStyle(i % 3 ? 2 : 4, 0xfff4ff, a2).moveTo(150 + o - k2 * 8, -520 + Math.abs(o) * 0.6 + k2 * 30).lineTo(40 + o * 0.5 - k2 * 3, -150 + k2 * 10); }
            else { if (g2.parent) g2.parent.removeChild(g2); this._lrStreakG = null; this._lrStreak = 0; }
        }
        if (this._lrDiveT) {                                                        // พุ่งลงสำเร็จ: แรงกระแทกตอนถึงพื้น (เฟรม 6 ของท่า skill = 15 เฟรมเกม)
            if (++this._lrDiveT === 16) { $gameScreen.startShake(9, 9, 30); $gameScreen.startFlash([255, 255, 255, 190], 8); play("Earth5", { v: 100, p: 95 }); if (this.parent) { const fx = this._lrImpact = new ImpactFx(); fx.x = this.x - 6; fx.y = this.y; this.parent.addChild(fx); } }
            if (this._lrDiveT > 60) this._lrDiveT = 0;
        }
        const f = b._lrSkyFall;
        if (f) return this.lrSkyFallStep(f, a);
        if (this._lrSkyDown) {                                                      // ยืนเสียหลักอยู่: รอสถานะหลังร่วงหาย แล้วคืนให้เกมเลือกท่าตามปกติ
            const stunned = P.fallState > 0 && b.isStateAffected(P.fallState) && b.isAlive();
            if (!stunned) { this._lrSkyDown = 0; restore(this); }
            return;
        }
        if (b.lrAirborne()) {
            const cur = a.lastAnimationState;
            if (!this._lrSkyUp) { this._lrSkyUp = true; this._lrSkyLanding = false; this._lrSkyT = 0; if (!(cur && cur.name === "jumpup")) a.play("jumpup", 1); play("Wind7", { v: 80, p: 120 }); }
            if (this._lrSkyLanding) return;
            this._lrSkyT++;
            const c2 = a.lastAnimationState; if (c2 && c2.name === "jumpup" && c2.isCompleted) a.play("air", 0);
            if (this._lrSkyT === 44) openInset(this);
            if (ins) { ins.gauge = 1 - (b.tpbChargeTime ? b.tpbChargeTime() : 0); if (b.lrSkyAiming() && ins._mode === "idle") { ins.aim(); play("Thunder1", { v: 60, p: 150 }); } }
        } else if (this._lrSkyUp && !this._lrDivePend && !this._lrDiveHold) {
            this._lrSkyUp = false; this._lrSkyLanding = false; if (ins) ins.close();
            const c3 = a.lastAnimationState; if (c3 && (c3.name === "air" || c3.name === "jumpup")) restore(this);   // สถานะหายเอง (ไม่ได้พุ่งลง)
        }
    };
    Sprite_Enemy.prototype.lrSkyFallStep = function(f, a) {
        const b = this._battler; f.t++;
        if (f.t === 1) { const ins = openInset(this); if (ins) { ins._k = Math.max(ins._k, 0.9); ins.hurt(); } $gameScreen.startFlash([255, 255, 255, 170], 10); play("Thunder9", { v: 95 }); a.play("air", 0); }
        if (f.t === 30 && this._lrInset) this._lrInset.drop();
        if (f.t === 44) { if (this._lrInset) this._lrInset.close(); a.play("fall", 1); play("Wind7", { v: 90, p: 70 }); }
        if (f.t === 64) {                                                           // กระแทกพื้น (เฟรม 8 ของท่า fall)
            $gameScreen.startShake(9, 9, 36); $gameScreen.startFlash([255, 255, 255, 210], 8); play("Earth5", { v: 100, p: 80 });
            if (this.parent) { const fx = this._lrImpact = new ImpactFx(); fx.x = this.x; fx.y = this.y; this.parent.addChild(fx); }
            const dmg = Math.max(1, Math.floor(b.mhp * f.pct / 100)); b.gainHp(-dmg); b.startDamagePopup();
            if (b.isDead()) { b._lrSkyFall = null; this._lrSkyUp = false; b.performCollapse(); return; }
        }
        const cur = a.lastAnimationState;
        if (f.t > 64 && ((cur && cur.name === "fall" && cur.isCompleted) || f.t > 200)) {
            b._lrSkyFall = null; this._lrSkyUp = false; this._lrSkyLanding = false;
            if ((a.animationNames || []).includes("dazed")) { this._lrSkyDown = 1; a.play("dazed", 0); }           // ยืนเสียหลัก (ร่างเดิม) จนสถานะหาย
            else restore(this);
        }
    };
})();
