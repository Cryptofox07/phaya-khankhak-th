/*:
 * @target MZ
 * @plugindesc v1.7 สวิตช์ 3D รวม: แมพที่มี <mz3d>enable(true)</mz3d> แสดงเป็น 3D / ปิดแล้วทุกแมพกลับเป็น 2D เดิม
 * @author LR
 * @orderAfter mz3d
 * @orderAfter LR_MZ3D_Compat
 *
 * @param Enable3D
 * @text เปิดแมพ 3D (สวิตช์รวม)
 * @desc false = ทุกแมพเป็น 2D เหมือนก่อนทำ 3D (ไม่ต้องแก้แมพ)
 * @type boolean
 * @default true
 *
 * @param Mode
 * @text ใช้ 3D ที่ไหน (v1.6)
 * @type select
 * @option all
 * @option cutscene
 * @option off
 * @desc all = ทุกแมพที่มีบล็อก mz3d ; cutscene = เฉพาะแมพที่มี <LR 3D Cutscene> ในโน้ต (แมพเล่นปกติเป็น 2D) ; off = 2D ทั้งเกม
 * @default cutscene
 *
 * @param Mobile3D
 * @text เปิด 3D บนมือถือ
 * @desc false = มือถือ/แท็บเล็ตเล่นแบบ 2D เสมอ (เบากว่า)
 * @type boolean
 * @default true
 *
 * @param OptionName
 * @text ชื่อในเมนูตั้งค่า
 * @desc ตัวเลือกเปิด/ปิด 3D ในหน้า Options (ว่าง = ไม่แสดง)
 * @default กราฟิก 3D
 *
 * @param ModelWait
 * @text รอโมเดลโหลดสูงสุด (เฟรม)
 * @desc ก่อนเปิดฉากแมพ 3D รอโมเดลในระยะ 20 ช่องโหลดเสร็จ (600 = 10 วิ)
 * @type number
 * @default 900
 *
 * @param Tilt3D
 * @text Tilt Shift ในแมพ 3D
 * @desc ค่า tiltScale ของ LN_FilmicFilter ตอนเป็น 3D (0 = ภาพชัดทั้งจอ, ว่าง = ใช้ค่าของแมพ)
 * @default 0
 *
 * @param StripTags
 * @text แท็ก Note ที่ปิดตอนเป็น 3D
 * @desc เอฟเฟกต์ 2D ที่วางตามพิกัดจอ จะไม่ตรงกับภาพ 3D (คั่นด้วย ,)
 * @default Overlay Color,Overlay Opacity,Torch Light,Tilt Shift Pixel Blur,Map Fog,Dust Trail,Water FX,LR Reflections
 *
 * @param StripBlocks
 * @text บล็อก Note ที่ปิดตอนเป็น 3D
 * @desc <ชื่อ> ... </ชื่อ> (คั่นด้วย , ; ใส่ * ท้ายชื่อ = ขึ้นต้นด้วย)
 * @default LR Ground,LR Parallax,LR Shadow,LR Light,LR Reflection,LR Fog*,preload
 *
 * @help
 * ทำให้แมพเป็น 3D: ใส่ในโน้ตแมพ
 *   <mz3d>
 *   enable(true)
 *   ...
 *   </mz3d>
 *   <LR 3D Sky: LR_FarHaze>      (เสริม) ภาพ parallax ที่ใช้ตอนเป็น 3D (ว่าง = ไม่มี)
 *   <LR 3D Keep: Dust Trail>     (เสริม) แท็กที่อยากเก็บไว้แม้เป็น 3D
 * ตอนเป็น 3D ปลั๊กอินจะ:
 *   - ปิดชั้นภาพ LR_ParallaxLayers อัตโนมัติ (Ground/Parallax/Shadow/Light/Reflection/Upper)
 *   - ปิดแท็ก/บล็อก 2D ตาม StripTags / StripBlocks
 *   - เปลี่ยน parallax เป็น <LR 3D Sky> (ภาพพื้น 2D ไม่ไปโผล่เป็นท้องฟ้า)
 * ตอนเป็น 2D (สวิตช์ปิด / มือถือ / ผู้เล่นปิด): ตัดบล็อก <mz3d> ทิ้ง → แมพทำงานเหมือนเดิมทุกอย่าง
 *   อีเวนต์โมเดล/ไฟ 3D (<mz3d: model(...)>, lamp) ไม่มีรูป จึงมองไม่เห็นใน 2D
 *
 * v1.6: Mode = cutscene (ค่าเริ่ม) — เล่นเกมเป็น 2D ภาพวาด HD ; 3D เฉพาะแมพคัตซีนที่ใส่ <LR 3D Cutscene>
 *       (ย้ายผู้เล่นไปแมพคัตซีนนั้นตอนเริ่มฉาก แล้วย้ายกลับ) ; ซ่อนตัวเลือก "กราฟิก 3D" ในเมนูเมื่อไม่ใช่ all
 * v1.5: แมพหลายชั้น — โน้ตแมพ <LR Heights> ... </LR Heights> (แถวละ 1 บรรทัด อักษรละช่อง
 *       0-9 a-z = ความสูง 0.25 ช่องต่อขั้น เช่น 4 = 1 ช่อง) ตัวละครยืน/เดินขึ้นลงบันไดตามความสูงนี้ในโหมด 3D
 *       (สร้างอัตโนมัติจาก lr_cave3d.py ; โหมด 2D ไม่มีผล)
 * v1.4: Balloon (! ? ♥ ...) วาดทับฉาก 3D เสมอ ไม่จมหายหลังหน้าผา/ผนัง
 * v1.3: กันติดบนหลังอีเวนต์ (ห้องบอสเดินไม่ได้): MZ3D ถือว่าอีเวนต์ทุกตัวเป็น "แท่นยืน"
 *       ย้ายฉากมาลงบนช่องอีเวนต์ (เช่น Map005 EV002 ทางออก) แล้วเดินลงไม่ได้ → ให้เป็นแท่นเฉพาะอีเวนต์ที่ใส่ <mz3d: platform(true)>
 * v1.2: รอโมเดล 3D (<mz3d: model(...)>) ในระยะมองเห็นโหลดเสร็จก่อนเปิดฉากแมพ (สูงสุด ModelWait เฟรม)
 *       — กันฉากเปิดเกม/คัทซีนเริ่มตอนพื้นยังเป็นสีเรียบ
 * v1.1: ตัวเลือก "กราฟิก 3D" ในหน้า Options (เปลี่ยนแล้วกลับมาแมพ → โหลดแมพเดิมใหม่ในโหมดใหม่ทันที)
 *
 * Script:
 *   LR_3DMode.isOn()            แมพนี้เป็น 3D อยู่ไหม
 *   LR_3DMode.setUser(false)    ผู้เล่นปิด 3D (บันทึกใน config) แล้วโหลดแมพใหม่
 */
