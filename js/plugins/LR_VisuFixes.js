/*:
 * @target MZ
 * @plugindesc v2.5 แก้บั๊กฉากต่อสู้ของ VisuMZ + ความเร็ว Animation แบบ MV ต่อตัว + ตัวอักษร Popup เล็กลง + แพ้ประเภทอาวุธ + ล็อก HP บอส / ตายตามกัน
 * @author LR
 * @orderAfter VisuMZ_2_AggroControlSys
 *
 * @help
 * v2.0: DragonBones (Public_0_Dragonbones) ช่องที่เป็น Mesh เปลี่ยนภาพ/สลับท่า
 *   จะเรียก geometry.addIndex() ซ้ำ ทำให้ PIXI เพิ่ม index buffer ใหม่ที่ไม่มีใน GPU
 *   -> Error "Cannot read property 'updateID' of undefined" (เช่น ตอนสู้อ้ายจันทร์)
 *   แก้: ถ้า Mesh มี index buffer อยู่แล้ว ให้อัปเดตข้อมูลใน buffer เดิมแทน
 * v2.0: เข้าแมพที่มีอีเวนต์ Autorun/Parallel สั่ง Play BGM ตั้งแต่ต้น (เช่น เพลงหลอนในถ้ำ)
 *   เดิมได้ยินเพลงประจำแมพแวบหนึ่งก่อนเปลี่ยน -> ตอนนี้เล่นเพลงของอีเวนต์ทันทีแทนเพลงแมพ
 * v2.1: ใช้กับ Play BGS ด้วย (เช่น เสียงกลางคืนหน้าถ้ำ)
 * v2.2: โหลดเซฟที่บันทึกก่อนแก้แมพ แล้วอีเวนต์ในเซฟไม่มีในแมพแล้ว -> Error "Cannot read property 'note' of null"
 *   (VisuMZ EventsMoveCore ป้ายชื่ออีเวนต์) -> ตัดอีเวนต์ที่ไม่มีข้อมูลทิ้งก่อนสร้างฉาก
 * v2.3: โหลดเซฟเก่า อีเวนต์ใช้ค่า "ทะลุ/ระดับชั้น" ของหน้าตามข้อมูลแมพล่าสุด (แก้กำแพงล่องหนค้างในเซฟ)
 *
 * VisuMZ_2_AggroControlSys สร้างเส้น Provoke หลังสไปรต์ศัตรูเกิด 1 วินาที (setTimeout)
 * ถ้าตอนนั้นฉากต่อสู้ยังสร้าง Spriteset ไม่เสร็จ (เช่น ฉากเปลี่ยนจากแมพ / ฉากโหลดช้า
 * ศัตรู DragonBones) เกมจะ Error "Cannot read properties of undefined
 * (reading '_provokeContainer')" ปลั๊กอินนี้ให้รอจน Spriteset พร้อมแล้วค่อยสร้าง
 * v1.2: ศัตรู DragonBones บางครั้งยังไม่มี bitmap ตอนฉากต่อสู้สร้าง ทำให้ Error
 *       "Cannot read property 'height' of undefined" (updateStateSprite)
 *       ปลั๊กอินนี้ใส่ bitmap ว่างให้ก่อน จนกว่ารูปจริงจะโหลด
 * v1.3: Animation แบบ MV ใส่ [30FPS] หรือ [60FPS] ในชื่อ Animation
 *       จะเล่นตามความเร็วนั้น (ตัวอื่นใช้ค่า MV Animation Rate ของ CoreEngine ตามเดิม)
 *       เช่น  ยางไม้ทิพย์ [30FPS]
 * v1.4: ข้อความ Popup ในฉากต่อสู้ (เช่น "+ถุงทองเรืองแสง" ตอนติด State)
 *       ใช้ตัวอักษรเล็กลงตาม TextPopupFontSize (ตัวเลขดาเมจขนาดเท่าเดิม)
 * v1.5: แพ้/ต้าน "ประเภทอาวุธ" (ใส่ใน Note ของศัตรู หรือ State)
 *   <LR Weapon Rate: 7,8,12 = 200>   ประเภทอาวุธ 7,8,12 ทำดาเมจ 200%
 *   <LR Weapon Rate: 3,11 = 50>      ประเภทอาวุธ 3,11 ทำดาเมจ 50%
 *   (ใส่ได้หลายบรรทัด) ใช้กับการโจมตีกายภาพของตัวละครที่ถืออาวุธนั้น
 *   คูณกับอัตราธาตุ แล้วจำกัดสูงสุดตาม WeaponRateCap
 *   (ดูดซับธาตุใช้ของ VisuMZ_1_ElementStatusCore:  <Element Absorb: 4> )
 * v1.6: สำหรับบอสหลายสเต็จ (ใส่ใน Note ของศัตรู)
 *   <LR HP Floor: 30, 14>   HP ลดไม่ต่ำกว่า 30% (ไม่ตาย) จนกว่าจะติด State 14
 *                           (ใช้คู่กับหน้า Troop "HP ศัตรู ≤ 30%" แล้วใส่ State 14)
 * v2.5: ใส่ <LR HP Floor> ได้หลายบรรทัด ใช้ค่าที่สูงสุดในบรรทัดที่ยังไม่ปลดล็อก
 *   <LR HP Floor: 30, 14>  +  <LR HP Floor: 1>   = ล็อก 30% จนติด State 14 แล้วล็อก 1% ต่อ (ไม่ตายจนกว่าหน้า Troop จะจัดการ)
 * v1.8: เซฟเก่าที่จำภาพตัวละครชื่อเดิม (เช่น PhayaKhankhak_Main) ไม่ Error ตอนเปิดหน้าเซฟ/โหลดแล้ว
 *       แปลงชื่อเก่าเป็นภาพใหม่อัตโนมัติ และถ้าภาพตัวละครในรายการเซฟหายจะเว้นว่างแทนการค้าง
 *   <LR Dies With: 6>       ถ้าศัตรู ID 6 ในกลุ่มเดียวกันตาย ตัวนี้ตายตามทันที
 *                           (เช่น ลูกโป่งทองคำ ตายตามพญาปลวก ชนะเลย)
 * v1.7: ไอคอนเงิน (หน้าต่างเงินในเมนู / ร้านค้า) ใช้ภาพ img/system/GoldBag.png (ถุงเงิน)
 *       แทนไอคอน GoldIcon ของ CoreEngine ; ไม่มีไฟล์ = ใช้ไอคอนเดิม
 *       v1.7.1 ใช้ถุงเงินเฉพาะหน้าต่างเงินรวม — ราคาในรายการร้านค้ายังเป็นเหรียญ
 * วางไว้ล่างสุดของรายการปลั๊กอิน
 *
 * @param WeaponRateCap
 * @text แพ้อาวุธ: อัตราสูงสุด (%)
 * @desc อัตราดาเมจรวม (ธาตุ x อาวุธ) สูงสุด
 * @type number
 * @default 250
 *
 * @param TextPopupFontSize
 * @text ขนาดตัวอักษร Popup ข้อความ
 * @desc ขนาดตัวอักษรของ Popup ที่เป็นข้อความ/ชื่อ State (ค่าเดิม = ฟอนต์หลัก + 4 = 30)
 * @type number
 * @min 8
 * @default 20
 * v1.9 แก้ LN_FilmicFilter: คำสั่ง SetFilmicFilter ส่งเวลาเป็นข้อความ ทำให้ "เวลา 0" ไม่เปลี่ยนฟิลเตอร์เลย
 *      และ "รอ=false" ยังรอ ; ตอนค่อย ๆ เปลี่ยน bloom/luminositySmoothWidth ผสมผิดค่า → แก้ทั้งหมด
 * v2.4 <LR Once Per Turn> ใน Note สกิล: ศัตรูที่ได้หลายแอ็กชันต่อเทิร์น (Action Times+) จะไม่ใช้สกิลนี้ซ้ำในเทิร์นเดียว
 *      แอ็กชันที่ซ้ำจะสุ่มใหม่จากท่าอื่นตามเงื่อนไข/rating เดิม (ไม่มีท่าอื่น = ป้องกัน)
 *      ใช้กับพญาปลวก: ลูกโป่งเรืองแสง (Skill 4) / พายุอสนีทองคำ (Skill 67)
 */
