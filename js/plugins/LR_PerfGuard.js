//=============================================================================
// LR_PerfGuard.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.0 ลดภาระแมพ (ดันเจี้ยน): เงาคบไฟไม่ใช้ฟิลเตอร์ + ข้ามของนอกจอ + ข้ามอีเวนต์ไม่มีภาพ (หน้าตาเกมเหมือนเดิม)
 * @author LR
 * @orderAfter LR_TorchShadow
 * @orderAfter LR_MapMist
 * @orderAfter MOG_Footsteps
 * @orderAfter MOG_CharDustTrail
 *
 * @param ShadowTint
 * @text เงาคบไฟใช้ tint แทนฟิลเตอร์
 * @desc เงาสีดำแบบเดิม แต่ไม่สร้าง ColorFilter ต่อเงา (ลดการวาดซ้ำทั้งภาพ)
 * @type boolean
 * @default true
 *
 * @param CullMargin
 * @text ขอบนอกจอที่ยังวาด (px)
 * @desc ของที่อยู่นอกจอเกินระยะนี้ จะไม่ถูกวาดและไม่คำนวณเงา (ตรรกะเกมยังทำงานปกติ)
 * @type number
 * @default 96
 *
 * @param SkipNoImage
 * @text ข้ามรอยเท้า/ฝุ่นของอีเวนต์ที่ไม่มีภาพ
 * @type boolean
 * @default true
 *
 * @param Log
 * @text พิมพ์สรุปลง Console ตอนเข้าแมพ
 * @type boolean
 * @default false
 *
 * @help
 * ไม่ต้องตั้งค่าอะไร ใส่ท้ายรายการปลั๊กอินแล้วใช้ได้ทุกแมพ
 *
 * 1) LR_TorchShadow: เงาเดิมใช้ setBlendColor = ColorFilter 1 ตัวต่อเงา (วาดผ่านฟิลเตอร์ทีละเงา)
 *    → เปลี่ยนเป็น tint สีดำ (หน้าตาเหมือนเดิม ไม่มีฟิลเตอร์)
 *    → ตัวละครที่อยู่นอกจอ ไม่คำนวณ/ไม่วาดเงา
 * 2) LR_MapMist: ก้อนหมอกนอกจอ ไม่วาด (ยังลอย/จางตามเดิม)
 * 3) ตัวละครนอกจอ ไม่วาด (renderable) — ตำแหน่ง/อีเวนต์/การชนทำงานปกติ
 * 4) MOG_Footsteps / MOG_CharDustTrail: อีเวนต์ที่ไม่มีภาพ (จุดชน/ทางออก/ทริกเกอร์) ไม่คำนวณรอยเท้า/ฝุ่น
 *
 * ปิดเฉพาะแมพ: Note แผนที่ <LR PerfGuard: Off>   (แมพที่กำลังแสดงเป็น 3D ปิดให้อัตโนมัติ)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_PerfGuard");
    const bool = (v, d) => (v === undefined || v === "" ? d : String(v) === "true");
    const SHADOW_TINT = bool(P.ShadowTint, true);
    const MARGIN = Number(P.CullMargin === undefined || P.CullMargin === "" ? 96 : P.CullMargin);
    const SKIP_NOIMG = bool(P.SkipNoImage, true);
    const LOG = bool(P.Log, false);

    // แมพ 3D (MZ3D ทำงานอยู่) = ไม่ยุ่ง เพราะตำแหน่งบนจอ 2D ไม่ตรงกับภาพ 3D
    const in3D = () => { try { return !!(window.mz3d && typeof mz3d.isDisabled === "function" && !mz3d.isDisabled()); } catch (e) { return false; } };
    const mapOff = () => in3D() || !!($dataMap && $dataMap.meta && /^\s*off\s*$/i.test(String($dataMap.meta["LR PerfGuard"] || "")));
    const onScreen = (x, y, w, h) => x + w / 2 > -MARGIN && x - w / 2 < Graphics.width + MARGIN &&
        y > -MARGIN && y - h < Graphics.height + MARGIN;
    const noImage = ch => ch instanceof Game_Event && !ch.characterName() && !(ch.tileId() > 0);

    // ---- เงาคบไฟ ----
    const patchShadow = s => {
        if (s._lrPG) return;
        s._lrPG = true;
        if (SHADOW_TINT) {
            s._blendColor = [0, 0, 0, 0];
            s._colorFilter = null;
            s.filters = null;
            s.tint = 0x000000;
        }
        const upd = s.update;
        s.update = function() {
            const cs = this._cs;
            if (!mapOff() && cs) {
                const w = cs.patternWidth ? cs.patternWidth() : 48, h = cs.patternHeight ? cs.patternHeight() : 48;
                if (!onScreen(cs.x, cs.y, w * 2.5, h * 2.5)) { this.visible = false; return; }
            }
            upd.call(this);
        };
    };

    // ---- หมอก ----
    const patchMist = s => {
        if (s._lrPG) return;
        s._lrPG = true;
        const upd = s.update;
        s.update = function() {
            upd.call(this);
            if (mapOff()) { this.renderable = true; return; }
            const bw = this.bitmap ? this.bitmap.width * Math.abs(this.scale.x) : 256;
            const bh = this.bitmap ? this.bitmap.height * Math.abs(this.scale.y) : 256;
            this.renderable = onScreen(this.x, this.y + bh / 2, bw, bh);
        };
    };

    // ---- ตัวละครนอกจอ ----
    const _scUpdate = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _scUpdate.call(this);
        if (mapOff() || !this._character || this._character === $gamePlayer) { this.renderable = true; return; }
        const w = this.patternWidth ? this.patternWidth() : 48, h = this.patternHeight ? this.patternHeight() : 48;
        this.renderable = onScreen(this.x, this.y, Math.max(w, 48) * Math.abs(this.scale.x || 1), Math.max(h, 48) * Math.abs(this.scale.y || 1) * 1.5);
    };

    const _cc = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _cc.call(this);
        this._lrPGPatched = false;
    };
    // อีกหลายปลั๊กอินสร้างสไปรต์ต่อท้าย createCharacters → แพตช์ตอน update ครั้งแรก (และเมื่อมีสไปรต์ใหม่)
    const _ssUpdate = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        if (this._tilemap && this._lrPGCount !== this._tilemap.children.length) {
            this._lrPGCount = this._tilemap.children.length;
            let ns = 0, nm = 0;
            for (const c of this._tilemap.children) {
                const n = c.constructor && c.constructor.name;
                if (n === "Sprite_LRTorchShadow") { patchShadow(c); ns++; }
                else if (n === "Sprite_LRMist") { patchMist(c); nm++; }
            }
            if (LOG) console.log("LR_PerfGuard map " + $gameMap.mapId() + ": shadows " + ns + ", mist " + nm);
        }
        _ssUpdate.call(this);
    };

    // ---- รอยเท้า / ฝุ่น ของอีเวนต์ที่ไม่มีภาพ ----
    if (SKIP_NOIMG) {
        for (const fn of ["updateFootSteps", "updateDusTrail"]) {
            const orig = Game_CharacterBase.prototype[fn];
            if (typeof orig !== "function") continue;
            Game_CharacterBase.prototype[fn] = function() {
                if (noImage(this) && !mapOff()) return;
                return orig.apply(this, arguments);
            };
        }
    }
})();


