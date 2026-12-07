/*:
 * @target MZ
 * @plugindesc v1.3 [ทดสอบเท่านั้น] วาร์ปไปแมพไหนก็ได้ (F10) + ปรับเลเวลปาร์ตี้ (Shift+F10 / PageUp-PageDown) + เปิด/ปิดเซนเซอร์ศัตรู (Ctrl+F10) ทำงานเฉพาะ Playtest
 * @author LR
 *
 * @param Key
 * @text ปุ่มเปิดเมนูวาร์ป (keyCode)
 * @desc 121 = F10 , 119 = F8
 * @type number
 * @default 121
 *
 * @help
 * ใช้ตอนทดสอบเกมจาก RPG Maker MZ (Playtest) เท่านั้น เกมที่ Deploy แล้วกดไม่ได้
 *
 * กด F10 บนแมพ หรือบนหน้า Title (เริ่มเกมใหม่แล้ววาร์ปเลย)
 *  1) เลือกแมพ (รายชื่อจาก MapInfos)
 *  2) เลือกจุดลง: จุดที่อีเวนต์ย้ายฉาก (Transfer Player) ในเกมพาเข้ามาแมพนี้
 *     + จุดเริ่มเกม + กลางแมพ
 *  ถ้าจุดลงเดินไม่ได้ (Region 11 / ผนัง) จะขยับไปช่องที่เดินได้ใกล้ที่สุดให้เอง
 *
 * ไม่แก้ Switch/Variable ใดๆ (ถ้าฉากต้องใช้ Switch ให้ตั้งเองด้วย F9)
 *
 * v1.1 เปิดได้ทุกจังหวะ (แม้มีข้อความ/คัตซีนค้างอยู่ — จะตัดอีเวนต์ทิ้งแล้วเปิดเมนู)
 *   ปุ่มเปิด:  F10  หรือ  Shift+F9  (โน้ตบุ๊กบางรุ่นต้องกด Fn+F10)
 *   ในหน้า Debug (F9): กด W หรือ F10 → เมนูวาร์ป (มีบอกที่หัวหน้าจอ)
 *
 * v1.2 ปรับเลเวล (Debug)
 *   Shift+F10 บนแมพ / ในหน้า F9 กด L / ในเมนูวาร์ปเลือก "★ ปรับเลเวล" → หน้าปรับเลเวล
 *     ← → = Lv −1/+1 · Shift+← → = −10/+10 · OK = ฟื้น HP/MP เต็ม · แถวบนสุด = ทั้งปาร์ตี้
 *   บนแมพ: PageUp = ทั้งปาร์ตี้ Lv +1 · PageDown = Lv −1 (กด Shift ค้าง = ±10) มีป้ายบอกมุมซ้ายบน
 *   ไม่โชว์ข้อความเลเวลอัป ; สกิลที่เรียนตามเลเวลได้/หายตามปกติของ MZ
 *
 * v1.3 เปิด/ปิดระบบเซนเซอร์ศัตรู (LR_EnemySense)
 *   Ctrl+F10 บนแมพ / ในหน้า F9 กด E / ในเมนูวาร์ปเลือก "★ เซนเซอร์ศัตรู" → สลับเปิด/ปิด มีป้ายบอกมุมซ้ายบน
 *   ค่าที่สลับเก็บในเซฟ ($gameSystem._lrSenseOff — ตัวเดียวกับคำสั่งปลั๊กอิน Enable/Disable ของ LR_EnemySense)
 *   ถ้ายังไม่ได้ลงทะเบียน LR_EnemySense ใน Plugin Manager ป้ายจะบอก "ยังไม่ได้เปิดปลั๊กอิน"
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_DebugWarp");
    const KEY = Number(P.Key || 121);
    const SYM = "lrDebugWarp";
    Input.keyMapper[KEY] = SYM;
    const enabled = () => $gameTemp && $gameTemp.isPlaytest();

    const loadJson = src => {
        try {
            const x = new XMLHttpRequest();
            x.open("GET", "data/" + src, false);
            x.overrideMimeType("application/json");
            x.send();
            return (x.status === 200 || x.status === 0) && x.responseText ? JSON.parse(x.responseText) : null;
        } catch (e) { return null; }
    };
    const mapFile = id => "Map" + String(id).padStart(3, "0") + ".json";
    const mapName = id => { const i = $dataMapInfos[id]; return i ? i.name : "Map" + id; };

    // จุดลงทั้งหมดจากคำสั่ง Transfer Player (201) ในทุกแมพ + Common Event
    let ENTRIES = null;
    const collect = () => {
        if (ENTRIES) return ENTRIES;
        ENTRIES = {};
        const add = (mid, x, y, d, label) => {
            const a = (ENTRIES[mid] = ENTRIES[mid] || []);
            if (!a.some(e => e.x === x && e.y === y)) a.push({ x, y, d: d || 2, label });
        };
        const scan = (list, label) => {
            for (const c of list || []) {
                if (c.code === 201 && c.parameters[0] === 0) add(c.parameters[1], c.parameters[2], c.parameters[3], c.parameters[4], label);
            }
        };
        for (const info of $dataMapInfos) {
            if (!info) continue;
            const m = loadJson(mapFile(info.id));
            if (!m) continue;
            for (const e of m.events || []) {
                if (!e) continue;
                for (const pg of e.pages) scan(pg.list, "จาก " + info.name.replace(/^MAP\d+_?/i, "") + " / EV" + String(e.id).padStart(3, "0"));
            }
        }
        for (const ce of $dataCommonEvents || []) if (ce) scan(ce.list, "จาก CE" + ce.id + " " + ce.name);
        return ENTRIES;
    };

    class Window_LRWarp extends Window_Command {
        initialize(rect, items) { this._items = items; super.initialize(rect); }
        makeCommandList() { for (const it of this._items) this.addCommand(it.text, "ok", true, it); }
    }

    class Scene_LRDebugWarp extends Scene_MenuBase {
        create() {
            super.create();
            const r = new Rectangle(Graphics.boxWidth / 2 - 380, 72, 760, Graphics.boxHeight - 96);
            const maps = $dataMapInfos.filter(Boolean).sort((a, b) => a.order - b.order)
                .map(i => ({ text: "Map" + String(i.id).padStart(3, "0") + "  " + i.name, id: i.id }));
            if ($gameParty && $gameParty.allMembers().length) maps.unshift({ text: "★ ปรับเลเวล (Lv ±)", id: -1 });   // v1.2
            if ($gameSystem) maps.unshift({ text: senseLabel(), id: -2 });   // v1.3
            this._mapWin = new Window_LRWarp(r, maps);
            this._mapWin.setHandler("ok", this.onMap.bind(this));
            this._mapWin.setHandler("cancel", this.popScene.bind(this));
            const cur = maps.findIndex(m => m.id === ($gameMap ? $gameMap.mapId() : 0));
            if (cur >= 0) this._mapWin.select(cur);
            this.addWindow(this._mapWin);
        }
        onMap() {
            const id = this._mapWin.currentExt().id;
            if (id === -1) { SceneManager.push(Scene_LRDebugLevel); return; }   // v1.2
            if (id === -2) {   // v1.3 สลับเซนเซอร์ศัตรู
                senseToggle(); SoundManager.playOk();
                this._mapWin.currentExt().text = senseLabel(); this._mapWin.refresh(); this._mapWin.activate(); return;
            }
            const list = (collect()[id] || []).map(e => ({ text: `(${e.x},${e.y})  ${e.label}`, e }));
            if ($dataSystem.startMapId === id) list.unshift({ text: `(${$dataSystem.startX},${$dataSystem.startY})  จุดเริ่มเกม`, e: { x: $dataSystem.startX, y: $dataSystem.startY, d: 2 } });
            const m = loadJson(mapFile(id));
            if (m) list.push({ text: "กลางแมพ (หาช่องที่เดินได้ให้)", e: { x: m.width >> 1, y: m.height >> 1, d: 2 } });
            if (!list.length) { SoundManager.playBuzzer(); this._mapWin.activate(); return; }
            this._mapId = id;
            const r = this._mapWin;
            const rect = new Rectangle(r.x + 40, r.y + 40, r.width - 80, Math.min(r.height - 80, list.length * 44 + 32));
            this._ptWin = new Window_LRWarp(rect, list);
            this._ptWin.setHandler("ok", this.onPoint.bind(this));
            this._ptWin.setHandler("cancel", () => { this._windowLayer.removeChild(this._ptWin); this._ptWin = null; this._mapWin.activate(); });
            this.addWindow(this._ptWin);
            this._ptWin.activate(); this._ptWin.select(0);
        }
        onPoint() {
            const e = this._ptWin.currentExt().e;
            if (!$gameMap || !$gameMap.mapId()) DataManager.setupNewGame();
            $gamePlayer.reserveTransfer(this._mapId, e.x, e.y, e.d || 2, 0);
            $gameTemp._lrWarpFix = true;
            if (window.mz3d) mz3d.needClearMap = true;
            SceneManager.goto(Scene_Map);
        }
    }
    window.Scene_LRDebugWarp = Scene_LRDebugWarp;

    // ---- v1.2 ปรับเลเวล ----
    const lvAdd = (actors, d) => {
        let ch = false;
        for (const a of actors) {
            const nv = Math.max(1, Math.min(a.maxLevel(), a.level + d));
            if (nv !== a.level) { a.changeLevel(nv, false); ch = true; }
        }
        if (ch) $gamePlayer.refresh();
        return ch;
    };
    class Window_LRLevel extends Window_Command {
        makeCommandList() {
            this.addCommand("ทั้งปาร์ตี้", "ok", true, null);
            for (const a of $gameParty.allMembers()) this.addCommand(a.name(), "ok", true, a);
        }
        drawItem(i) {
            const r = this.itemLineRect(i), a = this._list[i].ext, mem = $gameParty.allMembers();
            this.resetTextColor();
            this.drawText(a ? a.name() : "★ ทั้งปาร์ตี้", r.x, r.y, r.width - 300);
            if (a) {
                this.changeTextColor(ColorManager.systemColor());
                this.drawText(`HP ${a.hp}/${a.mhp}`, r.x + r.width - 470, r.y, 170, "right");
                this.resetTextColor();
            }
            const lv = a ? a.level : (mem.length ? Math.round(mem.reduce((t, m) => t + m.level, 0) / mem.length) : 1);
            this.drawText(`◀  Lv ${lv}${a ? "" : " (เฉลี่ย)"}  ▶`, r.x + r.width - 280, r.y, 280, "right");
        }
        lrAdd(d) {
            const a = this.currentExt();
            if (lvAdd(a ? [a] : $gameParty.allMembers(), d)) { SoundManager.playCursor(); this.refresh(); }
            else SoundManager.playBuzzer();
        }
        cursorRight() { this.lrAdd(Input.isPressed("shift") ? 10 : 1); }
        cursorLeft() { this.lrAdd(Input.isPressed("shift") ? -10 : -1); }
    }
    class Scene_LRDebugLevel extends Scene_MenuBase {
        create() {
            super.create();
            const hr = new Rectangle(Graphics.boxWidth / 2 - 380, 8, 760, this.calcWindowHeight(1, false));
            this._help = new Window_Help(hr);
            this._help.setText("← → Lv ±1   Shift+← → ±10   OK = ฟื้น HP/MP เต็ม   Esc = กลับ");
            this.addWindow(this._help);
            const n = $gameParty.allMembers().length + 1;
            const r = new Rectangle(Graphics.boxWidth / 2 - 380, hr.y + hr.height + 8, 760, Math.min(Graphics.boxHeight - hr.height - 24, this.calcWindowHeight(n, true)));
            this._win = new Window_LRLevel(r);
            this._win.setHandler("ok", () => {
                const a = this._win.currentExt();
                for (const m of a ? [a] : $gameParty.allMembers()) m.recoverAll();
                SoundManager.playRecovery(); this._win.refresh(); this._win.activate();
            });
            this._win.setHandler("cancel", this.popScene.bind(this));
            this.addWindow(this._win);
        }
    }
    window.Scene_LRDebugLevel = Scene_LRDebugLevel;
    // ป้ายบอกเลเวลบนแมพ (PageUp/PageDown)
    const dbgToast = text => {
        const sc = SceneManager._scene; if (!(sc instanceof Scene_Map)) return;
        let t = sc._lrLvToast;
        if (!t) {
            t = sc._lrLvToast = new Sprite(new Bitmap(520, 40)); t.x = 8; t.y = 56; sc.addChild(t);
        }
        const b = t.bitmap; b.clear(); b.fillRect(0, 0, 520, 40, "rgba(0,0,0,0.6)");
        b.fontSize = 20; b.drawText("[Debug] " + text, 10, 0, 500, 40);
        t.opacity = 255; t._lrLife = 150;
    };
    const lvToast = () => dbgToast($gameParty.allMembers().map(a => `${a.name()} Lv${a.level}`).join("  "));
    // ---- v1.3 เซนเซอร์ศัตรู ----
    const senseLoaded = () => !!window.LR_EnemySense;
    const senseOn = () => !($gameSystem && $gameSystem._lrSenseOff);
    const senseLabel = () => "★ เซนเซอร์ศัตรู: " + (senseOn() ? "เปิด" : "ปิด") + (senseLoaded() ? "" : " (ยังไม่ได้เปิดปลั๊กอิน)");
    const senseToggle = () => { $gameSystem._lrSenseOff = senseOn(); return senseOn(); };

    // ลงแล้วถ้าช่องเดินไม่ได้ → หาช่องใกล้สุดที่เดินได้
    const walkable = (x, y) => $gameMap.isValid(x, y) && $gameMap.regionId(x, y) !== 11 &&
        [2, 4, 6, 8].some(d => $gameMap.isPassable(x, y, d)) && !$gameMap.eventsXyNt(x, y).some(ev => ev.isNormalPriority());
    const _onLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function() {
        _onLoaded.call(this);
        if (!$gameTemp._lrWarpFix) return;
        $gameTemp._lrWarpFix = false;
        const px = $gamePlayer.x, py = $gamePlayer.y;
        if (walkable(px, py)) return;
        for (let r = 1; r < 40; r++) {
            for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
                if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
                if (walkable(px + dx, py + dy)) { $gamePlayer.locate(px + dx, py + dy); return; }
            }
        }
    };

    // v1.1 อ่านปุ่มจากคีย์บอร์ดโดยตรง (ไม่พึ่ง Input.keyMapper ที่ปลั๊กอินอื่นอาจเขียนทับ)
    let wantOpen = false, wantLevel = false, wantSense = false, lvDelta = 0;
    window.addEventListener("keydown", e => {
        if (!enabled()) return;
        const k = e.keyCode;
        const sc = SceneManager._scene;
        // v1.2 เลเวล: Shift+F10 (แมพ) / L (หน้า F9) / PageUp-PageDown (แมพ)
        if ((k === KEY && e.shiftKey && sc instanceof Scene_Map) || (k === 76 && sc instanceof Scene_Debug)) { wantLevel = true; e.preventDefault(); return; }
        if ((k === KEY && e.ctrlKey && sc instanceof Scene_Map) || (k === 69 && sc instanceof Scene_Debug)) { wantSense = true; e.preventDefault(); return; }   // v1.3
        if ((k === 33 || k === 34) && sc instanceof Scene_Map) { lvDelta += (k === 33 ? 1 : -1) * (e.shiftKey ? 10 : 1); e.preventDefault(); return; }
        if (!(sc instanceof Scene_Map || sc instanceof Scene_Debug || sc instanceof Scene_Title)) return;
        if (k === KEY || (k === 120 && e.shiftKey) || (k === 87 && sc instanceof Scene_Debug)) {
            wantOpen = true;
            if (k === 120 && e.shiftKey) e.stopImmediatePropagation();
            e.preventDefault();
        }
    }, true);
    const takeOpen = () => { const w = wantOpen || Input.isTriggered(SYM); wantOpen = false; return w; };

    const _mapUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _mapUpdate.call(this);
        if (this._lrLvToast && this._lrLvToast._lrLife > 0 && --this._lrLvToast._lrLife < 30) this._lrLvToast.opacity = this._lrLvToast._lrLife * 8.5;
        if (enabled() && wantSense) { wantSense = false; senseToggle(); SoundManager.playOk(); dbgToast(senseLabel().replace("★ ", "")); }   // v1.3
        if (enabled() && lvDelta) { const d = lvDelta; lvDelta = 0; if (lvAdd($gameParty.allMembers(), d)) SoundManager.playCursor(); else SoundManager.playBuzzer(); lvToast(); }
        if (enabled() && wantLevel && !SceneManager.isSceneChanging() && !$gamePlayer.isTransferring()) {
            wantLevel = false; wantOpen = false;
            if ($gameMessage.isBusy()) $gameMessage.clear();
            if ($gameMap._interpreter.isRunning()) $gameMap._interpreter.clear();
            SoundManager.playOk(); SceneManager.push(Scene_LRDebugLevel); return;
        }
        if (enabled() && takeOpen() && !SceneManager.isSceneChanging() && !$gamePlayer.isTransferring()) {
            // ตัดข้อความ/อีเวนต์ที่ค้าง แล้วเปิดเมนู
            if ($gameMessage.isBusy()) $gameMessage.clear();
            if ($gameMap._interpreter.isRunning()) $gameMap._interpreter.clear();
            SoundManager.playOk();
            SceneManager.push(Scene_LRDebugWarp);
        }
    };
    // หน้า Debug (F9)
    const _debugUpdate = Scene_Debug.prototype.update;
    Scene_Debug.prototype.update = function() {
        _debugUpdate.call(this);
        if (enabled() && wantLevel && !SceneManager.isSceneChanging()) { wantLevel = false; SoundManager.playOk(); SceneManager.push(Scene_LRDebugLevel); return; }
        if (enabled() && wantSense) { wantSense = false; senseToggle(); SoundManager.playOk(); if (this.refreshHelpWindow) this.refreshHelpWindow(); }   // v1.3
        if (enabled() && takeOpen() && !SceneManager.isSceneChanging()) {
            SoundManager.playOk();
            SceneManager.goto(Scene_LRDebugWarp);
        }
    };
    const _debugHelp = Scene_Debug.prototype.helpText;
    Scene_Debug.prototype.helpText = function() {
        return _debugHelp.call(this) + "\nW / F10 = วาร์ป   L = เลเวล   E = เซนเซอร์ศัตรู (" + (senseOn() ? "เปิด" : "ปิด") + ")";
    };
    const _titleUpdate = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _titleUpdate.call(this);
        if (enabled() && !this._lrWarping && !SceneManager.isSceneChanging() && takeOpen()) {
            this._lrWarping = true;
            SoundManager.playOk();
            DataManager.setupNewGame();
            $gameTemp._isPlaytest = true;
            SceneManager.push(Scene_LRDebugWarp);
        }
    };
    // หน้า Title ของเกมนี้มีวิดีโอ/หน้าต่างที่ทำให้ isBusy ค้าง → ปล่อยให้เปลี่ยนฉากได้ทันทีเมื่อกด F10
    const _titleBusy = Scene_Title.prototype.isBusy;
    Scene_Title.prototype.isBusy = function() {
        return this._lrWarping ? false : _titleBusy.call(this);
    };
})();