(() => {
    "use strict";
    // v1.3 ความเร็ว Animation MV ต่อตัว: [30FPS] / [60FPS] / [20FPS] ในชื่อ
    if (typeof Sprite_AnimationMV !== "undefined") {
        const _setupRate = Sprite_AnimationMV.prototype.setupRate;
        Sprite_AnimationMV.prototype.setupRate = function() {
            _setupRate.call(this);
            const m = String((this._animation && this._animation.name) || "").match(/\[(\d+)\s*FPS\]/i);
            if (m) this._rate = Math.max(1, Math.round(60 / Number(m[1])));
        };
    }
    // v1.4 ตัวอักษร Popup ข้อความเล็กลง
    const LR_P = PluginManager.parameters("LR_VisuFixes");
    const LR_POP_FS = Number(LR_P.TextPopupFontSize || 20);
    for (const fn of ["setupTextPopup", "setupIconTextPopup"]) {
        const _f = Sprite_Damage.prototype[fn];
        if (!_f) continue;
        Sprite_Damage.prototype[fn] = function() {
            this._lrTextPopup = true;
            try { return _f.apply(this, arguments); } finally { this._lrTextPopup = false; }
        };
    }
    const _lrFontSize = Sprite_Damage.prototype.fontSize;
    Sprite_Damage.prototype.fontSize = function() {
        return this._lrTextPopup ? LR_POP_FS : _lrFontSize.call(this);
    };
    let LR_dummy = null;
    const _create = Sprite_Battler.prototype.createProvokeSprite;
    if (!_create) return;
    Sprite_Battler.prototype.createProvokeSprite = function() {
        const scene = SceneManager._scene;
        if (!(scene instanceof Scene_Battle)) return;
        if (this._provokeSprite) return;
        const ss = scene._spriteset;
        if (!ss || !ss._provokeContainer) {
            this._lrProvokeTries = (this._lrProvokeTries || 0) + 1;
            if (this._lrProvokeTries < 40) setTimeout(() => this.createProvokeSprite(), 250);
            return;
        }
        _create.call(this);
    };
    // กันพังอีกชั้น: ถ้ายังหา container ไม่เจอ ให้ใช้ container ชั่วคราวแทนการ Error
    if (typeof Sprite_ProvokeTrail !== "undefined" && Sprite_ProvokeTrail.prototype.parentContainer) {
        const _pc = Sprite_ProvokeTrail.prototype.parentContainer;
        Sprite_ProvokeTrail.prototype.parentContainer = function() {
            const s = SceneManager._scene;
            if (s && s._spriteset && s._spriteset._provokeContainer) return _pc.call(this);
            if (!LR_dummy) LR_dummy = new Sprite();
            return LR_dummy;
        };
    }
})();
(() => {
    "use strict";
    // v1.2: กัน Sprite_Enemy ที่ยังไม่มี bitmap (ศัตรู DragonBones ไม่มีรูป Battler)
    const empty = () => ImageManager._emptyBitmap || (ImageManager._emptyBitmap = new Bitmap(1, 1));
    const guard = s => { if (!s.bitmap) s.bitmap = empty(); };
    const _up = Sprite_Enemy.prototype.update;
    Sprite_Enemy.prototype.update = function() { guard(this); _up.call(this); guard(this); };
    const _uss = Sprite_Enemy.prototype.updateStateSprite;
    Sprite_Enemy.prototype.updateStateSprite = function() { guard(this); _uss.call(this); };
    for (const k of ["startBossCollapse", "startCollapse", "startInstantCollapse", "updateBossCollapse"]) {
        const f = Sprite_Enemy.prototype[k];
        if (f) Sprite_Enemy.prototype[k] = function() { guard(this); return f.apply(this, arguments); };
    }

})();
(() => {
    "use strict";
    // v1.5 แพ้ประเภทอาวุธ
    const P = PluginManager.parameters("LR_VisuFixes");
    const CAP = Number(P.WeaponRateCap || 250) / 100;
    const cache = new Map();
    const parse = obj => {
        if (!obj || !obj.note) return null;
        if (cache.has(obj)) return cache.get(obj);
        const out = { wr: {} };
        let m; const reW = /<LR Weapon Rate:\s*([\d,\s]+?)\s*=\s*([\d.]+)\s*%?\s*>/gi;
        while ((m = reW.exec(obj.note))) {
            const r = Number(m[2]) / 100;
            m[1].split(",").map(Number).filter(n => n > 0).forEach(id => { out.wr[id] = r; });
        }
        cache.set(obj, out);
        return out;
    };
    const srcs = b => (b.isEnemy() ? [b.enemy()] : [b.actor(), b.currentClass()]).concat(b.states());
    Game_Battler.prototype.lrWeaponRate = function(wtypeId) {
        let r = null;
        for (const o of srcs(this)) { const d = parse(o); if (d && d.wr[wtypeId] !== undefined) r = (r === null ? 1 : r) * d.wr[wtypeId]; }
        return r === null ? 1 : r;
    };
    Game_Action.prototype.lrWeaponRateFor = function(target) {
        const a = this.subject();
        if (!a || !a.isActor() || !this.item() || !this.isPhysical()) return 1;
        const types = a.weapons().map(w => w.wtypeId).filter(t => t > 0);
        if (!types.length) return 1;
        return Math.max(...types.map(t => target.lrWeaponRate(t)));
    };
    const _cer = Game_Action.prototype.calcElementRate;
    Game_Action.prototype.calcElementRate = function(target) {
        let r = _cer.call(this, target);
        const w = this.lrWeaponRateFor(target);
        if (w !== 1 && r > 0) {
            r *= w;
            if (r > CAP) r = CAP;
            this._lrWeaponHit = w > 1 ? "weak" : "resist";
        }
        return r;
    };
})();

