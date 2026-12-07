//=============================================================================
// LR_WebLite.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.0 โหมดลื่น: ปิดฟิลเตอร์ภาพที่หนักที่สุด (Tilt-Shift / Zoom-Motion Blur / RGB Split / Godray / เบลอระยะลึก) บนเว็บ-มือถือ หรือตามเมนูตั้งค่า
 * @author LR
 * @orderAfter VisuMZ_1_OptionsCore
 * @orderAfter VisuMZ_2_BrightEffects
 * @orderAfter VisuMZ_2_MovementEffects
 * @orderAfter LN_FilmicFilter
 * @orderAfter LR_DepthBlur
 *
 * @param Default
 * @text ค่าเริ่มต้น (ครั้งแรกที่เล่น)
 * @type select
 * @option อัตโนมัติ: เว็บ/มือถือ = เปิด, PC = ปิด
 * @value auto
 * @option เปิดเสมอ
 * @value on
 * @option ปิดเสมอ
 * @value off
 * @default auto
 *
 * @param OptionName
 * @text ชื่อในเมนูตั้งค่า
 * @desc เว้นว่าง = ไม่แสดงในเมนู (ใช้ค่าเริ่มต้นอย่างเดียว)
 * @default โหมดลื่น (ลดเอฟเฟกต์ภาพ)
 *
 * @param DepthBlur
 * @text ปิดเบลอระยะลึกด้วย
 * @desc ปิดเบลอของ LR_DepthBlur (หมอก/ชั้นหน้า/ฉากหลัง) ตอนโหมดลื่น
 * @type boolean
 * @default true
 *
 * @param FilmicGlow
 * @text ปิดแสงฟุ้งของ LN_FilmicFilter
 * @desc แสงฟุ้ง (Bloom 5 ชั้น) ของ FilmicFilter กิน 12–18% — ปิดแล้วภาพยังมีโทนสีของ Filmic อยู่
 * @type boolean
 * @default true
 *
 * @param Bloom
 * @text ปิด Bloom (VisuMZ) ด้วย
 * @desc Bloom ทำให้ภาพเรืองแสง (กินราว 6%) ปิดแล้วภาพจะแบนลงบ้าง
 * @type boolean
 * @default false
 *
 * @help
 * วัดในเครื่องทดสอบ (3 พ.ย. 2026, Map007/Map002/Map040): ฟิลเตอร์ภาพกิน 83–90% ของเวลาวาดภาพแมพ
 *   Tilt-Shift (VisuMZ_2_BrightEffects Map Tilt Shift Blur 24)  35–41%
 *   เบลอระยะลึก LR_DepthBlur (หมอก/ชั้นหน้า)                       9–16%
 *   Zoom Blur / Motion Blur / RGB Split (VisuMZ_2_MovementEffects) 10–22%
 *   แสงฟุ้งของ LN_FilmicFilter                                  12–18%
 *   BlurFilter ที่ตั้งเบลอ 0 (ไม่มีผลกับภาพแต่ยังวาด)                4–7%
 *   Bloom ของ VisuMZ 6% (ปิดได้ด้วยพารามิเตอร์ ค่าเริ่มไม่ปิด)
 * ผลวัด Map007: เวลาวาดลดจาก 1877 เป็น 832 ms ต่อเฟรม (เครื่องทดสอบไม่มีการ์ดจอ ตัวเลขจริงในเครื่องผู้เล่นจะต่างกัน แต่สัดส่วนใกล้เคียง)
 * โหมดลื่นปิดเฉพาะการวาดของฟิลเตอร์เหล่านี้ ปลั๊กอินเจ้าของยังทำงานปกติ ปิดโหมดลื่นแล้วกลับมาทันที
 *
 * ค่าที่ผู้เล่นเลือกเก็บใน config (ไม่ใช่เซฟเกม)
 * Script: LR_WebLite.isOn() / LR_WebLite.set(true|false)
 */
