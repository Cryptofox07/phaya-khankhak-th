/*:
 * @target MZ
 * @plugindesc v1.4 หน้าคู่มือสอนเล่น สไตล์น่ารักแบบเกมญี่ปุ่น (กรอบ Krachware) — 3 ขั้นมีภาพเคลื่อนไหว + ตัวละครพูดแนะนำ
 * @author LR
 *
 * @param OpenSE
 * @text เสียงตอนเปิด
 * @type file
 * @dir audio/se/
 * @default Book1
 *
 * @param PopSE
 * @text เสียงตอนการ์ดเด้งขึ้น
 * @type file
 * @dir audio/se/
 * @default Cursor2
 *
 * @param Dim
 * @text ความมืดฉากหลัง (0-255)
 * @type number
 * @max 255
 * @default 150
 *
 * @param CuteFont
 * @text ฟอนต์หัวข้อ (ไฟล์ใน fonts/)
 * @desc ใช้กับหัวข้อ/STEP/คำพูด  ว่าง = ใช้ฟอนต์หลักของเกม (แนะนำ: ฟอนต์ไทยเส้นหนา อ่านง่าย)
 * @default
 *
 * @param TitleFont
 * @text ฟอนต์หัวข้อใหญ่ (ไฟล์ใน fonts/)
 * @desc ใช้กับชื่อคู่มือบนป้ายด้านบน (ตัวทองไล่สี ขอบน้ำตาล) ; ว่าง = ใช้ CuteFont / ฟอนต์หลัก
 * @default Chonburi-Regular.ttf
 *
 * @param TitleStyle
 * @text แบบหัวข้อใหญ่
 * @desc fancy = ตัวทองไล่สี ขอบน้ำตาลเข้ม + ขอบในสีครีม + เงา (v1.4) ; plain = แบบเดิม (ตัวน้ำตาล ขอบขาว)
 * @type select
 * @option fancy
 * @option plain
 * @default fancy
 *
 * @command Show
 * @text แสดงคู่มือ
 * @desc แสดงหน้าคู่มือแล้วรอจนผู้เล่นกดปุ่ม (Z/Enter/X/แตะจอ)
 *
 * @arg title
 * @text หัวข้อ
 * @default คู่มือ
 *
 * @arg sub
 * @text หัวข้อรอง
 * @default
 *
 * @arg step1
 * @text ขั้นที่ 1
 * @desc รูป|เฟรม|แถว|ข้อความ|ข้อความเล็ก|ไอคอน   รูป = pic:ภาพ:จำนวนเฟรม (img/pictures แนะนำ ภาพคม) / img/characters (เช่น $Kampang_Dig) / tile:ไทล์เซ็ต:เลขช่อง ; เฟรม = 0,1,2,1 (วนเล่น)
 * @default
 *
 * @arg step2
 * @text ขั้นที่ 2
 * @default
 *
 * @arg step3
 * @text ขั้นที่ 3
 * @default
 *
 * @arg face
 * @text หน้าคนพูด
 * @desc ภาพ img/faces|ลำดับ  เช่น Emo_Kampang|0   ว่าง = ไม่มี
 * @default
 *
 * @arg speaker
 * @text คำพูดหัวกล่อง
 * @desc เช่น คำแพง: จำไว้เด้อ~
 * @default
 *
 * @arg tips
 * @text ข้อควรรู้ (ในกล่องคำพูด)
 * @desc บรรทัดละข้อ
 * @type multiline_string
 * @default
 *
 * @help
 * ภาพที่ใช้ (img/system): Guide_Frame, Guide_Plate, Guide_Arrow, Guide_Line, Guide_Orn, Guide_Check
 *   ดัดแปลงจาก Krachware「ウィンドウ＆ＵＩパーツ素材セット３」 (http://owo.pya.jp/)
 * Script: LR_Guide.isBusy()  = กำลังแสดงคู่มือ
 */
