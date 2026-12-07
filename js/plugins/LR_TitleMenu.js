/*:
 * @target MZ
 * @plugindesc v1.8 เมนูหน้า Title ไม่มีกรอบ + โลโก้ + หน้า "กดเพื่อเริ่ม" ก่อนเมนู (+ แบบตัวอักษรทองลายไทย)
 * @author LR
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @param Shadow
 * @text เงาตัวอักษร
 * @type boolean
 * @default true
 *
 * @param Logo
 * @text ภาพโลโก้ (img/pictures, เว้นว่าง = ไม่ใช้)
 * @type file
 * @dir img/pictures
 * @default Title_Logo
 *
 * @param LogoY
 * @text ตำแหน่ง Y กึ่งกลางโลโก้
 * @type number
 * @default 150
 *
 * @param LogoScale
 * @text ขนาดโลโก้ (1 = 720px)
 * @default 0.85
 *
 * @param PressStart
 * @text ข้อความหน้ากดเพื่อเริ่ม (เว้นว่าง = ไม่ใช้)
 * @default กดปุ่มเพื่อเริ่ม
 *
 * @param PressStartY
 * @text ตำแหน่ง Y ข้อความกดเพื่อเริ่ม
 * @type number
 * @default 470
 *
 * @param FontSize
 * @text ขนาดตัวอักษรเมนู (0 = ใช้ค่าเกม)
 * @type number
 * @default 22
 *
 * @param ItemBox
 * @text แสดงกล่องพื้นหลังแต่ละหัวข้อ
 * @type boolean
 * @default false
 *
 * @param HighlightColor
 * @text สีแสงไฮไลต์หัวข้อที่เลือก (r,g,b)
 * @default 90,240,215
 *
 * @param SelectedTextColor
 * @text สีตัวอักษรหัวข้อที่เลือก
 * @default #c9fff3
 *
 * @param MenuOffsetY
 * @text เลื่อนเมนูลง (px)
 * @type number
 * @min -300
 * @default 44
 *
 * @param ParticleSize
 * @text ขนาดประกาย (1 = เดิม)
 * @default 0.5
 *
 * @param Particles
 * @text ประกายไฟรอบหัวข้อที่เลือก
 * @type boolean
 * @default true
 *
 * @param ParticleColor
 * @text สีประกาย
 * @default #8dff7a
 *
 * @param HideVersion
 * @text ซ่อนแถบเวอร์ชัน (แถบมืดมุมล่างซ้าย)
 * @type boolean
 * @default true
 *
 * @param TextColor
 * @text สีตัวอักษรเมนูปกติ (v1.7, เว้นว่าง = สีเกม)
 * @default
 *
 * @param OutlineColor
 * @text สีขอบตัวอักษรเมนู (v1.7)
 * @default rgba(0,0,0,0.75)
 *
 * @param OutlineWidth
 * @text ความหนาขอบตัวอักษรเมนู (v1.7)
 * @type number
 * @default 5
 *
 * @param HighlightLine
 * @text สีเส้นใต้หัวข้อที่เลือก r,g,b (v1.7)
 * @default 220,255,248
 *
 * @param MenuBacking
 * @text พื้นรองเมนูแบบฟุ้ง (v1.7, สี rgba เช่น rgba(248,241,224,0.85) / เว้นว่าง = ไม่มี)
 * @default
 *
 * @param LogoGlow
 * @text แสงเรืองซ้อนโลโก้ (v1.7, ปิดเมื่อพื้นสว่าง)
 * @type boolean
 * @default true
 *
 * @param MenuLayout
 * @text รูปแบบเมนู (v1.7) vertical = แนวตั้งเดิม / horizontal = แถวเดียวชิดล่าง
 * @type select
 * @option vertical
 * @option horizontal
 * @default vertical
 *
 * @param MenuBottom
 * @text ระยะเมนูแนวนอนจากขอบล่าง (px, v1.7)
 * @type number
 * @default 24
 *
 * @param MenuWidth
 * @text ความกว้างเมนูแนวนอน (px, 0 = เต็มจอเว้นข้างละ 80, v1.7)
 * @type number
 * @default 0
 *
 * @param HideMenuCursor
 * @text ซ่อนเคอร์เซอร์ VisuMZ MenuCursor บนหน้า Title (v1.7)
 * @type boolean
 * @default false
 *
 * @param PressStartColor
 * @text สีข้อความกดเพื่อเริ่ม (v1.7)
 * @default #ffe9a8
 *
 * @param PressStartOutline
 * @text สีขอบข้อความกดเพื่อเริ่ม (v1.7)
 * @default rgba(40,20,0,0.85)
 *
 * @param MenuStyle
 * @text แบบเมนู (v1.8)
 * @type select
 * @option gold — ตัวอักษรทองไล่สี + แถบรักดำขอบทอง + ลายกนกหวัด (แนะนำ)
 * @value gold
 * @option classic — ใช้สี/พื้นรองตามพารามิเตอร์ v1.7
 * @value classic
 * @desc gold จะไม่ใช้ TextColor/SelectedTextColor/OutlineColor/MenuBacking/HighlightColor/PressStartColor
 * @default gold
 *
 * @param MenuFont
 * @text ฟอนต์เมนู (v1.8, ไฟล์ใน fonts/ ว่าง = ฟอนต์เกม)
 * @desc ค่าเริ่มต้น Chonburi-Regular.ttf (ลายไทยหัวมน เข้ากับโลโก้) ; ว่าง = Kanit ของเกม ; หรือ Taviraj-Black.ttf
 * @default Chonburi-Regular.ttf
 *
 * @help
 * - เปิดเกมครั้งแรกจะขึ้น "กดปุ่มเพื่อเริ่ม" กะพริบ กด OK / คลิก แล้วเมนูถึงจะขึ้น
 *   (กลับมาหน้า Title จากในเกม จะขึ้นเมนูเลย)
 * - โลโก้ค่อยๆ เฟดเข้าพร้อมขยายเล็กน้อย แล้วมีแสงเรืองเป็นจังหวะ
 *   เมื่อใช้โลโก้ ชื่อเกมแบบตัวหนังสือเดิมจะถูกซ่อนให้อัตโนมัติ
 * - ลบกรอบและพื้นหลังหน้าต่างเมนู Title (เหลือแต่ตัวอักษรกับแถบเคอร์เซอร์)
 * - เคอร์เซอร์เริ่มที่ New Game แม้มีเซฟอยู่แล้ว
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TitleMenu");
    const SHADOW = P.Shadow !== "false";
    const _init = Window_TitleCommand.prototype.initialize;
    Window_TitleCommand.prototype.initialize = function(rect) {
        _init.call(this, rect);
        this.opacity = 0;
        this.backOpacity = 0;
        if (this._backSprite) this._backSprite.visible = false;
    };
    Window_TitleCommand.prototype.selectLast = function() {
        if (Window_TitleCommand._lastCommandSymbol && Window_TitleCommand._lastCommandSymbol !== "continue") {
            this.selectSymbol(Window_TitleCommand._lastCommandSymbol);
        } else {
            this.selectSymbol("newGame");
        }
    };
    const OC = String(P.OutlineColor || "rgba(0,0,0,0.75)");
    const OW = Number(P.OutlineWidth === undefined || P.OutlineWidth === "" ? 5 : P.OutlineWidth);
    const TC = String(P.TextColor || "");
    const _resetFont = Window_TitleCommand.prototype.resetFontSettings;
    Window_TitleCommand.prototype.resetFontSettings = function() {
        _resetFont.call(this);
        if (SHADOW) { this.contents.outlineWidth = OW; this.contents.outlineColor = OC; }
    };
    if (TC) {
        const _rtc = Window_TitleCommand.prototype.resetTextColor;
        Window_TitleCommand.prototype.resetTextColor = function() {
            _rtc.call(this);
            this.changeTextColor(TC);
        };
    }
    const _update = Window_TitleCommand.prototype.update;
    Window_TitleCommand.prototype.update = function() {
        _update.call(this);
        if (this.opacity !== 0) this.opacity = 0;
        // v1.6: VisuMZ CoreEngine ขยายหน้าต่างให้พอดีจำนวนคำสั่ง "หลัง" selectLast() ไปแล้ว
        // ถ้าตอนนั้นเคอร์เซอร์อยู่บรรทัดล่าง (กลับจากตั้งค่า/ผู้สร้าง) หน้าต่างจะค้างเลื่อนลง 1 แถว
        // → "เริ่มเกมใหม่" หายไปจากจอ จึงดึงกลับเมื่อเลื่อนเกินขอบเขตที่เลื่อนได้
        if (this._scrollY > this.maxScrollY()) this.scrollTo(this._scrollX, this.maxScrollY());
        if (HIDE_MC && this._menuCursorSprite) this._menuCursorSprite.visible = false;
    };
    const HIDE_MC = P.HideMenuCursor === "true";


    // ---- v1.3: ไม่มีกล่องหัวข้อ + ตัวอักษรเล็กลง + ไฮไลต์แบบแสงทอง ----
    const FS = Number(P.FontSize === undefined ? 22 : P.FontSize);
    const ITEM_BOX = P.ItemBox === "true";
    const HC = String(P.HighlightColor || "90,240,215").replace(/\s/g, "");
    const STC = String(P.SelectedTextColor || "#c9fff3");
    const HL = String(P.HighlightLine || "220,255,248").replace(/\s/g, "");
    if (!ITEM_BOX) {
        Window_TitleCommand.prototype.drawItemBackground = function() {};
        const _uc = Window_TitleCommand.prototype._updateCursor;
        Window_TitleCommand.prototype._updateCursor = function() {
            _uc.call(this);
            if (this._cursorSprite) this._cursorSprite.alpha = 0;
        };
        const _drawItem = Window_TitleCommand.prototype.drawItem;
        Window_TitleCommand.prototype.drawItem = function(index) {
            if (index === this.index()) {
                const r = this.itemRect(index), c = this.contents.context;
                const g = c.createLinearGradient(r.x, 0, r.x + r.width, 0);
                g.addColorStop(0, "rgba(" + HC + ",0)");
                g.addColorStop(0.5, "rgba(" + HC + ",0.42)");
                g.addColorStop(1, "rgba(" + HC + ",0)");
                c.save(); c.fillStyle = g;
                c.fillRect(r.x, r.y + 4, r.width, r.height - 8);
                c.fillStyle = "rgba(255,230,160,0.8)";
                const lg = c.createLinearGradient(r.x, 0, r.x + r.width, 0);
                lg.addColorStop(0, "rgba(" + HC + ",0)"); lg.addColorStop(0.5, "rgba(" + HL + ",0.95)"); lg.addColorStop(1, "rgba(" + HC + ",0)");
                c.fillStyle = lg;
                c.fillRect(r.x, r.y + r.height - 6, r.width, 1);
                c.restore(); this.contents.baseTexture.update();
            }
            if (index === this.index()) {
                const rt = this.resetTextColor;
                this.resetTextColor = function() { rt.call(this); this.changeTextColor(STC); };
                try { _drawItem.call(this, index); } finally { delete this.resetTextColor; }
            } else _drawItem.call(this, index);
        };
        const _select = Window_TitleCommand.prototype.select;
        Window_TitleCommand.prototype.select = function(index) {
            const old = this.index();
            _select.call(this, index);
            if (old !== this.index() && this.contents) this.refresh();
        };
    }
    if (FS > 0) {
        const _rf = Window_TitleCommand.prototype.resetFontSettings;
        Window_TitleCommand.prototype.resetFontSettings = function() {
            _rf.call(this);
            this.contents.fontSize = FS;
        };
    }


    // ---- v1.4: ประกายทองลอยรอบหัวข้อที่เลือก ----
    const PARTS = P.Particles !== "false";
    const PCOL = String(P.ParticleColor || "#8dff7a");
    const PSIZE = Number(P.ParticleSize || 0.5);
    const MENU_DY = Number(P.MenuOffsetY === undefined ? 44 : P.MenuOffsetY);
    let dotBmp = null;
    const dot = () => {
        if (dotBmp) return dotBmp;
        const b = new Bitmap(24, 24), c = b.context;
        const g = c.createRadialGradient(12, 12, 0, 12, 12, 12);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.3, PCOL);
        g.addColorStop(0.55, PCOL.length === 7 ? PCOL + "66" : PCOL);
        g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(0, 0, 24, 24); b.baseTexture.update();
        return (dotBmp = b);
    };
    class Sprite_LRTitleSparks extends Sprite {
        constructor(win) {
            super();
            this._win = win; this._pool = []; this._t = 0; this._last = -1;
            for (let i = 0; i < 70; i++) {
                const p = new Sprite(dot()); p.anchor.set(0.5, 0.5); p.blendMode = i % 3 === 0 ? 0 : 1; p.visible = false;
                this._pool.push(p); this.addChild(p);
            }
        }
        rect() {
            const w = this._win, i = w.index();
            if (i < 0) return null;
            const r = w.itemRect(i);
            return { x: w.x + w.padding + r.x - w.origin.x, y: w.y + w.padding + r.y - w.origin.y, w: r.width, h: r.height };
        }
        spawn(r, burst) {
            const p = this._pool.find(q => !q.visible); if (!p) return;
            const edge = Math.random();
            p.x = r.x + 10 + Math.random() * (r.w - 20);
            p.y = r.y + r.h - 8 - Math.random() * (burst ? r.h - 10 : 8);
            if (edge < 0.18) { p.x = r.x + 6 + Math.random() * 14; }
            else if (edge > 0.82) { p.x = r.x + r.w - 20 + Math.random() * 14; }
            p._vx = (Math.random() - 0.5) * (burst ? 1.6 : 0.35);
            p._vy = -(0.25 + Math.random() * (burst ? 1.4 : 0.6));
            p._life = 40 + Math.random() * 50; p._age = 0;
            p._s = (0.35 + Math.random() * (burst ? 0.6 : 0.45)) * PSIZE;
            p._tw = Math.random() * 6.28;
            p.visible = true;
        }
        update() {
            super.update();
            const w = this._win;
            const on = w.openness >= 255 && w.visible && w.active;
            this.alpha = Math.max(0, Math.min(1, this.alpha + (on ? 0.08 : -0.1)));
            const r = this.rect();
            if (r && on) {
                if (w.index() !== this._last) { this._last = w.index(); for (let i = 0; i < 16; i++) this.spawn(r, true); }
                if (++this._t % 2 === 0) this.spawn(r, false);
            }
            for (const p of this._pool) {
                if (!p.visible) continue;
                p._age++; p.x += p._vx; p.y += p._vy; p._vx *= 0.985;
                const k = p._age / p._life;
                p.opacity = 255 * Math.sin(Math.min(1, k) * Math.PI) * (0.65 + 0.35 * Math.sin(p._tw + p._age / 4));
                p.scale.set(p._s * (1 - 0.4 * k));
                if (k >= 1) p.visible = false;
            }
        }
    }
    const _ccw0 = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function() {
        _ccw0.call(this);
        const w = this._commandWindow;
        w.y = Math.min(Graphics.boxHeight - w.height, w.y + MENU_DY);
        if (w._scrollY > w.maxScrollY()) w.scrollTo(w._scrollX, w.maxScrollY()); // ดู Window_TitleCommand.update
    };
    // ---- v1.7: เมนูแถวเดียวแนวนอนชิดล่าง (ไม่บังภาพตรงกลาง) ----
    if (String(P.MenuLayout || "vertical") === "horizontal") {
        const MB = Number(P.MenuBottom === undefined || P.MenuBottom === "" ? 24 : P.MenuBottom);
        const MW = Number(P.MenuWidth || 0);
        Window_TitleCommand.prototype.maxCols = function() { return this._list ? Math.max(1, this._list.length) : 1; };
        Window_TitleCommand.prototype.itemTextAlign = function() { return "center"; };
        Scene_Title.prototype.commandWindowRect = function() {
            const ww = MW > 0 ? Math.min(MW, Graphics.boxWidth) : Graphics.boxWidth - 160;
            const wh = this.calcWindowHeight(1, true);
            return new Rectangle((Graphics.boxWidth - ww) / 2, Graphics.boxHeight - wh - MB, ww, wh);
        };
    }

    // ---- v1.7: พื้นรองเมนูแบบฟุ้ง (อ่านง่ายบนภาพสว่าง/รก) อยู่ใต้ชั้นหน้าต่าง ----
    const BACKING = String(P.MenuBacking || "");
    if (BACKING && String(P.MenuStyle || "gold") !== "gold") {
        const _ccwB = Scene_Title.prototype.createCommandWindow;
        Scene_Title.prototype.createCommandWindow = function() {
            _ccwB.call(this);
            const w = this._commandWindow;
            const rows = Math.max(1, Math.min(Math.ceil(w.maxItems() / Math.max(1, w.maxCols())), w.maxVisibleItems ? w.maxVisibleItems() : w.maxItems()));
            const bw = Math.round(w.width * 0.9), bh = Math.round(rows * w.itemHeight() + 40);
            const b = new Bitmap(bw, bh), c = b.context;
            c.save(); c.translate(bw / 2, bh / 2); c.scale(1, bh / bw);
            const g = c.createRadialGradient(0, 0, 0, 0, 0, bw / 2);
            g.addColorStop(0, BACKING); g.addColorStop(0.62, BACKING); g.addColorStop(1, "rgba(0,0,0,0)");
            c.fillStyle = g; c.beginPath(); c.arc(0, 0, bw / 2, 0, Math.PI * 2); c.fill(); c.restore();
            b.baseTexture.update();
            const s = new Sprite(b); s.anchor.set(0.5, 0.5);
            s.x = w.x + w.width / 2; s.y = w.y + w.padding + (rows * w.itemHeight()) / 2;
            s.opacity = 0; this._lrBacking = s;
            const i = this.children.indexOf(this._windowLayer);
            if (i >= 0) this.addChildAt(s, i); else this.addChild(s);
        };
        const _updB = Scene_Title.prototype.update;
        Scene_Title.prototype.update = function() {
            _updB.call(this);
            if (this._lrBacking) this._lrBacking.opacity = this._commandWindow ? this._commandWindow.openness : 0;
        };
    }
    if (PARTS) {
        const _ccw = Scene_Title.prototype.createCommandWindow;
        Scene_Title.prototype.createCommandWindow = function() {
            _ccw.call(this);
            this._lrSparks = new Sprite_LRTitleSparks(this._commandWindow);
            this._lrSparks.alpha = 0;
            this.addChild(this._lrSparks);
        };
    }


    // ---- v1.8: ตัวอักษรทองลายไทย (MenuStyle = gold) ----
    const GOLD = String(P.MenuStyle || "gold") === "gold";
    const MENU_FONT = String(P.MenuFont === undefined ? "Chonburi-Regular.ttf" : P.MenuFont).trim();
    const MFACE = "lr-titlemenu";
    if (MENU_FONT) {
        const _lgf = Scene_Boot.prototype.loadGameFonts;
        Scene_Boot.prototype.loadGameFonts = function() { _lgf.call(this); FontManager.load(MFACE, MENU_FONT); };
    }
    const LRGold = {
        stops(sel) {
            return sel ? [[0, "#ffffff"], [0.38, "#fff0b0"], [0.6, "#f4c24e"], [1, "#b5781c"]]
                       : [[0, "#fff3c2"], [0.42, "#f0cd70"], [0.6, "#c99232"], [1, "#8a5914"]];
        },
        // ลายกนกเปลวแบบเขียนหวัด ชี้ไปทาง dir (1 = ขวา, -1 = ซ้าย) ฐานอยู่ที่ (x, y)
        kanok(c, x, y, s, dir, alpha) {
            c.save(); c.translate(x, y); c.scale(dir * s, s); c.globalAlpha *= alpha;
            const g = c.createLinearGradient(0, -18, 0, 12);
            g.addColorStop(0, "#fff2b8"); g.addColorStop(0.5, "#e9b44c"); g.addColorStop(1, "#9c6418");
            const leaf = (pts) => { c.beginPath(); c.moveTo(pts[0], pts[1]); c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); c.quadraticCurveTo(pts[6], pts[7], pts[8], pts[9]); c.closePath(); };
            c.lineJoin = "round"; c.strokeStyle = "rgba(40,18,4,0.9)"; c.lineWidth = 2.2 / s; c.fillStyle = g;
            // เปลวหลัก (ยาว ปลายแหลมตวัดขึ้น)
            leaf([0, 1, 12, -13, 30, -9, 16, -1, 3, 4]); c.stroke(); c.fill();
            // เปลวบน (เล็ก ตวัดสูง)
            leaf([5, -3, 7, -16, 19, -20, 13, -9, 8, -2]); c.stroke(); c.fill();
            // เปลวล่าง (เล็ก ปลายลง)
            leaf([4, 3, 12, 10, 22, 8, 13, 3, 6, 2]); c.stroke(); c.fill();
            // ขดก้นหอยที่โคน
            c.beginPath(); c.arc(1.5, 0.5, 4.2, 0, Math.PI * 2); c.stroke(); c.fill();
            c.beginPath(); c.strokeStyle = "rgba(60,28,6,0.85)"; c.lineWidth = 1.4 / s;
            c.arc(1.5, 0.5, 2.1, -0.4, Math.PI * 1.6); c.stroke();
            // เส้นหวัดในใบ (ให้ดูเป็นลายมือ)
            c.beginPath(); c.strokeStyle = "rgba(255,248,215,0.75)"; c.lineWidth = 1 / s;
            c.moveTo(6, -1); c.quadraticCurveTo(15, -7, 25, -8.5); c.stroke();
            c.restore();
        },
        text(bmp, text, cx, cy, fs, sel, enabled) {
            const c = bmp.context;
            c.save();
            c.font = bmp._makeFontNameText();
            c.textAlign = "center"; c.textBaseline = "middle";
            c.lineJoin = "round"; c.miterLimit = 2;
            if (!enabled) c.globalAlpha = 0.45;
            c.strokeStyle = "rgba(34,15,3,0.96)"; c.lineWidth = sel ? 7 : 6; c.strokeText(text, cx, cy);
            const g = c.createLinearGradient(0, cy - fs * 0.62, 0, cy + fs * 0.5);
            for (const [o, col] of this.stops(sel)) g.addColorStop(o, col);
            if (sel) { c.shadowColor = "rgba(255,206,100,0.95)"; c.shadowBlur = 14; }
            c.fillStyle = g; c.fillText(text, cx, cy);
            c.shadowBlur = 0;
            const tw = c.measureText(text).width;
            c.restore();
            bmp.baseTexture.update();
            return tw;
        }
    };
    window.LRGold = LRGold;
    if (GOLD) {
        Window_TitleCommand.prototype.drawItemBackground = function() {};
        Window_TitleCommand.prototype.drawItem = function(index) {
            const r = this.itemLineRect(index), sel = index === this.index();
            this.resetFontSettings();
            if (MENU_FONT) this.contents.fontFace = MFACE;
            const b = this.contents, c = b.context, fs = b.fontSize;
            const cx = r.x + r.width / 2, cy = r.y + r.height / 2 + 1;
            if (sel) {
                c.save();
                const g = c.createRadialGradient(cx, cy, 0, cx, cy, r.width * 0.6);
                g.addColorStop(0, "rgba(255,190,80,0.30)"); g.addColorStop(1, "rgba(255,190,80,0)");
                c.fillStyle = g; c.fillRect(r.x, r.y, r.width, r.height); c.restore();
            }
            const tw = LRGold.text(b, this.commandName(index), cx, cy, fs, sel, this.isCommandEnabled(index));
            if (sel) {
                const k = Math.min(1, fs / 24) * 0.62, off = tw / 2 + 4;
                LRGold.kanok(c, cx + off, cy + 1, k, 1, 1);
                LRGold.kanok(c, cx - off, cy + 1, k, -1, 1);
                b.baseTexture.update();
            }
        };
        // แถบรักดำขอบทองใต้เมนู + ลายกนกที่ปลายแถบ
        const _ccwG = Scene_Title.prototype.createCommandWindow;
        Scene_Title.prototype.createCommandWindow = function() {
            _ccwG.call(this);
            const w = this._commandWindow;
            const rows = Math.max(1, Math.min(Math.ceil(w.maxItems() / Math.max(1, w.maxCols())), w.maxVisibleItems ? w.maxVisibleItems() : w.maxItems()));
            const bw = Math.round(w.width + 120), bh = Math.round(rows * w.itemHeight() + 26);
            const b = new Bitmap(bw, bh), c = b.context;
            const band = c.createLinearGradient(0, 0, bw, 0);
            band.addColorStop(0, "rgba(18,8,2,0)"); band.addColorStop(0.16, "rgba(18,8,2,0.74)");
            band.addColorStop(0.84, "rgba(18,8,2,0.74)"); band.addColorStop(1, "rgba(18,8,2,0)");
            c.fillStyle = band; c.fillRect(0, 5, bw, bh - 10);
            const vg = c.createLinearGradient(0, 5, 0, bh - 5);
            vg.addColorStop(0, "rgba(60,30,8,0.35)"); vg.addColorStop(0.5, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(60,30,8,0.35)");
            c.fillStyle = vg; c.fillRect(0, 5, bw, bh - 10);
            const line = (y, h) => {
                const g = c.createLinearGradient(0, 0, bw, 0);
                g.addColorStop(0, "rgba(232,180,80,0)"); g.addColorStop(0.12, "rgba(232,180,80,0.95)");
                g.addColorStop(0.5, "rgba(255,226,150,1)"); g.addColorStop(0.88, "rgba(232,180,80,0.95)"); g.addColorStop(1, "rgba(232,180,80,0)");
                c.fillStyle = g; c.fillRect(0, y, bw, h);
            };
            line(4, 2); line(8, 1); line(bh - 6, 2); line(bh - 9, 1);
            // ข้าวหลามตัดกลางเส้น
            const dia = (x, y, s) => { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillStyle = "#f6d27a"; c.strokeStyle = "rgba(40,18,4,0.9)"; c.lineWidth = 1.5; c.fillRect(-s, -s, s * 2, s * 2); c.strokeRect(-s, -s, s * 2, s * 2); c.restore(); };
            dia(bw / 2, 6, 4); dia(bw / 2, bh - 6, 4);
            LRGold.kanok(c, 34, bh / 2, 0.95, -1, 0.95);
            LRGold.kanok(c, bw - 34, bh / 2, 0.95, 1, 0.95);
            b.baseTexture.update();
            const s = new Sprite(b); s.anchor.set(0.5, 0.5);
            s.x = w.x + w.width / 2; s.y = w.y + w.padding + (rows * w.itemHeight()) / 2;
            s.opacity = 0; this._lrBacking = s;
            const i = this.children.indexOf(this._windowLayer);
            if (i >= 0) this.addChildAt(s, i); else this.addChild(s);
        };
        const _updG = Scene_Title.prototype.update;
        Scene_Title.prototype.update = function() {
            _updG.call(this);
            if (this._lrBacking && this._commandWindow) this._lrBacking.opacity = this._commandWindow.openness * (this._commandWindow.contentsOpacity / 255);
        };
    }

    // ---- Logo ----
    const LOGO = P.Logo === undefined ? "Title_Logo" : P.Logo;
    const LOGO_Y = Number(P.LogoY || 150);
    const LOGO_S = Number(P.LogoScale || 0.85);
    const LOGO_GLOW = P.LogoGlow !== "false";
    if (LOGO) Scene_Title.prototype.drawGameTitle = function() {};
    const _createFg = Scene_Title.prototype.createForeground;
    Scene_Title.prototype.createForeground = function() {
        _createFg.call(this);
        if (!LOGO) return;
        const bmp = ImageManager.loadPicture(LOGO);
        const mk = () => { const s = new Sprite(bmp); s.anchor.set(0.5, 0.5); s.x = Graphics.width / 2; s.y = LOGO_Y; return s; };
        this._lrLogo = mk(); this._lrLogo.opacity = 0;
        this._lrLogoGlow = mk(); this._lrLogoGlow.blendMode = 1; this._lrLogoGlow.opacity = 0;
        this._lrLogoT = 0;
        this.addChild(this._lrLogo); this.addChild(this._lrLogoGlow);
    };
    const _sceneUpdate = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _sceneUpdate.call(this);
        const L = this._lrLogo, G = this._lrLogoGlow;
        if (!L || !L.bitmap.isReady()) return;
        const t = ++this._lrLogoT, k = Math.min(1, t / 70), e = 1 - Math.pow(1 - k, 3);
        L.opacity = 255 * e;
        const sc = (1.08 - 0.08 * e) * LOGO_S;
        const fy = LOGO_Y + Math.sin(t / 50) * 3 * e;
        L.scale.set(sc); L.y = fy;
        G.scale.set(sc); G.y = fy;
        G.opacity = (k < 1 || !LOGO_GLOW) ? 0 : 40 + 40 * Math.sin(t / 35);
    };

    // ---- Press Start (v1.2) ----
    const PS = P.PressStart === undefined ? "กดปุ่มเพื่อเริ่ม" : P.PressStart;
    const PS_Y = Number(P.PressStartY || 470);
    if (P.HideVersion !== "false") Scene_Title.prototype.drawGameVersion = function() {};
    let shownOnce = false;
    const _create = Scene_Title.prototype.create;
    Scene_Title.prototype.create = function() {
        _create.call(this);
        this._lrWait = !!PS && !shownOnce;
        if (!this._lrWait) return;
        const b = new Bitmap(Graphics.width, 60);
        b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 32;
        b.textColor = String(P.PressStartColor || "#ffe9a8"); b.outlineColor = String(P.PressStartOutline || "rgba(40,20,0,0.85)"); b.outlineWidth = 6;
        if (GOLD) {
            const c = b.context, W = Graphics.width, g = c.createLinearGradient(W / 2 - 260, 0, W / 2 + 260, 0);
            g.addColorStop(0, "rgba(18,8,2,0)"); g.addColorStop(0.25, "rgba(18,8,2,0.62)"); g.addColorStop(0.75, "rgba(18,8,2,0.62)"); g.addColorStop(1, "rgba(18,8,2,0)");
            c.fillStyle = g; c.fillRect(W / 2 - 260, 8, 520, 46);
            b.fontSize = 30; if (MENU_FONT) b.fontFace = MFACE; LRGold.text(b, "— " + PS + " —", W / 2, 31, 30, false, true);
        }
        else b.drawText("— " + PS + " —", 0, 0, Graphics.width, 60, "center");
        this._lrPress = new Sprite(b); this._lrPress.y = PS_Y - 30; this._lrPress.opacity = 0;
        this._lrPressT = 0;
        this.addChild(this._lrPress);
        this._commandWindow.openness = 0;
        this._commandWindow.deactivate();
    };
    const _busy = Scene_Title.prototype.isBusy;
    Scene_Title.prototype.isBusy = function() {
        return this._lrWait || _busy.call(this);
    };
    const _upd2 = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _upd2.call(this);
        const s = this._lrPress;
        if (!s) return;
        if (this._lrWait) {
            const t = ++this._lrPressT;
            s.opacity = t < 60 ? t * 4 : 150 + 105 * Math.sin((t - 60) / 18);
            if (t > 20 && (Input.isTriggered("ok") || TouchInput.isTriggered())) {
                SoundManager.playOk();
                this._lrWait = false; shownOnce = true;
                this._commandWindow.open(); this._lrActIn = 20;
            }
        } else {
            if (s.opacity > 0) s.opacity -= 20;
            if (this._lrActIn > 0) this._lrActIn--;
            else if (this._lrActIn === 0 && !this._commandWindow.active && !this._lrDone) { if (!Input.isPressed("ok") && !TouchInput.isPressed()) { this._commandWindow.activate(); this._lrDone = true; } }
        }
    };
})();
