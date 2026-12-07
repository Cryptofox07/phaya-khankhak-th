//=============================================================================
// LR_NightSwitch.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.1 สวิตช์ "กลางคืน" อัตโนมัติ + คบไฟรอบตัวผู้เล่นตอนเควสกลางคืน
 * @author LR
 * @orderAfter VisuMZ_2_DateTimeSystem
 * @orderAfter LR_Downtime
 *
 * @param Switch
 * @text สวิตช์กลางคืนอัตโนมัติ
 * @desc สวิตช์นี้ถูกคำนวณเอง (ห้ามสั่ง Control Switches) ใช้กับ Alt Switch / Switch ของ LR_ParallaxLayers, <Torch Shadows Switch>
 * @type switch
 * @default 49
 *
 * @param BaseSwitch
 * @text สวิตช์กลางคืนเดิม (พักฟื้น)
 * @desc ถ้าสวิตช์นี้ ON ถือเป็นกลางคืนด้วย (LR_Downtime ใช้ 30)
 * @type switch
 * @default 30
 *
 * @param DowntimeSwitch
 * @text สวิตช์ช่วงพักฟื้น
 * @desc ระหว่างพักฟื้น (สวิตช์นี้ ON) ใช้กลางวัน/กลางคืนของพักฟื้นอย่างเดียว ไม่ดูนาฬิกา (LR_Downtime ใช้ 29)
 * @type switch
 * @default 29
 *
 * @param Hours
 * @text ชั่วโมงที่นับเป็นกลางคืน
 * @desc ช่วงชั่วโมงของนาฬิกาในเกม เช่น 18-5 = 18:00 ถึง 05:59 (ข้ามเที่ยงคืนได้)
 * @default 18-5
 *
 * @param TorchSwitch
 * @text สวิตช์คบไฟผู้เล่น (v1.1)
 * @desc สวิตช์นี้ ON = ผู้เล่นมีแสงคบไฟสีส้มรอบตัว (แสงรัศมีของ VisuMZ LightingEffects) ; 0 = ปิด
 * @type switch
 * @default 14
 *
 * @help
 * LR_NightSwitch v1.0
 * ----------------------------------------------------------------------------
 * ปัญหา: แมพในอาคารที่มีภาพกลางวัน/กลางคืนแยกกัน (เช่น โรงเตี๊ยม Map014/Map015
 * ภาพกลางคืนจุดตะเกียง) สลับภาพด้วยสวิตช์ 30 (พักฟื้นกลางคืน) เท่านั้น
 * ส่วนนาฬิกาในเกมตอนสองทุ่มยังเป็นภาพกลางวัน (ตะเกียงดับ)
 *
 * ปลั๊กอินนี้: สวิตช์ Switch = ON เมื่อ
 *   - สวิตช์ BaseSwitch ON (พักฟื้นกลางคืน) หรือ
 *   - ไม่ได้อยู่ในช่วงพักฟื้น (DowntimeSwitch OFF) และตอนเข้าแมพ นาฬิกาในเกมอยู่ในช่วง Hours
 * ค่านาฬิกาอ่าน "ตอนเข้าแมพ" แล้วคงไว้จนออกแมพ (ภาพไม่สลับกลางคันระหว่างเดิน)
 * ส่วนสวิตช์ BaseSwitch มีผลทันที
 *
 * ใช้งาน: ใน Note แมพเปลี่ยน Alt Switch: 30 → Alt Switch: 49 (และ "altSwitch": 49 ใน Map<เลข>_Upper.json)
 * อย่าใช้สวิตช์นี้กับ Control Switches หรือเงื่อนไขหน้าอีเวนต์ (ค่าคำนวณเอง หน้าอีเวนต์ไม่รีเฟรชตามนาฬิกา)
 * v1.1 คบไฟรอบตัวผู้เล่น: เมื่อสวิตช์ TorchSwitch ON (ค่าเริ่ม 14 = ทิดคูณ: เอฟเฟกต์หลอนในถ้ำ
 *   ช่วงเควสกลางคืนในรังปลวก) แสงรัศมีของผู้เล่น (VisuMZ_2_LightingEffects) เปลี่ยนเป็นคบไฟ
 *   สีส้ม กว้าง ~5 ช่อง วูบวาบเบา ๆ ; สวิตช์ OFF = กลับค่าเดิมเอง (ไม่แก้ค่าในเซฟ)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_NightSwitch");
    const SW = Number(P.Switch || 49), BASE = Number(P.BaseSwitch || 30), DOWN = Number(P.DowntimeSwitch || 29);
    const hm = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(String(P.Hours || "18-5"));
    const H0 = hm ? Number(hm[1]) : 18, H1 = hm ? Number(hm[2]) : 5;
    const inHours = h => (H0 <= H1 ? h >= H0 && h <= H1 : h >= H0 || h <= H1);

    const clockNight = () => {
        try {
            if (!window.TimeManager || typeof TimeManager.getHour !== "function") return false;
            const h = Number(TimeManager.getHour());
            return !isNaN(h) && inHours(h);
        } catch (e) { return false; }
    };

    const _setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _setup.call(this, mapId);
        this._lrClockNight = clockNight();
    };

    const _value = Game_Switches.prototype.value;
    Game_Switches.prototype.value = function(id) {
        if (id === SW && SW > 0) {
            if (BASE > 0 && _value.call(this, BASE)) return true;
            if (DOWN > 0 && _value.call(this, DOWN)) return false;   // ช่วงพักฟื้นกลางวัน = กลางวันเสมอ
            return !!($gameMap && $gameMap._lrClockNight);
        }
        return _value.call(this, id);
    };


    // ---- v1.1 คบไฟรอบตัวผู้เล่น ----
    const TORCH_SW = Number(P.TorchSwitch === undefined || P.TorchSwitch === "" ? 14 : P.TorchSwitch);
    const TORCH = { enabled: true, filename: "", radius: 264, color: "#ffb05a", intensity: 0.35, opacity: 230, offsetX: 0, offsetY: -24 };
    const TORCH_BH = { flickerRate: 0.12, flickerModifier: -0.12 };
    const torchOn = () => TORCH_SW > 0 && !!$gameSwitches && $gameSwitches.value(TORCH_SW);
    const wrapLight = (name, extra) => {
        const base = Game_Player.prototype[name];
        if (typeof base !== "function") return;
        const key = "_lrTorch_" + name;
        Game_Player.prototype[name] = function() {
            const s = base.apply(this, arguments);
            if (!s || !torchOn()) return s;
            const c = this[key];
            if (c && c.src === s) return c.obj;
            const obj = Object.assign({}, s, extra);
            Object.defineProperty(this, key, { value: { src: s, obj }, writable: true, configurable: true, enumerable: false });   // ไม่ติดไปในเซฟ
            return obj;
        };
    };
    wrapLight("radialLight", TORCH);
    wrapLight("radialLightBehavior", TORCH_BH);

    window.LR_NightSwitch = { isNight: () => $gameSwitches.value(SW), clockNight, refresh: () => { if ($gameMap) $gameMap._lrClockNight = clockNight(); } };
})();
