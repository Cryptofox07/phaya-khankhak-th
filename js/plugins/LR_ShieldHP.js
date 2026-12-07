//=============================================================================
// LR_ShieldHP.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0] โล่มีเลือด: สถานะ <LR Shield: n> รับดาเมจ HP แทนจนหมดแล้วแตก + วงโล่/เกจ + เอฟเฟกต์โดน/แตก
 * @author LightRukGame
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter LR_ChibiStrike
 *
 * @param HitAnim
 * @text แอนิเมชันตอนโล่รับดาเมจ
 * @type animation
 * @default 583
 *
 * @param BreakAnim
 * @text แอนิเมชันตอนโล่แตก
 * @type animation
 * @default 581
 *
 * @param Color
 * @text สีวงโล่
 * @default #6ff0ff
 *
 * @param ShowRing
 * @text แสดงวงโล่ + เกจ + ตัวเลข
 * @type boolean
 * @default true
 *
 * @help
 * ใส่ Note ที่ "สถานะ":
 *   <LR Shield: 100>              เลือดโล่ (ใส่สูตรได้ b = ตัวที่ได้โล่ เช่น <LR Shield: 50 + b.mhp * 0.2>)
 *   <LR Shield Hit Anim: 583>     แอนิเมชันตอนโล่รับดาเมจ (0 = ไม่เล่น) ไม่ใส่ = ค่าพารามิเตอร์
 *   <LR Shield Break Anim: 581>   แอนิเมชันตอนโล่แตก
 *   <LR Shield Color: #6ff0ff>    สีวงโล่ของสถานะนี้
 *
 * - ดาเมจ HP จะหักจากเลือดโล่ก่อน ส่วนที่เกินค่อยเข้า HP
 * - เลือดโล่หมด = โล่แตก: ลบสถานะ + เล่นแอนิเมชันแตก
 * - ได้สถานะซ้ำตอนโล่ยังอยู่ = เติมเลือดโล่เต็ม (ไม่ซ้อน)
 * - ศัตรูที่มีโล่: วงโล่เรือง ๆ รอบตัว + เกจโค้งตามเลือดโล่ + ตัวเลขใต้วง ; โดนตีมีเลขสีฟ้า "-xx" ลอยขึ้น
 *
 * v1.0 (31 ต.ค. 2026) สำหรับสกิล 302 กำแพงดินปลวก ของไข่ปลวก (Enemies 42)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_ShieldHP");
    const HIT_ANIM = P.HitAnim === undefined ? 583 : Number(P.HitAnim) || 0;
    const BREAK_ANIM = P.BreakAnim === undefined ? 581 : Number(P.BreakAnim) || 0;
    const COLOR = String(P.Color || "#6ff0ff");
    const SHOW_RING = String(P.ShowRing) !== "false";

    const FN = {};
    const noteOf = st => (st && st.note) || "";
    const shieldExpr = st => { const m = /<LR Shield:\s*([^>]+)>/i.exec(noteOf(st)); return m ? m[1].trim() : null; };
    const shieldMax = (st, b) => {
        const ex = shieldExpr(st); if (!ex) return 0;
        try { if (!FN[ex]) FN[ex] = new Function("a", "b", "v", "return (" + ex + ");"); return Math.max(0, Math.round(Number(FN[ex](b, b, $gameVariables._data)) || 0)); }
        catch (e) { console.warn("LR_ShieldHP: สูตรโล่ผิด", ex, e); return 0; }
    };
    const animOf = (st, tag, def) => { const m = new RegExp("<LR Shield " + tag + " Anim:\\s*(\\d+)\\s*>", "i").exec(noteOf(st)); return m ? Number(m[1]) : def; };
    const colorOf = st => { const m = /<LR Shield Color:\s*(#[0-9a-f]{6})\s*>/i.exec(noteOf(st)); return m ? m[1] : COLOR; };
    const hex = c => parseInt(String(c).replace("#", ""), 16);
    const playAnim = (battler, id) => {
        if (!id || !$dataAnimations[id] || !$gameParty.inBattle()) return;
        const own = Game_Temp._lrCSOwn; Game_Temp._lrCSOwn = true;   // ไม่ให้ LR_ChibiStrike ปิดเสียง/ภาพระหว่างท่า
        try { $gameTemp.requestAnimation([battler], id); } finally { Game_Temp._lrCSOwn = own; }
    };

    // ---- ข้อมูลโล่บนตัวละคร ----
    Game_BattlerBase.prototype.lrShields = function() { return this._lrShield || (this._lrShield = {}); };
    Game_BattlerBase.prototype.lrShieldHp = function() { let s = 0; const o = this.lrShields(); for (const k in o) s += o[k].hp; return s; };
    Game_BattlerBase.prototype.lrShieldMax = function() { let s = 0; const o = this.lrShields(); for (const k in o) s += o[k].max; return s; };
    Game_BattlerBase.prototype.lrShieldColor = function() { for (const k in this.lrShields()) return colorOf($dataStates[k]); return COLOR; };

    const _addState = Game_Battler.prototype.addState;
    Game_Battler.prototype.addState = function(stateId) {
        _addState.call(this, stateId);
        const st = $dataStates[stateId];
        if (st && this.isStateAffected(stateId) && shieldExpr(st)) {
            const mx = shieldMax(st, this);
            if (mx > 0) this.lrShields()[stateId] = { hp: mx, max: mx };
        }
    };
    const _erase = Game_BattlerBase.prototype.eraseState;
    Game_BattlerBase.prototype.eraseState = function(stateId) {
        _erase.call(this, stateId);
        if (this._lrShield) delete this._lrShield[stateId];
    };
    const _clear = Game_BattlerBase.prototype.clearStates;
    Game_BattlerBase.prototype.clearStates = function() {
        _clear.call(this);
        this._lrShield = {};
    };

    // ---- รับดาเมจแทน ----
    const _exec = Game_Action.prototype.executeHpDamage;
    Game_Action.prototype.executeHpDamage = function(target, value) {
        if (value > 0 && target && target._lrShield) {
            const o = target._lrShield, broke = [];
            let rest = value, took = 0;
            for (const k of Object.keys(o)) {
                const id = Number(k), s = o[k];
                if (!target.isStateAffected(id)) { delete o[k]; continue; }
                const ab = Math.min(rest, s.hp); s.hp -= ab; rest -= ab; took += ab;
                if (s.hp <= 0) broke.push(id);
                if (rest <= 0) break;
            }
            if (took > 0) {
                (target._lrShieldPops = target._lrShieldPops || []).push(took);
                if (broke.length) {
                    const st = $dataStates[broke[0]];
                    for (const id of broke) target.removeState(id);
                    playAnim(target, animOf(st, "Break", BREAK_ANIM));
                    target._lrShieldBroke = 1;
                } else {
                    const id = Number(Object.keys(o)[0]);
                    playAnim(target, animOf($dataStates[id], "Hit", HIT_ANIM));
                }
                value = rest;
            }
        }
        return _exec.call(this, target, value);
    };

    // ---- วงโล่ + เกจ + ตัวเลข (ศัตรู) ----
    const centerOf = sp => {
        const h = sp.height || (sp.bitmap && sp.bitmap.height) || 96, w = sp.width || (sp.bitmap && sp.bitmap.width) || 96;
        sp.updateTransform();
        const p = sp.worldTransform.apply(new Point(0, -h / 2));
        return { x: p.x, y: p.y, r: Math.max(42, Math.min(150, Math.max(w, h) * 0.55 * Math.abs(sp.worldTransform.a || 1))) };
    };
    class Sprite_LRShieldRing extends PIXI.Container {
        constructor() {
            super();
            this._g = new PIXI.Graphics(); this._g.blendMode = PIXI.BLEND_MODES.ADD; this.addChild(this._g);
            this._txt = new Sprite(new Bitmap(120, 30)); this._txt.anchor.set(0.5, 0); this.addChild(this._txt);
            this._t = Math.random() * 100; this._shown = -1; this._vis = 0; this._r = 60;
        }
        sync(battler, c) {
            const hp = battler.lrShieldHp(), mx = Math.max(1, battler.lrShieldMax()), on = hp > 0 && battler.isAlive();
            this._t++; this._vis += ((on ? 1 : 0) - this._vis) * 0.15;
            this.visible = this._vis > 0.02;
            if (!this.visible) return;
            this.x = c.x; this.y = c.y; this._r += (c.r - this._r) * 0.2;
            const r = this._r, col = hex(battler.lrShieldColor()), pulse = 0.5 + 0.5 * Math.sin(this._t * 0.07), g = this._g;
            g.clear();
            g.beginFill(col, (0.05 + 0.04 * pulse) * this._vis).drawCircle(0, 0, r).endFill();
            g.lineStyle(6, col, (0.10 + 0.08 * pulse) * this._vis).drawCircle(0, 0, r + 2);
            g.lineStyle(2, col, (0.35 + 0.25 * pulse) * this._vis).drawCircle(0, 0, r);
            for (let i = 0; i < 6; i++) {   // หกเหลี่ยมเล็กหมุนรอบวง
                const a = this._t * 0.015 + i * Math.PI / 3, hx = Math.cos(a) * r, hy = Math.sin(a) * r * 0.92;
                g.lineStyle(1.5, col, 0.55 * this._vis);
                for (let k = 0; k <= 6; k++) { const q = k * Math.PI / 3, px = hx + Math.cos(q) * 6, py = hy + Math.sin(q) * 6; if (k === 0) g.moveTo(px, py); else g.lineTo(px, py); }
            }
            const k = Math.max(0, Math.min(1, hp / mx)), a0 = -Math.PI / 2;   // เกจโค้ง: เริ่มบนสุดตามเข็ม
            g.lineStyle(5, 0x0a2a33, 0.55 * this._vis).arc(0, 0, r + 9, 0, Math.PI * 2);
            if (k > 0) { g.lineStyle(5, col, 0.95 * this._vis); g.moveTo(Math.cos(a0) * (r + 9), Math.sin(a0) * (r + 9)); g.arc(0, 0, r + 9, a0, a0 + Math.PI * 2 * k); }
            if (this._shown !== hp) {
                this._shown = hp; const b = this._txt.bitmap; b.clear();
                b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 20; b.textColor = battler.lrShieldColor(); b.outlineColor = "rgba(0,20,30,0.95)"; b.outlineWidth = 5;
                b.drawText("โล่ " + hp, 0, 0, 120, 30, "center");
            }
            this._txt.y = r + 14; this._txt.opacity = 255 * this._vis;
        }
    }
    class Sprite_LRShieldPop extends Sprite {
        constructor(n, col, x, y) {
            super(new Bitmap(140, 40)); this.anchor.set(0.5, 0.5); this.x = x; this.y = y; this._t = 0;
            const b = this.bitmap; b.fontFace = $gameSystem.numberFontFace ? $gameSystem.numberFontFace() : $gameSystem.mainFontFace();
            b.fontSize = 30; b.textColor = col; b.outlineColor = "rgba(0,25,40,0.95)"; b.outlineWidth = 6; b.drawText("-" + n, 0, 0, 140, 40, "center");
        }
        update() { super.update(); this._t++; this.y -= this._t < 12 ? 2.2 : 0.5; this.scale.set(this._t < 6 ? 0.6 + this._t * 0.1 : 1.2 - Math.min(0.2, (this._t - 6) * 0.02)); this.opacity = this._t < 34 ? 255 : 255 - (this._t - 34) * 18; }
        isDone() { return this._t > 48; }
    }
    const _sbUpdate = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _sbUpdate.call(this);
        if (!this._battleField) return;
        if (!this._lrShieldLayer) { this._lrShieldLayer = new Sprite(); this._battleField.addChild(this._lrShieldLayer); this._lrShieldRings = new Map(); this._lrShieldPopList = []; }
        const L = this._lrShieldLayer;
        if (L.parent === this._battleField && this._battleField.children[this._battleField.children.length - 1] !== L) { this._battleField.removeChild(L); this._battleField.addChild(L); }
        for (const sp of this._enemySprites || []) {
            const b = sp._battler; if (!b || !b.isAppeared()) continue;
            let ring = this._lrShieldRings.get(b);
            const need = SHOW_RING && (b.lrShieldHp() > 0 || ring);
            if (need) {
                if (!ring) { ring = new Sprite_LRShieldRing(); L.addChild(ring); this._lrShieldRings.set(b, ring); }
                const c = centerOf(sp); const bp = this._battleField.worldTransform.applyInverse(new Point(c.x, c.y)); c.x = bp.x; c.y = bp.y;
                ring.sync(b, c);
            }
            if (b._lrShieldPops && b._lrShieldPops.length) {
                const c = centerOf(sp), bp = this._battleField.worldTransform.applyInverse(new Point(c.x, c.y));
                for (const n of b._lrShieldPops) { const p = new Sprite_LRShieldPop(n, b.lrShieldColor ? b.lrShieldColor() : COLOR, bp.x + 40, bp.y - 10 - this._lrShieldPopList.length * 6); L.addChild(p); this._lrShieldPopList.push(p); }
                b._lrShieldPops.length = 0;
            }
        }
        this._lrShieldPopList = this._lrShieldPopList.filter(p => { if (p.isDone()) { L.removeChild(p); p.destroy(); return false; } return true; });
    };
})();
