/*:
 * @target MZ
 * @plugindesc v1.0 ขัดเกลา UI ตามรีวิว 24 ต.ค.: หมวดไม่ทับกัน, ป้ายปุ่มตามอุปกรณ์, คำสั่งศึกกระชับ, ซ่อน TP นอกศึก, สถานะ/สวมใส่/บันทึกอ่านง่ายขึ้น
 * @author LR
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_1_ElementStatusCore
 * @orderAfter VisuMZ_1_ItemsEquipsCore
 * @orderAfter VisuMZ_1_MainMenuCore
 * @orderAfter VisuMZ_1_SaveCore
 * @orderAfter VisuMZ_1_SkillsStatesCore
 * @orderAfter VisuMZ_2_WeaponSwapSystem
 * @orderAfter VisuMZ_3_BoostAction
 * @orderAfter VisuMZ_4_VisualItemInv
 * @orderAfter LR_BattleUI
 *
 * @param FixCategory
 * @text แถบหมวด: ไอคอน+ชื่อในช่องที่เลือก
 * @desc หน้าไอเทม/สถานะ: ซ่อนป้ายชื่อหมวดที่ลอยทับไอคอน แล้ววาด "ไอคอน + ชื่อ" ในช่องที่เลือกแทน
 * @type boolean
 * @default true
 *
 * @param CategoryFontSize
 * @text ขนาดตัวอักษรชื่อหมวด
 * @type number
 * @min 12
 * @default 18
 *
 * @param FixTooltip
 * @text ป้ายชื่อไอเทม (กริด) ไม่ทับแถบหมวด
 * @desc แถวบนสุดของกริดไอเทม: ย้ายป้ายชื่อลงใต้ช่องแทนลอยขึ้นไปทับแถบหมวด
 * @type boolean
 * @default true
 *
 * @param DeviceAssist
 * @text ป้ายปุ่มตามอุปกรณ์
 * @desc แถบช่วยกดปุ่มด้านบน: คีย์บอร์ด = Z/X/Q/W, จอย = A/B/LB/RB, จอสัมผัส = ซ่อน
 * @type boolean
 * @default true
 *
 * @param AssistFormat
 * @text รูปแบบป้ายปุ่ม
 * @desc %1 = ปุ่ม, %2 = คำอธิบาย (ว่าง = ใช้ค่าของ CoreEngine เดิม "%1:%2")
 * @default %1 %2
 *
 * @param GamepadGlyphs
 * @text ชื่อปุ่มจอย
 * @desc ชื่อปุ่ม MZ=ข้อความ คั่นด้วย ,
 * @default ok=A,cancel=B,shift=X,menu=Y,pageup=LB,pagedown=RB,up=↑,down=↓,left=←,right=→,tab=SELECT
 *
 * @param GlyphFormat
 * @text กรอบชื่อปุ่มจอย
 * @desc %1 = ชื่อปุ่ม (ค่าเริ่มต้นตัวเล็กในวงเล็บแบบเดียวกับ SHIFT/TAB ของ CoreEngine)
 * @default \}❪%1❫\{
 *
 * @param HideAssistOnTouch
 * @text ซ่อนป้ายปุ่มเมื่อเล่นด้วยการแตะ
 * @type boolean
 * @default true
 *
 * @param HideBoostCmd
 * @text ซ่อนแถว เสริมพลัง/ยกเลิกเสริมพลัง
 * @desc ใช้ปุ่มลัด Q/W (จอย LB/RB) แทน ; ตอนเล่นด้วยการแตะยังแสดงแถวเดิม (ไม่มีปุ่มลัด)
 * @type boolean
 * @default true
 *
 * @param BoostHint
 * @text ป้ายบอกปุ่มลัดเสริมพลัง
 * @desc แสดงเหนือเมนูคำสั่งตอนซ่อนแถวเสริมพลัง
 * @type boolean
 * @default true
 *
 * @param BoostHintText
 * @text ข้อความป้ายเสริมพลัง
 * @desc %1 = ปุ่มลด, %2 = ปุ่มเพิ่ม
 * @default ◀%1  เสริมพลัง  %2▶
 *
 * @param BustFadeTarget
 * @text บัสต์จางตอนเลือกเป้า
 * @desc บัสต์ใหญ่ด้านขวา (LR_BattleUI) จางลงตอนเลือกศัตรู/เพื่อนเป็นเป้า จะได้เห็นศัตรูฝั่งขวา
 * @type boolean
 * @default true
 *
 * @param BustTargetOpacity
 * @text ความทึบบัสต์ตอนเลือกเป้า
 * @type number
 * @max 255
 * @default 90
 *
 * @param HideMenuTp
 * @text ซ่อนหลอด TP นอกศึก
 * @desc หน้าเมนู สถานะ สกิล สวมใส่ ไอเทม (ในศึกแสดงตามเดิม)
 * @type boolean
 * @default true
 *
 * @param StatusHelp
 * @text หน้าสถานะ: กล่องบนไม่ซ้ำประวัติ
 * @desc กล่องบนแสดงฉายา + คำอธิบายหมวด แทนประวัติ (ประวัติยังอยู่ในหมวดทั่วไป)
 * @type boolean
 * @default true
 *
 * @param WeaponSwapHint
 * @text หน้าสวมใส่: บอกว่าแถวอาวุธสลับได้
 * @type boolean
 * @default true
 *
 * @param WeaponSwapText
 * @text ข้อความหัวแถวอาวุธ
 * @desc %1 = ชื่อประเภทอาวุธของช่อง
 * @default ◆ อาวุธ (สลับได้) — ช่อง%1 : ใส่อาวุธไว้ทุกประเภท แล้วสลับได้ระหว่างต่อสู้
 *
 * @param WeaponSwapColor
 * @text สีชื่อช่องอาวุธสลับได้
 * @desc เลขสีจาก Window skin (14 = เหลืองทอง)
 * @type number
 * @default 14
 *
 * @param LoadLabel
 * @text ชื่อคำสั่ง Load ในเมนู
 * @desc แทนคำว่า Load (ว่าง = ไม่เปลี่ยน)
 * @default โหลดเกม
 *
 * @param SaveLocation
 * @text ไฟล์บันทึกแสดงชื่อสถานที่
 * @desc ตอนบันทึกถ้าไม่มีคำอธิบาย ใส่ชื่อแผนที่ให้ (แสดงล่างกล่องไฟล์) — มีผลกับไฟล์ที่บันทึกใหม่
 * @type boolean
 * @default true
 *
 * @help
 * LR_UIPolish v1.0
 * แก้จุดจากรีวิว UI (claude/ui-review-20261024.md) ด้วยการครอบฟังก์ชัน ไม่แก้ไฟล์ VisuMZ
 *
 * 1) แถบหมวดหน้าไอเทม/สถานะ (สไตล์ไอคอน): ป้ายชื่อหมวดที่ลอยทับไอคอนถูกซ่อน
 *    ช่องที่เลือกวาด "ไอคอน + ชื่อหมวด" ในช่องเดียวกัน
 *    ป้ายชื่อไอเทมของกริด (VisualItemInv) ในแถวบนสุดย้ายลงใต้ช่อง
 * 2) ป้ายปุ่มด้านบนเปลี่ยนตามอุปกรณ์ล่าสุดที่ใช้ (คีย์บอร์ด/จอย/แตะ)
 *    ปลั๊กอินอื่นอ่านอุปกรณ์ได้จาก LR_InputDevice.kind() → 'keyboard' | 'gamepad' | 'touch'
 * 3) ฉากต่อสู้: ซ่อนแถวเสริมพลัง/ยกเลิกเสริมพลัง (ใช้ Q/W หรือ LB/RB แทน มีป้ายบอก)
 *    บัสต์ใหญ่จางลงตอนเลือกเป้า
 * 4) ซ่อนหลอด TP นอกศึก
 * 5) หน้าสถานะ: กล่องบนไม่แสดงประวัติซ้ำ
 * 6) หน้าสวมใส่: แถวประเภทอาวุธ (WeaponSwap) สีทอง + กล่องบนบอกว่าสลับได้
 * 7) เมนู: Load → โหลดเกม
 * 8) ไฟล์บันทึกใหม่มีชื่อสถานที่ล่างกล่อง
 *
 * วางใต้ปลั๊กอิน VisuMZ ทั้งหมดและใต้ LR_BattleUI
 */