// =============================================================================
// [2026-11-12] LR_PerfLog — ตัวจดบันทึกความลื่นบนเครื่องจริง (ทำงานเฉพาะตอนเทสต์เล่นจาก RPG Maker MZ)
// ทุก ~2 วินาที เขียน 1 บรรทัดลง perf_log.txt ในโฟลเดอร์เกม: FPS จริง · เวลาคำนวณ/วาดต่อเฟรม · คำสั่งวาด · ของบนจอ · ฟิลเตอร์ · แมพ/กองศัตรู
// บรรทัดแรกของแต่ละรอบ = ข้อมูลเครื่อง (ชื่อการ์ดจอที่เกมใช้ · ขนาดจอ · อัตราขยาย · แบตเตอรี่)
// ปิดได้: พิมพ์ LR_PerfLog.on = false ใน Console · ไม่เขียนไฟล์ในเกมที่ส่งออกแล้ว (ไม่ใช่โหมดเทสต์)
// =============================================================================
(() => {
    "use strict";
    const L = window.LR_PerfLog = { on: true, rows: [], file: null };
    let fs = null;
    try {
        if (Utils.isNwjs() && Utils.isOptionValid("test")) {
            fs = require("fs"); const path = require("path");
            L.file = path.join(path.dirname(process.mainModule.filename), "perf_log.txt");
            try { if (fs.existsSync(L.file) && fs.statSync(L.file).size > 400000) fs.writeFileSync(L.file, ""); } catch (e) { /* ไม่เป็นไร */ }
        }
    } catch (e) { fs = null; }
    const now = () => performance.now();
    const put = row => {
        L.rows.push(row); if (L.rows.length > 60) L.rows.shift();
        if (fs && L.file) { try { fs.appendFile(L.file, JSON.stringify(row) + "\n", () => {}); } catch (e) { /* ไม่เป็นไร */ } }
    };
    const fresh = () => ({ n: 0, upd: 0, updMax: 0, tick: 0, tickMax: 0, dtMax: 0, reps: 0, draws: 0, t0: now() });
    let acc = fresh(), lastTick = 0, updThis = 0, drawsThis = 0, glHooked = false, headDone = false;

    const _updateMain = SceneManager.updateMain;
    SceneManager.updateMain = function() {
        const a = now(); _updateMain.call(this); const d = now() - a;
        updThis += d; acc.reps++;
    };
    const hookGl = () => {
        try {
            const gl = Graphics._app && Graphics._app.renderer && Graphics._app.renderer.gl; if (!gl || glHooked) return;
            const de = gl.drawElements, da = gl.drawArrays;
            gl.drawElements = function() { drawsThis++; return de.apply(this, arguments); };
            gl.drawArrays = function() { drawsThis++; return da.apply(this, arguments); };
            glHooked = true;
        } catch (e) { glHooked = true; }
    };
    const head = () => {
        const h = { head: 1, time: new Date().toISOString(), ua: navigator.userAgent, cores: navigator.hardwareConcurrency, dpr: window.devicePixelRatio,
            win: window.innerWidth + "x" + window.innerHeight, screen: screen.width + "x" + screen.height, game: Graphics.width + "x" + Graphics.height };
        try {
            const R = Graphics._app.renderer, gl = R.gl; h.canvas = R.view.width + "x" + R.view.height; h.res = R.resolution;
            const e = gl.getExtension("WEBGL_debug_renderer_info");
            if (e) { h.gpu = gl.getParameter(e.UNMASKED_RENDERER_WEBGL); h.gpuVendor = gl.getParameter(e.UNMASKED_VENDOR_WEBGL); }
            h.webgl = gl.getParameter(gl.VERSION); h.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
        } catch (e) { h.glErr = String(e); }
        try { h.lite = !!(window.LR_WebLite && LR_WebLite.isOn && LR_WebLite.isOn()); } catch (e) { /* ไม่เป็นไร */ }
        put(h);
        try { if (navigator.getBattery) navigator.getBattery().then(b => put({ battery: 1, charging: b.charging, level: Math.round(b.level * 100) })).catch(() => {}); } catch (e) { /* ไม่เป็นไร */ }
    };
    const census = () => {
        let n = 0, vis = 0, fil = 0;
        const walk = (o, v) => { n++; const vv = v && o.visible; if (vv) { vis++; if (o.filters) for (const f of o.filters) if (f && f.enabled !== false) fil++; } const c = o.children; if (c) for (let i = 0; i < c.length; i++) walk(c[i], vv); };
        try { if (SceneManager._scene) walk(SceneManager._scene, true); } catch (e) { /* ไม่เป็นไร */ }
        return [n, vis, fil];
    };
    const flush = () => {
        const el = now() - acc.t0, n = acc.n; if (n < 1) { acc = fresh(); return; }
        const sc = SceneManager._scene, r1 = x => Math.round(x * 10) / 10, c = census();
        const row = { t: new Date().toISOString().slice(11, 19), scene: sc ? sc.constructor.name : "", fps: r1(n * 1000 / el), worstMs: r1(acc.dtMax),
            upd: r1(acc.upd / n), updMax: r1(acc.updMax), tick: r1(acc.tick / n), tickMax: r1(acc.tickMax), ren: r1(Math.max(0, acc.tick - acc.upd) / n),
            reps: r1(acc.reps / n), draws: Math.round(acc.draws / n), objs: c[0], vis: c[1], filters: c[2] };
        try { row.map = $gameMap ? $gameMap.mapId() : 0; if (sc && sc.constructor === Scene_Battle) row.troop = $gameTroop && $gameTroop._troopId; row.events = $gameMap && $gameMap.events ? $gameMap.events().length : 0; row.running = !!($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()); } catch (e) { /* ไม่เป็นไร */ }
        try { if (performance.memory) row.heapMB = Math.round(performance.memory.usedJSHeapSize / 1048576); row.lite = !!(window.LR_WebLite && LR_WebLite.isOn && LR_WebLite.isOn()); } catch (e) { /* ไม่เป็นไร */ }
        put(row); acc = fresh();
    };
    const _onTick = Graphics._onTick;
    Graphics._onTick = function(deltaTime) {
        if (!L.on) return _onTick.call(this, deltaTime);
        if (!glHooked) hookGl();
        const a = now(); if (lastTick) { const dt = a - lastTick; if (dt > acc.dtMax) acc.dtMax = dt; } lastTick = a;
        updThis = 0; drawsThis = 0;
        _onTick.call(this, deltaTime);
        const d = now() - a; acc.n++; acc.tick += d; if (d > acc.tickMax) acc.tickMax = d; acc.upd += updThis; if (updThis > acc.updMax) acc.updMax = updThis; acc.draws += drawsThis;
        if (!headDone && Graphics._app && SceneManager._scene && Graphics.width > 0 && acc.n > 30) { headDone = true; head(); }
        if (now() - acc.t0 >= 2000) flush();
    };
    L.snapshot = () => L.rows[L.rows.length - 1] || null;
})();