var LR_WebLite = LR_WebLite || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_WebLite");
    const DEF = String(P.Default || "auto");
    const OPT = String(P.OptionName === undefined ? "โหมดลื่น (ลดเอฟเฟกต์ภาพ)" : P.OptionName);
    const KILL_DEPTH = String(P.DepthBlur || "true") === "true";
    const KILL_BLOOM = String(P.Bloom || "false") === "true";
    const KILL_FILMIC = String(P.FilmicGlow || "true") === "true";
    const SYM = "lrLite";

    const autoLite = () => !Utils.isNwjs() || Utils.isMobileDevice();
    const defaultLite = () => DEF === "on" ? true : DEF === "off" ? false : autoLite();
    ConfigManager[SYM] = defaultLite();
    LR_WebLite.isOn = () => !!ConfigManager[SYM];
    LR_WebLite.set = v => { ConfigManager[SYM] = !!v; };

    const _make = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const c = _make.call(this);
        c[SYM] = this[SYM];
        return c;
    };
    const _apply = ConfigManager.applyData;
    ConfigManager.applyData = function(c) {
        _apply.call(this, c);
        this[SYM] = c && c[SYM] !== undefined ? !!c[SYM] : defaultLite();
    };

    // ---- ฟิลเตอร์ทั้งคลาส: ตอบ enabled = false ระหว่างโหมดลื่น (ปลั๊กอินเจ้าของสั่งเปิด/ปิดเองได้ตามเดิม) ----
    const gate = proto => {
        if (!proto || Object.prototype.hasOwnProperty.call(proto, "_lrLiteGate")) return;
        Object.defineProperty(proto, "_lrLiteGate", { value: true });
        Object.defineProperty(proto, "enabled", {
            configurable: true,
            get() { return this._lrEn !== false && !LR_WebLite.isOn(); },
            set(v) { this._lrEn = !!v; }
        });
    };
    const CLASS_NAMES = ["TiltShiftFilter", "ZoomBlurFilter", "MotionBlurFilter", "RGBSplitFilter", "GodrayFilter"];
    if (KILL_BLOOM) CLASS_NAMES.push("AdvancedBloomFilter");
    const gateClasses = () => {
        const F = window.PIXI && PIXI.filters;
        if (!F) return;
        for (const n of CLASS_NAMES) if (typeof F[n] === "function") gate(F[n].prototype);
    };
    gateClasses();

    // ---- เบลอระยะลึก (LR_DepthBlur): BlurFilter บนชั้น LR → ปิดรายตัว ----
    const gateInstance = f => {
        if (!f || Object.prototype.hasOwnProperty.call(f, "_lrLiteGate")) return;
        const cur = f.enabled;
        Object.defineProperty(f, "_lrLiteGate", { value: true });
        f._lrEn = cur !== false;
        Object.defineProperty(f, "enabled", {
            configurable: true,
            get() { return this._lrEn !== false && !LR_WebLite.isOn(); },
            set(v) { this._lrEn = !!v; }
        });
    };
    const isDepthOwner = o => {
        const n = o.constructor && o.constructor.name || "";
        return !!o._lrDepthFilter || /^(TilingSprite_LRFog|Sprite_LRLayer)$/.test(n);
    };
    const isFilmicGlow = f => !!(f && f._luminosityHighPassFilter && f._seperableBlurPassHList);
    const sweep = (o, d) => {
        if (!o || d > 6) return;
        if (o.filters) for (const f of o.filters) {
            if (!f) continue;
            if (KILL_FILMIC && isFilmicGlow(f)) gateInstance(f);
            else if (f instanceof PIXI.filters.BlurFilter && (f.blur <= 0.01 || (KILL_DEPTH && isDepthOwner(o)))) gateInstance(f);
        }
        if (o.children) for (const c of o.children) if (!c._character) sweep(c, d + 1);
    };
    const _ssUpdate = Spriteset_Base.prototype.update;
    Spriteset_Base.prototype.update = function() {
        _ssUpdate.call(this);
        if (LR_WebLite.isOn() && (this._lrLiteT = (this._lrLiteT || 0) + 1) % 30 === 1) sweep(this, 0);
    };
    const _smStart = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() {
        gateClasses();          // เผื่อคลาสฟิลเตอร์ถูกสร้างทีหลัง
        _smStart.call(this);
    };

    // ---- เมนูตั้งค่า ----
    if (OPT) {
        const _mcl = Window_Options.prototype.makeCommandList;
        Window_Options.prototype.makeCommandList = function() {
            _mcl.call(this);
            if (!this._list.some(c => c.symbol === SYM)) this.addCommand(OPT, SYM);
        };
    }
})();