(() => {
    "use strict";
    const PN = "LR_UIPolish";
    const P = PluginManager.parameters(PN);
    const bool = (k, d) => (P[k] === undefined || P[k] === "" ? d : String(P[k]) === "true");
    const num = (k, d) => (P[k] === undefined || P[k] === "" ? d : Number(P[k]));
    const str = (k, d) => (P[k] === undefined ? d : String(P[k]));
    const safe = (label, fn) => { try { fn(); } catch (e) { console.warn(PN + " skip " + label + ": " + e.message); } };

    const CFG = {
        fixCategory: bool("FixCategory", true),
        catFont: num("CategoryFontSize", 18),
        fixTooltip: bool("FixTooltip", true),
        deviceAssist: bool("DeviceAssist", true),
        assistFmt: str("AssistFormat", "%1 %2"),
        glyphs: str("GamepadGlyphs", "ok=A,cancel=B,shift=X,menu=Y,pageup=LB,pagedown=RB,up=↑,down=↓,left=←,right=→,tab=SELECT"),
        glyphFmt: str("GlyphFormat", "\\}❪%1❫\\{"),
        hideAssistTouch: bool("HideAssistOnTouch", true),
        hideBoost: bool("HideBoostCmd", true),
        boostHint: bool("BoostHint", true),
        boostHintText: str("BoostHintText", "◀%1  เสริมพลัง  %2▶"),
        bustFade: bool("BustFadeTarget", true),
        bustOpacity: num("BustTargetOpacity", 90),
        hideMenuTp: bool("HideMenuTp", true),
        statusHelp: bool("StatusHelp", true),
        swapHint: bool("WeaponSwapHint", true),
        swapText: str("WeaponSwapText", "◆ อาวุธ (สลับได้) — ช่อง%1 : ใส่อาวุธไว้ทุกประเภท แล้วสลับได้ระหว่างต่อสู้"),
        swapColor: num("WeaponSwapColor", 14),
        loadLabel: str("LoadLabel", "โหลดเกม"),
        saveLocation: bool("SaveLocation", true)
    };

    const stripCodes = s => String(s || "").replace(/\\I\[\d+\]/gi, "").replace(/\\[A-Z]+\[[^\]]*\]/gi, "").replace(/\\[{}]/g, "").trim();
    const iconOf = s => { const m = /\\I\[(\d+)\]/i.exec(String(s || "")); return m ? Number(m[1]) : 0; };
    const inBattle = () => !!($gameParty && $gameParty.inBattle()) || SceneManager._scene instanceof Scene_Battle;

    //=========================================================================
    // อุปกรณ์ที่ใช้ล่าสุด (ใช้ร่วมกับปลั๊กอินอื่นได้)
    //=========================================================================
    const Dev = {
        _k: "keyboard", _force: "", _ver: 0,
        kind() { return this._force || this._k; },
        set(k) { if (this._k !== k) { this._k = k; this._ver++; } },
        version() { return this._ver + (this._force ? 1000 : 0); }
    };
    window.LR_InputDevice = Dev;
    safe("device", () => {
        document.addEventListener("keydown", () => Dev.set("keyboard"), true);
        if (window.PointerEvent) {
            document.addEventListener("pointerdown", e => Dev.set(e.pointerType === "mouse" ? "keyboard" : "touch"), true);
        } else {
            document.addEventListener("mousedown", () => { if (Date.now() - (Dev._touchAt || 0) > 900) Dev.set("keyboard"); }, true);
        }
        document.addEventListener("touchstart", () => { Dev._touchAt = Date.now(); Dev.set("touch"); }, { capture: true, passive: true });
        const _ugs = Input._updateGamepadState;
        Input._updateGamepadState = function(gamepad) {
            if (gamepad) {
                const b = gamepad.buttons || [], a = gamepad.axes || [];
                if (b.some(x => x && x.pressed) || a.some(v => Math.abs(v) > 0.5)) Dev.set("gamepad");
            }
            return _ugs.apply(this, arguments);
        };
    });

    //=========================================================================
    // 1) แถบหมวด (ไอเทม / สถานะ) + ป้ายชื่อกริดไอเทม
    //=========================================================================
    function drawSelectedCell(win, index) {
        const name = win.commandName(index), icon = iconOf(name), txt = stripCodes(name);
        const rect = win.itemLineRect(index);
        win.resetFontSettings();
        win.contents.fontSize = CFG.catFont;
        win.changePaintOpacity(win.isCommandEnabled(index));
        const iw = icon ? ImageManager.iconWidth + 4 : 0;
        const tw = Math.min(win.textWidth(txt), Math.max(16, rect.width - iw));
        let x = rect.x + Math.max(0, Math.floor((rect.width - iw - tw) / 2));
        if (icon) { win.drawIcon(icon, x, rect.y + Math.floor((rect.height - ImageManager.iconHeight) / 2)); x += iw; }
        win.changeTextColor(ColorManager.normalColor());
        win.drawText(txt, x, rect.y, rect.x + rect.width - x, "left");
        win.resetFontSettings();
        win.changePaintOpacity(true);
    }
    function patchCategory(K, styleFn, nameWinKey, updFn) {
        if (!K || !K.prototype) return;
        const proto = K.prototype;
        const isIconCell = (w, i) => {
            try { if (proto.categoryStyleCheck && styleFn === "categoryStyle") return w.categoryStyleCheck(i) === "icon"; } catch (e) { }
            try { if (proto.commandStyleCheck && styleFn === "commandStyle") return w.commandStyleCheck(i) === "icon"; } catch (e) { }
            return w[styleFn] && w[styleFn]() === "icon";
        };
        const _di = proto.drawItem;
        proto.drawItem = function(index) {
            if (CFG.fixCategory && index === this.index() && isIconCell(this, index)) return drawSelectedCell(this, index);
            return _di.call(this, index);
        };
        const _sel = proto.select;
        proto.select = function(index) {
            const old = this._index;
            _sel.call(this, index);
            if (CFG.fixCategory && old !== this._index && this.contents && this._list) {
                if (old >= 0 && old < this.maxItems()) this.redrawItem(old);
                if (this._index >= 0) this.redrawItem(this._index);
            }
        };
        if (proto[updFn]) {
            const _upd = proto[updFn];
            proto[updFn] = function() {
                _upd.apply(this, arguments);
                const nw = this[nameWinKey];
                if (CFG.fixCategory && nw && isIconCell(this, this.index())) nw.visible = false;
            };
        }
    }
    safe("category", () => {
        if (window.Window_ItemCategory) patchCategory(Window_ItemCategory, "categoryStyle", "_categoryNameWindow", "updateCategoryNameWindow");
        if (window.Window_StatusCategory) patchCategory(Window_StatusCategory, "commandStyle", "_commandNameWindow", "updateCommandNameWindow");
    });
    safe("tooltip", () => {
        const K = window.Window_VisualItemTooltip;
        if (!K || !K.prototype.updatePosition) return;
        const _up = K.prototype.updatePosition;
        K.prototype.updatePosition = function() {
            _up.apply(this, arguments);
            if (!CFG.fixTooltip) return;
            const pw = this._parentWindow, sc = SceneManager._scene;
            if (!pw || !sc) return;
            const ly = sc._windowLayer ? sc._windowLayer.y : 0;
            const top = pw.y + ly;
            if (this.y < top + 2) {
                const ch = (pw._cursorRect ? pw._cursorRect.height : pw.itemHeight()) * (pw.scale ? pw.scale.y : 1);
                this.y += this.height + ch;
            }
        };
    });

    //=========================================================================
    // 2) ป้ายปุ่มตามอุปกรณ์
    //=========================================================================
    safe("assist", () => {
        if (!CFG.deviceAssist || !window.Window_ButtonAssist) return;
        const S = VisuMZ && VisuMZ.CoreEngine && VisuMZ.CoreEngine.Settings && VisuMZ.CoreEngine.Settings.ButtonAssist;
        if (S && CFG.assistFmt) S.TextFmt = CFG.assistFmt;
        const map = {};
        for (const kv of CFG.glyphs.split(",")) { const [k, v] = kv.split("="); if (k && v) map[k.trim()] = v.trim(); }
        const glyph = key => { const g = map[key]; return g ? CFG.glyphFmt.replace("%1", g) : null; };
        const _gib = TextManager.getInputButtonString;
        if (_gib) TextManager.getInputButtonString = function(key) {
            if (Dev.kind() === "gamepad") { const g = glyph(key); if (g) return g; }
            return _gib.apply(this, arguments);
        };
        const _gim = TextManager.getInputMultiButtonStrings;
        if (_gim) TextManager.getInputMultiButtonStrings = function(k1, k2) {
            if (Dev.kind() === "gamepad" && map[k1] && map[k2]) return CFG.glyphFmt.replace("%1", map[k1] + "/" + map[k2]);
            return _gim.apply(this, arguments);
        };
        const _upd = Window_ButtonAssist.prototype.update;
        Window_ButtonAssist.prototype.update = function() {
            _upd.apply(this, arguments);
            if (this._lrDevVer !== Dev.version()) { this._lrDevVer = Dev.version(); if (this.refresh) this.refresh(); }
            const touch = CFG.hideAssistTouch && Dev.kind() === "touch";
            if (touch && this.visible) { this.visible = false; this._lrTouchHidden = true; }
            else if (!touch && this._lrTouchHidden) { this.visible = true; this._lrTouchHidden = false; }
        };
    });

    //=========================================================================
    // 3) ฉากต่อสู้: เสริมพลังใช้ปุ่มลัด + บัสต์จางตอนเลือกเป้า
    //=========================================================================
    const boostShortcuts = () => {
        try { const ui = VisuMZ.BoostAction.Settings.UI; return !!(ui && ui.PgUpDnShortcuts); } catch (e) { return false; }
    };
    const hideBoostNow = () => CFG.hideBoost && boostShortcuts() && Dev.kind() !== "touch";
    safe("boostcmd", () => {
        if (!Imported.VisuMZ_3_BoostAction) return;
        for (const fn of ["addBoostCommand", "addUnboostCommand"]) {
            const _f = Window_ActorCommand.prototype[fn];
            if (!_f) continue;
            Window_ActorCommand.prototype[fn] = function() { if (hideBoostNow()) return; return _f.apply(this, arguments); };
        }
    });
    class Sprite_LRBoostHint extends Sprite {
        constructor(win) {
            super(new Bitmap(360, 30));
            this._win = win; this._key = ""; this.opacity = 0;
        }
        update() {
            super.update();
            const w = this._win, a = BattleManager.actor && BattleManager.actor();
            const show = CFG.boostHint && hideBoostNow() && w && w.active && w.isOpen() && w.visible && a && a.canUseBoostPoints;
            this.opacity += show ? 40 : -60;
            this.visible = this.opacity > 0;
            if (!this.visible) return;
            this.x = w.x + 18; this.y = w.y - 26;
            const pad = Dev.kind() === "gamepad";
            const t = CFG.boostHintText.replace("%1", pad ? "LB" : "Q").replace("%2", pad ? "RB" : "W");
            if (t === this._key) return;
            this._key = t;
            const b = this.bitmap; b.clear();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 17;
            const tw = Math.min(b.width - 4, Math.ceil(b.measureTextWidth(t)) + 22);
            b.fillRect(0, 2, tw, b.height - 4, "rgba(16,10,6,0.78)");
            b.fillRect(0, 2, tw, 1, "rgba(214,170,90,0.9)");
            b.fillRect(0, b.height - 3, tw, 1, "rgba(214,170,90,0.9)");
            b.textColor = "#ffe6a8"; b.outlineColor = "rgba(30,10,4,0.95)"; b.outlineWidth = 3;
            b.drawText(t, 11, 0, tw - 22, b.height, "left");
        }
    }
    safe("boosthint", () => {
        if (!Imported.VisuMZ_3_BoostAction) return;
        const _cdo = Scene_Battle.prototype.createDisplayObjects;
        Scene_Battle.prototype.createDisplayObjects = function() {
            _cdo.apply(this, arguments);
            if (this._actorCommandWindow) { this._lrBoostHint = new Sprite_LRBoostHint(this._actorCommandWindow); this.addChild(this._lrBoostHint); }
        };
    });
    safe("bust", () => {
        const _upd = Scene_Battle.prototype.update;
        Scene_Battle.prototype.update = function() {
            _upd.apply(this, arguments);
            if (!CFG.bustFade) return;
            const bust = this._lrBust;
            if (!bust) return;
            const targeting = (this._enemyWindow && this._enemyWindow.active) || (this._actorWindow && this._actorWindow.active);
            if (targeting) bust.opacity = Math.min(bust.opacity, CFG.bustOpacity);
        };
    });

    //=========================================================================
    // 4) ซ่อน TP นอกศึก
    //=========================================================================
    safe("tp", () => {
        const _pg = Window_StatusBase.prototype.placeGauge;
        Window_StatusBase.prototype.placeGauge = function(actor, type, x, y) {
            if (CFG.hideMenuTp && type === "tp" && !inBattle()) return;
            return _pg.apply(this, arguments);
        };
    });

    //=========================================================================
    // 5) หน้าสถานะ: กล่องบน = ฉายา + คำอธิบายหมวด
    //=========================================================================
    const STATUS_DESC = {
        general: "ระดับ ค่าประสบการณ์ และประวัติของตัวละคร",
        parameters: "ค่าพลังทั้งหมด รวมผลจากอุปกรณ์ที่สวมใส่",
        properties: "คุณสมบัติพิเศษ เช่น คริติคอล หลบหลีก และการฟื้นฟู",
        elements: "ความต้านทานและจุดอ่อนต่อธาตุต่าง ๆ",
        lrRadar: "กราฟเรดาร์เทียบค่าพลังแต่ละด้าน",
        lrStates: "ความต้านทานต่อสถานะผิดปกติ",
        access: "ประเภทอาวุธ เกราะ และสกิลที่ใช้ได้",
        cancel: "กลับสู่เมนู"
    };
    safe("status", () => {
        const _upd = Scene_Status.prototype.update;
        Scene_Status.prototype.update = function() {
            _upd.apply(this, arguments);
            if (!CFG.statusHelp || !this._helpWindow) return;
            const a = this._actor || ($gameParty && $gameParty.menuActor());
            if (!a) return;
            const cw = this._categoryWindow;
            const sym = cw && cw.currentSymbol ? cw.currentSymbol() : "";
            const nm = cw && cw.index() >= 0 && cw.commandName ? stripCodes(cw.commandName(cw.index())) : "";
            const nick = a.nickname ? a.nickname() : "";
            const line1 = nick ? "\\C[16]" + a.name() + "\\C[0]  「" + nick + "」" : "\\C[16]" + a.name() + "\\C[0]  " + (a.currentClass() ? a.currentClass().name : "");
            const line2 = (nm ? "\\C[14]" + nm + "\\C[0] : " : "") + (STATUS_DESC[sym] || "");
            const t = line1 + "\n" + line2;
            if (this._helpWindow._text !== t) this._helpWindow.setText(t);
        };
    });

    //=========================================================================
    // 6) หน้าสวมใส่: แถวอาวุธของ WeaponSwap
    //=========================================================================
    const wtypeNames = () => ($dataSystem.weaponTypes || []).map(stripCodes).filter(Boolean);
    const isSwapRow = (w, index) => {
        if (!Imported.VisuMZ_2_WeaponSwapSystem || !w._actor || !w.actorSlotName) return false;
        const nm = stripCodes(w.actorSlotName(w._actor, index));
        if (!wtypeNames().includes(nm)) return false;
        const it = w.itemAt ? w.itemAt(index) : null;
        return !it || DataManager.isWeapon(it);
    };
    safe("swap", () => {
        if (!Imported.VisuMZ_2_WeaponSwapSystem) return;
        const _di = Window_EquipSlot.prototype.drawItem;
        Window_EquipSlot.prototype.drawItem = function(index) {
            if (!CFG.swapHint || !isSwapRow(this, index)) return _di.apply(this, arguments);
            const sc = ColorManager.systemColor;
            ColorManager.systemColor = () => ColorManager.textColor(CFG.swapColor);
            try { return _di.apply(this, arguments); } finally { ColorManager.systemColor = sc; }
        };
        const _uh = Window_EquipSlot.prototype.updateHelp;
        Window_EquipSlot.prototype.updateHelp = function() {
            _uh.apply(this, arguments);
            if (!CFG.swapHint || !this._helpWindow || !this.active) return;
            const i = this.index();
            if (i < 0 || !isSwapRow(this, i)) return;
            const it = this.itemAt(i);
            const head = "\\C[14]" + CFG.swapText.replace("%1", stripCodes(this.actorSlotName(this._actor, i))) + "\\C[0]";
            const body = it ? (it.name + " — " + String(it.description || "").split("\n")[0]) : "ว่าง";
            this._helpWindow.setText(head + "\n" + body);
        };
    });

    //=========================================================================
    // 7) เมนู: Load → โหลดเกม
    //=========================================================================
    safe("load", () => {
        if (!CFG.loadLabel) return;
        const _ac = Window_MenuCommand.prototype.addCommand;
        Window_MenuCommand.prototype.addCommand = function(name, symbol) {
            if (symbol === "load" && /Load/.test(String(name))) {
                const args = Array.prototype.slice.call(arguments);
                args[0] = String(name).replace(/Load/, CFG.loadLabel);
                return _ac.apply(this, args);
            }
            return _ac.apply(this, arguments);
        };
    });

    //=========================================================================
    // 8) ไฟล์บันทึก: ชื่อสถานที่
    //=========================================================================
    safe("save", () => {
        const _mk = DataManager.makeSavefileInfo;
        DataManager.makeSavefileInfo = function() {
            const info = _mk.apply(this, arguments);
            try {
                if (CFG.saveLocation && info && !info.description && $gameMap && $gameMap.mapId() > 0) {
                    const nm = stripCodes($gameMap.displayName ? $gameMap.displayName() : "");
                    if (nm) info.description = nm;
                }
            } catch (e) { }
            return info;
        };
    });
})();