(() => {
    "use strict";
    // v1.6 ล็อก HP บอส / ตายตามกัน
    const cache = new Map();
    const parse = obj => {
        if (!obj || !obj.note) return null;
        if (cache.has(obj)) return cache.get(obj);
        const out = { floor: null, floors: [], diesWith: [] };
        for (const fm of obj.note.matchAll(/<LR HP Floor:\s*([\d.]+)\s*%?\s*(?:,\s*(\d+))?\s*>/gi)) out.floors.push({ rate: Number(fm[1]) / 100, state: Number(fm[2] || 0) });   // v2.5 หลายบรรทัด
        out.floor = out.floors[0] || null;
        let m;
        m = obj.note.match(/<LR Dies With:\s*([\d,\s]+)>/i);
        if (m) out.diesWith = m[1].split(",").map(Number).filter(n => n > 0);
        cache.set(obj, out);
        return out;
    };
    Game_BattlerBase.prototype.lrHpFloor = function() {
        if (!this.isEnemy || !this.isEnemy() || !$gameParty.inBattle()) return null;
        const d = parse(this.enemy());
        if (!d || !d.floors.length) return null;
        let best = null;
        for (const f of d.floors) {
            if (f.state && this.isStateAffected(f.state)) continue;
            // ปัดลง: hpRate จะ <= ค่าที่ตั้งเสมอ หน้า Troop "HP <= 30%" จึงทำงานแน่นอน
            const v = Math.max(1, Math.floor(this.mhp * f.rate));
            if (best === null || v > best) best = v;
        }
        return best;
    };
    const _setHp = Game_BattlerBase.prototype.setHp;
    Game_BattlerBase.prototype.setHp = function(hp) {
        const f = this.lrHpFloor();
        if (f !== null && hp < f) hp = Math.max(hp, Math.min(f, this._hp));
        _setHp.call(this, hp);
    };
    const _addState = Game_Battler.prototype.addState;
    Game_Battler.prototype.addState = function(stateId) {
        if (stateId === this.deathStateId() && this.lrHpFloor() !== null) return;
        _addState.call(this, stateId);
    };
    const _addNewState = Game_Battler.prototype.addNewState;
    Game_Battler.prototype.addNewState = function(stateId) {
        _addNewState.call(this, stateId);
        if (stateId !== this.deathStateId() || !this.isEnemy() || !$gameParty.inBattle()) return;
        const id = this.enemyId();
        for (const e of $gameTroop.members()) {
            if (e === this || !e.isAlive()) continue;
            const d = parse(e.enemy());
            if (!d || !d.diesWith.includes(id)) continue;
            e.addState(e.deathStateId());
            e.performCollapse();
        }
    };
})();

