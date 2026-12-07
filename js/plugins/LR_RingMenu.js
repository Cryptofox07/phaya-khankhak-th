/*:
 * @target MZ
 * @plugindesc v1.1.1 เมนูวงแหวน: กดเมนูแล้วคำสั่งเรียงเป็นวงรอบตัวผู้เล่นบนแมพ (ใช้รายการคำสั่งเดิมของ MainMenuCore)
 * @author LR
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter VisuMZ_1_MainMenuCore
 * @orderAfter VisuMZ_2_PartySystem
 * @orderAfter LR_UIPolish
 *
 * @param Enabled
 * @text เปิดเมนูวงแหวน
 * @type boolean
 * @default true
 *
 * @param Radius
 * @text รัศมีวง (0 = อัตโนมัติตามจำนวนคำสั่ง)
 * @type number
 * @default 0
 *
 * @param IconSheet
 * @text ภาพไอคอนไทย (img/system)
 * @desc ชีตไอคอนวงแหวน (ช่องสี่เหลี่ยมจัตุรัสเรียงซ้าย→ขวา บน→ล่าง) ; ว่าง หรือไม่มีไฟล์ = ใช้ไอคอน RMZ เดิมจากชื่อคำสั่ง
 * @default LR_RingIcons
 *
 * @param IconSheetCols
 * @text จำนวนคอลัมน์ในชีต
 * @type number
 * @default 4
 *
 * @param IconSheetMap
 * @text ลำดับช่องในชีต (สัญลักษณ์คำสั่ง:ช่อง)
 * @desc ช่องเริ่มที่ 0 ; คำสั่งที่ไม่อยู่ในรายการใช้ไอคอน RMZ เดิม
 * @default item:0,skill:1,equip:2,status:3,subcategory1:4,commonEvent1:5,formation:6,options:7,save:8,load:9,gameEnd:10,quest:11,bestiary:12,lrRelation:13,lrCardAlbum:14,creditsPage:15
 *
 * @param FaceFocus
 * @text จุดครอปหน้าในวงกลม (v1.1)
 * @desc ชื่อไฟล์หน้า[:ลำดับ]=ซูม,กลางX,กลางY (สัดส่วน 0-1 ของช่องหน้า) คั่นด้วย ; — หรือใส่ <Ring Face: 0.8,0.5,0.56> ในโน้ตตัวละคร
 * @default PhayaKhankhak_Main:0=0.68,0.5,0.53;PhayaKhankhak_Main=0.8,0.5,0.56
 *
 * @param BgBlur
 * @text เบลอฉากหลัง (v1.1)
 * @desc ความแรงเบลอแผนที่ด้านหลัง (0 = ไม่เบลอ) ; รอบตัวผู้เล่นยังคมชัด
 * @type number
 * @decimals 1
 * @default 2.5
 *
 * @param Dim
 * @text ความมืดขอบจอ (0-255)
 * @type number
 * @max 255
 * @default 150
 *
 * @param ShowParty
 * @text การ์ดสถานะทีมด้านล่าง
 * @type boolean
 * @default true
 *
 * @param ShowInfo
 * @text ป้ายสถานที่/เงิน/เวลา มุมซ้ายบน
 * @type boolean
 * @default true
 *
 * @param GoldIcon
 * @text ไอคอนเงิน
 * @type number
 * @default 384
 *
 * @param TimeIcon
 * @text ไอคอนเวลา
 * @type number
 * @default 75
 *
 * @command SetEnabled
 * @text เปิด/ปิดเมนูวงแหวน
 * @arg on
 * @text เปิด
 * @type boolean
 * @default true
 *
 * @help
 * LR_RingMenu v1.1
 * ----------------------------------------------------------------------------
 * กดเมนูบนแผนที่ → ฉากหยุดนิ่ง คำสั่งเมนูเรียงเป็นวงรอบตัวผู้เล่น (แบบ Secret of Mana)
 *   ←/→ (หรือ ↑/↓, Q/W, ล้อเมาส์) หมุนวง ; ยืนยัน = เปิด ; ยกเลิก = ปิด
 *   แตะ/คลิกไอคอน = หมุนมาที่ไอคอนนั้น ; แตะไอคอนที่อยู่ด้านบนซ้ำ = เปิด
 * - ใช้รายการคำสั่งเดียวกับเมนูเดิม (VisuMZ MainMenuCore) รวมเงื่อนไขซ่อน/ปิด และหมวดย่อย
 *   (เช่น "บันทึกข้อมูล" → วงเปลี่ยนเป็นคำสั่งในหมวด ยกเลิก = กลับวงหลัก)
 * - คำสั่งรายตัว (สกิล/สวมใส่/สถานะ) → วงเปลี่ยนเป็นหน้าตัวละครให้เลือก
 * - ถ้าคำสั่งใดเปิดหน้าต่างในเมนูเอง (เช่นปลั๊กอินอื่น) จะสลับไปแสดงหน้าต่างเมนูเดิมชั่วคราวอัตโนมัติ
 * - ไอคอนไทย: วางชีตที่ img/system/LR_RingIcons.png (ไม่มีไฟล์ = ใช้ไอคอน RMZ เดิมใน \I[n])
 * - หน้าในวงกลม: ครอปช่วงศีรษะอัตโนมัติ ; หน้าที่วาดเต็มช่อง (เช่นพญาคันคาก) ตั้งจุดครอปที่ FaceFocus
 *   หรือโน้ตตัวละคร <Ring Face: ซูม, กลางX, กลางY>
 * - ปิดได้ด้วยพารามิเตอร์ Enabled หรือคำสั่งปลั๊กอิน SetEnabled (เก็บในเซฟ)
 */
