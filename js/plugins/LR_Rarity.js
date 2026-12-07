/*:
 * @target MZ
 * @plugindesc v1.0 ระดับความหายากของไอเทม/อุปกรณ์: สีชื่อ + ป้ายระดับ + แสง/Particle ที่ไอคอน
 * @author LR
 * @orderAfter VisuMZ_1_ItemsEquipsCore
 * @orderAfter VisuMZ_4_VisualItemInv
 *
 * @param Names
 * @text ชื่อระดับ 0-5 (คั่นด้วย ,)
 * @default ของชาวบ้าน,ของนักรบ,ของขุนนาง,ของเจ้าเมือง,ของพญา,ของแถน
 *
 * @param Colors
 * @text สีระดับ 0-5 (คั่นด้วย ,)
 * @default #ffffff,#5ae16e,#50a5ff,#c373ff,#ffb428,#fff0be
 *
 * @param IconFx
 * @text เอฟเฟกต์ไอคอน (แสง/Particle)
 * @type boolean
 * @default true
 *
 * @param HelpLabel
 * @text แสดงป้ายระดับในช่องคำอธิบาย
 * @type boolean
 * @default true
 *
 * @help
 * ใส่ Note ที่ไอเทม / อาวุธ / เกราะ:   <Rarity: 0> ถึง <Rarity: 5>
 *   0 ของชาวบ้าน (ขาว)      ไม่มีเอฟเฟกต์
 *   1 ของนักรบ (เขียว)      กรอบ + แสงเรือง
 *   2 ของขุนนาง (ฟ้า)       + เม็ดแสงลอย
 *   3 ของเจ้าเมือง (ม่วง)    + ประกายดาว
 *   4 ของพญา (ทอง)         + แถบแสงวาบ
 *   5 ของแถน (ศักดิ์สิทธิ์)   + รัศมีหมุน ดาววนรอบ
 * ชื่อเปลี่ยนสีอัตโนมัติ (ใช้ <Color> ของ VisuMZ_1_ItemsEquipsCore ถ้าใส่ <Color> เองจะใช้ของเดิม)
 * ใช้ได้ทุกหน้าต่างที่วาดชื่อไอเทม + ช่องเก็บของแบบ VisualItemInv + LR_ItemPop
 * Script:  LR_Rarity.tierOf(item)
 */