// v1.7 ไอคอนถุงเงินแทน GoldIcon (เฉพาะตอนวาดจำนวนเงิน)
(() => {
    "use strict";
    let bag = null;
    const getBag = () => { if (!bag) bag = ImageManager.loadSystem("GoldBag"); return bag; };
    const _dcv = Window_Base.prototype.drawCurrencyValue;
    Window_Base.prototype.drawCurrencyValue = function() {
        this._lrGoldDraw = true;
        try { return _dcv.apply(this, arguments); } finally { this._lrGoldDraw = false; }
    };
    const _di = Window_Base.prototype.drawIcon;
    Window_Base.prototype.drawIcon = function(iconIndex, x, y) {
        const gi = (window.VisuMZ && VisuMZ.CoreEngine && VisuMZ.CoreEngine.Settings && VisuMZ.CoreEngine.Settings.Gold) ? Number(VisuMZ.CoreEngine.Settings.Gold.GoldIcon) : -1;
        if (this instanceof Window_Gold && (this._lrGoldDraw || iconIndex === gi)) {   // v1.7.1 เฉพาะหน้าต่างเงินรวม (ราคาสินค้าในร้าน = เหรียญเดิม)
            const b = getBag();
            if (b.isReady() && b.width > 0) {
                const w = ImageManager.iconWidth, h = ImageManager.iconHeight;
                this.contents.blt(b, 0, 0, b.width, b.height, x, y, w, h);
                return;
            }
            if (!b.isError || !b.isError()) b.addLoadListener(() => { if (this.refresh && !this._lrBagRefreshed) { this._lrBagRefreshed = true; this.refresh(); } });
        }
        _di.apply(this, arguments);
    };
    const _boot = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() { _boot.call(this); getBag(); };
})();