var LR_3DMode = LR_3DMode || {};
(() => {
    "use strict";
    const NAME = "LR_3DMode";
    const P = PluginManager.parameters(NAME);
    const MODE = String(P.Mode || "cutscene");
    const MASTER = String(P.Enable3D || "true") === "true" && MODE !== "off";
    const MOBILE = String(P.Mobile3D || "true") === "true";
    const list = s => String(s || "").split(",").map(t => t.trim()).filter(Boolean);
    const STRIP_TAGS = list(P.StripTags === undefined ? "Overlay Color,Overlay Opacity,Torch Light,Tilt Shift Pixel Blur,Map Fog,Dust Trail,Water FX,LR Reflections" : P.StripTags);
    const STRIP_BLOCKS = list(P.StripBlocks === undefined ? "LR Ground,LR Parallax,LR Shadow,LR Light,LR Reflection,LR Fog*,preload" : P.StripBlocks);
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const MODEL_WAIT = Math.max(0, Number(P.ModelWait || 900));
    const OPT_NAME = P.OptionName === undefined ? "กราฟิก 3D" : String(P.OptionName);
    const TILT3D = P.Tilt3D === undefined || P.Tilt3D === "" ? null : Number(P.Tilt3D);

    // ---------- ผู้เล่นเปิด/ปิด (ConfigManager) ----------
    ConfigManager.lr3d = true;
    const _makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() { const c = _makeData.call(this); c.lr3d = this.lr3d; return c; };
    const _applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(c) { _applyData.call(this, c); this.lr3d = c.lr3d === undefined ? true : !!c.lr3d; };

    const CUT_TAG = /<LR 3D Cutscene>/i;
    const allowedNote = note => MASTER && (MOBILE || !Utils.isMobileDevice()) &&
        (MODE === "cutscene" ? CUT_TAG.test(String(note || "")) : ConfigManager.lr3d !== false);
    const allowed = () => allowedNote($dataMap && ($dataMap._lrNote0 !== undefined ? $dataMap._lrNote0 : $dataMap.note));
    LR_3DMode.allowed = allowed;
    LR_3DMode.isOn = () => !!($dataMap && $dataMap._lr3d);
    LR_3DMode.setUser = on => {
        ConfigManager.lr3d = !!on; ConfigManager.save();
        if ($gameMap && $gameMap.mapId() > 0 && SceneManager._scene instanceof Scene_Map && $dataMap && $dataMap._lr3dCan && !!$dataMap._lr3d !== !!allowed())
            reloadSameMap();
    };

    const MZ3D_BLOCK = /<(m[vz]3d)>([\s\S]*?)<\/\1>/i;
    const is3DNote = note => { const m = MZ3D_BLOCK.exec(note || ""); return !!(m && /enable\s*\(\s*true\s*\)/i.test(m[2])); };

    const convert = map => {
        const note = String(map.note || "");
        map._lrNote0 = note;
        map._lr3d = false;
        map._lr3dCan = false;
        if (!is3DNote(note)) return;
        map._lr3dCan = true;
        if (!allowedNote(note)) {
            // 2D: ตัดบล็อก mz3d ทิ้ง → MZ3D ใช้ค่าเริ่มต้น (enable(false))
            map.note = note.replace(MZ3D_BLOCK, "");
            DataManager.extractMetadata(map);
            return;
        }
        map._lr3d = true;
        const keepM = /<LR 3D Keep:\s*([^>]*)>/i.exec(note);
        const keep = keepM ? list(keepM[1]).map(t => t.toLowerCase()) : [];
        let n = note;
        for (const b of STRIP_BLOCKS) {
            if (keep.includes(b.toLowerCase())) continue;
            const name = b.endsWith("*") ? esc(b.slice(0, -1)) + "[^>]*" : esc(b);
            n = n.replace(new RegExp("<(" + name + ")>[\\s\\S]*?<\\/\\1>", "gi"), "");
        }
        for (const t of STRIP_TAGS) {
            if (keep.includes(t.toLowerCase())) continue;
            n = n.replace(new RegExp("<" + esc(t) + "(?:\\s*:[^>]*)?>", "gi"), "");
        }
        n += "\n<LR No Auto>\n<LR Upper: off>";
        const sky = /<LR 3D Sky:\s*([^>]*)>/i.exec(note);
        map._lr2dParallax = map.parallaxName;
        map.parallaxName = sky ? sky[1].trim() : "";
        map.parallaxLoopX = false; map.parallaxLoopY = false;
        map.note = n;
        DataManager.extractMetadata(map);
    };
    // ภาพชัดในแมพ 3D (ระยะลึกมาจากหมอก/มุมกล้องแล้ว)
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smUpdate.call(this);
        if (this._lr3dTilt || TILT3D === null || !LR_3DMode.isOn()) return;
        const f = $gameScreen && $gameScreen._lnFilmicFilter && $gameScreen._lnFilmicFilter.params;
        if (f) { f.tiltScale = TILT3D; this._lr3dTilt = true; }
    };
    // เมนูตั้งค่า
    if (OPT_NAME) {
        const _mcl = Window_Options.prototype.makeCommandList;
        Window_Options.prototype.makeCommandList = function() {
            _mcl.call(this);
            if (MASTER && MODE === "all" && !this._list.some(c => c.symbol === "lr3d")) this.addCommand(OPT_NAME, "lr3d");
        };
    }
    // ผู้เล่นสลับในเมนู → กลับมาแมพแล้วโหลดแมพเดิมใหม่ในโหมดใหม่ (ทำก่อน Scene_Map โหลดข้อมูล)
    const reloadSameMap = () => {
        if (window.mz3d) mz3d.needClearMap = true;          // ให้ MZ3D อ่าน Note ใหม่
        $gamePlayer.reserveTransfer($gameMap.mapId(), $gamePlayer.x, $gamePlayer.y, $gamePlayer.direction(), 2);
        $gamePlayer.requestMapReload();                      // Game_Map.setup ใหม่ (parallax ฯลฯ)
    };
    const _smCreate = Scene_Map.prototype.create;
    Scene_Map.prototype.create = function() {
        if ($dataMap && $dataMap._lr3dCan && !!$dataMap._lr3d !== !!allowed() && $gameMap && $gameMap.mapId() > 0 && !$gamePlayer.isTransferring())
            reloadSameMap();
        _smCreate.call(this);
    };
    // v1.2 รอโมเดล 3D โหลดเสร็จก่อนเปิดฉาก
    LR_3DMode._pending = 0;
    const patchModel = () => {
        const M = window.mz3d && mz3d.Model;
        if (!M || M.prototype._lrWrapped) return;
        const _imp = M.prototype.importModel;
        M.prototype.importModel = async function(...a) {
            LR_3DMode._pending++;
            try { return await _imp.apply(this, a); } finally { LR_3DMode._pending--; }
        };
        M.prototype._lrWrapped = true;
    };
    patchModel();
    const MODEL_TAG = /<m[vz]3d:[^>]*\bmodel\s*\(/i;
    const isModelEvent = ev => {
        const pg = ev.page && ev.page();
        if (!pg) return false;
        if (MODEL_TAG.test(ev.event().note || "")) return true;
        return pg.list.some(c => (c.code === 108 || c.code === 408) && MODEL_TAG.test(String(c.parameters[0] || "")));
    };
    LR_3DMode.modelsReady = () => {
        if (!LR_3DMode.isOn() || !window.mz3d || mz3d.isDisabled()) return true;
        if (LR_3DMode._pending > 0) return false;
        const px = $gamePlayer.x, py = $gamePlayer.y;
        for (const ev of $gameMap.events()) {
            if (Math.abs(ev.x - px) > 20 || Math.abs(ev.y - py) > 20) continue;
            if (!isModelEvent(ev)) continue;
            const sp = ev.mv3d_sprite;
            if (!sp || !sp.model || !sp.model.mesh) return false;
        }
        return true;
    };
    const _smReady = Scene_Map.prototype.isReady;
    Scene_Map.prototype.isReady = function() {
        const ok = _smReady.call(this);
        if (!ok) return false;
        patchModel(); patchPlatform(); patchBalloon();
        if (this._lrModelWait === undefined) this._lrModelWait = 0;
        if (LR_3DMode.modelsReady() || this._lrModelWait >= MODEL_WAIT) return true;
        this._lrModelWait++;
        return false;
    };
    // v1.3 อีเวนต์ไม่ใช่แท่นยืน (เว้นแต่ใส่ platform(true) เอง)
    const patchPlatform = () => {
        const C = window.Game_CharacterBase && Game_CharacterBase.prototype;
        if (!C || !C._mv3d_isPlatform || C._lrPlatformPatched) return;
        C._mv3d_isPlatform = function() {
            return !!(this.mv3d_sprite && this.mv3d_sprite.getConfig("platform", false));
        };
        C._lrPlatformPatched = true;
    };
    // v1.4 balloon ไม่ให้ผนัง 3D บัง: ย้ายไปกลุ่ม FRONT ของ MZ3D (วาดหลังฉาก ล้าง depth ก่อน)
    const patchBalloon = () => {
        if (!window.mz3d || typeof mz3d.showBalloon !== "function" || mz3d._lrBalloonPatched) return;
        const _show = mz3d.showBalloon;
        mz3d.showBalloon = function(...a) {
            const b = _show.apply(this, a);
            try {
                const G = (mz3d.enumRenderGroups && mz3d.enumRenderGroups.FRONT) || 2;
                const top = n => { if (n && "renderingGroupId" in n) n.renderingGroupId = G; };
                top(b);
                if (b && b.getChildMeshes) b.getChildMeshes(false).forEach(top);
                if (b && !b._lrTopWrapped && typeof b.update === "function") {
                    const _up = b.update;
                    b.update = function(...u) { const r = _up.apply(this, u); if (this.getChildMeshes) this.getChildMeshes(false).forEach(top); return r; };
                    b._lrTopWrapped = true;
                }
            } catch (e) { /* ไม่ให้ balloon พังทั้งเกม */ }
            return b;
        };
        mz3d._lrBalloonPatched = true;
    };
    // v1.5 ความสูงพื้นเดินรายช่องจากโน้ตแมพ
    const HCODE = "0123456789abcdefghijklmnopqrstuvwxyz";
    const parseHeights = map => {
        const m = /<LR Heights>([\s\S]*?)<\/LR Heights>/i.exec(map.note || "");
        if (!m) return null;
        const rows = m[1].split(/\r?\n/).map(r => r.trim()).filter(Boolean);
        return rows.map(r => Array.from(r).map(c => Math.max(0, HCODE.indexOf(c.toLowerCase())) * 0.25));
    };
    let _stairOrig = null;
    const patchHeights = () => {
        if (!window.mz3d || typeof mz3d.getCollisionHeights !== "function" || mz3d._lrHeightsPatched) return;
        const _gch = mz3d.getCollisionHeights;
        mz3d.getCollisionHeights = function(x, y, opts = {}) {
            const H = $dataMap && $dataMap._lrHeights;
            if (!H || !LR_3DMode.isOn()) return _gch.call(this, x, y, opts);
            const rx = Math.round(x), ry = Math.round(y);
            const h = (H[ry] && H[ry][rx]) || 0;
            const c = [{ z1: -Infinity, z2: h }];
            if (opts.layers) c.layers = [c[0]];
            return c;
        };
        mz3d._lrHeightsPatched = true;
    };
    const applyStair = () => {
        if (!window.mz3d) return;
        if (_stairOrig === null) _stairOrig = mz3d.STAIR_THRESH;
        mz3d.STAIR_THRESH = ($dataMap && $dataMap._lrHeights) ? Math.max(_stairOrig, 1.05) : _stairOrig;
    };
    const _smOnLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function() {
        patchHeights(); applyStair();
        _smOnLoaded.call(this);
    };
    const _bootStart = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() { patchPlatform(); patchBalloon(); _bootStart.call(this); };
    const _onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _onLoad.call(this, object);
        if (object === $dataMap && object && typeof object.note === "string") { object._lrHeights = parseHeights(object); convert(object); }
    };

    //-------------------------------------------------------------------------
    // v1.7 (1) แมพ 3D: ปิดฟิลเตอร์ภาพ LN_FilmicFilter ทั้งชุด (แมพไม่มีแท็กจะได้พรีเซ็ต 0-Default ที่มี tilt-shift 0.7
    //          = ภาพเบลอบน-ล่าง + เบลอ/บลูม 11 รอบเต็มจอทุกเฟรม) — ตั้งหลัง Game_Screen.update ก่อนวาด
    //      (2) แถบวัดความลื่น: โหมดทดสอบ + แมพ 3D แสดงเอง · F7 ซ่อน/แสดง · F6 สลับ 3D ความละเอียดเต็ม/ครึ่ง (ไว้เทียบ)
    //      (2b) โมเดล GLB ในแมพ 3D ใช้การกรองพื้นผิวแบบเนียน (TRILINEAR) แทน NEAREST
    //      (2c) ไม่คำนวณกรอบโมเดลนิ่งใหม่ทุกเฟรม (MZ3D Model.update → refreshBoundingInfo) — ตัวการ FPS ต่ำ
    //      (3) โหมดทดสอบ: 6 วิหลังโมเดลในแมพ 3D แรกโหลดครบ ทดสอบอัตโนมัติ (ครึ่งความละเอียด / ซ่อนโมเดลทีละกลุ่ม / ปิด post-process) → save/lr_perf_log.txt
    //-------------------------------------------------------------------------
    // แมพ 3D = เปิด "โหมดลื่น" ของ LR_WebLite อัตโนมัติ: ปิด Tilt-Shift ของ VisuMZ_2_BrightEffects (Map Tilt Shift Blur 24 = ภาพเบลอบน-ล่าง)
    // + Zoom/Motion Blur + RGB Split + Godray + แสงฟุ้ง Filmic + เบลอระยะลึก (ภาพ 3D มีระยะลึก/หมอกของตัวเองอยู่แล้ว) — แมพ 2D ใช้ค่าที่ผู้เล่นเลือกเหมือนเดิม
    // + ปิด Bloom ของ VisuMZ ในแมพ 3D ด้วย (MZ3D มีแสงของตัวเอง)
    const _bootStart17 = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() {
        if (window.LR_WebLite && !LR_WebLite._lr3dHooked) {
            const _liteOn = LR_WebLite.isOn; LR_WebLite.isOn = () => _liteOn() || LR_3DMode.isOn(); LR_WebLite._lr3dHooked = true;
        }
        const AB = window.PIXI && PIXI.filters && PIXI.filters.AdvancedBloomFilter;
        if (AB && !Object.prototype.hasOwnProperty.call(AB.prototype, "_lr3dGate")) {
            const d = Object.getOwnPropertyDescriptor(AB.prototype, "enabled");
            if (!d || d.configurable !== false) {
                Object.defineProperty(AB.prototype, "_lr3dGate", { value: true });
                const base = d && d.get ? d : null;
                Object.defineProperty(AB.prototype, "enabled", { configurable: true,
                    get() { const v = base ? base.get.call(this) : this._lr3dEn !== false; return v && !LR_3DMode.isOn(); },
                    set(v) { if (base && base.set) base.set.call(this, v); else this._lr3dEn = !!v; } });
            }
        }
        _bootStart17.call(this);
    };
    const _gsUpd17 = Game_Screen.prototype.update;
    Game_Screen.prototype.update = function() {
        _gsUpd17.call(this);
        if (this._lnFilmicFilter && LR_3DMode.isOn()) this._lnFilmicFilter.enabled = false;
    };
    // โปรไฟล์ตรรกะเกม (self time ต่อเมธอด) — ใช้ตอนทดสอบเท่านั้น
    const Prof = {
        on: false, stack: [], self: {}, calls: {}, perChar: {}, ready: false, frames: 0,
        wrapped: [],
        isClassLike(fn, m) {   // ห้ามห่อคลาส/คอนสตรักเตอร์ (เดิมห่อ mz3d.Attribute แล้ว mz3d.Attribute.Abstract หาย → เกมพังตอนย้ายแมพ)
            if (/^[A-Z]/.test(m)) return true;
            try { if (/^class[\s{]/.test(Function.prototype.toString.call(fn))) return true; } catch (e) { return true; }
            if (Object.getOwnPropertyNames(fn).some(k => !["length", "name", "prototype", "arguments", "caller"].includes(k))) return true;
            if (fn.prototype && Object.getOwnPropertyNames(fn.prototype).length > 1) return true;
            return false;
        },
        wrap(obj, m, label) {
            const d = Object.getOwnPropertyDescriptor(obj, m); if (!d || typeof d.value !== "function" || !d.writable || d.value._lrProf) return;
            if (this.isClassLike(d.value, m)) return;
            const o = d.value, P = this;
            const f = function() {
                if (!P.on) return o.apply(this, arguments);
                const t0 = performance.now(); P.stack.push(0);
                try { return o.apply(this, arguments); }
                finally { const dt = performance.now() - t0, ch = P.stack.pop(); P.self[label] = (P.self[label] || 0) + dt - ch; P.calls[label] = (P.calls[label] || 0) + 1; if (P.stack.length) P.stack[P.stack.length - 1] += dt; }
            };
            f._lrProf = true; obj[m] = f; this.wrapped.push([obj, m, o]);
        },
        unwrapAll() {   // คืนฟังก์ชันเดิมทั้งหมดหลังวัดเสร็จ (ไม่ทิ้งตัวห่อไว้ในเกม)
            for (let i = this.wrapped.length - 1; i >= 0; i--) { const [obj, m, o] = this.wrapped[i]; try { obj[m] = o; } catch (e) { /* */ } }
            this.wrapped = []; this.ready = false;
            if (this._origUC && window.mz3d) { mz3d.updateCharacters = this._origUC; this._origUC = null; }
        },
        setup() {
            if (this.ready) return; this.ready = true;
            for (const k of Object.getOwnPropertyNames(window)) {
                if (!/^(Sprite|Spriteset|Game_|Window|Scene_|Tilemap|Weather|ScreenSprite)/.test(k)) continue;
                const C = window[k]; if (typeof C !== "function" || !C.prototype) continue;
                for (const m of ["update", "updateMain", "refresh", "updateFrame", "updateBitmap"]) this.wrap(C.prototype, m, k + "." + m);
            }
            for (const m of ["drawText", "blt", "fillRect", "clearRect", "clear", "gradientFillRect", "drawCircle"]) this.wrap(Bitmap.prototype, m, "Bitmap." + m);
            if (window.mz3d) for (const m of Object.getOwnPropertyNames(mz3d)) { if (m !== "render" && m !== "_render" && m !== "updateCharacters") this.wrap(mz3d, m, "mz3d." + m); }
            const ch = window.mz3d && mz3d.characters && mz3d.characters.find(c => c && c.model);
            if (ch) {
                const wrapProto = (o, pre) => { for (let pr = o, d = 0; pr && pr !== Object.prototype && d < 3; pr = Object.getPrototypeOf(pr), d++) for (const m of Object.getOwnPropertyNames(pr)) if (m !== "constructor") this.wrap(pr, m, pre + m); };
                wrapProto(Object.getPrototypeOf(ch), "Char.");
                wrapProto(Object.getPrototypeOf(ch.model), "Model.");
                const P = this;   // เวลาต่อตัวละคร (รวมลูก)
                this._origUC = mz3d.updateCharacters;
                mz3d.updateCharacters = function() {
                    for (let i = this.characters.length - 1; i >= 0; --i) {
                        const c = this.characters[i]; const t0 = P.on ? performance.now() : 0; c.update();
                        if (P.on) { const ev = c.char; const key = (ev === $gamePlayer ? "ผู้เล่น" : ev && ev.eventId ? "EV" + String(ev.eventId()).padStart(3, "0") + " " + (((ev.event && ev.event()) || {}).name || "") : (ev && ev.constructor && ev.constructor.name) || "?");
                            P.perChar[key] = (P.perChar[key] || 0) + performance.now() - t0; }
                    }
                };
            }
        },
        start() { this.setup(); this.self = {}; this.calls = {}; this.perChar = {}; this.frames = 0; this.on = true; },
        stop() { this.on = false; this.unwrapAll(); },
        topChar(n) { const f = Math.max(1, this.frames); return Object.entries(this.perChar).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => k.padEnd(44) + " " + (v / f).toFixed(2) + " ms/update"); },
        top(n) { const f = Math.max(1, this.frames); return Object.entries(this.self).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => k.padEnd(44) + " " + (v / f).toFixed(2) + " ms/update  (" + Math.round(this.calls[k] / f) + " ครั้ง)"); }
    };
    LR_3DMode.prof = Prof;
    const Perf = {
        el: null, user: null, half: false, n: 0, t: null, lastT: 0, gpu3d: "", gpu2d: "", sample3d: 0, sample2d: 0, wrapped: false,
        reset() { this.t = { frame: 0, logic: 0, r3d: 0, up3d: 0, r2d: 0, renders: 0, views: 0 }; this.n = 0; },
        glName(gl) {
            try { const x = gl.getExtension("WEBGL_debug_renderer_info"); return String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); }
            catch (e) { return "?"; }
        },
        wrap() {
            if (this.wrapped || !window.mz3d || !mz3d._render || !Graphics._app) return;
            this.wrapped = true; const P2 = this;
            const px = new Uint8Array(4);
            mz3d._render = function() {
                const v0 = performance.now(); if (this.renderViews) this.renderViews(); const a = performance.now(); if (P2.t) P2.t.views = (P2.t.views || 0) + (a - v0);   // MZ3D เดิมเรียก renderViews ก่อนวาด (สกายบ็อกซ์ ฯลฯ)
                this.scene.render(); const b = performance.now();
                if (P2.el && P2.el.style.display !== "none" && P2.n === 15) {   // ครั้งละเฟรม: รอการ์ดจอวาด 3D เสร็จจริง
                    const gl = this.engine._gl; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); P2.sample3d = performance.now() - b;
                }
                const c = performance.now(); this.texture.update(); const d = performance.now();
                if (P2.t) { P2.t.r3d += b - a; P2.t.up3d += d - c; P2.t.renders = (P2.t.renders || 0) + 1; }
            };
            const R = Graphics._app.renderer, _rr = R.render;
            R.render = function() {
                const a = performance.now(); const r = _rr.apply(this, arguments); 
                if (P2.el && P2.el.style.display !== "none" && P2.n === 15 && this.gl) { this.gl.readPixels(0, 0, 1, 1, this.gl.RGBA, this.gl.UNSIGNED_BYTE, px); P2.sample2d = performance.now() - a; }
                if (P2.t) P2.t.r2d += performance.now() - a; return r;
            };
            this.gpu3d = this.glName(mz3d.engine._gl); this.gpu2d = R.gl ? this.glName(R.gl) : "";
        },
        make() {
            if (this.el) return;
            const d = document.createElement("div"); d.id = "lrPerfHud";
            d.style.cssText = "position:fixed;left:8px;top:64px;z-index:20;pointer-events:none;font:12px/1.45 monospace;color:#e8ffe8;" +
                "background:rgba(0,0,0,.72);padding:6px 9px;border-radius:6px;white-space:pre;max-width:96vw;overflow:hidden";
            document.body.appendChild(d); this.el = d;
        },
        tick(on3d, logicMs) {
            const want = on3d && (this.user !== null ? this.user : Utils.isOptionValid("test"));
            if (!want) { if (this.el) this.el.style.display = "none"; this.lastT = 0; return; }
            this.make(); this.wrap(); this.el.style.display = "";
            if (!this.t) this.reset();
            const now = performance.now();
            if (this.lastT) { this.t.frame += now - this.lastT; this.t.logic += logicMs; this.n++; if (this.bench) this.benchTick(now, now - this.lastT, logicMs); }
            this.lastT = now;
            if (!this.bench && !this.benchDone && Utils.isOptionValid("test")) {
                const ready = $gameMap.events().every(ev => { const d = $dataMap.events[ev.eventId()]; const pg = d && d.pages && d.pages[0];
                    const has = pg && pg.list.some(c => (c.code === 108 || c.code === 408) && /model\(/.test(c.parameters[0])); return !has || (ev.mv3d_sprite && ev.mv3d_sprite.model && ev.mv3d_sprite.model.mesh); });
                if (ready) { this.mapT = this.mapT || now; if (now - this.mapT > 6000) this.benchStart(); }
            }
            if (this.n >= 30) {
                const k = 1 / this.n, T = this.t, f = T.frame * k, sc = mz3d.scene;
                let tri = 0; try { sc.getActiveMeshes().forEach(m => { tri += (m.getTotalIndices ? m.getTotalIndices() : 0) / 3; }); } catch (e) { /* */ }
                const cv = mz3d.canvas || {}, fx = $gameScreen && $gameScreen._lnFilmicFilter;
                this.el.textContent =
                    "GPU 3D: " + this.gpu3d + "\n" + (this.gpu2d && this.gpu2d !== this.gpu3d ? "GPU 2D: " + this.gpu2d + "\n" : "") +
                    "update " + f.toFixed(1) + " ms (" + (1000 / f).toFixed(0) + "/วิ)  ภาพ 3D " + ((T.renders || 0) * 1000 / Math.max(1, T.frame)).toFixed(0) + " ภาพ/วิ  ตรรกะเกม " + (T.logic * k).toFixed(1) + " ms/update\n" +
                    "3D views " + ((T.views || 0) * k).toFixed(1) + " ms  3D สั่งวาด " + (T.r3d * k).toFixed(1) + " ms  3D ส่งเข้าจอ " + (T.up3d * k).toFixed(1) + " ms  2D วาด " + (T.r2d * k).toFixed(1) + " ms\n" +
                    "การ์ดจอวาด 3D (วัด 1 เฟรม) " + this.sample3d.toFixed(1) + " ms  วาด 2D " + this.sample2d.toFixed(1) + " ms\n" +
                    "3D " + cv.width + "×" + cv.height + "  สามเหลี่ยม " + Math.round(tri / 1000) + "k  mesh " + sc.getActiveMeshes().length +
                    "  เงา " + (mz3d.sunlight && mz3d.sunlight.shadowEnabled ? "เปิด" : "ปิด") + "  ฟิลเตอร์ 2D " + (fx && fx.enabled ? "เปิด" : "ปิด") + "\n" +
                    "F6 ความละเอียด 3D: " + (this.half ? "ครึ่ง (ทดสอบ)" : "เต็ม") + "   F7 ซ่อนแถบนี้";
                this.reset();
            }
        },
        // ทดสอบอัตโนมัติ 1 รอบต่อการเปิดเกม (โหมดทดสอบเท่านั้น): สลับทีละอย่างช่วงละ 3 วิ แล้วเขียนผลลง save/lr_perf_log.txt
        bench: null, benchDone: false,
        groups() {
            const g = {};
            for (const ev of $gameMap.events()) {
                const d = $dataMap.events[ev.eventId()]; const pg = d && d.pages && d.pages[0]; if (!pg) continue;
                const txt = pg.list.filter(c => c.code === 108 || c.code === 408).map(c => c.parameters[0]).join(" ");
                const m = /model\(([^)]+)\)/.exec(txt); const mesh = ev.mv3d_sprite && ev.mv3d_sprite.model && ev.mv3d_sprite.model.mesh;
                if (!m || !mesh) continue;
                let tri = 0; [mesh].concat(mesh.getChildMeshes ? mesh.getChildMeshes() : []).forEach(x => { tri += (x.getTotalIndices ? x.getTotalIndices() : 0) / 3; });
                (g[m[1]] = g[m[1]] || { file: m[1], meshes: [], tri: 0 }).meshes.push(mesh); g[m[1]].tri += tri;
            }
            return Object.values(g).sort((a, b) => b.tri - a.tri);
        },
        benchStart() {
            const ph = [{ name: "ปกติ" }, { name: "3D ความละเอียดครึ่ง", on: () => mz3d.blendResolutionScale.setValue(0.5, 0), off: () => mz3d.blendResolutionScale.setValue(1, 0) }];
            for (const g of this.groups().slice(0, 5)) ph.push({ name: "ซ่อน " + g.file + " (" + Math.round(g.tri / 1000) + "k, " + g.meshes.length + " ตัว)", on: () => g.meshes.forEach(m => m.setEnabled(false)), off: () => g.meshes.forEach(m => m.setEnabled(true)) });
            ph.push({ name: "ปิด post-process 3D", on: () => { mz3d.scene.postProcessesEnabled = false; }, off: () => { mz3d.scene.postProcessesEnabled = true; } });
            const seq = [{ name: "โปรไฟล์ตรรกะ (6 วิ)", dur: 6000, on: () => Prof.start(), off: () => { Prof.stop(); this.profTop = Prof.top(25); this.profChar = Prof.topChar(12); } }];
            this.bench = { seq, i: -1, t0: 0, res: [], cur: null };
        },
        benchTick(now, frameMs, logicMs) {
            const B = this.bench; if (!B) return;
            if (B.i < 0 || now - B.t0 > (B.seq[B.i].dur || 2500)) {
                if (B.cur) { const c = B.cur; B.res.push({ name: B.seq[B.i].name, ms: c.f / Math.max(1, c.n), logic: c.l / Math.max(1, c.n), n: c.n }); if (B.seq[B.i].off) B.seq[B.i].off(); this.writeLog(B.res, B.i + 1 < B.seq.length ? "(ยังทดสอบไม่ครบ " + (B.i + 1) + "/" + B.seq.length + ")" : ""); }
                B.i++;
                if (B.i >= B.seq.length) { this.bench = null; this.benchDone = true; this.writeLog(B.res); return; }
                if (B.seq[B.i].on) B.seq[B.i].on();
                B.t0 = now; B.cur = { f: 0, l: 0, n: 0 }; return;
            }
            if (now - B.t0 > 600) { B.cur.f += frameMs; B.cur.l += logicMs; B.cur.n++; if (Prof.on) Prof.frames++; }
        },
        writeLog(res, note) {
            const lines = ["LR_3DMode perf " + new Date().toString() + " " + (note || "(ครบ)"), "แมพ " + $gameMap.mapId() + "  GPU 3D: " + this.gpu3d + "  GPU 2D: " + this.gpu2d,
                "3D canvas " + (mz3d.canvas && mz3d.canvas.width) + "x" + (mz3d.canvas && mz3d.canvas.height) + "  window " + window.innerWidth + "x" + window.innerHeight + "  dpr " + window.devicePixelRatio,
                "นาฬิกาเฟรม: ms/เฟรม (fps) | ตรรกะ ms | จำนวนเฟรมที่วัด"];
            for (const r of res) lines.push(("" + r.name).padEnd(40) + "  " + r.ms.toFixed(1) + " (" + (1000 / r.ms).toFixed(1) + " fps) | " + r.logic.toFixed(1) + " | " + r.n);
            lines.push("", "โปรไฟล์ตรรกะเกม (self time, เฉลี่ยต่อ update):"); (this.profTop || []).forEach(l => lines.push("  " + l));
            lines.push("", "เวลาต่อตัวละคร 3D (รวมลูก):"); (this.profChar || []).forEach(l => lines.push("  " + l));
            try { const kk = mz3d.characters.map(c => c.model && c.model.mesh).filter(Boolean).flatMap(m => m.getChildMeshes()).filter(m => m.skeleton);
                lines.push("", "สกินนิ่ง: " + kk.map(m => m.name + " bones " + m.skeleton.bones.length + " gpu=" + m.computeBonesUsingShaders + " verts " + m.getTotalVertices()).join(" | ") + "  maxVertexUniforms " + mz3d.engine.getCaps().maxVertexUniformVectors); } catch (e) { lines.push("สกินนิ่ง: ?"); }
            lines.push("", "HUD ล่าสุด:", this.el ? this.el.textContent : "");
            const txt = lines.join("\n"); this.lastLog = txt;
            try { if (Utils.isNwjs()) require("fs").writeFileSync(StorageManager.fileDirectoryPath() + "lr_perf_log.txt", txt); } catch (e) { console.warn(e); }
        },
        key(e) {
            if (e.keyCode === 118) { this.user = !(this.el && this.el.style.display !== "none"); }                       // F7
            if (e.keyCode === 117 && window.mz3d && LR_3DMode.isOn()) { this.half = !this.half; mz3d.blendResolutionScale.setValue(this.half ? 0.5 : 1, 0); } // F6
        }
    };
    LR_3DMode.perf = Perf;
    document.addEventListener("keydown", e => { try { Perf.key(e); } catch (err) { /* */ } });
    // โมเดล GLB ในแมพ 3D ให้พื้นผิวเนียน: MZ3D ตั้งการกรองแบบ NEAREST (สไตล์พิกเซล) ให้ทุกพื้นผิว → ภาพใกล้ ๆ (พื้นหญ้า) เป็นบล็อก
    // ไทล์/สไปรต์ 2D ไม่แตะ (ยังคมแบบพิกเซล)
    const TRILINEAR = 3, TEX_KEYS = ["diffuseTexture", "bumpTexture", "specularTexture", "emissiveTexture", "ambientTexture", "opacityTexture", "albedoTexture"];
    let _smoothT = 0;
    const smoothModels = () => {
        if (!window.mz3d || !mz3d.characters) return;
        for (const c of mz3d.characters) {
            if (!c || !c.isGltf || !c.model || !c.model.mesh || !c.model.mesh.getChildMeshes) continue;
            for (const m of c.model.mesh.getChildMeshes()) {
                const mt = m.material; if (!mt) continue;
                for (const k of TEX_KEYS) { const t = mt[k]; if (t && t.updateSamplingMode && t.samplingMode !== TRILINEAR && (!t.isReady || t.isReady())) t.updateSamplingMode(TRILINEAR); }
            }
        }
    };
    LR_3DMode.smoothModels = smoothModels;
    // ตัวการ FPS ต่ำในเครื่องผู้ใช้ (วัดจริง 7 พ.ย.): MZ3D Model.update เรียก mesh.refreshBoundingInfo(true, true) ทุกเฟรม ทุกโมเดล
    // = ไล่จุดยอดทุกจุดบน CPU (~280k จุดใน Map079 → 16 ms/เฟรม) ทั้งที่โมเดลนิ่ง จุดยอดไม่เคยเปลี่ยน
    // โมเดลไม่มีกระดูก/morph: คำนวณกรอบครั้งเดียวแล้วพอ (ย้าย/หมุน/ย่อขยายยังถูกเพราะกรอบอิง world matrix อยู่แล้ว)
    // โมเดลมีกระดูก (คันคาก): คำนวณทุก 30 เฟรม
    const BB_SKIN_EVERY = 30;
    const tameBounds = () => {
        if (!window.mz3d || !mz3d.characters) return;
        for (const c of mz3d.characters) {
            const root = c && c.model && c.model.mesh; if (!root || root._lrBBTamed || !root.getChildMeshes) continue;
            const meshes = [root].concat(root.getChildMeshes());
            if (!meshes.some(m => m.getTotalVertices && m.getTotalVertices() > 0)) continue;   // ยังโหลดไม่เสร็จ
            for (const m of meshes) {
                if (typeof m.refreshBoundingInfo !== "function" || Object.prototype.hasOwnProperty.call(m, "refreshBoundingInfo")) continue;
                const orig = m.refreshBoundingInfo;
                m._lrBBOrig = orig;
                if (m.skeleton || m.morphTargetManager) {
                    (root._lrSkin = root._lrSkin || []).push(m);
                    m.refreshBoundingInfo = function() { return this; };
                } else {
                    try { orig.call(m, false, false); } catch (e) { /* */ }
                    m.refreshBoundingInfo = function() { return this; };
                }
            }
            root._lrBBTamed = true;
            patchModelUpdate(c.model);
        }
    };
    // Model.update แบบเบา (เฉพาะโมเดลที่ tame แล้วในแมพ 3D): ตัด withMesh(...refreshBoundingInfo) ที่เป็น async ออกทั้งก้อน
    // วัดจริงในเครื่องผู้ใช้หลัง tame ครั้งแรก Model.update ยัง ~0.85 ms/โมเดลคงที่ทุกโมเดล (ไม่ขึ้นกับจำนวนจุด) → ตัดทิ้งทั้งขั้นตอน
    let _modelPatched = false;
    const patchModelUpdate = (model) => {
        if (_modelPatched || !model) return;
        const MP = Object.getPrototypeOf(model); if (!MP || typeof MP.update !== "function" || MP._lrLean) return;
        const orig = MP.update; _modelPatched = true; MP._lrLean = true;
        MP.update = function() {
            const mesh = this.mesh;
            if (!mesh || !mesh._lrBBTamed || !LR_3DMode.isOn() || this.projectionFixer || (this.needsProjectionFix && this.needsProjectionFix())) return orig.call(this);
            if (this.shape && window.mz3d && this.shape === mz3d.enumShapes.BOARD && !mesh.billboardMode) {
                mesh.yaw = mz3d.blendCameraYaw.currentValue(); mesh.yaw -= this.yaw;
            }
            if (mesh._lrSkin && (this._lrBBN = (this._lrBBN || 0) + 1) % BB_SKIN_EVERY === 1) {
                for (const m of mesh._lrSkin) { try { m._lrBBOrig.call(m, true, true); } catch (e) { /* */ } }
            }
        };
    };
    LR_3DMode.tameBounds = tameBounds;
    const _smUpd17 = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        const t0 = performance.now();
        _smUpd17.call(this);
        if (LR_3DMode.isOn()) {
            if (++_smoothT % 30 === 1) { try { smoothModels(); } catch (e) { /* */ } }
            if (_smoothT % 10 === 1) { try { tameBounds(); } catch (e) { /* */ } }
        }
        try { Perf.tick(LR_3DMode.isOn() && !!window.mz3d, performance.now() - t0); } catch (e) { /* ไม่ให้แถบวัดทำเกมพัง */ }
    };
    const _smTerm17 = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { _smTerm17.call(this); if (Perf.el) Perf.el.style.display = "none"; Perf.lastT = 0; Perf.mapT = 0; if (Perf.bench) { const B = Perf.bench; if (B.seq[B.i] && B.seq[B.i].off) B.seq[B.i].off(); if (Prof.on) { Prof.on = false; Perf.profTop = Prof.top(25); Perf.profChar = Prof.topChar(12); } Prof.unwrapAll(); try { Perf.writeLog(B.res, "(ออกจากแมพก่อนครบ)"); } catch (e) { /* */ } Perf.bench = null; } };
})();