var LR_Rarity = LR_Rarity || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Rarity");
    const NAMES = String(P.Names || "ของชาวบ้าน,ของนักรบ,ของขุนนาง,ของเจ้าเมือง,ของพญา,ของแถน").split(",").map(s => s.trim());
    const COLORS = String(P.Colors || "#ffffff,#5ae16e,#50a5ff,#c373ff,#ffb428,#fff0be").split(",").map(s => s.trim());
    const FX = P.IconFx !== "false";
    const LABEL = P.HelpLabel !== "false";
    const STARS = ["", "★", "★★", "★★★", "★★★★", "★★★★★"];

    const tierOf = item => {
        if (!item || typeof item.note !== "string") return -1;
        if (item._lrRarity === undefined) {
            const m = item.note.match(/<Rarity:\s*(\d+)\s*>/i);
            item._lrRarity = m ? Math.min(5, Number(m[1])) : -1;
        }
        return item._lrRarity;
    };
    const rgb = hex => { const h = hex.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
    const rgba = (hex, a) => { const c = rgb(hex); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

    // ---- ใส่สีชื่ออัตโนมัติ ----
    const applyColors = list => {
        if (!list) return;
        for (const it of list) {
            if (!it) continue;
            const t = tierOf(it);
            if (t >= 1 && !/<COLOR:/i.test(it.note)) it.note += "\n<Color: " + COLORS[t] + ">";
        }
    };
    const _onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _onLoad.call(this, object);
        if (object === $dataItems || object === $dataWeapons || object === $dataArmors) applyColors(object);
    };

    // ---- texture cache ----
    const cache = {};
    const tex = (key, w, h, draw) => {
        if (cache[key]) return cache[key];
        const b = new Bitmap(w, h); draw(b.context, w, h); b.baseTexture.update();
        return (cache[key] = b);
    };
    const glowBmp = t => tex("glow" + t, 64, 64, (c) => {
        const g = c.createRadialGradient(32, 32, 4, 32, 32, 32);
        g.addColorStop(0, rgba(COLORS[t], 0.9)); g.addColorStop(0.45, rgba(COLORS[t], 0.45)); g.addColorStop(1, rgba(COLORS[t], 0));
        c.fillStyle = g; c.fillRect(0, 0, 64, 64);
    });
    const borderBmp = (t, s) => tex("bd" + t + "_" + s, s + 4, s + 4, (c) => {
        c.strokeStyle = COLORS[t]; c.lineWidth = t >= 4 ? 2.5 : 1.6;
        const r = 4, x = 1.5, y = 1.5, w = s + 1, h = s + 1;
        c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.stroke();
    });
    const dotBmp = t => tex("dot" + t, 8, 8, (c) => {
        const g = c.createRadialGradient(4, 4, 0, 4, 4, 4);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, rgba(t >= 5 ? "#fffbe6" : COLORS[t], 0.9)); g.addColorStop(1, rgba(COLORS[t], 0));
        c.fillStyle = g; c.fillRect(0, 0, 8, 8);
    });
    const starBmp = () => tex("star", 16, 16, (c) => {
        c.fillStyle = "rgba(255,255,255,0.95)";
        c.beginPath(); c.moveTo(8, 0); c.lineTo(9.3, 6.7); c.lineTo(16, 8); c.lineTo(9.3, 9.3); c.lineTo(8, 16); c.lineTo(6.7, 9.3); c.lineTo(0, 8); c.lineTo(6.7, 6.7); c.closePath(); c.fill();
    });
    const shineBmp = s => tex("sh" + s, s * 3, s, (c) => {
        const x = s * 1.5;
        const g = c.createLinearGradient(x - s * 0.35, 0, x + s * 0.35, 0);
        g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.beginPath(); c.moveTo(x - s * 0.1, 0); c.lineTo(x + s * 0.45, 0); c.lineTo(x + s * 0.1, s); c.lineTo(x - s * 0.45, s); c.closePath(); c.fill();
    });
    const raysBmp = () => tex("rays", 128, 128, (c) => {
        c.translate(64, 64);
        for (let i = 0; i < 12; i++) {
            c.rotate(Math.PI / 6);
            const g = c.createLinearGradient(0, 0, 0, -64);
            g.addColorStop(0, "rgba(255,240,190,0.55)"); g.addColorStop(1, "rgba(255,240,190,0)");
            c.fillStyle = g; c.beginPath(); c.moveTo(-5, 0); c.lineTo(0, -64); c.lineTo(5, 0); c.closePath(); c.fill();
        }
    });

    // ---- FX object (back = หลังไอคอน, front = หน้าไอคอน) ----
    class LRRarityFx {
        constructor(tier, size) {
            this.tier = tier; this.size = size; this._t = Math.floor(Math.random() * 120);
            this.back = new Sprite(); this.front = new Sprite();
            const add = (layer, bmp, blend) => { const s = new Sprite(bmp); s.anchor.set(0.5, 0.5); if (blend) s.blendMode = 1; layer.addChild(s); return s; };
            // ช่องเก็บของบางแบบมีพื้นทึบ เลยวางแสงไว้ชั้นหน้าแบบ Additive
            if (tier >= 5) { this._rays = add(this.front, raysBmp(), true); this._rays.scale.set(size / 48); }
            this._glow = add(this.front, glowBmp(tier), true);
            this._glow.scale.set((size / 64) * [0, 1.15, 1.25, 1.4, 1.6, 1.9][tier]);
            this._border = add(this.front, borderBmp(tier, size), false);
            if (tier >= 4) {
                this._shine = new Sprite(shineBmp(size)); this._shine.anchor.set(0.5, 0.5); this._shine.blendMode = 1;
                this._shine.setFrame(0, 0, size, size); this.front.addChild(this._shine);
            }
            this._parts = [];
            const n = [0, 0, 3, 5, 7, 10][tier];
            for (let i = 0; i < n; i++) {
                const star = tier >= 3 && i % 3 === 0;
                const p = add(this.front, star ? starBmp() : dotBmp(tier), true);
                p._p0 = Math.random(); p._dx = (Math.random() * 2 - 1) * 0.55; p._sp = 0.006 + Math.random() * 0.006; p._star = star;
                this._parts.push(p);
            }
            this._orbit = [];
            if (tier >= 5) for (let i = 0; i < 3; i++) { const o = add(this.front, starBmp(), true); o._a = i * 2.094; this._orbit.push(o); }
        }
        setPosition(x, y) { this.back.x = this.front.x = x; this.back.y = this.front.y = y; }
        update() {
            const t = ++this._t, s = this.size, k = this.tier;
            this._glow.opacity = [0, 60, 75, 95, 115, 140][k] * (0.6 + 0.4 * Math.sin(t / 22));
            if (this._rays) { this._rays.rotation = t * 0.01; this._rays.opacity = 110; }
            if (this._shine) {
                const cyc = t % 150, w = s * 2;
                if (cyc < 40) { this._shine.visible = true; this._shine.setFrame(Math.round(w - (cyc / 40) * w), 0, s, s); }
                else this._shine.visible = false;
            }
            for (const p of this._parts) {
                const q = (p._p0 + t * p._sp) % 1;
                p.x = p._dx * s; p.y = s * 0.5 - q * s * 1.25;
                p.opacity = 255 * Math.sin(q * Math.PI);
                const sc = p._star ? (0.35 + 0.35 * Math.sin(q * Math.PI)) * (s / 32) : (s / 32) * 0.8;
                p.scale.set(sc);
            }
            for (const o of this._orbit) {
                const a = o._a + t * 0.04;
                o.x = Math.cos(a) * s * 0.72; o.y = Math.sin(a) * s * 0.4; o.scale.set((s / 32) * (0.5 + 0.25 * Math.sin(a)));
                o.opacity = 200 + 55 * Math.sin(a);
            }
        }
        destroy() {
            for (const l of [this.back, this.front]) { if (l.parent) l.parent.removeChild(l); l.destroy({ children: true }); }
        }
    }
    LR_Rarity.Fx = LRRarityFx;
    LR_Rarity.tierOf = tierOf;
    LR_Rarity.color = t => COLORS[Math.max(0, t)] || COLORS[0];
    LR_Rarity.name = t => NAMES[Math.max(0, t)] || "";

    // ---- ผูกกับหน้าต่าง ----
    Window_Base.prototype.lrFxInit = function() {
        if (this._lrFx) return;
        this._lrFx = []; this._lrFxBack = new Sprite(); this._lrFxFront = new Sprite();
        const ca = this._clientArea;
        const idx = ca.children.indexOf(this._contentsSprite);
        ca.addChildAt(this._lrFxBack, Math.max(0, idx)); ca.addChild(this._lrFxFront);
    };
    Window_Base.prototype.lrAddFx = function(item, x, y, size) {
        if (!FX || !this._clientArea) return;
        const tier = tierOf(item); if (tier < 1) return;
        this.lrFxInit();
        const cx = x + size / 2, cy = y + size / 2;
        // ใช้ตัวเดิมถ้าตำแหน่งเดิม
        let fx = this._lrFx.find(f => f._dead && f.tier === tier && f.size === size && Math.abs(f._cx - cx) < 1 && Math.abs(f._cy - cy) < 1)
              || this._lrFx.find(f => f._dead && f.tier === tier && f.size === size);
        if (!fx) {
            fx = new LRRarityFx(tier, size); this._lrFx.push(fx);
            this._lrFxBack.addChild(fx.back); this._lrFxFront.addChild(fx.front);
        }
        fx._dead = false; fx._cx = cx; fx._cy = cy; fx.setPosition(cx, cy);
        fx.back.visible = fx.front.visible = true;
    };
    Window_Base.prototype.lrClearFx = function(x, y, w, h) {
        if (!this._lrFx) return;
        for (const f of this._lrFx) {
            if (f._dead) continue;
            if (x === undefined || (f._cx >= x && f._cx < x + w && f._cy >= y && f._cy < y + h)) {
                f._dead = true; f.back.visible = f.front.visible = false;
            }
        }
    };
    const _wbUpdate = Window_Base.prototype.update;
    Window_Base.prototype.update = function() {
        _wbUpdate.call(this);
        if (!this._lrFx || !this._lrFx.length) return;
        for (const f of this._lrFx) if (!f._dead) f.update();
        if (this._lrFx.length > 40) {   // ทิ้งตัวที่ไม่ใช้นาน
            const dead = this._lrFx.filter(f => f._dead);
            for (const f of dead.slice(0, dead.length - 10)) { f.destroy(); this._lrFx.splice(this._lrFx.indexOf(f), 1); }
        }
    };

    // contents ถูกล้าง = ลบเอฟเฟกต์
    const _createContents = Window_Base.prototype.createContents;
    Window_Base.prototype.createContents = function() {
        _createContents.call(this);
        if (this.contents) this.contents._lrWin = this;
        this.lrClearFx();
    };
    const _bClear = Bitmap.prototype.clear;
    Bitmap.prototype.clear = function() { _bClear.call(this); if (this._lrWin) this._lrWin.lrClearFx(); };
    const _bClearRect = Bitmap.prototype.clearRect;
    Bitmap.prototype.clearRect = function(x, y, w, h) { _bClearRect.call(this, x, y, w, h); if (this._lrWin) this._lrWin.lrClearFx(x, y, w, h); };

    // วาดชื่อไอเทม → จับตำแหน่งไอคอน
    const _drawItemName = Window_Base.prototype.drawItemName;
    Window_Base.prototype.drawItemName = function(item, x, y, width) {
        this._lrFxItem = item;
        try { _drawItemName.apply(this, arguments); } finally { this._lrFxItem = null; }
    };
    const _drawIcon = Window_Base.prototype.drawIcon;
    Window_Base.prototype.drawIcon = function(iconIndex, x, y) {
        _drawIcon.apply(this, arguments);
        const it = this._lrFxItem;
        if (it && it.iconIndex === iconIndex) this.lrAddFx(it, x, y, ImageManager.iconWidth);
    };
    // VisualItemInv ไอคอนใหญ่
    if (Window_ItemList.prototype.drawBigItemIcon) {
        const _big = Window_ItemList.prototype.drawBigItemIcon;
        Window_ItemList.prototype.drawBigItemIcon = function(item, rect) {
            _big.apply(this, arguments);
            const s = Window_ItemList.VISUAL_ITEM_ICON_SIZE || ImageManager.iconWidth * 2;
            this.lrAddFx(item, rect.x + Math.floor((rect.width - s) / 2), rect.y + Math.floor((rect.height - s) / 2), s);
        };
    }

    // ป้ายระดับในช่องคำอธิบาย
    if (LABEL) {
        const _setItem = Window_Help.prototype.setItem;
        Window_Help.prototype.setItem = function(item) {
            this._lrItem = item;
            _setItem.apply(this, arguments);
            this.refresh();
        };
        const _hRefresh = Window_Help.prototype.refresh;
        Window_Help.prototype.refresh = function() { _hRefresh.apply(this, arguments); this.lrDrawRarity(); };
        Window_Help.prototype.lrDrawRarity = function() {
            const t = tierOf(this._lrItem);
            if (t < 1 || !this.contents) return;
            const fs = this.contents.fontSize;
            this.contents.fontSize = 16;
            this.changeTextColor(COLORS[t]);
            this.drawText(STARS[t] + " " + NAMES[t], 0, this.innerHeight - 24, this.innerWidth, "right");
            this.resetTextColor(); this.contents.fontSize = fs;
        };
    }
})();