// v1.8 Save/Load list: old character graphics in save info + missing images do not crash
(() => {
    "use strict";
    // index ของชีตเก่า PhayaKhankhak_Main: 0 กบ, 1 คน, 2 มเหสี
    const OLD = { "PhayaKhankhak_Main": ["$Khankhak_FrogKing", "$Khankhak_HumanKing", "$Queen_Gold"] };
    const fixInfo = info => {
        if (!info || !Array.isArray(info.characters)) return info;
        for (const c of info.characters) {
            if (Array.isArray(c) && OLD[c[0]]) {
                const list = OLD[c[0]]; c[0] = list[c[1]] || list[0]; c[1] = 0;
            }
        }
        return info;
    };
    const _info = DataManager.savefileInfo;
    DataManager.savefileInfo = function(savefileId) { return fixInfo(_info.call(this, savefileId)); };
    const _make = DataManager.makeSavefileInfo;
    DataManager.makeSavefileInfo = function() { return fixInfo(_make.call(this)); };
    const inFileScene = () => typeof Scene_File !== "undefined" && SceneManager._scene instanceof Scene_File;
    const _throw = ImageManager.throwLoadError;
    ImageManager.throwLoadError = function(bitmap) {
        if (bitmap && /img\/(characters|faces|sv_actors)\//.test(bitmap.url || "") && inFileScene()) {
            console.warn("[LR_VisuFixes] missing image in save list:", bitmap.url);
            bitmap._loadingState = "none"; // ว่างไว้ ไม่ค้าง
            return;
        }
        return _throw.apply(this, arguments);
    };
})();

