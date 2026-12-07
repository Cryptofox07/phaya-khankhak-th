/*:
 * @target MZ
 * @plugindesc v1.3 สารานุกรมมอนสเตอร์: แสดง DragonBones บนฉากหลัง Battleback + ประวัติ + จุดอ่อน
 * @author LR
 * @orderAfter VisuMZ_2_DragonbonesUnion
 *
 * @param CommandName
 * @text ชื่อคำสั่งในเมนู
 * @default สารานุกรมมอนสเตอร์
 *
 * @param ShowUnknown
 * @text แสดงตัวที่ยังไม่เจอเป็น ???
 * @type boolean
 * @default true
 *
 * @param Book
 * @text ภาพสมุด (img/pictures, เต็มจอ 1104x624) ว่าง = แบบหน้าต่างเดิม
 * @type file
 * @dir img/pictures
 * @default Bestiary_Book
 *
 * @param FrameSkin
 * @text Windowskin กรอบภาพมอนสเตอร์ (img/system) ว่าง = เส้นหมึก
 * @type file
 * @dir img/system
 * @default Window_Book
 *
 * @param ElementIcons
 * @text ไอคอนธาตุ (ธาตุ:ไอคอน)
 * @default 1:76,2:64,3:65,4:66,5:67,6:68,7:69,8:70,9:71,10:107,11:98
 *
 * @param DebugShowAll
 * @text Debug: Test Play เห็นทุกตัว
 * @desc ตอนกด Test Play จาก MZ ให้เห็นมอนสเตอร์ทุกตัว (เกมจริงไม่มีผล)
 * @type boolean
 * @default true
 *
 * @param DebugIncludeAll
 * @text Debug: รวมศัตรูที่ไม่มี <Bestiary>
 * @desc ตอน Test Play แสดงศัตรูทุกตัวใน Database แม้ไม่มี Note <Bestiary>
 * @type boolean
 * @default false
 *
 * @command Open
 * @text เปิดสารานุกรม
 *
 * @command Reveal
 * @text ปลดล็อกมอนสเตอร์
 * @arg id
 * @text Enemy ID
 * @type enemy
 * @default 1
 *
 * @command RevealAll
 * @text ปลดล็อกทั้งหมด
 * @desc บันทึกมอนสเตอร์ทุกตัวที่มี <Bestiary> ว่าเคยพบแล้ว (ใช้ใน Debug Room)
 *
 * @command ResetAll
 * @text ล้างข้อมูลสารานุกรม
 *
 * @param HideIds
 * @text ซ่อนศัตรู (ID)
 * @desc ID ศัตรูที่ไม่แสดงในสารานุกรม แม้มี <Bestiary> คั่นด้วย , (v1.3)
 * @default 11
 *
 * @help
 * มอนสเตอร์จะถูกบันทึกเมื่อชนะการต่อสู้ที่มีมันอยู่
 * Note ศัตรู:
 *   <Bestiary>                          ให้แสดงในสารานุกรม
 *   <Bestiary Back: TermiteNest1, TermiteNest2>   ฉากหลัง (battlebacks1, battlebacks2)
 *   <Bestiary Rank: A>                  ตราประทับระดับอันตราย S/A/B/C (img/pictures/Rank_A.png)
 *   <Bestiary Scale: 0.6>               ขนาด DragonBones ในหน้าสารานุกรม
 *   <Bestiary Lore>
 *   ข้อความประวัติ หลายบรรทัดได้
 *   </Bestiary Lore>
 * ตัวละครใช้ <Dragonbones Battler: ชื่อ> เดิม (ถ้าไม่มีจะใช้ภาพ Battler ปกติ)
 * Script: SceneManager.push(Scene_LRBestiary)
 * v1.1 Debug: Test Play เห็นทุกตัวอัตโนมัติ (มุมขวาบนขึ้น [DEBUG])
 *      คำสั่ง ปลดล็อกทั้งหมด / ล้างข้อมูลสารานุกรม
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Bestiary");
    const CMD = P.CommandName || "สารานุกรมมอนสเตอร์";
    const SHOW_UNKNOWN = P.ShowUnknown !== "false";
    const DBG_ALL = P.DebugShowAll !== "false";
    const BOOK = P.Book === undefined ? "Bestiary_Book" : P.Book;
    const FRAME = P.FrameSkin === undefined ? "Window_Book" : P.FrameSkin;
    const EL_ICON = {};
    for (const p of String(P.ElementIcons || "1:76,2:64,3:65,4:66,5:67,6:68,7:69,8:70,9:71,10:107,11:98").split(",")) { const [a, b] = p.split(":").map(Number); if (a) EL_ICON[a] = b; }
    const INK = "#3a2816", INK2 = "#7a3b12", INK_RED = "#9a2a1a", INK_BLUE = "#244f86", INK_GREY = "#6d6656";
    const DBG_INCLUDE = P.DebugIncludeAll === "true";
    const debugOn = () => DBG_ALL && $gameTemp && $gameTemp.isPlaytest();

    const known = () => ($gameSystem._lrBestiary = $gameSystem._lrBestiary || {});
    // v1.3 ซ่อนบางตัวจากสารานุกรม (ผู้ใช้: ทหารองครักษ์ปลวก ID 11 "เอาออก เพราะมีตัวแทนแล้ว") — พารามิเตอร์ HideIds คั่นด้วย ,
    const HIDE = new Set(String(P.HideIds === undefined ? "11" : P.HideIds).split(",").map(Number).filter(Boolean));
    const listed = () => $dataEnemies.filter(e => e && e.name && !HIDE.has(e.id) && (/<Bestiary/i.test(e.note) || (debugOn() && DBG_INCLUDE)));
    const meta = (e, tag) => { const m = e.note.match(new RegExp("<" + tag + ":\\s*([^>]+)>", "i")); return m ? m[1].trim() : ""; };
    const lore = e => { const m = e.note.match(/<Bestiary Lore>\s*([\s\S]*?)\s*<\/Bestiary Lore>/i); return m ? m[1].trim() : ""; };

    PluginManager.registerCommand("LR_Bestiary", "Open", () => SceneManager.push(Scene_LRBestiary));
    PluginManager.registerCommand("LR_Bestiary", "Reveal", a => { known()[Number(a.id)] = Math.max(1, known()[Number(a.id)] || 0); });
    PluginManager.registerCommand("LR_Bestiary", "RevealAll", () => {
        for (const e of $dataEnemies) if (e && e.name && /<Bestiary/i.test(e.note)) known()[e.id] = known()[e.id] || 0;
    });
    PluginManager.registerCommand("LR_Bestiary", "ResetAll", () => { $gameSystem._lrBestiary = {}; });

    // บันทึกเมื่อชนะ
    const _victory = BattleManager.processVictory;
    BattleManager.processVictory = function() {
        for (const e of $gameTroop.members()) {
            if (e.isHidden() && !e.isDead()) continue;
            known()[e.enemyId()] = (known()[e.enemyId()] || 0) + (e.isDead() ? 1 : 0);
        }
        _victory.call(this);
    };

    //---------------------------------------------------------------------
    class Window_LRBestiaryList extends Window_Selectable {
        initialize(rect) { super.initialize(rect); this._data = listed(); this.refresh(); this.select(0); this.activate(); }
        maxItems() { return this._data.length; }
        item() { return this._data[this.index()]; }
        isKnown(e) { return !!(e && (known()[e.id] !== undefined || debugOn())); }
        drawItem(i) {
            const e = this._data[i], r = this.itemLineRect(i);
            const ok = this.isKnown(e);
            if (!ok && !SHOW_UNKNOWN) return;
            this.changePaintOpacity(ok);
            this.drawText(ok ? e.name : "？？？", r.x, r.y, r.width - 48);
            if (ok) { this.changeTextColor(ColorManager.systemColor()); this.drawText("×" + (known()[e.id] || 0), r.x, r.y, r.width, "right"); }
            this.resetTextColor(); this.changePaintOpacity(true);
        }
        updateHelp() { if (this._viewer) this._viewer.setEnemy(this.isKnown(this.item()) ? this.item() : null); }
        setViewer(v) { this._viewer = v; this.callUpdateHelp(); }
        callUpdateHelp() { if (this.active || this._viewer) this.updateHelp(); }
    }

    class Window_LRBestiaryInfo extends Window_Base {
        setEnemy(e) {
            this.contents.clear();
            if (!e) { this.drawText("ยังไม่เคยพบมอนสเตอร์ตัวนี้", 0, 0, this.innerWidth, "center"); return; }
            const lh = this.lineHeight();
            this.contents.fontSize = 26; this.changeTextColor(ColorManager.textColor(6));
            this.drawText(e.name, 0, 0, 300); this.resetFontSettings();
            const p = e.params, names = ["HP", "ATK", "DEF", "MAT", "MDF", "AGI"], vals = [p[0], p[2], p[3], p[4], p[5], p[6]];
            let x = 300;
            names.forEach((n, i) => {
                this.changeTextColor(ColorManager.systemColor()); this.contents.fontSize = 16;
                this.drawText(n, x + i * 70, 4, 34); this.resetTextColor();
                this.drawText(String(vals[i]), x + i * 70 + 30, 4, 40, "right");
            });
            this.resetFontSettings();
            // จุดอ่อน / ต้านทาน
            const rates = {};
            for (const t of e.traits) if (t.code === 11) rates[t.dataId] = t.value;
            const el = id => $dataSystem.elements[id];
            const weak = Object.keys(rates).filter(k => rates[k] > 1).map(el);
            const res = Object.keys(rates).filter(k => rates[k] < 1 && rates[k] > 0).map(el);
            const nul = Object.keys(rates).filter(k => rates[k] === 0).map(el);
            const sh = (e.note.match(/<Break Shields:\s*(\d+)>/i) || [])[1];
            let y = lh + 4; this.contents.fontSize = 18;
            const line = (label, col, arr) => { if (!arr.length) return; this.changeTextColor(ColorManager.textColor(col)); this.drawText(label, 0, y, 90); this.resetTextColor(); this.drawText(arr.join("  "), 90, y, this.innerWidth - 90); y += lh - 8; };
            line("จุดอ่อน", 2, weak); line("ต้านทาน", 3, res); line("ไม่ระคาย", 8, nul);
            if (sh) { this.changeTextColor(ColorManager.textColor(4)); this.drawText("โล่", 0, y, 90); this.resetTextColor(); this.drawText(sh, 90, y, 100); y += lh - 8; }
            this.resetFontSettings();
            y += 6;
            this.contents.fontSize = 20;
            const text = lore(e) || "...";
            this.drawTextEx("<WordWrap>\\FS[20]" + text, 0, y, this.innerWidth);
            this.resetFontSettings();
        }
    }

    class Sprite_LRBestiaryView extends Sprite {
        constructor(w, h) {
            super(); this._w = w; this._h = h;
            this._b1 = new Sprite(); this._b2 = new Sprite(); this._holder = new Sprite();
            this.addChild(this._b1); this.addChild(this._b2); this.addChild(this._holder);
            const m = new PIXI.Graphics(); m.beginFill(0xffffff); m.drawRect(0, 0, w, h); m.endFill();
            this.addChild(m); this.mask = m;
            this._dim = new Sprite(new Bitmap(w, h)); this._dim.bitmap.fillAll("rgba(0,0,0,0.65)"); this.addChild(this._dim);
            this._stamp = new Sprite(); this._stamp.anchor.set(0.5, 0.5); this._stamp.x = w - 74; this._stamp.y = 74;
            this._stamp.rotation = -0.21; this.addChild(this._stamp); this._stampT = 99;
        }
        fit(s, bmp) {
            s.bitmap = bmp; bmp.addLoadListener(() => {
                const sc = Math.max(this._w / bmp.width, this._h / bmp.height);
                s.scale.set(sc); s.x = (this._w - bmp.width * sc) / 2; s.y = (this._h - bmp.height * sc) / 2;
            });
        }
        update() {
            super.update();
            if (this._stamp && this._stamp.visible && this._stampT < 14) {
                const k = ++this._stampT / 14;
                this._stamp.scale.set(0.62 + (1 - k) * 0.9); this._stamp.opacity = 255 * Math.min(1, k * 1.6);
                if (this._stampT === 9) AudioManager.playSe({ name: "Hammer", volume: 55, pitch: 140, pan: 0 });
            }
        }
        clearArmature() {
            if (this._arm) { this._holder.removeChild(this._arm); this._arm.dispose && this._arm.dispose(); this._arm = null; }
            this._holder.removeChildren();
        }
        setEnemy(e) {
            this.clearArmature(); this._enemy = e;
            const rank = e ? meta(e, "Bestiary Rank").toUpperCase() : "";
            this._stamp.bitmap = rank ? ImageManager.loadPicture("Rank_" + rank) : null;
            this._stamp.visible = !!rank; this._stampT = 0;
            this._dim.visible = !e;
            const back = e ? meta(e, "Bestiary Back").split(",").map(s => s.trim()) : [];
            this.fit(this._b1, ImageManager.loadBattleback1(back[0] || "DirtCave"));
            if (back[1]) { this._b2.visible = true; this.fit(this._b2, ImageManager.loadBattleback2(back[1])); } else this._b2.visible = false;
            if (!e) return;
            const sc = Number(meta(e, "Bestiary Scale") || 0.6);
            const dbName = meta(e, "Dragonbones Battler");
            const place = d => { d.x = this._w / 2; d.y = this._h * 0.88; d.scale.set(sc); this._holder.addChild(d); };
            // v1.3 ย่อให้พอดีกรอบเสมอ (ผู้ใช้: "ขนาดเล็กลง" / "ใหญ่เกิน") — สูงไม่เกิน 70% กว้างไม่เกิน 70% ของช่องภาพ
            const fit = (d, w0, h0) => { const k = Math.min(1, (this._h * 0.70) / Math.max(1, h0), (this._w * 0.70) / Math.max(1, w0)); d.scale.set(d.scale.x * k, d.scale.y * k); };
            if (dbName && typeof DragonbonesManager !== "undefined" && window.dragonBones) {
                const build = () => {
                    if (this._enemy !== e) return;
                    const f = dragonBones.PixiFactory.factory;
                    const d = f.buildArmatureDisplay(dbName);
                    if (!d) return;
                    d.animation.play("idle"); this._arm = d; place(d);
                    try { const b = d.getLocalBounds(); fit(d, b.width * sc, b.height * sc); } catch (er) { /* ignore */ }
                };
                DragonbonesManager.loadArmature(dbName, build);
            } else if (e.battlerName) {
                const bmp = ImageManager.loadEnemy(e.battlerName), s = new Sprite(bmp); s.anchor.set(0.5, 1); place(s); s.scale.set(1); s.visible = false;
                bmp.addLoadListener(() => { if (this._enemy !== e) return; fit(s, bmp.width, bmp.height); s.visible = true; });
            }
        }
    }

    class Scene_LRBestiary extends Scene_MenuBase {
        create() {
            super.create();
            if (BOOK) return this.createBook();
            const lw = 300, top = this.mainAreaTop(), H = this.mainAreaHeight();
            const vw = Graphics.boxWidth - lw, vh = Math.floor(H * 0.55);
            this._list = new Window_LRBestiaryList(new Rectangle(0, top, lw, H));
            this._list.setHandler("cancel", this.popScene.bind(this));
            this.addWindow(this._list);
            this._view = new Sprite_LRBestiaryView(vw, vh); this._view.x = lw; this._view.y = top;
            this.addChild(this._view);
            this._info = new Window_LRBestiaryInfo(new Rectangle(lw, top + vh, vw, H - vh));
            this.addWindow(this._info);
            this._list.setViewer({ setEnemy: e => { this._view.setEnemy(e); this._info.setEnemy(e); } });
            if (debugOn()) {
                const t = new Sprite(new Bitmap(160, 32));
                t.bitmap.fontSize = 18; t.bitmap.textColor = "#ff6060";
                t.bitmap.drawText("[DEBUG] ทุกตัว", 0, 0, 160, 32, "right");
                t.x = Graphics.boxWidth - 170; t.y = this.mainAreaTop() + 4;
                this.addChild(t);
            }
        }
        helpAreaHeight() { return 0; }
        createBook() {
            const ox = Math.floor((Graphics.boxWidth - 1104) / 2), oy = Math.floor((Graphics.boxHeight - 624) / 2);
            const under = sp => this.addChildAt(sp, this.children.indexOf(this._windowLayer));
            const bk = new Sprite(ImageManager.loadPicture(BOOK)); bk.x = ox; bk.y = oy;
            under(bk);
            const VW = 664, VH = 368, VX = ox + 408, VY = oy + 22;
            const view = new Sprite_LRBestiaryView(VW, VH); view.x = VX; view.y = VY;
            under(view); this._view = view;
            if (FRAME) {
                const fw = new Window_Base(new Rectangle(VX - 14, VY - 14, VW + 28, VH + 28));
                fw.windowskin = ImageManager.loadSystem(FRAME); fw.backOpacity = 0; fw.opacity = 255;
                this.addWindow(fw); this._frameWin = fw;
            } else {
                const fr = new Sprite(new Bitmap(VW + 12, VH + 12)), c = fr.bitmap.context;
                c.strokeStyle = "rgba(58,40,22,0.8)"; c.lineWidth = 3; c.strokeRect(2, 2, VW + 8, VH + 8);
                c.strokeStyle = "rgba(122,59,18,0.45)"; c.lineWidth = 1; c.strokeRect(7, 7, VW - 2, VH - 2);
                fr.bitmap.baseTexture.update(); fr.x = VX - 6; fr.y = VY - 6; under(fr);
            }
            this._list = new Window_LRBookList(new Rectangle(ox + 8, oy + 10, 348, 404));
            this._list.setHandler("cancel", this.popScene.bind(this));
            this.addWindow(this._list);
            this._stats = new Window_LRBookStats(new Rectangle(ox + 12, oy + 424, 340, 190));
            this.addWindow(this._stats);
            this._info = new Window_LRBookInfo(new Rectangle(ox + 392, oy + 412, 704, 212));
            this.addWindow(this._info);
            this._list.setViewer({ setEnemy: e => { this._view.setEnemy(e); this._info.setEnemy(e); this._stats.setEnemy(e); } });
            if (debugOn()) {
                const t = new Sprite(new Bitmap(160, 32));
                t.bitmap.fontSize = 18; t.bitmap.textColor = "#ff6060";
                t.bitmap.drawText("[DEBUG] ทุกตัว", 0, 0, 160, 32, "right");
                t.x = ox + 1104 - 200; t.y = oy + 26; this.addChild(t);
            }
            this._lrBook = true;
        }
        isMenuButtonAssistEnabled() { return BOOK ? false : (super.isMenuButtonAssistEnabled ? super.isMenuButtonAssistEnabled() : false); }
    }

    // ---------------- แบบสมุด (ใช้ภาพ Bestiary_Book) ----------------
    const inkWindow = W => class extends W {
        initialize(rect) { super.initialize(rect); this.opacity = 0; }
        resetTextColor() { this.changeTextColor(this._lrInk || INK); this.changeOutlineColor("rgba(0,0,0,0)"); }
        resetFontSettings() { super.resetFontSettings(); this.contents.outlineWidth = 0; this.resetTextColor(); }
    };
    class Window_LRBookList extends inkWindow(Window_LRBestiaryList) {
        drawItemBackground(i) {
            const r = this.itemRect(i), c = this.contents;
            if (i === this.index()) {
                const g = c.context.createLinearGradient(r.x, 0, r.x + r.width, 0);
                g.addColorStop(0, "rgba(122,59,18,0.32)"); g.addColorStop(1, "rgba(122,59,18,0)");
                c.context.fillStyle = g; c.context.fillRect(r.x + 2, r.y + 3, r.width - 4, r.height - 6); c.baseTexture.update();
            }
            c.fillRect(r.x + 6, r.y + r.height - 2, r.width - 12, 1, "rgba(58,40,22,0.25)");
        }
        select(i) { const old = this.index(); super.select(i); if (old !== i && this.contents) this.refresh(); }
        _updateCursor() { super._updateCursor(); this._cursorSprite.alpha = 0; }
        drawItem(i) {
            const e = this._data[i], r = this.itemLineRect(i), ok = this.isKnown(e);
            if (!ok && !SHOW_UNKNOWN) return;
            this.resetFontSettings();
            if (!ok) this.changeTextColor(INK_GREY);
            this.drawText(ok ? e.name : "？？？", r.x, r.y, r.width - 48);
            if (ok) { this.changeTextColor(INK2); this.contents.fontSize = 18; this.drawText("×" + (known()[e.id] || 0), r.x, r.y, r.width, "right"); }
            this.resetFontSettings();
        }
    }
    class Window_LRBookStats extends inkWindow(Window_Base) {
        initialize(rect) { super.initialize(rect); this._lrInk = "#f1ead8"; }
        setEnemy(e) {
            this.contents.clear(); this.resetFontSettings();
            if (!e) { this.changeTextColor("#cfc8b4"); this.drawText("？？？", 0, this.innerHeight / 2 - 18, this.innerWidth, "center"); return; }
            const p = e.params, rows = [["HP", p[0]], ["MP", p[1]], ["ATK", p[2]], ["DEF", p[3]], ["MAT", p[4]], ["MDF", p[5]], ["AGI", p[6]], ["LUK", p[7]]];
            const lh = 30, cw = this.innerWidth / 2;
            rows.forEach((r, i) => {
                const x = (i % 2) * cw, y = Math.floor(i / 2) * lh;
                this.contents.fontSize = 16; this.changeTextColor("#e6c36a"); this.drawText(r[0], x + 4, y, 50);
                this.contents.fontSize = 20; this.changeTextColor("#f1ead8"); this.drawText(String(r[1]), x, y, cw - 10, "right");
            });
            const sh = (e.note.match(/<Break Shields:\s*(\d+)>/i) || [])[1];
            this.contents.fontSize = 16;
            const y = 4 * lh + 4;
            this.changeTextColor("#e6c36a"); this.drawText("โล่", 4, y, 60);
            this.changeTextColor("#f1ead8"); this.drawText(sh ? sh : "-", 40, y, 50);
            this.changeTextColor("#e6c36a"); this.drawText("ล้มแล้ว", cw + 4, y, 70);
            this.changeTextColor("#f1ead8"); this.drawText(String(known()[e.id] || 0), cw, y, cw - 10, "right");
            this.resetFontSettings();
        }
    }
    class Window_LRBookInfo extends inkWindow(Window_Base) {
        setEnemy(e) {
            this.contents.clear(); this.resetFontSettings();
            if (!e) { this.changeTextColor(INK_GREY); this.drawText("ยังไม่เคยพบมอนสเตอร์ตัวนี้", 0, 40, this.innerWidth, "center"); return; }
            this.contents.fontSize = 28; this.changeTextColor(INK_RED); this.drawText(e.name, 0, -2, this.innerWidth);
            const rates = {};
            for (const t of e.traits) if (t.code === 11) rates[t.dataId] = t.value;
            const el = id => $dataSystem.elements[id];
            const weak = Object.keys(rates).filter(k => rates[k] > 1).map(Number);
            const res = Object.keys(rates).filter(k => rates[k] < 1 && rates[k] > 0).map(Number);
            const nul = Object.keys(rates).filter(k => rates[k] === 0).map(Number);
            this.contents.fontSize = 17;
            let x = 0; const y = 34;
            const seg = (label, col, ids) => {
                if (!ids.length) return;
                this.changeTextColor(col); this.drawText(label, x, y + 2, 90); x += this.textWidth(label) + 6;
                for (const id of ids) {
                    if (EL_ICON[id]) { this.drawIcon(EL_ICON[id], x, y); x += ImageManager.iconWidth + 2; }
                    else { this.changeTextColor(INK); const t = $dataSystem.elements[id]; this.drawText(t, x, y + 2, 80); x += this.textWidth(t) + 6; }
                }
                x += 18;
            };
            seg("จุดอ่อน", INK_RED, weak); seg("ต้านทาน", INK_BLUE, res); seg("ไม่ระคาย", INK_GREY, nul);
            this.resetFontSettings();
            this.drawTextEx("<WordWrap>\\FS[18]" + (lore(e) || "..."), 0, 72, this.innerWidth);
        }
        // ตัวอักษรใน drawTextEx เป็นสีหมึก
        processColorChange(i) { if (Number(i) === 0) this.resetTextColor(); else super.processColorChange(i); }
    }
    window.Scene_LRBestiary = Scene_LRBestiary;

    // เมนูหลัก (ถ้าไม่มี VisuMZ_2_Bestiary ใช้ช่อง bestiary ของ MainMenuCore)
    if (!Imported.VisuMZ_2_Bestiary) {
        TextManager.BestiaryMenuCommand = CMD;
        Window_MenuCommand.prototype.isBestiaryCommandVisible = function() { return true; };
        Window_MenuCommand.prototype.isBestiaryCommandEnabled = function() { return true; };
        Scene_Menu.prototype.commandBestiary = function() { SceneManager.push(Scene_LRBestiary); };
    }
})();