(() => {
    "use strict";
    const NAME = "LR_Guide";
    const P = PluginManager.parameters(NAME);
    const OPEN_SE = String(P.OpenSE === undefined ? "Book1" : P.OpenSE);
    const POP_SE = String(P.PopSE === undefined ? "Cursor2" : P.PopSE);
    const DIM = Number(P.Dim === undefined ? 150 : P.Dim);
    const CUTE_FILE = String(P.CuteFont === undefined ? "" : P.CuteFont).trim();
    const CUTE = "LRGuideCute";
    const TITLE_FILE = String(P.TitleFont === undefined ? "Chonburi-Regular.ttf" : P.TitleFont).trim();   // v1.4
    const TITLE_FANCY = String(P.TitleStyle === undefined ? "fancy" : P.TitleStyle) !== "plain";
    const TITLE = "LRGuideTitle";
    const PARTS = ["Frame", "Plate", "Arrow", "Line", "Orn", "Check"];
    const sys = n => ImageManager.loadSystem("Guide_" + n);
    const BROWN = "#5c3016", DARK = "#3c1e0c", GOLD = "#c4742a";
    const STEP_COL = ["#f4a259", "#ef7f8e", "#6fbf8a"];

    const _lf = Scene_Boot.prototype.loadGameFonts;
    Scene_Boot.prototype.loadGameFonts = function() { _lf.call(this); if (CUTE_FILE) FontManager.load(CUTE, CUTE_FILE); if (TITLE_FILE) FontManager.load(TITLE, TITLE_FILE); };
    const cuteFace = () => CUTE_FILE && FontManager.isReady() ? CUTE + ", " + $gameSystem.mainFontFace() : $gameSystem.mainFontFace();

    const parseStep = s => {
        const p = String(s || "").split("|").map(v => (v || "").trim());
        if (!p[0] && !p[3]) return null;
        const fr = (p[1] || "0").split(",").map(Number).filter(v => !isNaN(v));
        return { img: p[0], frames: fr.length ? fr : [0], row: Number(p[2] || 0), cap: p[3] || "", small: p[4] || "", icon: Number(p[5] || 0) };
    };
    const stepBitmap = st => {
        if (!st || !st.img) return null;
        if (/^tile:/i.test(st.img)) return ImageManager.loadTileset(st.img.split(":")[1]);
        if (/^pic:/i.test(st.img)) return ImageManager.loadPicture(st.img.split(":")[1]);   // v1.2
        return ImageManager.loadCharacter(st.img);
    };
    const parseFace = s => { const p = String(s || "").split("|"); return p[0].trim() ? { name: p[0].trim(), index: Number(p[1] || 0) } : null; };

    let pending = null, active = null;
    window.LR_Guide = { isBusy: () => !!pending || !!active, active: () => active };

    PluginManager.registerCommand(NAME, "Show", function(a) {
        pending = {
            title: String(a.title || ""), sub: String(a.sub || ""),
            steps: [a.step1, a.step2, a.step3].map(parseStep).filter(Boolean),
            face: parseFace(a.face), speaker: String(a.speaker || ""),
            tips: String(a.tips || "").split(/\n/).map(x => x.trim()).filter(Boolean)
        };
        PARTS.forEach(sys); pending.steps.forEach(stepBitmap); ImageManager.loadSystem("IconSet");
        if (pending.face) ImageManager.loadFace(pending.face.name);
        this.setWaitMode("lrGuide");
    });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrGuide") { if (LR_Guide.isBusy()) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };

    // ---- เครื่องมือวาด ----
    const img = b => b._canvas || b._image;
    const nine = (dst, src, x, y, w, h, m) => {
        const W = src.width, H = src.height;
        const xs = [0, m, W - m, W], ys = [0, m, H - m, H], dx = [x, x + m, x + w - m, x + w], dy = [y, y + m, y + h - m, y + h];
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
            const sw = xs[i + 1] - xs[i], sh = ys[j + 1] - ys[j], tw = dx[i + 1] - dx[i], th = dy[j + 1] - dy[j];
            if (sw > 0 && sh > 0 && tw > 0 && th > 0) dst.blt(src, xs[i], ys[j], sw, sh, dx[i], dy[j], tw, th);
        }
    };
    const three = (dst, src, x, y, w, m) => {
        const W = src.width, H = src.height;
        dst.blt(src, 0, 0, m, H, x, y); dst.blt(src, m, 0, W - 2 * m, H, x + m, y, w - 2 * m, H); dst.blt(src, W - m, 0, m, H, x + w - m, y);
    };
    const rrect = (c, x, y, w, h, r) => {
        c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    };
    const star = (c, x, y, r, col) => {   // ประกายสี่แฉก
        c.save(); c.fillStyle = col; c.beginPath();
        c.moveTo(x, y - r); c.quadraticCurveTo(x + r * 0.15, y - r * 0.15, x + r, y); c.quadraticCurveTo(x + r * 0.15, y + r * 0.15, x, y + r);
        c.quadraticCurveTo(x - r * 0.15, y + r * 0.15, x - r, y); c.quadraticCurveTo(x - r * 0.15, y - r * 0.15, x, y - r); c.fill(); c.restore();
    };
    const opaqueBox = (bmp, sx, sy, sw, sh) => {
        const d = bmp.context.getImageData(sx, sy, sw, sh).data;
        let x0 = sw, y0 = sh, x1 = -1, y1 = -1;
        for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) if (d[(y * sw + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        return x1 < 0 ? [sx, sy, sw, sh] : [sx + x0, sy + y0, x1 - x0 + 1, y1 - y0 + 1];
    };
    const iconBitmap = (idx, sz) => {
        const s = ImageManager.loadSystem("IconSet"), pw = ImageManager.iconWidth, ph = ImageManager.iconHeight, b = new Bitmap(sz, sz);
        b.blt(s, (idx % 16) * pw, Math.floor(idx / 16) * ph, pw, ph, 0, 0, sz, sz); return b;
    };
    const text = (b, s, x, y, w, size, color, align, face, outline, ow) => {
        b.fontFace = face || $gameSystem.mainFontFace(); b.fontSize = size; b.textColor = color;
        b.outlineWidth = outline ? (ow || 4) : 0; b.outlineColor = outline || "rgba(0,0,0,0)";
        b.drawText(s, x, y - size, w, size * 2, align || "center");
    };
    // v1.4 หัวข้อใหญ่แบบโลโก้เกม: ตัวทองไล่สี + ขอบน้ำตาลเข้ม + ขอบในสีครีม + เงา (ย่ออัตโนมัติถ้ายาวเกินป้าย)
    const titleFace = () => TITLE_FILE && FontManager.isReady() ? TITLE + ", " + cuteFace() : cuteFace();
    const fancyTitle = (b, s, cx, cy, maxW, size) => {
        const c = b.context; let fs = size; c.save(); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
        const setF = () => { c.font = fs + "px " + titleFace(); };
        setF(); while (c.measureText(s).width + 16 > maxW && fs > 18) { fs -= 2; setF(); }
        c.shadowColor = "rgba(70,25,5,0.45)"; c.shadowOffsetY = 3; c.shadowBlur = 4;
        c.lineWidth = Math.max(6, fs * 0.24); c.strokeStyle = "#4a2208"; c.strokeText(s, cx, cy);
        c.shadowColor = "rgba(0,0,0,0)"; c.lineWidth = Math.max(3, fs * 0.11); c.strokeStyle = "#fff3d0"; c.strokeText(s, cx, cy);
        const g = c.createLinearGradient(0, cy - fs * 0.5, 0, cy + fs * 0.45);
        g.addColorStop(0, "#fff8cf"); g.addColorStop(0.42, "#ffd04f"); g.addColorStop(0.58, "#f59a28"); g.addColorStop(1, "#c4551a");
        c.fillStyle = g; c.fillText(s, cx, cy); c.restore();
    };
    const easeBack = t => { const s = 1.9; t = Math.min(1, Math.max(0, t)) - 1; return t * t * ((s + 1) * t + s) + 1; };

    // ---- การ์ดแต่ละขั้น (สไปรต์แยก เด้งขึ้นทีละใบ) ----
    const CW = 214, CH = 232;
    class Sprite_GuideCard extends Sprite {
        constructor(st, k) {
            super(new Bitmap(CW + 24, CH + 24)); this._st = st; this._k = k; this.anchor.set(0.5, 0.5);
            const b = this.bitmap, c = b.context, ox = 12, oy = 18, col = STEP_COL[k % 3];
            c.save(); c.shadowColor = "rgba(90,40,10,0.25)"; c.shadowOffsetY = 4; c.shadowBlur = 8;
            rrect(c, ox, oy, CW, CH - 6, 22); c.fillStyle = "#fffaf2"; c.fill(); c.restore();
            c.save(); rrect(c, ox, oy, CW, CH - 6, 22); c.clip();
            c.fillStyle = "rgba(255,226,196,0.55)";   // ลายจุด
            for (let y = oy + 8; y < oy + CH; y += 18) for (let x = ox + ((y / 18) % 2 ? 9 : 0); x < ox + CW; x += 18) { c.beginPath(); c.arc(x, y, 2.6, 0, Math.PI * 2); c.fill(); }
            const g = c.createLinearGradient(0, oy + CH - 90, 0, oy + CH); g.addColorStop(0, "rgba(255,250,242,0)"); g.addColorStop(0.35, "#fffaf2"); g.addColorStop(1, "#fff3e2");
            c.fillStyle = g; c.fillRect(ox, oy + CH - 90, CW, 90); c.restore();
            c.lineWidth = 3; c.strokeStyle = "#e7b088"; rrect(c, ox, oy, CW, CH - 6, 22); c.stroke();
            c.setLineDash([5, 5]); c.lineWidth = 1.6; c.strokeStyle = "#f2c9a6"; rrect(c, ox + 7, oy + 7, CW - 14, CH - 20, 16); c.stroke(); c.setLineDash([]);
            // ป้าย STEP
            c.save(); c.translate(ox + 50, oy - 2); c.rotate(-0.08);
            rrect(c, -46, -16, 92, 32, 16); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke(); c.restore();
            text(b, "STEP " + (k + 1), ox + 4, oy - 2, 92, 19, "#ffffff", "center", cuteFace(), "rgba(120,50,20,0.45)", 3);
            // เงาเท้า
            c.fillStyle = "rgba(120,70,30,0.18)"; c.beginPath(); c.ellipse(ox + CW / 2, oy + 160, 46, 9, 0, 0, Math.PI * 2); c.fill();
            // v1.3 มีไอคอนรางวัล = วางไอคอนต่อท้ายหัวข้อ (ไม่บังภาพ)
            let capIconX = 0;
            if (st.icon) {
                b.fontFace = cuteFace(); b.fontSize = 20;
                const tw = Math.min(CW - 50, b.measureTextWidth(st.cap)), tot = tw + 8 + 30, sx = ox + (CW - tot) / 2;
                text(b, st.cap, sx - 4, oy + 186, tw + 8, 20, BROWN, "center", cuteFace(), "#ffffff", 4);
                capIconX = sx + tw + 8 + 15;
            } else text(b, st.cap, ox, oy + 186, CW, 20, BROWN, "center", cuteFace(), "#ffffff", 4);
            if (st.small) text(b, st.small, ox + 6, oy + 209, CW - 12, 15, GOLD);
            b._baseTexture.update();
            // ภาพตัวละคร (เล่นเฟรมวน)
            this._pic = new Sprite(); this._pic.anchor.set(0.5, 1); this._pic.x = ox + CW / 2 - (CW + 24) / 2; this._pic.y = oy + 162 - (CH + 24) / 2;
            this.addChild(this._pic);
            const src = stepBitmap(st);
            this._frames = [];
            if (src && src.isReady()) {
                const boxes = [];
                if (/^pic:/i.test(st.img)) {   // v1.2 ภาพเตรียมไว้แล้ว (ขยายเนียนคม) แสดงขนาดจริง
                    const cols = Math.max(1, Number(st.img.split(":")[2] || 1)), fw = Math.floor(src.width / cols);
                    this._frames = st.frames.map(f => { const fb = new Bitmap(fw, src.height); fb.blt(src, (f % cols) * fw, 0, fw, src.height, 0, 0); return fb; });
                    this._pic.scale.set(1); this._picH = src.height; this.setFrameIdx(0);
                } else if (/^tile:/i.test(st.img)) {
                    const t = Number(st.img.split(":")[2] || 0);
                    boxes.push(opaqueBox(src, (t % 8 + Math.floor(t / 128) * 8) * 48, Math.floor((t % 128) / 8) * 48, 48, 48));
                } else {
                    const big = ImageManager.isBigCharacter(st.img), fw = src.width / (big ? 3 : 12), fh = src.height / (big ? 4 : 8);
                    const cell = st.frames.map(f => [f * fw, st.row * fh]);
                    const bb = cell.map(([x, y]) => opaqueBox(src, x, y, fw, fh));
                    // กรอบเดียวกันทุกเฟรม (ไม่ให้ตัวกระตุก) = รวมกรอบทุกเฟรมในพิกัดของช่อง
                    const ux0 = Math.min(...bb.map((r, i) => r[0] - cell[i][0])), uy0 = Math.min(...bb.map((r, i) => r[1] - cell[i][1]));
                    const ux1 = Math.max(...bb.map((r, i) => r[0] - cell[i][0] + r[2])), uy1 = Math.max(...bb.map((r, i) => r[1] - cell[i][1] + r[3]));
                    cell.forEach(([x, y]) => boxes.push([x + ux0, y + uy0, ux1 - ux0, uy1 - uy0]));
                }
                // ขนาดตัวเท่ากันทุกการ์ด: ความสูงราว 150px ขยายเป็นจำนวนเต็มเท่า (พิกเซลคม)
                if (boxes.length) {
                const mh = Math.max(...boxes.map(r => r[3]));
                const sc = Math.max(1, Math.round(150 / mh));
                this._frames = boxes.map(r => {
                    const fb = new Bitmap(r[2], r[3]); fb.blt(src, r[0], r[1], r[2], r[3], 0, 0); fb.smooth = false; return fb;
                });
                this._pic.scale.set(sc); this._picH = mh * sc;
                this.setFrameIdx(0);
                }
            }
            if (st.icon) {
                this._icon = new Sprite(iconBitmap(st.icon, 30)); this._icon.anchor.set(0.5);
                this._iconY = oy + 184 - (CH + 24) / 2; this._iconAmp = 2;
                this._icon.x = capIconX - (CW + 24) / 2; this._icon.y = this._iconY; this.addChild(this._icon);
                this._spark = new Sprite(new Bitmap(80, 80)); this._spark.anchor.set(0.5); this._spark.scale.set(0.6); this._spark.x = this._icon.x; this._spark.y = this._icon.y;
                const sc = this._spark.bitmap.context; star(sc, 18, 20, 9, "#ffd34d"); star(sc, 62, 30, 6, "#ffffff"); star(sc, 50, 66, 7, "#ffc2cf");
                this._spark.bitmap._baseTexture.update(); this.addChildAt(this._spark, this.children.indexOf(this._icon));
            }
            this.scale.set(0); this._t = 0;
        }
        setFrameIdx(i) { if (this._frames.length) this._pic.bitmap = this._frames[i % this._frames.length]; }
        update() {
            super.update();
            const t = ++this._t;
            this.scale.set(easeBack(t / 16));
            if (this._frames.length > 1) this.setFrameIdx(Math.floor(t / 16));
            if (this._icon) { this._icon.y = this._iconY + Math.sin(t / 10) * (this._iconAmp || 4); this._spark.y = this._icon.y; this._spark.opacity = 140 + Math.sin(t / 7) * 115; this._spark.rotation = Math.sin(t / 30) * 0.2; }
        }
    }

    class Sprite_LRGuide extends Sprite {
        constructor(d) {
            super(); this._d = d; this._t = 0; this._built = false; this.opacity = 0;
            this.x = Graphics.width / 2; this.y = Graphics.height / 2;
            const W = Graphics.width, H = Graphics.height, dim = new Bitmap(W, H);
            dim.fillAll("rgba(0,0,0," + (DIM / 255) + ")"); this._dim = new Sprite(dim); this._dim.opacity = 0;
            if (OPEN_SE) AudioManager.playSe({ name: OPEN_SE, volume: 90, pitch: 100, pan: 0 });
        }
        ready() {
            if (!PARTS.every(n => sys(n).isReady())) return false;
            if (!ImageManager.loadSystem("IconSet").isReady() || !FontManager.isReady()) return false;
            if (this._d.face && !ImageManager.loadFace(this._d.face.name).isReady()) return false;
            return this._d.steps.every(st => { const b = stepBitmap(st); return !b || b.isReady() || b.isError(); });
        }
        build() {
            const d = this._d, W = Graphics.width, H = Graphics.height;
            const base = new Sprite(new Bitmap(W, H)); base.x = -W / 2; base.y = -H / 2; this.addChild(base);
            const b = base.bitmap, c = b.context;
            const PX = Math.round(W / 2 - 440), PY = 66, PW = 880, PH = 548, CX = W / 2;
            nine(b, sys("Frame"), PX, PY, PW, PH, 84);
            // ลายจุดพาสเทลด้านใน
            c.save(); rrect(c, PX + 34, PY + 34, PW - 68, PH - 68, 26); c.clip(); c.fillStyle = "rgba(250,206,170,0.32)";
            for (let y = PY + 40; y < PY + PH - 30; y += 26) for (let x = PX + 40 + ((y / 26) % 2 ? 13 : 0); x < PX + PW - 30; x += 26) { c.beginPath(); c.arc(x, y, 3.2, 0, Math.PI * 2); c.fill(); }
            c.restore();
            // ป้ายหัวข้อ + ป้าย HOW TO
            const pl = sys("Plate"), pw = Math.round(pl.width * 1.3), ph = Math.round(pl.height * 1.3);
            b.blt(pl, 0, 0, pl.width, pl.height, CX - pw / 2, PY - 62, pw, ph);
            if (TITLE_FANCY) fancyTitle(b, d.title, CX, PY - 62 + ph * 0.6, pw - 70, 40);
            else text(b, d.title, CX - pw / 2, PY - 62 + ph * 0.6, pw, 34, DARK, "center", cuteFace(), "#ffffff", 5);
            c.save(); c.translate(CX - pw / 2 + 34, PY - 18); c.rotate(-0.16);
            rrect(c, -52, -15, 104, 30, 15); c.fillStyle = "#ef7f8e"; c.fill(); c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke(); c.restore();
            text(b, "HOW TO", CX - pw / 2 + 34 - 52, PY - 18, 104, 18, "#ffffff", "center", cuteFace(), "rgba(150,40,60,0.5)", 3);
            star(c, CX + pw / 2 - 18, PY - 30, 11, "#ffd34d"); star(c, CX + pw / 2 + 4, PY - 6, 7, "#ffc2cf"); star(c, CX - pw / 2 + 92, PY + 30, 6, "#ffd34d");
            if (d.sub) {
                text(b, d.sub, CX - 300, PY + 114, 600, 21, GOLD, "center", cuteFace(), "#ffffff", 4);
                b.fontFace = cuteFace(); b.fontSize = 21; const tw = b.measureTextWidth(d.sub) / 2 + 12, o = sys("Orn");
                b.blt(o, 0, 0, o.width, o.height, CX - tw - o.width, PY + 96);
                c.save(); c.translate(CX + tw + o.width, PY + 96); c.scale(-1, 1); c.drawImage(img(o), 0, 0); c.restore();
            }
            // ลูกศรระหว่างการ์ด
            const n = d.steps.length, GAP = 52, x0 = CX - (n * CW + (n - 1) * GAP) / 2, cy = PY + 140, arrow = sys("Arrow");
            for (let k = 0; k < n - 1; k++) {
                const aw = 34, ah = 39, ax = x0 + k * (CW + GAP) + CW + GAP / 2 - aw / 2, ay = cy + CH / 2 - ah / 2;
                c.save(); c.translate(ax + aw, ay); c.scale(-1, 1); c.drawImage(img(arrow), 0, 0, arrow.width, arrow.height, 0, 0, aw, ah); c.restore();
            }
            // กล่องคำพูดตัวละคร + ข้อควรรู้
            const by = cy + CH + 14, bh = PH - (by - PY) - 40;
            let bx = PX + 64; const bw = PW - 128;
            if (d.face) {
                const fb = ImageManager.loadFace(d.face.name), fw = ImageManager.faceWidth, fh = ImageManager.faceHeight;
                const r = 50, fx = PX + 64 + r, fy = by + bh / 2 + 4;
                c.save(); c.beginPath(); c.arc(fx, fy, r + 6, 0, Math.PI * 2); c.fillStyle = "#ffffff"; c.shadowColor = "rgba(90,40,10,0.3)"; c.shadowBlur = 8; c.fill(); c.restore();
                c.save(); c.beginPath(); c.arc(fx, fy, r, 0, Math.PI * 2); c.clip(); c.fillStyle = "#ffe3c2"; c.fillRect(fx - r, fy - r, r * 2, r * 2);
                c.drawImage(img(fb), (d.face.index % 4) * fw, Math.floor(d.face.index / 4) * fh, fw, fh, fx - r - 6, fy - r - 2, r * 2 + 12, r * 2 + 12); c.restore();
                c.lineWidth = 4; c.strokeStyle = "#f4a259"; c.beginPath(); c.arc(fx, fy, r + 2, 0, Math.PI * 2); c.stroke();
                bx = fx + r + 26;
            }
            const bw2 = PX + PW - 64 - bx;
            c.save(); c.shadowColor = "rgba(90,40,10,0.22)"; c.shadowBlur = 8; c.shadowOffsetY = 3;
            rrect(c, bx, by, bw2, bh, 20); c.fillStyle = "#ffffff"; c.fill();
            if (d.face) { c.beginPath(); c.moveTo(bx + 2, by + bh / 2 - 12); c.lineTo(bx - 16, by + bh / 2 + 6); c.lineTo(bx + 2, by + bh / 2 + 10); c.closePath(); c.fill(); }
            c.restore();
            c.lineWidth = 2.5; c.strokeStyle = "#f2c19a"; rrect(c, bx, by, bw2, bh, 20); c.stroke();
            let ty = by + 22;
            if (d.speaker) { text(b, d.speaker, bx + 22, ty, bw2 - 40, 19, "#e0697a", "left", cuteFace()); ty += 28; }
            const chk = sys("Check");
            d.tips.forEach(tp => {
                b.blt(chk, 0, 0, chk.width, chk.height, bx + 20, ty - 12, 28, 21);
                text(b, tp, bx + 56, ty, bw2 - 70, 19, BROWN, "left");
                ty += 27;
            });
            // ป้ายปุ่มปิด คร่อมขอบล่าง
            const hint = "กดปุ่ม หรือ แตะจอ เพื่อปิด"; b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 16;
            const hw = b.measureTextWidth(hint) + 44, hx = CX - hw / 2, hy = PY + PH - 26;
            c.save(); rrect(c, hx, hy, hw, 28, 14); c.fillStyle = "#f4a259"; c.fill(); c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke(); c.restore();
            text(b, "▶ " + hint, hx, hy + 14, hw, 16, "#ffffff", "center");
            b._baseTexture.update();
            // การ์ด
            this._cards = d.steps.map((st, k) => {
                const s = new Sprite_GuideCard(st, k); s.x = x0 + k * (CW + GAP) + CW / 2 - W / 2; s.y = cy + CH / 2 - H / 2 - 4; s._delay = 12 + k * 9;
                s.visible = false; this.addChild(s); return s;
            });
            this._built = true;
        }
        update() {
            if (!this._built) { if (this.ready()) this.build(); if (!this._built) return; }
            const t = ++this._t;
            if (this._cards) this._cards.forEach(s => {
                if (!s.visible && t >= s._delay) { s.visible = true; if (POP_SE) AudioManager.playSe({ name: POP_SE, volume: 50, pitch: 120 + s._k * 10, pan: 0 }); }
                if (s.visible) s.update();
            });
            if (this._closing) {
                this.opacity -= 32; this._dim.opacity = this.opacity; this.scale.set(this.scale.x * 0.985);
                if (this.opacity <= 0) this._done = true; return;
            }
            const k = Math.min(1, t / 12);
            this.opacity = 255 * k; this._dim.opacity = 255 * k; this.scale.set(0.9 + 0.1 * easeBack(t / 16));
            if (t > 30 && (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered())) {
                SoundManager.playCancel(); this._closing = true;
            }
        }
    }

    const _upd = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _upd.call(this);
        if (pending && !active) {
            active = new Sprite_LRGuide(pending); pending = null;
            this.addChild(active._dim); this.addChild(active);
        }
        if (active && active._done) {
            this.removeChild(active._dim); this.removeChild(active); active.destroy({ children: true }); active = null;
        }
    };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() { return !active && _canMove.call(this); };
    const _menuCalled = Scene_Map.prototype.isMenuCalled;
    Scene_Map.prototype.isMenuCalled = function() { return !active && _menuCalled.call(this); };
    const _term = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { _term.call(this); active = null; };
})();