// v1.9 LN_FilmicFilter: แปลงค่าคำสั่งเป็นตัวเลข/บูลีน + แก้การผสมค่า bloom ระหว่างเปลี่ยนฟิลเตอร์
(() => {
    "use strict";
    const cmds = PluginManager._commands, key = "LN_FilmicFilter:SetFilmicFilter", orig = cmds && cmds[key];
    if (orig) cmds[key] = function(args) {
        const a = Object.assign({}, args, { duration: Math.max(0, Math.round(Number(args.duration) || 0)), wait: String(args.wait) === "true" });
        return orig.call(this, a);
    };
    const _upd = Game_Screen.prototype.update;
    Game_Screen.prototype.update = function() {
        const f = this._lnFilmicFilter, d = f && f.params && f.targetParams ? Number(f.paramsDuration) || 0 : 0;
        const keep = d > 0 ? { w: f.params.luminositySmoothWidth, s: f.params.bloomStrength, r: f.params.bloomRadius } : null;
        _upd.call(this);
        if (keep) {
            const tp = f.targetParams, mix = (x, y) => (x * (d - 1) + y) / d;
            f.params.luminositySmoothWidth = mix(keep.w, tp.luminositySmoothWidth);
            f.params.bloomStrength = mix(keep.s, tp.bloomStrength);
            f.params.bloomRadius = mix(keep.r, tp.bloomRadius);
        }
    };
})();

// v2.0 DragonBones mesh: addIndex ซ้ำ -> buffer ใหม่ไม่มี glBuffer -> updateID of undefined
(() => {
    if (!window.PIXI || !PIXI.Geometry || PIXI.Geometry.prototype._lrIdxFix) return;
    const _addIndex = PIXI.Geometry.prototype.addIndex;
    PIXI.Geometry.prototype.addIndex = function(buffer) {
        const ib = this.indexBuffer;
        if (ib && this.buffers && this.buffers.indexOf(ib) >= 0 && !(buffer instanceof PIXI.Buffer)) {
            const data = buffer instanceof Array ? new Uint16Array(buffer) : buffer;
            ib.update(data);
            return this;
        }
        return _addIndex.call(this, buffer);
    };
    PIXI.Geometry.prototype._lrIdxFix = true;
})();

// v2.0/2.1 เพลงแมพ: อีเวนต์ Autorun/Parallel ที่สั่ง Play BGM / Play BGS ก่อนคำสั่งอื่น -> ใช้เสียงนั้นตั้งแต่เข้าแมพ
(() => {
    const PASS = [108, 408, 357, 657, 121, 122, 123, 355, 655, 250, 246];
    const eventAudio = map => {
        const r = { bgm: null, bgs: null };
        for (const ev of map.events()) {
            const p = ev.page();
            if (!p || (p.trigger !== 3 && p.trigger !== 4)) continue;
            for (const c of p.list) {
                if (c.code === 241) { r.bgm = r.bgm || c.parameters[0]; continue; }
                if (c.code === 245) { r.bgs = r.bgs || c.parameters[0]; continue; }
                if (!PASS.includes(c.code)) break;
            }
        }
        return r;
    };
    const _autoplay = Game_Map.prototype.autoplay;
    Game_Map.prototype.autoplay = function() {
        const a = $gamePlayer.isInVehicle() ? { bgm: null, bgs: null } : eventAudio(this);
        if (!a.bgm && !a.bgs) return _autoplay.call(this);
        if (a.bgm) AudioManager.playBgm(a.bgm);
        else if ($dataMap.autoplayBgm) AudioManager.playBgm($dataMap.bgm);
        if (a.bgs) AudioManager.playBgs(a.bgs);
        else if ($dataMap.autoplayBgs) AudioManager.playBgs($dataMap.bgs);
    };
})();