(() => {
    "use strict";
    const NAME = "LR_RingMenu";
    const P = PluginManager.parameters(NAME);
    const bool = (v, d) => (v === undefined || v === "" ? d : String(v) === "true");
    const num = (v, d) => (v === undefined || v === "" ? d : Number(v));
    const CFG = {
        enabled: bool(P.Enabled, true),
        radius: num(P.Radius, 0),
        sheet: P.IconSheet === undefined ? "LR_RingIcons" : String(P.IconSheet),
        sheetCols: num(P.IconSheetCols, 4),
        sheetMap: {},
        dim: num(P.Dim, 150),
        blur: num(P.BgBlur, 2.5),
        party: bool(P.ShowParty, true),
        info: bool(P.ShowInfo, true),
        goldIcon: num(P.GoldIcon, 384),
        timeIcon: num(P.TimeIcon, 75)
    };
    String(P.IconSheetMap === undefined
        ? "item:0,skill:1,equip:2,status:3,subcategory1:4,commonEvent1:5,formation:6,options:7,save:8,load:9,gameEnd:10,quest:11,bestiary:12,lrRelation:13,lrCardAlbum:14,creditsPage:15"
        : P.IconSheetMap).split(",").forEach(s => {
        const [k, v] = s.split(":").map(x => x.trim());
        if (k && v !== undefined && v !== "") CFG.sheetMap[k] = Number(v);
    });

    // จุดครอปหน้า: ค่าเริ่ม = ภาพครึ่งตัว (หัวอยู่ช่วงบน) ; ตั้งรายไฟล์/รายตัวได้
    const FACE_DEF = { z: 0.68, x: 0.5, y: 0.37 };
    const FACE_MAP = {};
    String(P.FaceFocus === undefined ? "PhayaKhankhak_Main:0=0.68,0.5,0.53;PhayaKhankhak_Main=0.8,0.5,0.56" : P.FaceFocus).split(";").forEach(s => {
        const m = /^\s*([^=]+?)\s*=\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*$/.exec(s);
        if (m) FACE_MAP[m[1]] = { z: Number(m[2]), x: Number(m[3]), y: Number(m[4]) };
    });
    const faceFocus = actor => {
        const a = actor.actor ? actor.actor() : null;
        const m = a && /<Ring Face:\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*>/i.exec(a.note || "");
        if (m) return { z: Number(m[1]), x: Number(m[2]), y: Number(m[3]) };
        return FACE_MAP[`${actor.faceName()}:${actor.faceIndex()}`] || FACE_MAP[actor.faceName()] || FACE_DEF;
    };

    PluginManager.registerCommand(NAME, "SetEnabled", args => { $gameSystem._lrRingOff = String(args.on) !== "true"; });
    const ringOn = () => CFG.enabled && !($gameSystem && $gameSystem._lrRingOff);

    // ---------------------------------------------------------------- สี/ฟอนต์
    const GOLD = "#e3b04b", GOLD_D = "#8a5a1c", LACQ_A = "#3d1e0c", LACQ_B = "#140803", CREAM = "#fff3d6";
    const font = () => ($gameSystem && $gameSystem.mainFontFace ? $gameSystem.mainFontFace() : "rmmz-mainfont");
    const ease = t => 1 - Math.pow(1 - t, 3);
    const easeBack = t => { const c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
    const device = () => (window.LR_InputDevice && LR_InputDevice.kind ? LR_InputDevice.kind() : "keyboard");
    const stripCodes = s => String(s || "").replace(/\\I\[\d+\]/gi, "").replace(/\\[A-Z{}]+(\[[^\]]*\])?/gi, "").trim();
    const iconOf = s => { const m = /\\I\[(\d+)\]/i.exec(String(s || "")); return m ? Number(m[1]) : 0; };
    const touch = b => { if (b && b._baseTexture) b._baseTexture.update(); };
    const srcImg = b => b._canvas || b._image;

    // ชีตไอคอนไทย: โหลดแบบไม่ผ่านแคช ImageManager → ไม่มีไฟล์ก็ไม่เด้ง error
    let SHEET = null;
    function sheet() {
        if (!CFG.sheet) return null;
        if (!SHEET) {
            try { SHEET = Bitmap.load("img/system/" + Utils.encodeURI(CFG.sheet) + ".png"); } catch (e) { SHEET = null; CFG.sheet = ""; }
        }
        // ต้องเป็นชีตจริง (กว้างพอสำหรับทุกคอลัมน์) — กันไฟล์เสีย/ภาพว่าง
        return SHEET && SHEET.isReady() && !SHEET.isError() && SHEET.width >= CFG.sheetCols * 24 ? SHEET : null;
    }

    // ---------------------------------------------------------------- จุดยึด = ตำแหน่งผู้เล่นตอนออกจากแผนที่
    window.LR_RingMenu = { anchor: null };
    const _mapTerminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        try {
            let x = Graphics.width / 2, y = Graphics.height / 2;
            const ss = this._spriteset;
            const spr = ss && ss._characterSprites && ss._characterSprites.find(s => s._character === $gamePlayer);
            if (spr && spr.visible && spr.worldVisible) {
                const g = spr.getGlobalPosition(new PIXI.Point());
                const sc = Math.abs(spr.worldTransform.d) || 1;
                const h = (spr.patternHeight ? spr.patternHeight() : 48) || 48;
                x = g.x; y = g.y - Math.min(h, 96) * 0.5 * sc;
            } else if ($gamePlayer) {
                x = $gamePlayer.screenX(); y = $gamePlayer.screenY() - 24;
            }
            if (!isFinite(x) || !isFinite(y) || x < 0 || y < 0 || x > Graphics.width || y > Graphics.height) {
                x = Graphics.width / 2; y = Graphics.height / 2;
            }
            LR_RingMenu.anchor = { x, y };
            // ภาพฉากหลังของวงแหวน: ไม่เอาป้ายชื่อแผนที่/ป้ายบันทึกอัตโนมัติติดไปด้วย (วงแหวนมีป้ายสถานที่ของตัวเอง)
            if (ringOn() && SceneManager.isNextScene(Scene_Menu)) {
                if (this._lrMapName) this._lrMapName.visible = false;
                if (this._lrMinimap) this._lrMinimap.visible = false;
                if (this._windowLayer) this._windowLayer.visible = false;   // หน้าต่างบนแผนที่ (ติดตามเควส/คำแนะนำ ฯลฯ)
                this.children.forEach(c => { if (/Autosave|MapName|Minimap|Hud|Guide|Quest|Tracker/i.test(c.constructor.name)) c.visible = false; });
            }
        } catch (e) { LR_RingMenu.anchor = null; }
        _mapTerminate.call(this);
    };

    // ---------------------------------------------------------------- วาดชิ้นส่วน
    function drawMedallion(b, cx, cy, r, enabled) {
        const c = b.context;
        c.save();
        // เงา
        c.beginPath(); c.arc(cx, cy + 3, r + 2, 0, Math.PI * 2); c.fillStyle = "rgba(0,0,0,0.45)"; c.fill();
        // กลีบบัวรอบนอก
        c.fillStyle = enabled ? GOLD : "#8d8170";
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            c.save(); c.translate(cx, cy); c.rotate(a);
            c.beginPath(); c.moveTo(-5, -r + 2); c.quadraticCurveTo(0, -r - 9, 5, -r + 2); c.closePath(); c.fill();
            c.restore();
        }
        // พื้นรัก
        const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
        g.addColorStop(0, enabled ? "#5a2e12" : "#4a4038"); g.addColorStop(0.7, enabled ? LACQ_A : "#2c2622"); g.addColorStop(1, LACQ_B);
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = g; c.fill();
        // ขอบทอง 2 ชั้น
        c.lineWidth = 3; c.strokeStyle = enabled ? GOLD : "#9a8e7c"; c.stroke();
        c.beginPath(); c.arc(cx, cy, r - 5, 0, Math.PI * 2); c.lineWidth = 1; c.strokeStyle = enabled ? "rgba(255,214,120,0.55)" : "rgba(200,190,170,0.35)"; c.stroke();
        c.restore();
    }

    function drawIconInto(b, cx, cy, size, symbol, rawName, enabled) {
        const c = b.context;
        const sh = sheet();
        const cell = sh && CFG.sheetMap[symbol] !== undefined ? CFG.sheetMap[symbol] : -1;
        c.save();
        if (!enabled) c.globalAlpha = 0.45;
        if (sh && cell >= 0) {
            const cw = Math.floor(sh.width / CFG.sheetCols);
            const rows = Math.max(1, Math.round(sh.height / cw));
            if (cell < CFG.sheetCols * rows) {
                const sx = (cell % CFG.sheetCols) * cw, sy = Math.floor(cell / CFG.sheetCols) * cw;
                const s = size * 1.25;
                c.drawImage(srcImg(sh), sx, sy, cw, cw, cx - s / 2, cy - s / 2, s, s);
                c.restore(); return;
            }
        }
        const icon = iconOf(rawName);
        if (icon > 0) {
            const set = ImageManager.loadSystem("IconSet");
            const pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
            const sx = (icon % 16) * pw, sy = Math.floor(icon / 16) * ph;
            c.imageSmoothingEnabled = true;
            c.drawImage(srcImg(set), sx, sy, pw, ph, cx - size / 2, cy - size / 2, size, size);
        } else {
            b.fontFace = font(); b.fontSize = 26; b.textColor = CREAM;
            c.restore(); b.drawText(stripCodes(rawName).slice(0, 1), cx - size / 2, cy - 18, size, 36, "center"); return;
        }
        c.restore();
    }

    function drawFaceInto(b, cx, cy, r, actor) {
        const fb = ImageManager.loadFace(actor.faceName());
        if (!fb.isReady()) return false;
        const cw = fb.width / 4, ch = fb.height / 2, i = actor.faceIndex();
        const sx = (i % 4) * cw, sy = Math.floor(i / 4) * ch;
        const c = b.context;
        c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
        // ครอปรอบใบหน้า (ค่าเริ่ม = ช่วงศีรษะของภาพครึ่งตัว ; ตั้งรายตัวได้ที่ FaceFocus)
        const f = faceFocus(actor);
        const s = Math.min(cw, ch) * Math.max(0.2, Math.min(1, f.z));
        const x0 = Math.max(sx, Math.min(sx + cw - s, sx + cw * f.x - s / 2));
        const y0 = Math.max(sy, Math.min(sy + ch - s, sy + ch * f.y - s / 2));
        c.drawImage(srcImg(fb), x0, y0, s, s, cx - r, cy - r, r * 2, r * 2);
        c.restore();
        return true;
    }

    function roundRect(c, x, y, w, h, r) {
        c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    }

    function plate(b, x, y, w, h, alpha) {
        const c = b.context;
        c.save();
        roundRect(c, x, y, w, h, h / 2);
        const g = c.createLinearGradient(0, y, 0, y + h);
        g.addColorStop(0, `rgba(66,32,12,${alpha})`); g.addColorStop(1, `rgba(22,10,4,${alpha})`);
        c.fillStyle = g; c.fill();
        c.lineWidth = 2; c.strokeStyle = GOLD; c.stroke();
        roundRect(c, x + 4, y + 4, w - 8, h - 8, (h - 8) / 2); c.lineWidth = 1; c.strokeStyle = "rgba(227,176,75,0.35)"; c.stroke();
        c.restore();
    }

    // ---------------------------------------------------------------- ไอเท็มบนวง
    class Sprite_LRRingItem extends Sprite {
        constructor() {
            super(new Bitmap(96, 96));
            this.anchor.set(0.5, 0.5);
            this._key = "";
        }
        setup(key, drawFn) {
            if (this._key === key) return;
            this._key = key;
            this.bitmap.clear();
            const ok = drawFn(this.bitmap);
            touch(this.bitmap);
            if (ok === false) this._key = ""; // วาดใหม่เมื่อรูปพร้อม
        }
    }

    // ---------------------------------------------------------------- ตัววงแหวน
    class Sprite_LRRing extends Sprite {
        constructor(scene) {
            super();
            this._scene = scene;
            this._cw = scene._commandWindow;
            this._mode = "cmd";          // cmd | actor | classic | closing | flash
            this._items = [];            // {name, symbol, enabled, ext, icon, actor}
            this._sig = "";
            this._sel = 0;
            this._rot = 0;               // ตำแหน่งหมุนแบบลื่น (หน่วย = ช่อง)
            this._open = 0;              // 0..1
            this._openFrames = SceneManager.isPreviousScene(Scene_Map) ? 16 : 8;
            this._openT = 0;
            this._closeT = 0;
            this._flashT = 0;
            this._wheel = 0;
            this._subName = "";
            this._pulse = 0;
            const a = LR_RingMenu.anchor || { x: Graphics.width / 2, y: Graphics.height / 2 };
            this._ax = a.x; this._ay = a.y;
            this.createParts();
            this.syncCommands(true);
        }

        radius() {
            if (CFG.radius > 0) return CFG.radius;
            const n = Math.max(this._items.length, 1);
            return this._mode === "actor" ? Math.max(84, n * 22) : Math.max(110, Math.min(170, n * 13.5));
        }
        center() {
            const R = this.radius();
            const topMin = R + 150;                     // รัศมี + ป้ายชื่อ + หัวข้อ + แถบคำแนะนำ
            const botMax = (CFG.party ? Graphics.height - 92 : Graphics.height - 24) - R - 30;
            const x = Math.max(R + 40, Math.min(Graphics.width - R - 40, this._ax));
            const y = botMax >= topMin ? Math.max(topMin, Math.min(botMax, this._ay)) : (topMin + botMax) / 2;
            return [x, y];
        }

        createParts() {
            const W = Graphics.width, H = Graphics.height;
            // มืดขอบ + สปอตไลต์รอบตัว
            this._dim = new Sprite(new Bitmap(W, H));
            this.addChild(this._dim);
            this.drawDim();
            // วงราง
            this._track = new Sprite(new Bitmap(420, 420));
            this._track.anchor.set(0.5, 0.5);
            this.addChild(this._track);
            // แสงใต้ไอคอนที่เลือก
            this._glow = new Sprite(new Bitmap(140, 140));
            this._glow.anchor.set(0.5, 0.5);
            this._glow.blendMode = PIXI.BLEND_MODES.ADD;
            this.drawGlow();
            this.addChild(this._glow);
            // ไอคอน
            this._itemLayer = new Sprite();
            this.addChild(this._itemLayer);
            // ป้ายชื่อคำสั่ง
            this._label = new Sprite(new Bitmap(440, 52));
            this._label.anchor.set(0.5, 1);
            this.addChild(this._label);
            // หัวข้อหมวดย่อย
            this._header = new Sprite(new Bitmap(320, 34));
            this._header.anchor.set(0.5, 1);
            this.addChild(this._header);
            // คำแนะนำปุ่ม
            this._hint = new Sprite(new Bitmap(W, 40));
            this.addChild(this._hint);
            this._hintKey = "";
            // ข้อมูลมุมซ้ายบน
            this._info = new Sprite(new Bitmap(330, 104));
            this._info.x = 12; this._info.y = 10;
            if (CFG.info) this.addChild(this._info);
            this._infoKey = "";
            // การ์ดทีม
            this._party = new Sprite(new Bitmap(W, 84));
            this._party.y = H - 88;
            if (CFG.party) this.addChild(this._party);
            this._partyKey = "";
        }

        drawDim() {
            const b = this._dim.bitmap, c = b.context, W = b.width, H = b.height;
            const [cx, cy] = [Math.max(0, Math.min(W, this._ax)), Math.max(0, Math.min(H, this._ay))];
            const a = Math.max(0, Math.min(255, CFG.dim)) / 255;
            b.clear();
            const g = c.createRadialGradient(cx, cy, 60, cx, cy, Math.max(W, H) * 0.75);
            g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.35, `rgba(10,4,0,${a * 0.45})`); g.addColorStop(1, `rgba(10,4,0,${a})`);
            c.fillStyle = g; c.fillRect(0, 0, W, H);
            touch(b);
        }
        drawGlow() {
            const b = this._glow.bitmap, c = b.context;
            const g = c.createRadialGradient(70, 70, 8, 70, 70, 70);
            g.addColorStop(0, "rgba(255,210,110,0.85)"); g.addColorStop(0.45, "rgba(255,170,60,0.35)"); g.addColorStop(1, "rgba(255,150,40,0)");
            c.fillStyle = g; c.fillRect(0, 0, 140, 140); touch(b);
        }
        drawTrack(R) {
            const b = this._track.bitmap, c = b.context, m = b.width / 2;
            if (this._trackR === R) return;
            this._trackR = R;
            b.clear();
            c.save();
            c.beginPath(); c.arc(m, m, R, 0, Math.PI * 2); c.lineWidth = 6; c.strokeStyle = "rgba(20,8,2,0.45)"; c.stroke();
            c.beginPath(); c.arc(m, m, R, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = "rgba(227,176,75,0.85)"; c.stroke();
            c.setLineDash([2, 7]);
            c.beginPath(); c.arc(m, m, R - 9, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = "rgba(255,220,150,0.45)"; c.stroke();
            c.beginPath(); c.arc(m, m, R + 9, 0, Math.PI * 2); c.stroke();
            c.restore();
            // จุดข้าวหลามตัดทิศหลัก
            c.fillStyle = GOLD;
            for (let i = 0; i < 4; i++) {
                const a = i * Math.PI / 2 + Math.PI / 4, x = m + Math.cos(a) * R, y = m + Math.sin(a) * R;
                c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 4, y); c.lineTo(x, y + 6); c.lineTo(x - 4, y); c.closePath(); c.fill();
            }
            touch(b);
        }

        // ---------------- ข้อมูลรายการ
        listSig() {
            return (this._cw._list || []).map(c => `${c.symbol}|${c.enabled ? 1 : 0}|${c.ext}|${c.name}`).join(";");
        }
        syncCommands(force) {
            const sig = this.listSig();
            if (!force && sig === this._sig) return;
            const rebuild = sig.split(";").map(s => s.split("|")[0]).join() !== this._sig.split(";").map(s => s.split("|")[0]).join();
            this._sig = sig;
            this._items = (this._cw._list || []).map(c => ({ name: stripCodes(c.name), raw: c.name, symbol: c.symbol, enabled: c.enabled, ext: c.ext }));
            this._sel = Math.max(0, Math.min(this._items.length - 1, this._cw.index()));
            if (force || rebuild) { this._rot = this._sel - 1.2; this.buildItemSprites(); }
            else this.refreshItemSprites();
            const sub = this._cw.currentSubcategory ? this._cw.currentSubcategory() : "";
            if (!sub) this._subName = "";
            this.redrawLabel(true);
        }
        buildItemSprites() {
            this._itemLayer.removeChildren();
            this._sprites = this._items.map(() => new Sprite_LRRingItem());
            this._sprites.forEach(s => this._itemLayer.addChild(s));
            this.refreshItemSprites();
        }
        refreshItemSprites() {
            const sheetReady = !!sheet();
            this._items.forEach((it, i) => {
                const s = this._sprites[i];
                if (!s) return;
                if (it.actor) {
                    s.setup(`a${it.actor.actorId()}|${it.actor.faceName()}${it.actor.faceIndex()}`, b => {
                        drawMedallion(b, 48, 48, 34, true);
                        return drawFaceInto(b, 48, 48, 28, it.actor);
                    });
                } else {
                    s.setup(`${it.symbol}|${it.enabled}|${it.raw}|${sheetReady}`, b => {
                        drawMedallion(b, 48, 48, 34, it.enabled);
                        drawIconInto(b, 48, 48, 40, it.symbol, it.raw, it.enabled);
                        return true;
                    });
                }
            });
        }

        // ---------------- โหมดเลือกตัวละคร
        openActors() {
            const mem = $gameParty.members();
            if (mem.length <= 1) {
                if (mem[0]) $gameParty.setMenuActor(mem[0]);
                this._scene.onPersonalOk();
                return;
            }
            this._cmdState = { items: this._items, sel: this._sel, sig: this._sig };
            this._mode = "actor";
            this._items = mem.map(a => ({ name: a.name(), actor: a, enabled: true, symbol: "actor" }));
            const cur = $gameParty.menuActor();
            this._sel = Math.max(0, mem.indexOf(cur));
            this._rot = this._sel - 0.8;
            this._trackR = -1;
            this.buildItemSprites();
            this.redrawLabel(true);
            this._partyKey = "";
        }
        closeActors() {
            const st = this._cmdState;
            this._mode = "cmd";
            this._items = st.items; this._sel = st.sel; this._sig = "";
            this._rot = this._sel + 0.6;
            this._trackR = -1;
            this.syncCommands(true);
            this._rot = this._sel + 0.6;
            this._partyKey = "";
        }

        // ---------------- อินพุต
        isInputMode() { return (this._mode === "cmd" || this._mode === "actor") && this._openT >= this._openFrames; }
        move(d) {
            const n = this._items.length;
            if (n <= 1) return;
            this._sel = (this._sel + d + n) % n;
            // ให้ _rot หมุนทางสั้นที่สุด
            while (this._rot - this._sel > n / 2) this._rot -= n;
            while (this._sel - this._rot > n / 2) this._rot += n;
            SoundManager.playCursor();
            this.redrawLabel(true);
            if (this._mode === "actor") this._partyKey = "";
        }
        updateInput() {
            if (!this.isInputMode()) return;
            if (Input.isRepeated("right") || Input.isRepeated("down") || Input.isRepeated("pagedown")) return this.move(1);
            if (Input.isRepeated("left") || Input.isRepeated("up") || Input.isRepeated("pageup")) return this.move(-1);
            if (Input.isTriggered("ok")) return this.ok();
            if (Input.isTriggered("cancel") || Input.isTriggered("menu") || TouchInput.isCancelled()) return this.cancel();
            this._wheel += TouchInput.wheelY;
            if (Math.abs(this._wheel) >= 20) { this.move(this._wheel > 0 ? 1 : -1); this._wheel = 0; return; }
            if (TouchInput.isTriggered()) this.onTap(TouchInput.x, TouchInput.y);
        }
        onTap(tx, ty) {
            // ไอคอนบนวง
            let best = -1, bd = 1e9;
            (this._sprites || []).forEach((s, i) => {
                const d = Math.hypot(s.x - tx, s.y - ty);
                if (d < 40 * s.scale.x && d < bd) { bd = d; best = i; }
            });
            if (best >= 0) {
                if (best === this._sel) return this.ok();
                const n = this._items.length;
                let d = best - this._sel;
                if (d > n / 2) d -= n; if (d < -n / 2) d += n;
                this._sel = (this._sel + d + n) % n;
                while (this._rot - this._sel > n / 2) this._rot -= n;
                while (this._sel - this._rot > n / 2) this._rot += n;
                SoundManager.playCursor(); this.redrawLabel(true); this._partyKey = "";
                return;
            }
            // การ์ดทีม (ตอนเลือกตัวละคร)
            if (this._mode === "actor" && this._cardRects) {
                const i = this._cardRects.findIndex(r => tx >= r.x && tx < r.x + r.w && ty >= r.y && ty < r.y + r.h);
                if (i >= 0) { if (i === this._sel) return this.ok(); this.move(i - this._sel); }
            }
        }
        ok() {
            const it = this._items[this._sel];
            if (!it) return;
            if (!it.enabled) { SoundManager.playBuzzer(); return; }
            this._mode = this._mode === "actor" ? "flashActor" : "flash";
            this._flashT = 0;
            SoundManager.playOk();
        }
        doOk() {
            if (this._mode === "flashActor") {
                const it = this._items[this._sel];
                this._mode = "actor";
                $gameParty.setMenuActor(it.actor);
                this._scene.onPersonalOk();
                return;
            }
            this._mode = "cmd";
            const it = this._items[this._sel];
            if (it && it.symbol && /^subcategory/.test(it.symbol)) this._subName = it.name;
            const cw = this._cw;
            cw.select(this._sel);
            if (!cw.isCurrentItemEnabled()) { SoundManager.playBuzzer(); return; }
            // ใช้ processOk ของหน้าต่างเดิม (รวมส่วนเสริมของ MainMenuCore) แต่ไม่เล่นเสียงซ้ำ
            const snd = cw.playOkSound;
            cw.playOkSound = () => {};
            try { cw.processOk(); } finally { cw.playOkSound = snd; }
            this.afterHandler();
        }
        cancel() {
            if (this._mode === "actor") { SoundManager.playCancel(); this.closeActors(); return; }
            const cw = this._cw;
            const sub = cw.currentSubcategory ? cw.currentSubcategory() : "";
            if (sub) {
                SoundManager.playCancel();
                const last = sub;
                cw.callCancelHandler();
                // กลับวงหลัก: เลือกคำสั่งหมวดย่อยเดิม
                const idx = (cw._list || []).findIndex(c => /^subcategory/.test(c.symbol) && c.ext === last);
                if (idx >= 0) cw.select(idx);
                this.syncCommands(true);
                this.afterHandler();
                return;
            }
            SoundManager.playCancel();
            this._mode = "closing";
            this._closeT = 0;
        }
        afterHandler() {
            if (SceneManager.isSceneChanging() || SceneManager._nextScene) return;
            this.syncCommands(false);
        }

        // ---------------- โหมดหน้าต่างเดิม (มีหน้าต่างอื่นทำงาน)
        otherWindowActive() {
            const wl = this._scene._windowLayer;
            return !!(wl && wl.children.some(w => w !== this._cw && w instanceof Window_Selectable && w.active && w.visible && w.isOpen && w.isOpen()));
        }
        updateClassic() {
            const sc = this._scene;
            if (this._mode === "classic") {
                if (!this.otherWindowActive() && this._cw.active) {
                    this._mode = "cmd";
                    sc._windowLayer.visible = false;
                    this.visible = true;
                    this.syncCommands(true);
                }
                return true;
            }
            if ((this._mode === "cmd" || this._mode === "actor") && this.otherWindowActive()) {
                this._mode = "classic";
                sc._windowLayer.visible = true;
                this.visible = false;
                return true;
            }
            return false;
        }

        // ---------------- อัปเดต
        update() {
            super.update();
            if (this.updateClassic()) return;
            if (this._cw.active) this._cw.deactivate();
            if (this._mode === "cmd") this.syncCommands(false);
            this._pulse++;
            if (this._openT < this._openFrames) this._openT++;
            if (this._mode === "flash" || this._mode === "flashActor") { if (++this._flashT >= 6) this.doOk(); }
            if (this._mode === "closing") {
                if (++this._closeT >= 9) { this._mode = "done"; this._scene.popScene(); }
            }
            this.updateInput();
            this.updateLayout();
            this.updateHint();
            this.updateInfo();
            this.updateParty();
            if (!this._sheetDrawn && sheet()) { this._sheetDrawn = true; this.refreshItemSprites(); }
            if (this._mode === "actor" || this._mode === "flashActor") this.refreshItemSprites(); // หน้าที่ยังโหลดไม่เสร็จ
        }

        updateLayout() {
            const n = this._items.length || 1;
            const R0 = this.radius();
            this.drawTrack(Math.round(R0));
            // หมุนลื่น
            this._rot += (this._sel - this._rot) * 0.28;
            if (Math.abs(this._sel - this._rot) < 0.002) this._rot = this._sel;
            const tOpen = ease(Math.min(1, this._openT / this._openFrames));
            const tBack = easeBack(Math.min(1, this._openT / this._openFrames));
            let rMul = this._openFrames > 8 ? tBack : 0.85 + 0.15 * tOpen;
            let alpha = tOpen, spin = (1 - tOpen) * (this._openFrames > 8 ? -1.4 : -0.4);
            if (this._mode === "closing" || this._mode === "done") {
                const t = ease(Math.min(1, this._closeT / 9));
                rMul = 1 - 0.75 * t; alpha = 1 - t; spin = t * 0.9;
            }
            const [cx, cy] = this.center();
            const R = R0 * rMul;
            this._dim.opacity = 255 * (this._mode === "closing" || this._mode === "done" ? alpha : tOpen);
            if (this._scene._lrBlur) this._scene._lrBlur.blur = CFG.blur * (this._mode === "closing" || this._mode === "done" ? alpha : tOpen);
            this._track.x = cx; this._track.y = cy;
            this._track.scale.set(rMul); this._track.opacity = 255 * alpha;
            this._track.rotation = spin * 0.6;
            const step = (Math.PI * 2) / n;
            const order = [];
            (this._sprites || []).forEach((s, i) => {
                let d = i - this._rot;
                while (d > n / 2) d -= n; while (d < -n / 2) d += n;
                const a = d * step - Math.PI / 2 + spin;
                s.x = cx + Math.cos(a) * R;
                s.y = cy + Math.sin(a) * R;
                const near = Math.max(0, 1 - Math.abs(d) * 1.25);
                let sc = 0.74 + 0.30 * near;
                if (i === this._sel && (this._mode === "flash" || this._mode === "flashActor")) sc *= 1 + 0.25 * Math.sin((this._flashT / 6) * Math.PI);
                s.scale.set(sc * (0.6 + 0.4 * rMul));
                s.opacity = 255 * alpha * (0.62 + 0.38 * near);
                order.push([near, s]);
            });
            order.sort((a, b) => a[0] - b[0]).forEach(([, s], k) => { this._itemLayer.setChildIndex(s, k); });
            // แสงใต้ตัวที่เลือก (ตำแหน่งบนสุดเสมอ)
            this._glow.x = cx; this._glow.y = cy - R;
            const p = 0.5 + 0.5 * Math.sin(this._pulse / 14);
            this._glow.scale.set(0.95 + 0.12 * p);
            this._glow.opacity = (150 + 70 * p) * alpha;
            // ป้ายชื่อ
            this._label.x = cx; this._label.y = cy - R - 48 * (0.6 + 0.4 * rMul);
            this._label.opacity = 255 * alpha;
            this._header.x = cx; this._header.y = this._label.y - 50;
            this._header.opacity = 255 * alpha;
            this._header.visible = !!this.headerText();
        }
        headerText() {
            if (this._mode === "actor" || this._mode === "flashActor") {
                const it = this._cmdState && this._cmdState.items[this._cmdState.sel];
                return it ? `${it.name} — เลือกตัวละคร` : "เลือกตัวละคร";
            }
            const sub = this._cw.currentSubcategory ? this._cw.currentSubcategory() : "";
            return sub ? (this._subName || sub) : "";
        }
        redrawLabel(force) {
            const it = this._items[this._sel];
            const key = `${this._mode}|${this._sel}|${it && it.name}|${it && it.enabled}|${this.headerText()}`;
            if (!force && key === this._labelKey) return;
            this._labelKey = key;
            const b = this._label.bitmap;
            b.clear();
            if (it) {
                b.fontFace = font(); b.fontSize = 24;
                let text = it.name;
                if (it.actor) text = `${it.actor.name()}  Lv ${it.actor.level}`;
                const tw = Math.min(b.width - 8, Math.max(150, b.measureTextWidth(text) + 70));
                plate(b, (b.width - tw) / 2, 4, tw, 44, 0.94);
                b.textColor = it.enabled ? CREAM : "#a99f90";
                b.outlineColor = "rgba(0,0,0,0.7)"; b.outlineWidth = 4;
                b.drawText(text, 0, 8, b.width, 36, "center");
                // ดอกประดับซ้ายขวา
                const c = b.context; c.fillStyle = GOLD;
                [(b.width - tw) / 2 + 16, (b.width + tw) / 2 - 16].forEach(x => {
                    c.beginPath(); c.moveTo(x, 18); c.lineTo(x + 5, 26); c.lineTo(x, 34); c.lineTo(x - 5, 26); c.closePath(); c.fill();
                });
            }
            touch(b);
            const h = this._header.bitmap, ht = this.headerText();
            h.clear();
            if (ht) {
                h.fontFace = font(); h.fontSize = 17;
                const w = Math.min(h.width - 4, h.measureTextWidth(ht) + 40);
                plate(h, (h.width - w) / 2, 3, w, 28, 0.8);
                h.textColor = "#f6d48a"; h.outlineColor = "rgba(0,0,0,0.6)"; h.outlineWidth = 3;
                h.drawText(ht, 0, 4, h.width, 26, "center");
            }
            touch(h);
        }
        updateHint() {
            const dev = device();
            const act = this._mode === "actor";
            const key = `${dev}|${act}`;
            if (key === this._hintKey) return;
            this._hintKey = key;
            let t;
            if (dev === "gamepad") t = act ? "◀ ▶ เลือกตัวละคร    ❪A❫ ยืนยัน    ❪B❫ กลับ" : "◀ ▶ หมุนวง    ❪A❫ เปิด    ❪B❫ ปิดเมนู";
            else if (dev === "touch") t = act ? "แตะหน้าเพื่อเลือก · แตะซ้ำเพื่อยืนยัน" : "แตะไอคอนเพื่อหมุน · แตะไอคอนบนสุดเพื่อเปิด";
            else t = act ? "← → เลือกตัวละคร    Z ยืนยัน    X กลับ" : "← → หมุนวง    Z เปิด    X ปิดเมนู";
            const b = this._hint.bitmap;
            b.clear();
            b.fontFace = font(); b.fontSize = 16;
            const w = b.measureTextWidth(t) + 48, x = (b.width - w) / 2;
            const c = b.context;
            c.save(); roundRect(c, x, 6, w, 28, 14); c.fillStyle = "rgba(14,6,2,0.62)"; c.fill();
            c.lineWidth = 1; c.strokeStyle = "rgba(227,176,75,0.55)"; c.stroke(); c.restore();
            b.textColor = "#f3e2bd"; b.outlineColor = "rgba(0,0,0,0.6)"; b.outlineWidth = 3;
            b.drawText(t, 0, 6, b.width, 28, "center");
            touch(b);
            this._hint.opacity = 255;
        }
        updateInfo() {
            if (!CFG.info) return;
            const name = $gameMap.displayName() || "";
            const key = `${name}|${$gameParty.gold()}|${$gameSystem.playtimeText()}`;
            this._info.opacity = this._dim.opacity;
            if (key === this._infoKey) return;
            this._infoKey = key;
            const b = this._info.bitmap, c = b.context;
            b.clear();
            c.save(); roundRect(c, 1, 1, b.width - 2, b.height - 2, 14);
            const g = c.createLinearGradient(0, 0, 0, b.height); g.addColorStop(0, "rgba(58,28,10,0.88)"); g.addColorStop(1, "rgba(18,8,3,0.88)");
            c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = GOLD; c.stroke(); c.restore();
            b.fontFace = font(); b.outlineColor = "rgba(0,0,0,0.6)"; b.outlineWidth = 3;
            b.fontSize = 20; b.textColor = "#f6d48a";
            b.drawText(name || "—", 16, 8, b.width - 32, 30, "left");
            c.fillStyle = "rgba(227,176,75,0.45)"; c.fillRect(14, 40, b.width - 28, 1);
            const ic = ImageManager.loadSystem("IconSet"), pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
            const icon = (i, x, y) => { if (i > 0) b.blt(ic, (i % 16) * pw, Math.floor(i / 16) * ph, pw, ph, x, y, 26, 26); };
            b.fontSize = 18; b.textColor = CREAM;
            icon(CFG.goldIcon, 14, 50);
            b.drawText(`${$gameParty.gold().toLocaleString()} ${TextManager.currencyUnit}`, 46, 48, 130, 30, "left");
            icon(CFG.timeIcon, 176, 50);
            b.drawText($gameSystem.playtimeText(), 208, 48, 110, 30, "left");
            touch(b);
        }
        updateParty() {
            if (!CFG.party) return;
            const mem = $gameParty.members().slice(0, 4);
            const actorMode = this._mode === "actor" || this._mode === "flashActor";
            const selActor = actorMode && this._items[this._sel] ? this._items[this._sel].actor : null;
            const facesReady = mem.every(a => ImageManager.loadFace(a.faceName()).isReady());
            const key = mem.map(a => `${a.actorId()}:${a.hp}/${a.mhp}:${a.mp}/${a.mmp}:${a.level}`).join(",") + `|${selActor ? selActor.actorId() : 0}|${facesReady}`;
            this._party.opacity = this._dim.opacity;
            if (key === this._partyKey) return;
            this._partyKey = key;
            const b = this._party.bitmap, c = b.context;
            b.clear();
            const cw = 250, ch = 76, gap = 12, total = mem.length * cw + (mem.length - 1) * gap;
            let x = Math.round((b.width - total) / 2);
            this._cardRects = [];
            mem.forEach(a => {
                const sel = selActor === a;
                c.save(); roundRect(c, x, 4, cw, ch, 16);
                const g = c.createLinearGradient(0, 4, 0, 4 + ch); g.addColorStop(0, "rgba(58,28,10,0.9)"); g.addColorStop(1, "rgba(16,7,2,0.9)");
                c.fillStyle = g; c.fill(); c.lineWidth = sel ? 3 : 1.5; c.strokeStyle = sel ? "#ffd779" : "rgba(227,176,75,0.75)"; c.stroke(); c.restore();
                // หน้า
                c.save(); c.beginPath(); c.arc(x + 40, 4 + ch / 2, 30, 0, Math.PI * 2); c.fillStyle = LACQ_B; c.fill();
                c.lineWidth = 2; c.strokeStyle = GOLD; c.stroke(); c.restore();
                drawFaceInto(b, x + 40, 4 + ch / 2, 28, a);
                // ชื่อ + เลเวล
                b.fontFace = font(); b.outlineColor = "rgba(0,0,0,0.6)"; b.outlineWidth = 3;
                b.fontSize = 18; b.textColor = CREAM;
                b.drawText(a.name(), x + 78, 8, 110, 24, "left");
                b.fontSize = 15; b.textColor = "#f6d48a";
                b.drawText(`Lv ${a.level}`, x + cw - 66, 8, 54, 24, "right");
                // แถบ HP / MP
                const bar = (y, rate, c1, c2, label, val) => {
                    const bx = x + 78, bw = cw - 92;
                    c.fillStyle = "rgba(0,0,0,0.55)"; roundRect(c, bx, y, bw, 8, 4); c.fill();
                    const gg = c.createLinearGradient(bx, 0, bx + bw, 0); gg.addColorStop(0, c1); gg.addColorStop(1, c2);
                    c.fillStyle = gg; roundRect(c, bx, y, Math.max(8, bw * rate), 8, 4); c.fill();
                    b.fontSize = 13; b.textColor = "#e9dcc2";
                    b.drawText(label, bx, y - 14, 40, 14, "left");
                    b.drawText(val, bx, y - 14, bw, 14, "right");
                };
                bar(46, a.hpRate(), ColorManager.hpGaugeColor1(), ColorManager.hpGaugeColor2(), TextManager.hpA, `${a.hp}/${a.mhp}`);
                bar(68, a.mpRate(), ColorManager.mpGaugeColor1(), ColorManager.mpGaugeColor2(), TextManager.mpA, `${a.mp}/${a.mmp}`);
                this._cardRects.push({ x, y: this._party.y + 4, w: cw, h: ch });
                x += cw + gap;
            });
            touch(b);
        }
    }
    window.Sprite_LRRing = Sprite_LRRing;

    // ---------------------------------------------------------------- ต่อเข้ากับ Scene_Menu
    const _create = Scene_Menu.prototype.create;
    Scene_Menu.prototype.create = function() {
        _create.call(this);
        if (!ringOn() || !this._commandWindow) return;
        try {
            this.lrSetupRing();
        } catch (e) {
            console.error("LR_RingMenu: setup failed", e);
            if (this._lrRing) { this.removeChild(this._lrRing); this._lrRing = null; }
            if (this._windowLayer) this._windowLayer.visible = true;
        }
    };
    Scene_Menu.prototype.lrSetupRing = function() {
        // ฉากหลัง: เบลอเล็กน้อย แต่รอบตัวผู้เล่นคมชัด — วงแหวนทำมืดเอง
        const bg = this._backgroundSprite;
        if (bg) {
            bg.opacity = 255;
            bg.filters = [];
            if (CFG.blur > 0 && bg.bitmap && bg.bitmap.width > 0) {
                try {
                    const f = new PIXI.filters.BlurFilter(0, 2);
                    bg.filters = [f];
                    this._lrBlur = f;
                    // ชั้นคมชัดรอบตัวผู้เล่น (ไล่จางออกเป็นวงกลม)
                    const a = LR_RingMenu.anchor || { x: Graphics.width / 2, y: Graphics.height / 2 };
                    const src = bg.bitmap, w = src.width, h = src.height;
                    const sb = new Bitmap(w, h);
                    sb.blt(src, 0, 0, w, h, 0, 0);
                    const c = sb.context;
                    c.save(); c.globalCompositeOperation = "destination-in";
                    const ax = (a.x - bg.x) / (bg.scale.x || 1), ay = (a.y - bg.y) / (bg.scale.y || 1);
                    const g = c.createRadialGradient(ax, ay, 46, ax, ay, 150);
                    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
                    c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
                    sb._baseTexture.update();
                    const sharp = new Sprite(sb);
                    sharp.x = bg.x; sharp.y = bg.y; sharp.scale.set(bg.scale.x, bg.scale.y);
                    this.addChildAt(sharp, this.children.indexOf(bg) + 1);
                    this._lrSharp = sharp;
                } catch (e) { bg.filters = []; this._lrBlur = null; }
            }
        }
        this._lrRing = new Sprite_LRRing(this);
        this.addChild(this._lrRing);
        this._windowLayer.visible = false;
        // ปุ่มย้อนกลับแบบแตะ: ยกขึ้นมาเหนือวง และให้ปิดแบบมีแอนิเมชัน
        if (this._cancelButton) {
            const btn = this._cancelButton;
            if (btn.parent) btn.parent.removeChild(btn);
            this.addChild(btn);
            btn.setClickHandler(() => { if (this._lrRing && this._lrRing.isInputMode()) this._lrRing.cancel(); });
        }
        this._commandWindow.deactivate();
    };
    const _personal = Scene_Menu.prototype.commandPersonal;
    Scene_Menu.prototype.commandPersonal = function() {
        if (this._lrRing && (this._lrRing._mode === "cmd" || this._lrRing._mode === "flash")) { this._lrRing.openActors(); return; }
        _personal.call(this);
    };
    // ระหว่างวงแหวน หน้าต่างคำสั่งเดิมต้องไม่รับปุ่มเอง (กันกดซ้อน)
    const _wmcUpdate = Window_MenuCommand.prototype.update;
    Window_MenuCommand.prototype.update = function() {
        const sc = SceneManager._scene;
        if (sc && sc._lrRing && sc._commandWindow === this && sc._lrRing._mode !== "classic" && this.active) this.deactivate();
        _wmcUpdate.call(this);
    };
    const _menuStart = Scene_Menu.prototype.start;
    Scene_Menu.prototype.start = function() {
        _menuStart.call(this);
        if (this._lrRing && this._commandWindow) this._commandWindow.deactivate();
    };
    // ปุ่มเมนูเปิด/ปิด: ระหว่างวงแหวน ไม่ให้หน้าต่างเดิมรับปุ่มซ้ำ
    const _menuUpdate = Scene_Menu.prototype.update;
    Scene_Menu.prototype.update = function() {
        _menuUpdate.call(this);
        if (this._lrRing && this._lrRing._mode !== "classic" && this._commandWindow.active) this._commandWindow.deactivate();
    };
})();
