//=============================================================================
// LR_MessageFrame.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.1.3] ใช้ภาพกรอบ (เช่น img/system/msgimg_0) เป็นพื้นหลังกล่องข้อความ
 * @author Project6
 * @orderAfter VisuMZ_1_MessageCore
 *
 * @param Image
 * @text ภาพกรอบ
 * @desc ไฟล์ใน img/system
 * @type file
 * @dir img/system
 * @default msgimg_0
 *
 * @param SourceRect
 * @text ส่วนของภาพที่เป็นกรอบ
 * @desc x, y, กว้าง, สูง ของกรอบในภาพ (msgimg_0 = 0,213,1104,194)
 * @default 0,213,1104,194
 *
 * @param CapWidth
 * @text ความกว้างลายมุม
 * @desc ความกว้างลายมุมซ้าย/ขวา (ไม่ถูกยืด)
 * @type number
 * @default 96
 *
 * @param CenterOrnament
 * @text ลายกลาง (x, กว้าง)
 * @desc ตำแหน่ง x และความกว้างของลายตรงกลาง (ไม่ถูกยืด) เว้นว่างถ้าไม่มี
 * @default 424,256
 *
 * @param HideCenterOrnament
 * @text ซ่อนลายกลาง
 * @desc ซ่อนลายกลางขอบล่าง (เพื่อไม่ให้ทับบรรทัดที่ 4)
 * @type boolean
 * @default true
 *
 * @param ExtraPadding
 * @text ระยะขอบข้อความเพิ่ม
 * @desc เลื่อนข้อความ/หน้าเข้ามาจากขอบกรอบ (พิกเซล)
 * @type number
 * @default 0
 *
 * @param OutsetX
 * @text กรอบยื่นออกซ้าย-ขวา
 * @type number
 * @default 28
 *
 * @param OutsetY
 * @text กรอบยื่นออกบน-ล่าง
 * @type number
 * @default 34
 *
 * @param TextColor
 * @text สีตัวอักษร
 * @desc สีตัวอักษรปกติเมื่อแสดงกรอบ (กรอบสีอ่อน จึงใช้สีเข้ม)
 * @default #4a2a12
 *
 * @param OutlineColor
 * @text สีขอบตัวอักษร
 * @default rgba(255, 244, 225, 0.7)
 *
 * @param BustMode
 * @text แสดงหน้าเป็นภาพครึ่งตัวด้านหลังกล่อง
 * @desc แทนที่จะวาดหน้าในกล่อง จะแสดงภาพใหญ่ยืนอยู่ด้านหลังกล่องทางซ้าย
 * @type boolean
 * @default true
 *
 * @param BustFront
 * @text ภาพอยู่หน้ากรอบ
 * @desc true = ภาพยืนทับกรอบด้านซ้าย (ข้อความเลื่อนไปขวา) / false = ภาพอยู่หลังกล่อง
 * @type boolean
 * @default false
 *
 * @param BustList
 * @text หน้าที่มีภาพความละเอียดสูง
 * @desc ชื่อไฟล์หน้า (คั่นด้วย ,) ที่มี img/pictures/Bust_<ชื่อ>.png
 * @default anim_Khankhak_Frog,anim_Khankhak_Human
 *
 * @param BustFrame
 * @text ขนาดเฟรมภาพความละเอียดสูง
 * @type number
 * @default 320
 *
 * @param BustSize
 * @text ขนาดภาพที่แสดง
 * @type number
 * @default 190
 *
 * @param FaceSize
 * @text ขนาดหน้า (Faceset ที่ไม่อยู่ใน BustList)
 * @desc ภาพหน้า 144px เป็นภาพหน้าใกล้ จึงใช้ขนาดเล็กกว่าภาพครึ่งตัว (v1.0.5)
 * @type number
 * @default 150
 *
 * @param SizeOverride
 * @text ขนาดเฉพาะชื่อไฟล์
 * @desc ชื่อไฟล์:ขนาด คั่นด้วย , เช่น PhayaKhankhak:140,Villagers:200
 * @default
 *
 * @param BustOffsetX
 * @text เลื่อนภาพแนวนอน
 * @desc จากขอบซ้ายกล่องข้อความ (ติดลบได้)
 * @default -20
 *
 * @param BustOffsetY
 * @text ส่วนล่างของภาพที่จมลงหลังกล่อง
 * @desc จำนวนพิกเซลของภาพที่จมลงไปหลังขอบบนของกล่อง (มาก = ภาพต่ำลง)
 * @default 2
 *
 * @param BustLift
 * @text ยกภาพหน้าขึ้น (v1.0.8, px)
 * @desc ยกภาพครึ่งตัวขึ้นจากตำแหน่งเดิม (ติดลบ = ลดลง) ; v1.0.9 ค่าเริ่ม -10 = ขอบล่างภาพซ่อนอยู่หลังกล่องข้อความ
 * @type number
 * @min -200
 * @default -10
 *
 * @param BustFade
 * @text ไล่จางขอบล่างภาพหน้า (v1.0.8, px ของภาพต้นฉบับ)
 * @desc ขอบล่างของภาพหน้าค่อย ๆ จางหาย ; 0 = ปิด (v1.0.9 ค่าเริ่ม 0 — ไม่จาง ขอบล่างอยู่หลังกล่องแทน)
 * @type number
 * @default 0
 *
 * @param BustExtList
 * @text ภาพที่มีตัวต่อลงล่าง (v1.1.0)
 * @desc ชื่อหน้าใน BustList ที่มีไฟล์ img/pictures/Bust_<ชื่อ>_Ext.png (แถบตัวต่อใต้ภาพ) คั่นด้วย , ; ภาพเหล่านี้ยกสูงเท่าเดิม (BustExtLift) ตัวที่ต่อจมหลังกล่อง
 * @default 
 *
 * @param BustExtLift
 * @text ยกภาพที่มีตัวต่อ (v1.1.0, px)
 * @desc ภาพใน BustExtList ใช้ค่ายกนี้แทน BustLift (16 = ตำแหน่งหน้าเดิมของ v1.0.8)
 * @type number
 * @min -200
 * @default 16
 *
 * @param BustExtHeight
 * @text ความสูงแถบตัวต่อ (v1.1.0, px ของภาพต้นฉบับ)
 * @desc ความสูงต่อเฟรมในไฟล์ _Ext (รวมส่วนซ้อนทับ)
 * @type number
 * @default 96
 *
 * @param BustExtOverlap
 * @text ส่วนซ้อนทับของแถบตัวต่อ (v1.1.0, px)
 * @desc แถวบนสุดของแถบที่ซ้อนอยู่ใต้ขอบล่างภาพเดิม
 * @type number
 * @default 48
 *
 * @param BustFit
 * @text ปรับขนาด/ตำแหน่งรายตัว (v1.1.1)
 * @desc ชื่อ:สเกล:yต้นทาง:yปลายทาง คั่นด้วย , (ให้หน้าเท่ากัน ตัดระดับหน้าอก) ; ว่าง = ค่าในโค้ด ; none = ปิด
 * @default 
 *
 * @param MsgFontSize
 * @text ขนาดตัวอักษรกล่องข้อความ
 * @desc 0 = ใช้ขนาดปกติของเกม
 * @type number
 * @default 22
 *
 * @param MsgLineHeight
 * @text ความสูงบรรทัดกล่องข้อความ
 * @desc 0 = ปกติ (36) ควรมากกว่าขนาดตัวอักษรราว 10
 * @type number
 * @default 32
 *
 * @param SubSkin
 * @text Windowskin ของกล่องชื่อ/ตัวเลือก
 * @desc ไฟล์ใน img/system ใช้กับกล่องชื่อและกล่องตัวเลือก (เว้นว่าง = ใช้ Window ปกติ)
 * @type file
 * @dir img/system
 * @default Window_LR
 *
 * @param DarkenColors
 * @text ปรับสี \C[n] ให้เข้มบนกรอบครีม
 * @desc true = สีตัวอักษร \C[1]-\C[31] ในกล่องข้อความจะถูกทำให้เข้มขึ้นอัตโนมัติ อ่านง่ายบนพื้นสว่าง
 * @type boolean
 * @default true
 *
 * @param MaxLightness
 * @text ความสว่างสูงสุดของสี (%)
 * @desc ค่า L (HSL) สูงสุดของสีที่ปรับ ยิ่งน้อยยิ่งเข้ม (แนะนำ 38-46)
 * @type number
 * @min 10
 * @max 60
 * @default 42
 *
 * @param MaxLuminance
 * @text ความสว่างตามสายตาสูงสุด (%)
 * @desc v1.0.4 กันสีเหลือง/เขียวอ่อนจางบนพื้นครีม ยิ่งน้อยยิ่งเข้ม (แนะนำ 34-44)
 * @type number
 * @min 5
 * @max 60
 * @default 40
 *
 * @help
 * ใช้ได้เมื่อ Show Text เลือกพื้นหลังแบบ "Window"
 * (แบบ Dim / Transparent จะไม่แสดงกรอบ)
 *
 * กรอบจะถูกยืดตามความกว้างกล่องข้อความ โดยไม่ยืดลายมุมและลายกลาง
 * ความสูงจะใช้ความสูงจริงของกรอบ และจัดกึ่งกลางกับกล่องข้อความ
 *
 * Plugin Command: ไม่มี
 * Script: $gameSystem._lrMsgFrameOff = true  (ปิดกรอบชั่วคราว)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_MessageFrame");
    const IMG = String(P.Image || "msgimg_0");
    const SR = String(P.SourceRect || "0,213,1104,194").split(",").map(Number);
    const CAP = Number(P.CapWidth || 96);
    const CO = String(P.CenterOrnament || "").split(",").map(Number).filter(n => !isNaN(n));
    const PAD = Number(P.ExtraPadding || 0);
    const HIDE_CO = String(P.HideCenterOrnament || "true") === "true";
    const OUT_X = Number(P.OutsetX || 28);
    const OUT_Y = Number(P.OutsetY || 34);
    const BUST = String(P.BustMode || "true") === "true";
    const BUST_FRONT = String(P.BustFront || "false") === "true";
    const BUST_LIST = String(P.BustList || "").split(",").map(t => t.trim()).filter(Boolean);
    // v1.1.2 หน้าที่ทำภาพครึ่งตัวเพิ่มทีหลัง (ไม่ต้องแก้ plugins.js): Faceset เดิมขยายให้หัวเท่าตัวอื่น → img/pictures/Bust_<ชื่อ>.png
    ["Villager_MarketWoman", "anim_Khankhak_Think"].forEach(t => { if (!BUST_LIST.includes(t)) BUST_LIST.push(t); });
    const BUST_FRAME = Number(P.BustFrame || 320);
    const BUST_SIZE = Number(P.BustSize || 190);
    const FACE_SIZE = Number(P.FaceSize || 150);
    const SIZE_OVR = {};
    String(P.SizeOverride || "").split(",").forEach(t => { const [n, v] = t.split(":").map(x => (x || "").trim()); if (n && +v > 0) SIZE_OVR[n] = +v; });
    const bustSizeOf = (name, hi) => SIZE_OVR[name] || (hi ? BUST_SIZE : FACE_SIZE);
    const BUST_OX = Number(P.BustOffsetX || -20);
    const BUST_OY = Number(P.BustOffsetY || 2);
    const BUST_LIFT = Number(P.BustLift === undefined || P.BustLift === "" ? -10 : P.BustLift);   // v1.0.9 ขอบล่างภาพจมหลังกล่อง (เดิม 16)
    const BUST_FADE = Number(P.BustFade === undefined || P.BustFade === "" ? 0 : P.BustFade);     // v1.0.9 ไม่จาง (เดิม 44)
    // v1.1.0 แถบตัวต่อใต้ภาพครึ่งตัว (Bust_<ชื่อ>_Ext.png) — วาดใต้ภาพเดิม ภาพเหล่านี้ยกสูงเท่า v1.0.8 ตัวจมหลังกล่อง
    const EXT_DEFAULT = "ThaenHero,anim_Khankhak_Frog,BuffaloKid,BuffaloBoy,anim_TermiteKing,Villager_Elder,Villager_Man,Villager_SkewerSeller,anim_Khankhak_Human,Villagers,VillagerWoman,VillagerMan2,Fortuneteller,ChineseMerchant,HerbDoctor,ShieldGuard,GateGuard,GateGuard2,MonkAlms,MarketVeg2,CardMerchant,Lady_Jasmine,FishSeller,FishSeller2,VillagerGirl,Thaen_Acolyte,WeaponGirl,Thaen_Shaman,Thaen_Guard,SiblingSister,SiblingBrother,WeaponMerchant,ArmorMerchant";
    const EXT_LIST = String(P.BustExtList === undefined || P.BustExtList === "" ? EXT_DEFAULT : P.BustExtList).split(",").map(t => t.trim()).filter(Boolean);
    if (!EXT_LIST.includes("anim_Khankhak_Think")) EXT_LIST.push("anim_Khankhak_Think");   // v1.1.3 หน้าคันคากกำลังคิด (คัทซีนสะพาน CE46) ใช้แถบตัวต่อชุดเดียวกับ anim_Khankhak_Frog
    const EXT_LIFT = Number(P.BustExtLift === undefined || P.BustExtLift === "" ? 16 : P.BustExtLift);
    const EXT_H = Number(P.BustExtHeight === undefined || P.BustExtHeight === "" ? 96 : P.BustExtHeight);
    const EXT_OV = Number(P.BustExtOverlap === undefined || P.BustExtOverlap === "" ? 48 : P.BustExtOverlap);
    // v1.1.1 ปรับขนาดรายตัวให้หน้าใหญ่เท่ากัน (ตา→คาง ≈63px ของภาพต้นฉบับ) และคางอยู่ระดับเดียวกัน = ขอบกล่องตัดที่หน้าอก
    //   ชื่อ:k:ys:yd = ขยาย k เท่า (รอบกึ่งกลางแนวนอน) แล้วเลื่อนให้แถว ys ของภาพไปอยู่แถว yd ของภาพมาตรฐาน (ตำแหน่งแบบมีตัวต่อ)
    const FIT_DEFAULT = "ThaenHero:1.286:152:236,BuffaloKid:1.4:212:236,BuffaloBoy:1.4:225:236,Villager_Elder:1.125:228:236,Villager_Man:1.145:225:236,anim_Khankhak_Human:0.887:243:236,Villagers:0.94:235:236,VillagerMan2:1.05:232:236,Fortuneteller:1.05:235:236,ChineseMerchant:0.9:238:236,HerbDoctor:1.05:236:236,GateGuard2:1.05:232:236,MarketVeg2:0.969:228:236,Lady_Jasmine:1.05:250:236,FishSeller:0.9:245:236,FishSeller2:0.9:240:236,VillagerGirl:0.829:246:236,Thaen_Acolyte:0.875:242:236,WeaponGirl:0.886:254:236,Thaen_Shaman:0.926:240:236,SiblingSister:0.913:245:236,WeaponMerchant:1.145:225:236,ArmorMerchant:0.94:230:236,Ghost_Chan:1.05:233:246,PhayaKhankhak:1:320:337,Villager_MarketWoman:1:320:337";
    const FIT = {};
    (() => { const raw = P.BustFit === undefined || P.BustFit === "" ? FIT_DEFAULT : String(P.BustFit);
        if (/^none$/i.test(raw.trim())) return;
        raw.split(",").forEach(t => { const a = t.split(":").map(x => x.trim()); const k = +a[1], ys = +a[2], yd = +a[3];
            if (a[0] && k > 0 && isFinite(ys) && isFinite(yd)) FIT[a[0]] = { k, ys, yd }; }); })();
    // v1.0.8 ภาพหน้าแบบขอบล่างจาง (สำเนาต่อไฟล์ เก็บแคช) — หาขอบล่างของเนื้อภาพทีละเฟรมแล้วไล่จางขึ้นไป BUST_FADE px
    const _fadeCache = {};
    const fadedBust = (src, key, fs) => {
        if (BUST_FADE <= 0) return src;
        if (_fadeCache[key]) return _fadeCache[key];
        const W = src.width, H = src.height;
        const b = new Bitmap(W, H); b.blt(src, 0, 0, W, H, 0, 0);
        const c = b.context; let data;
        try { data = c.getImageData(0, 0, W, H).data; } catch (e) { return src; }
        c.save(); c.globalCompositeOperation = "destination-out";
        for (let fy = 0; fy + fs <= H; fy += fs) {
            for (let fx = 0; fx + fs <= W; fx += fs) {
                let low = -1;
                for (let y = fy + fs - 1; y >= fy && low < 0; y--) {
                    for (let x = fx; x < fx + fs; x += 2) { if (data[(y * W + x) * 4 + 3] > 16) { low = y; break; } }
                }
                if (low < 0) continue;
                const top = low - BUST_FADE;
                const g = c.createLinearGradient(0, top, 0, low + 1);
                g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
                c.fillStyle = g; c.fillRect(fx, top, fs, low + 1 - top);
            }
        }
        c.restore(); b.baseTexture.update();
        return (_fadeCache[key] = b);
    };
    const TCOL = String(P.TextColor || "#4a2a12");
    const OCOL = String(P.OutlineColor || "rgba(255, 244, 225, 0.7)");
    const MSG_FS = Number(P.MsgFontSize === undefined ? 22 : P.MsgFontSize);
    const MSG_LH = Number(P.MsgLineHeight === undefined ? 32 : P.MsgLineHeight);
    if (MSG_FS > 0) {
        const _rfs = Window_Message.prototype.resetFontSettings;
        Window_Message.prototype.resetFontSettings = function() {
            _rfs.call(this);
            this.contents.fontSize = MSG_FS;
        };
    }
    if (MSG_LH > 0) {
        Window_Message.prototype.lineHeight = function() { return MSG_LH; };
    }
    const SUB_SKIN = P.SubSkin === undefined ? "Window_LR" : String(P.SubSkin);

    const buildFrame = (src, w) => {
        const [sx, sy, sw, sh] = SR;
        const bmp = new Bitmap(Math.max(w, 1), sh);
        const blt = (x, ww, dx, dw) => {
            if (ww > 0 && dw > 0) bmp.blt(src, sx + x, sy, ww, sh, dx, 0, dw, sh);
        };
        if (HIDE_CO && CO.length === 2) {
            const fill = CO[0] - CAP;
            blt(0, CAP, 0, CAP);
            blt(CAP, fill, CAP, w - CAP * 2);
            blt(sw - CAP, CAP, w - CAP, CAP);
        } else if (CO.length === 2 && w >= CAP * 2 + CO[1]) {
            const [cx, cw] = CO;
            const leftFill = cx - CAP, rightFill = sw - CAP - (cx + cw);
            const avail = w - CAP * 2 - cw;
            const lw = Math.round(avail * leftFill / (leftFill + rightFill));
            const rw = avail - lw;
            blt(0, CAP, 0, CAP);
            blt(CAP, leftFill, CAP, lw);
            blt(cx, cw, CAP + lw, cw);
            blt(cx + cw, rightFill, CAP + lw + cw, rw);
            blt(sw - CAP, CAP, w - CAP, CAP);
        } else {
            blt(0, CAP, 0, CAP);
            blt(CAP, sw - CAP * 2, CAP, w - CAP * 2);
            blt(sw - CAP, CAP, w - CAP, CAP);
        }
        return bmp;
    };

    // จำชนิดพื้นหลังของข้อความล่าสุดไว้ เพราะตอนกล่องกำลังปิด $gameMessage ถูกล้างแล้ว
    // (ถ้าไม่จำ กล่องแบบ Dim จะเห็นกรอบลายแว๊บขึ้นมาตอนปิด)
    const msgBg = win => (win._lrBg !== undefined && !$gameMessage.hasText()) ? win._lrBg : $gameMessage.background();
    const active = win => win._lrFrameSrc && win._lrFrameSrc.isReady() &&
        msgBg(win) === 0 && !$gameSystem._lrMsgFrameOff;

    const _init = Window_Message.prototype.initialize;
    Window_Message.prototype.initialize = function(rect) {
        _init.call(this, rect);
        this._lrFrameSrc = ImageManager.loadSystem(IMG);
        this._lrFrame = new Sprite();
        this._lrFrameW = -1;
        this.addChildToBack(this._lrFrame);
    };

    const _update = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        _update.call(this);
        this.lrUpdateFrame();
    };

    Window_Message.prototype.lrUpdateFrame = function() {
        const spr = this._lrFrame;
        if (!spr) return;
        const on = active(this);
        const fw = this.width + OUT_X * 2;
        if (on && this._lrFrameW !== fw) {
            this._lrFrameW = fw;
            spr.bitmap = buildFrame(this._lrFrameSrc, fw);
        }
        spr.visible = on && this.openness > 0;
        // กรอบยื่นขึ้นด้านบน OutsetY และลงล่างเพียงเล็กน้อย (กล่องข้อความมักชิดขอบจอล่าง)
        const top = -OUT_Y, bottom = this.height + Math.min(6, OUT_Y);
        const full = (bottom - top) / SR[3];
        const sy = full * this.openness / 255;
        spr.x = -OUT_X;
        spr.scale.y = sy;
        spr.y = Math.round((top + bottom) / 2 - SR[3] * sy / 2);
        if (on) {
            this.frameVisible = false;
            this.backOpacity = 0;
        } else {
            this.frameVisible = true;
            this.backOpacity = $gameSystem.windowOpacity();
        }
    };

    // สีตัวอักษรเข้ม: ใช้แทนสี 0 (ปกติ) และสีขอบ เฉพาะตอนกล่องข้อความกำลังทำงาน
    let darkText = false;
    const _wmUpdate = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        darkText = active(this);
        try { _wmUpdate.call(this); } finally { darkText = false; }
    };
    const _wmStart = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        this._lrBg = $gameMessage.background();
        this.lrUpdateFrame();
        darkText = active(this);
        try { _wmStart.call(this); } finally { darkText = false; }
    };
    const _nbRefresh = Window_NameBox.prototype.refresh;
    Window_NameBox.prototype.refresh = function() {
        const keep = darkText; darkText = false;
        try { _nbRefresh.call(this); } finally { darkText = keep; }
    };
    // กล่องตัวเลือกใช้สีตัวอักษรปกติ (พื้นเข้มของ windowskin)
    for (const fn of ["refresh", "drawItem", "start"]) {
        const _f = Window_ChoiceList.prototype[fn];
        Window_ChoiceList.prototype[fn] = function() {
            const keep = darkText; darkText = false;
            try { return _f.apply(this, arguments); } finally { darkText = keep; }
        };
    }
    // windowskin เฉพาะกล่องชื่อ/ตัวเลือก
    if (SUB_SKIN) {
        Window_NameBox.prototype.loadWindowskin = function() {
            this.windowskin = ImageManager.loadSystem(SUB_SKIN);
        };
        Window_ChoiceList.prototype.loadWindowskin = function() {
            this.windowskin = ImageManager.loadSystem(SUB_SKIN);
        };
    }
    const _normal = ColorManager.normalColor;
    ColorManager.normalColor = function() { return darkText ? TCOL : _normal.call(this); };
    const _textColor = ColorManager.textColor;
    // v1.0.2: สี \C[n] (n>0) บนกรอบครีมจะถูกทำให้เข้มขึ้น ให้อ่านออก
    const DARKEN = String(P.DarkenColors || "true") === "true";
    const MAX_L = Math.max(0.1, Math.min(0.6, Number(P.MaxLightness || 42) / 100));
    const MAX_Y = Math.max(0.05, Math.min(0.6, Number(P.MaxLuminance || 40) / 100));
    const _darkCache = {};
    const darkenHex = function(hex) {
        if (_darkCache[hex]) return _darkCache[hex];
        const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex));
        if (!m) return hex;
        let r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        let h = 0, sat = 0, l = (mx + mn) / 2;
        if (mx !== mn) {
            const d = mx - mn;
            sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
            if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
            else if (mx === g) h = (b - r) / d + 2;
            else h = (r - g) / d + 4;
            h /= 6;
        }
        // v1.0.4: วัดความสว่างตามสายตา (luminance) ด้วย สีเหลือง/เขียวอ่อนแม้ L ต่ำก็ยังจางบนพื้นครีม
        const lum = (R, G, B) => 0.2126 * R + 0.7152 * G + 0.0722 * B;
        if (l <= MAX_L && lum(r, g, b) <= MAX_Y) return (_darkCache[hex] = hex);
        // v1.0.3: สีสดเต็มที่ ให้แยกออกจากตัวหนังสือสีน้ำตาลปกติ
        sat = sat > 0.15 ? 1 : sat;
        // v1.0.4: โทนเหลือง (35°-75°) เลื่อนเป็นสีทองอำพัน อ่านง่ายกว่าเหลืองขี้ม้า
        if (sat > 0.15 && h > 35 / 360 && h < 75 / 360) h = 36 / 360;
        const hue = (p, q, t) => {
            if (t < 0) t += 1; if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
        };
        const rgb = L => {
            const q = L < 0.5 ? L * (1 + sat) : L + sat - L * sat, p = 2 * L - q;
            return [hue(p, q, h + 1 / 3), hue(p, q, h), hue(p, q, h - 1 / 3)];
        };
        l = Math.min(l, MAX_L);
        let c = rgb(l);
        while (lum(c[0], c[1], c[2]) > MAX_Y && l > 0.12) { l -= 0.01; c = rgb(l); }
        const to = v => ("0" + Math.round(v * 255).toString(16)).slice(-2);
        const out = "#" + to(c[0]) + to(c[1]) + to(c[2]);
        return (_darkCache[hex] = out);
    };
    ColorManager.textColor = function(n) {
        if (!darkText) return _textColor.call(this, n);
        if (Number(n) === 0) return TCOL;
        const c = _textColor.call(this, n);
        return DARKEN ? darkenHex(c) : c;
    };
    const _outline = ColorManager.outlineColor;
    ColorManager.outlineColor = function() { return darkText ? OCOL : _outline.call(this); };

    const _updatePadding = Window_Message.prototype.updatePadding;
    Window_Message.prototype.updatePadding = function() {
        _updatePadding.call(this);
        if (PAD > 0) this.padding = $gameSystem.windowPadding() + PAD;
    };
    //-------------------------------------------------------------------------
    // ภาพครึ่งตัวด้านหลังกล่องข้อความ
    const bustOn = () => BUST && $gameMessage.faceName() !== "" && !$gameSystem._lrBustOff;
    // v1.0.7 หน้า + ป้ายชื่อด้านขวา: Note อีเวนต์ <Face Right> (หรือ Script: $gameSystem._lrFaceRight = true)
    const faceRight = () => !!($gameMessage._lrRight || ($gameSystem && $gameSystem._lrFaceRight));
    const _gmClear = Game_Message.prototype.clear;
    Game_Message.prototype.clear = function() { _gmClear.call(this); this._lrRight = false; };
    const _cmd101 = Game_Interpreter.prototype.command101;
    Game_Interpreter.prototype.command101 = function(params) {
        if (!$gameMessage.isBusy()) {
            const ev = this._eventId > 0 && $gameMap && $gameMap.mapId() === this._mapId ? $gameMap.event(this._eventId) : null;
            $gameMessage._lrRight = !!(ev && ev.event() && /<Face Right>/i.test(ev.event().note || ""));
        }
        return _cmd101.call(this, params);
    };

    const _createMsg = Scene_Message.prototype.createMessageWindow;
    Scene_Message.prototype.createMessageWindow = function() {
        _createMsg.call(this);
        const spr = new Sprite();
        spr.visible = false;
        if (BUST_FRONT) {
            this.addChild(spr);
        } else {
            const idx = this.children.indexOf(this._windowLayer);
            if (idx >= 0) this.addChildAt(spr, idx); else this.addChild(spr);
        }
        this._messageWindow._lrBust = spr;
        // v1.1.0 แถบตัวต่อ อยู่ใต้ภาพเดิม (ลำดับก่อน spr)
        const ext = new Sprite(); ext.visible = false;
        const si = this.children.indexOf(spr); this.addChildAt(ext, Math.max(0, si));
        this._messageWindow._lrBustExt = ext;
    };

    Window_Message.prototype.lrUpdateBust = function() {
        const spr = this._lrBust;
        if (!spr) return;
        const ext = this._lrBustExt;
        if (ext) ext.visible = false;
        const name = $gameMessage.faceName();
        const show = bustOn() && this.openness > 0 && this.visible;
        if (!show) { spr.visible = false; return; }
        const hi = BUST_LIST.includes(name);
        const hasExt = hi && !!ext && EXT_LIST.includes(name);
        const key = (hi ? "P:" : "F:") + name;
        const fs = hi ? BUST_FRAME : ImageManager.faceWidth;
        if (spr._lrKey !== key) {
            spr._lrKey = key; spr._lrFaded = false;
            spr._lrSrc = hi ? ImageManager.loadPicture("Bust_" + name) : ImageManager.loadFace(name);
            spr.bitmap = spr._lrSrc;
            if (ext) ext.bitmap = hasExt ? ImageManager.loadPicture("Bust_" + name + "_Ext") : null;
        }
        // v1.0.1: ยังโหลดไม่เสร็จ = ซ่อนไว้ก่อน (กันภาพคนพูดก่อนหน้าโผล่ค้าง)
        if (!spr.bitmap || !spr.bitmap.isReady()) { spr.visible = false; return; }
        if (hasExt && (!ext.bitmap || !ext.bitmap.isReady())) { spr.visible = false; return; }   // v1.1.0 รอแถบตัวต่อด้วย
        if (!spr._lrFaded) { spr._lrFaded = true; spr.bitmap = fadedBust(spr._lrSrc, key, fs); }   // v1.0.8
        const anim = name.startsWith("anim_");
        const index = $gameMessage.faceIndex();
        let sx, sy;
        if (anim) {
            sx = index * fs;
            sy = (this._textState && this._afSpeakY >= 0) ? fs : 0;
        } else {
            sx = (index % 4) * fs;
            sy = Math.floor(index / 4) * fs;
        }
        spr.setFrame(sx, sy, fs, fs);
        const size = bustSizeOf(name, hi);
        const sc = size / fs;
        spr.scale.set(sc, sc);
        // ไม่ให้ภาพเลยขอบซ้ายของกรอบลาย
        spr.x = this.x + Math.max(BUST_OX, -OUT_X + 8) + (BUST_SIZE - size) * 0.3;
        if (faceRight()) spr.x = this.x + this.width - Math.max(BUST_OX, -OUT_X + 8) - (BUST_SIZE - size) * 0.3 - size;   // v1.0.7
        spr.y = this.y - size + BUST_OY - (hasExt ? EXT_LIFT : BUST_LIFT);   // v1.1.0 มีตัวต่อ = ยกเท่าเดิม ; ไม่มี = จมหลังกล่อง
        let fsc = sc;
        const fit = hi ? FIT[name] : null;
        if (fit) {   // v1.1.1 ขยาย/ย่อรายตัว อิงตำแหน่งแบบมีตัวต่อเสมอ
            fsc = sc * fit.k;
            spr.scale.set(fsc, fsc);
            spr.x += fs / 2 * (sc - fsc);
            spr.y = (this.y - size + BUST_OY - EXT_LIFT) + fit.yd * sc - fit.ys * fsc;
        }
        spr.opacity = this.openness;
        spr.visible = true;
        if (hasExt) {   // v1.1.0 แถบตัวต่อ: เฟรมเดียวกับภาพเดิม แถวละ EXT_H
            ext.setFrame(sx, Math.round(sy / fs) * EXT_H, fs, EXT_H);
            ext.scale.set(fsc, fsc);
            ext.x = spr.x; ext.y = spr.y + (fs - EXT_OV) * fsc;
            ext.opacity = spr.opacity; ext.visible = true;
        }
    };

    const _update2 = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        _update2.call(this);
        this.lrUpdateBust();
    };

    const _drawMessageFace = Window_Message.prototype.drawMessageFace;
    Window_Message.prototype.drawMessageFace = function() {
        if (bustOn()) { this.lrUpdateBust(); return; }
        _drawMessageFace.call(this);
    };

    const _newLineX = Window_Message.prototype.newLineX;
    Window_Message.prototype.newLineX = function(textState) {
        if (bustOn()) {
            const m = BUST_FRONT ? Math.max(4, BUST_OX + Math.round(BUST_SIZE * 0.9) - this.padding) : 4;
            return textState && textState.rtl ? this.innerWidth - m : m;
        }
        return _newLineX.call(this, textState);
    };

    // เลื่อนป้ายชื่อไปทางขวาของภาพครึ่งตัว ไม่ให้บังอก
    const _nbPlace = Window_NameBox.prototype.updatePlacement;
    Window_NameBox.prototype.updatePlacement = function() {
        _nbPlace.call(this);
        const mw = this._messageWindow;
        if (mw && bustOn() && faceRight()) {   // v1.0.7 ป้ายชื่อไปอยู่ซ้ายของภาพหน้าด้านขวา
            const nm = $gameMessage.faceName(), sz = bustSizeOf(nm, BUST_LIST.includes(nm));
            const left = mw.x + mw.width - Math.max(BUST_OX, -OUT_X + 8) - (BUST_SIZE - sz) * 0.3 - sz + Math.round(sz * 0.12);
            this.x = Math.round(left - this.width);
            return;
        }
        if (mw && bustOn() && !(mw._textState && mw._textState.rtl)) {
            const nm = $gameMessage.faceName(), sz = bustSizeOf(nm, BUST_LIST.includes(nm));   // v1.0.6 ใช้ขนาดจริงของภาพ (SizeOverride)
            const right = mw.x + Math.max(BUST_OX, -OUT_X + 8) + (BUST_SIZE - sz) * 0.3 + Math.round(sz * 0.88);
            if (this.x < right) this.x = right;
        }
    };

    //-------------------------------------------------------------------------
    // v1.0.1: รอภาพครึ่งตัวโหลดเสร็จก่อนเปิดข้อความ + โหลดล่วงหน้าตอน Event เริ่ม
    const bustBitmap = name => BUST_LIST.includes(name) ? ImageManager.loadPicture("Bust_" + name) : ImageManager.loadFace(name);
    const _loadMsgFace = Window_Message.prototype.loadMessageFace;
    Window_Message.prototype.loadMessageFace = function() {
        _loadMsgFace.call(this);
        if (bustOn()) {
            const a = this._faceBitmap, b = bustBitmap($gameMessage.faceName());
            const w = { isReady: () => (!a || a.isReady()) && b.isReady() };
            w.addLoadListener = fn => { const go = () => { if (w.isReady()) fn(); }; if (a) a.addLoadListener(go); b.addLoadListener(go); };
            this._faceBitmap = w;
        }
    };
    const preload = list => {
        if (!BUST || !list) return;
        for (const c of list) if (c && c.code === 101 && c.parameters[0]) bustBitmap(c.parameters[0]);
    };
    const _setup = Game_Interpreter.prototype.setup;
    Game_Interpreter.prototype.setup = function(list, eventId) {
        _setup.call(this, list, eventId);
        preload(list);
    };
})();