// v2.2 เซฟเก่า: อีเวนต์ที่ไม่มีข้อมูลในแมพแล้ว (event() = null) -> ตัดทิ้งก่อนสร้าง Spriteset
(() => {
    const _onMapLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function() {
        if ($gameMap && $gameMap._events) {
            let removed = 0;
            const evs = $gameMap._events;
            for (let i = 0; i < evs.length; i++) {
                const e = evs[i];
                let ok = true;
                try { ok = !e || !!e.event(); } catch (err) { ok = false; }
                if (!ok) { evs[i] = null; removed++; }
            }
            for (const e of evs) {   // v2.3 ค่าทะลุ/ระดับชั้นตามหน้าปัจจุบันในข้อมูลแมพล่าสุด
                const pg = e && e.page && e.page();
                if (!pg || e.isMoveRouteForcing()) continue;
                if (pg.through && !e._through) e.setThrough(true);
                if (e._priorityType !== pg.priorityType) e.setPriorityType(pg.priorityType);
            }
            if (removed) {
                if ($gameMap.refreshTileEvents) $gameMap.refreshTileEvents();
                console.warn("LR_VisuFixes: ตัดอีเวนต์ที่ไม่มีในแมพ " + removed + " ตัว (เซฟเก่า)");
            }
        }
        _onMapLoaded.call(this);
    };
})();

// v2.4 <LR Once Per Turn>: ศัตรูหลายแอ็กชันต่อเทิร์นไม่เลือกสกิลเดิมซ้ำ (เช่น พญาปลวกร่ายลูกโป่งเรืองแสง 2 ครั้ง = เสียเทิร์น)
(() => {
    "use strict";
    const once = id => { const s = $dataSkills[id]; return !!(s && s.meta && s.meta["LR Once Per Turn"]); };
    const _makeActions = Game_Enemy.prototype.makeActions;
    Game_Enemy.prototype.makeActions = function() {
        _makeActions.call(this);
        const acts = this._actions || [];
        if (acts.length < 2) return;
        const seen = new Set();
        for (const act of acts) {
            const it = act && act.item();
            if (!it || !DataManager.isSkill(it) || !once(it.id)) continue;
            if (!seen.has(it.id)) { seen.add(it.id); continue; }
            const list = this.enemy().actions.filter(a => !once(a.skillId) && this.isActionValid(a));
            let pick = null;
            if (list.length) {
                const zero = Math.max(...list.map(a => a.rating)) - 3;
                pick = this.selectAction(list.filter(a => a.rating > zero), zero);
            }
            if (pick) act.setEnemyAction(pick); else act.setSkill(this.guardSkillId());
        }
    };
})();


// =============================================================================
// [2026-11-12] ทางลัด VisuMZ_2_HorrorEffects (ลดงานต่อเฟรม)
// ปลั๊กอินนั้นครอบ Sprite.update ของ "ทุกชิ้น" บนจอ (ในตลาด Map007 ≈ 2,700 ชิ้น/เฟรม) เพื่ออัปเดตเอฟเฟกต์สยองขวัญ
// แต่ชิ้นที่ไม่มีแหล่งเอฟเฟกต์ (ไม่ใช่ฉาก/ตัวละคร/ภาพ/ตัวสู้) และไม่มีฟิลเตอร์สยองขวัญติดอยู่ ไม่มีอะไรให้อัปเดต → ข้ามไปเลย
// ชิ้นที่มีแหล่งเอฟเฟกต์ทำงานเหมือนเดิมทุกอย่าง (ถ้ำ/ฉากผีที่ใช้เอฟเฟกต์ไม่เปลี่ยน)
// =============================================================================
(() => {
    const _u = Sprite.prototype.updateHorrorEffects;
    if (typeof _u !== "function" || _u._lrFast) return;
    const fast = function() {
        if (!this._horrorFiltersSource) {
            const h = this._horrorFilters;
            if (!h) return;
            let any = false;
            for (const k in h) { if (h[k]) { any = true; break; } }
            if (!any) return;
        }
        _u.call(this);
    };
    fast._lrFast = true;
    Sprite.prototype.updateHorrorEffects = fast;
})();
