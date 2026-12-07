/*:
 * @target MZ
 * @plugindesc v1.3.1 หน้าโหลด: พื้นดำ + คันคากนั่งสมาธิขยับเบา ๆ มุมขวาล่าง แทนวงกลมโหลด + โหลดเทียมเล็กน้อยตอนย้ายแมพ
 * @author LR
 *
 * @param Frames
 * @text ภาพเฟรม (img/system)
 * @desc ชื่อไฟล์คั่นด้วย , เล่นไป-กลับ เช่น Meditate_1,Meditate_2,Meditate_3  ว่าง = ใช้รูปหน้าแทนชั่วคราว
 * @default
 *
 * @param Aura
 * @text ภาพออร่า (img/system)
 * @desc ไม่บังคับ เช่น Meditate_aura  เรืองแสงตามจังหวะหายใจ
 * @default
 *
 * @param FaceName
 * @text รูปหน้าสำรอง (img/faces)
 * @desc ใช้เมื่อยังไม่มีภาพเฟรม
 * @default PhayaKhankhak_Main
 *
 * @param FaceIndex
 * @text ลำดับรูปหน้าสำรอง
 * @type number
 * @default 0
 *
 * @param Size
 * @text ขนาดตัว (px ตามจอเกม)
 * @type number
 * @default 120
 *
 * @param FrameMs
 * @text เวลาต่อเฟรม (ms)
 * @type number
 * @default 300
 *
 * @param Text
 * @text ข้อความ
 * @default กำลังโหลด
 *
 * @param ShowDelay
 * @text รอก่อนแสดง (ms)
 * @desc โหลดเร็วกว่านี้ (เช่น เปิดเมนู) จะไม่เห็นหน้าโหลดเลย
 * @type number
 * @default 200
 *
 * @param MinMapLoad
 * @text โหลดเทียมตอนย้ายแมพ (ms)
 * @desc ย้ายแมพ/เข้าต่อสู้ ให้หน้าโหลดค้างอย่างน้อยเท่านี้  0 = ไม่หน่วง
 * @type number
 * @default 600
 *
 * @param Backdrop
 * @text สีพื้นหลังหน้าโหลด
 * @desc สีที่ปิดทับทั้งจอระหว่างโหลด เช่น #000000  ว่าง = ไม่ปิดทับ (เห็นภาพค้างของฉากก่อนหน้า)
 * @default #000000
 *
 * @param BackdropOpacity
 * @text ความทึบพื้นหลัง (0-255)
 * @type number
 * @min 0
 * @max 255
 * @default 255
 *
 * @param Quotes
 * @text คำคมระหว่างโหลด (บรรทัดละ 1 สุ่มแสดง)
 * @type note
 * @desc สุ่มมาแสดงกลางจอทีละประโยคทุกครั้งที่หน้าโหลดขึ้น  ว่าง = ไม่แสดง
 * @default "ตัวเล็กเพียงคางคก แต่ใจที่ตั้งมั่นในบุญ ย่อมใหญ่กว่าฟ้า\nผู้ไม่เบียดเบียนชีวิตใด ย่อมมีสรรพสัตว์เป็นมิตรทั้งแผ่นดิน\nฝนมิได้ตกเพราะฟ้าเมตตาเพียงอย่างเดียว แต่ตกเพราะคนบนดินยังรู้จักแบ่งปันกัน\nความแห้งแล้งที่น่ากลัวที่สุด มิใช่ฟ้าไร้ฝน หากคือใจที่ไร้เมตตา\nชนะแถนด้วยกำลัง ได้ฝนเพียงหนึ่งฤดู ชนะใจตนด้วยธรรม ได้ฝนตลอดกาล\nบุญที่สั่งสมอย่างเงียบงัน ย่อมส่งเสียงไปถึงสวรรค์เสมอ"
 *
 * @param QuoteSize
 * @text ขนาดตัวอักษรคำคม (px ตามจอเกม)
 * @type number
 * @min 10
 * @max 60
 * @default 22
 *
 * @param QuoteColor
 * @text สีตัวอักษรคำคม
 * @default #f3dfb0
 *
 * @param QuotesInBattle
 * @text แสดงคำคมตอนเข้า/ออกฉากต่อสู้ด้วย
 * @type boolean
 * @desc false = คำคมขึ้นเฉพาะตอนย้ายแมพ (เข้า-ออกต่อสู้มีแค่พื้นดำ + คันคาก)
 * @default false
 *
 * @param MinBattleLoad
 * @text โหลดเทียมตอนเข้า/ออกต่อสู้ (ms)
 * @desc ว่าง = ใช้ค่าเดียวกับ MinMapLoad ; ใส่ตัวเลขถ้าอยากให้เข้าต่อสู้เร็วกว่าย้ายแมพ (เช่น 800)
 * @default
 *
 * @help
 * - เอาวงกลมโหลดเดิมของ MZ ออก ใส่คันคากนั่งสมาธิที่มุมขวาล่าง
 *   หายใจเข้าออก (ย่อ-ขยาย + ลอยขึ้นลง) + แสงทองเรือง + "กำลังโหลด..."
 * - ภาพเฟรม 2-4 ภาพ เล่นไป-กลับ (1-2-3-2-1) พื้นใส PNG
 * - โหลดเทียม: ย้ายแมพ / เข้า-ออกต่อสู้ ค้างอย่างน้อย MinMapLoad ms
 *   (เปิดเมนู ไม่หน่วง)
 * - รูปโหลดผ่าน ImageManager จึงใช้ได้แม้เข้ารหัสไฟล์ตอน Deploy
 * - v1.1 ปิดทับทั้งจอด้วยสีพื้น (Backdrop) ระหว่างโหลด ไม่เห็นภาพค้างของฉากก่อน
 *   + คำคม (Quotes) สุ่มแสดงกลางจอ 1 ประโยคต่อการโหลด 1 ครั้ง (ไม่ซ้ำกับครั้งก่อน)
 *   ควรตั้ง MinMapLoad ให้นานพออ่านทัน (เช่น 2500-3500 ms)
 *   คำคมไม่ขึ้นตอนเข้า/ออกต่อสู้ (QuotesInBattle) และตั้งโหลดเทียมของต่อสู้แยกได้ (MinBattleLoad)
 *   v1.3: หลังหน้าคำคม (LR_QuoteScreen) โหลดแมพต่อ → ไม่ขึ้นคำคมซ้อน (เหลือแค่คันคากนั่งสมาธิถ้าโหลดนาน)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_LoadingMeditate");
    const FRAMES = String(P.Frames || "").split(",").map(s => s.trim()).filter(Boolean);
    const AURA = String(P.Aura || "").trim();
    const FACE = String(P.FaceName || "PhayaKhankhak_Main");
    const FACE_I = Number(P.FaceIndex || 0);
    const SIZE = Math.max(32, Number(P.Size || 120));
    const FMS = Math.max(60, Number(P.FrameMs || 300));
    const TEXT = String(P.Text === undefined ? "กำลังโหลด" : P.Text);
    const DELAY = Math.max(0, Number(P.ShowDelay || 200));
    const MIN_MAP = Math.max(0, Number(P.MinMapLoad === undefined ? 600 : P.MinMapLoad));
    const BACKDROP = String(P.Backdrop === undefined ? "#000000" : P.Backdrop).trim();
    const BD_ALPHA = Math.max(0, Math.min(255, Number(P.BackdropOpacity === undefined ? 255 : P.BackdropOpacity) || 0));
    const DEFAULT_QUOTES = [
        "ตัวเล็กเพียงคางคก แต่ใจที่ตั้งมั่นในบุญ ย่อมใหญ่กว่าฟ้า",
        "ผู้ไม่เบียดเบียนชีวิตใด ย่อมมีสรรพสัตว์เป็นมิตรทั้งแผ่นดิน",
        "ฝนมิได้ตกเพราะฟ้าเมตตาเพียงอย่างเดียว แต่ตกเพราะคนบนดินยังรู้จักแบ่งปันกัน",
        "ความแห้งแล้งที่น่ากลัวที่สุด มิใช่ฟ้าไร้ฝน หากคือใจที่ไร้เมตตา",
        "ชนะแถนด้วยกำลัง ได้ฝนเพียงหนึ่งฤดู ชนะใจตนด้วยธรรม ได้ฝนตลอดกาล",
        "บุญที่สั่งสมอย่างเงียบงัน ย่อมส่งเสียงไปถึงสวรรค์เสมอ"
    ];
    const QUOTES = (() => {
        if (P.Quotes === undefined) return DEFAULT_QUOTES; // ยังไม่เคยเปิดตั้งค่าใน Plugin Manager
        let v = String(P.Quotes);
        if (/^".*"$/s.test(v)) { try { v = JSON.parse(v); } catch (e) { /* ใช้ตามเดิม */ } }
        return v.split(/\r?\n/).map(t => t.trim()).filter(Boolean);
    })();
    const QUOTE_SIZE = Math.max(10, Number(P.QuoteSize || 22));
    const QUOTE_COLOR = String(P.QuoteColor || "#f3dfb0").trim() || "#f3dfb0";
    const QUOTES_BATTLE = P.QuotesInBattle === undefined ? false : String(P.QuotesInBattle) === "true";
    const MIN_BATTLE = (P.MinBattleLoad === undefined || String(P.MinBattleLoad).trim() === "") ? null : Math.max(0, Number(P.MinBattleLoad) || 0);
    // โหลดครั้งนี้เกี่ยวกับฉากต่อสู้ไหม (เข้าต่อสู้ หรือกลับแมพจากต่อสู้) — เรียกตอน startLoading / create (ฉากใหม่ถูกตั้งแล้ว)
    const isBattleLoad = () => {
        const sc = SceneManager._scene;
        if (sc instanceof Scene_Battle) return true;
        return sc instanceof Scene_Map && SceneManager._previousClass === Scene_Battle;
    };
    // v1.3 เพิ่งออกจากหน้าคำคม (LR_QuoteScreen) → ไม่ขึ้นคำคมซ้อนอีกอัน
    const isAfterQuote = () => !!window.Scene_LRQuote && SceneManager._previousClass === window.Scene_LRQuote;
    let lastQuote = -1;
    const pickQuote = () => {
        if (!QUOTES.length) return "";
        let i = Math.floor(Math.random() * QUOTES.length);
        if (QUOTES.length > 1 && i === lastQuote) i = (i + 1) % QUOTES.length;
        lastQuote = i;
        return "\u201C" + QUOTES[i] + "\u201D";
    };
    const backdropCss = () => {
        if (!BACKDROP || !BD_ALPHA) return "transparent";
        const m = /^#?([0-9a-f]{6})$/i.exec(BACKDROP);
        if (!m) return BACKDROP; // ชื่อสี CSS เช่น black
        const n = parseInt(m[1], 16);
        return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + (BD_ALPHA / 255).toFixed(3) + ")";
    };

    // ---------- เตรียมภาพ (data URL จาก Bitmap) ----------
    let bitmaps = [], auraBmp = null, urls = null, auraUrl = "";
    const _loadSys = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() {
        _loadSys.call(this);
        bitmaps = FRAMES.length ? FRAMES.map(n => ImageManager.loadSystem(n)) : [ImageManager.loadFace(FACE)];
        if (AURA) auraBmp = ImageManager.loadSystem(AURA);
    };
    const toUrl = (b, face) => {
        try {
            const c = document.createElement("canvas");
            if (face) {
                const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
                c.width = pw; c.height = ph;
                c.getContext("2d").drawImage(b._canvas || b._image, (FACE_I % 4) * pw, Math.floor(FACE_I / 4) * ph, pw, ph, 0, 0, pw, ph);
            } else {
                c.width = b.width; c.height = b.height;
                c.getContext("2d").drawImage(b._canvas || b._image, 0, 0);
            }
            return c.toDataURL("image/png");
        } catch (e) { return ""; }
    };
    const prepare = () => {
        if (urls) return true;
        if (!bitmaps.length || !bitmaps.every(b => b.isReady())) return false;
        const list = bitmaps.map(b => toUrl(b, !FRAMES.length)).filter(Boolean);
        if (!list.length) return false;
        // ไป-กลับ: 1 2 3 -> 1 2 3 2
        urls = list.length > 2 ? list.concat(list.slice(1, -1).reverse()) : list;
        if (auraBmp && auraBmp.isReady()) auraUrl = toUrl(auraBmp, false);
        for (const u of urls.concat(auraUrl ? [auraUrl] : [])) { const im = new Image(); im.src = u; } // อุ่นแคช
        return true;
    };

    // ---------- DOM (ตอนโหลด stage = null จึงต้องเป็น DOM แทน Sprite) ----------
    let root, box, img, aura, label, quote, raf = 0, t0 = 0, showTimer = 0;
    Graphics._createLoadingSpinner = function() {
        // root = ฉากหลังปิดทับทั้งจอ, box = กล่องคันคากมุมขวาล่าง (อิงตำแหน่ง canvas)
        root = document.createElement("div");
        root.id = "loadingSpinner";
        root.style.cssText = "position:fixed;margin:0;left:0;top:0;right:0;bottom:0;width:auto;height:auto;" +
            "background:" + backdropCss() + ";z-index:10;pointer-events:none;opacity:0;transition:opacity 0.35s ease;";
        box = document.createElement("div");
        box.style.cssText = "position:absolute;left:0;top:0;";
        quote = document.createElement("div");
        quote.style.cssText = "position:absolute;text-align:center;line-height:1.7;color:" + QUOTE_COLOR + ";" +
            "font-family:rmmz-mainfont, sans-serif;text-shadow:0 0 6px #000, 0 0 2px #000;letter-spacing:0.3px;" +
            "white-space:normal;word-break:normal;overflow-wrap:break-word;";
        aura = document.createElement("div");
        aura.style.cssText = "position:absolute;left:0;top:0;border-radius:50%;" +
            "background:radial-gradient(circle, rgba(255,214,120,0.55) 0%, rgba(255,180,60,0.18) 45%, rgba(255,160,40,0) 70%);";
        img = document.createElement("img");
        img.style.cssText = "position:absolute;left:0;top:0;image-rendering:auto;transform-origin:50% 90%;";
        label = document.createElement("div");
        label.style.cssText = "position:absolute;left:0;white-space:nowrap;text-align:center;color:#f3dfb0;" +
            "font-family:rmmz-mainfont, sans-serif;text-shadow:0 0 4px #000, 0 0 2px #000;letter-spacing:0.5px;";
        box.appendChild(aura); box.appendChild(img); box.appendChild(label);
        root.appendChild(quote); root.appendChild(box);
        this._loadingSpinner = root;
    };

    const layout = () => {
        const cv = Graphics._canvas;
        const r = cv ? cv.getBoundingClientRect() : { left: 0, top: 0, width: Graphics.width, height: Graphics.height };
        const k = r.width / Graphics.width;
        const s = SIZE * k, pad = 22 * k, textH = 22 * k;
        const x = r.left + r.width - s - pad, y = r.top + r.height - s - textH - pad;
        box.style.left = x + "px"; box.style.top = y + "px";
        box.style.width = s + "px"; box.style.height = (s + textH) + "px";
        img.style.width = s + "px"; img.style.height = s + "px";
        const a = s * 1.5;
        aura.style.width = a + "px"; aura.style.height = a + "px";
        aura.style.left = (s - a) / 2 + "px"; aura.style.top = (s - a) / 2 + s * 0.05 + "px";
        label.style.top = s + 2 * k + "px"; label.style.width = s + "px";
        label.style.fontSize = Math.round(15 * k) + "px";
        // คำคม: กึ่งกลางจอ กว้างไม่เกิน 72% ของจอ (ไม่ชนคันคากมุมขวาล่าง)
        const qw = r.width * 0.72;
        quote.style.left = r.left + (r.width - qw) / 2 + "px"; quote.style.width = qw + "px";
        quote.style.top = r.top + r.height * 0.40 + "px";
        quote.style.fontSize = Math.round(QUOTE_SIZE * k) + "px";
        quote.style.padding = "0 " + Math.round(12 * k) + "px";
    };

    const tick = now => {
        raf = requestAnimationFrame(tick);
        if (!prepare()) return;
        const t = Math.max(0, now - t0);   // v1.3.1: เวลาเฟรมของ rAF อาจเก่ากว่า t0 (เครื่องช้า/โหลดภาพใหญ่) → ติดลบ → ".".repeat(-1) เกมค้าง
        const breath = Math.sin(t / 2400 * Math.PI * 2);           // หายใจ 2.4 วินาทีต่อรอบ
        const fi = Math.floor(t / FMS) % urls.length;
        if (img._lrI !== fi) { img._lrI = fi; img.src = urls[fi]; }
        const sc = 1 + 0.025 * breath;
        img.style.transform = "translateY(" + (-3 * (breath + 1) / 2).toFixed(2) + "px) scale(" + sc.toFixed(4) + ")";
        aura.style.opacity = (0.55 + 0.35 * (breath + 1) / 2).toFixed(3);
        if (auraUrl) {
            aura.style.background = "url(" + auraUrl + ") center/contain no-repeat";
        }
        label.textContent = TEXT + ".".repeat(1 + Math.floor(t / 450) % 3);
    };

    const _start = Graphics.startLoading;
    Graphics.startLoading = function() {
        const was = !!document.getElementById("loadingSpinner");
        _start.call(this);
        if (was || !root) return;
        quote.textContent = ((QUOTES_BATTLE || !isBattleLoad()) && !isAfterQuote()) ? pickQuote() : "";
        layout();
        root.style.transition = "none"; root.style.opacity = "0";
        t0 = performance.now(); img._lrI = -1;
        if (!raf) raf = requestAnimationFrame(tick);
        clearTimeout(showTimer);
        showTimer = setTimeout(() => {
            if (!document.getElementById("loadingSpinner")) return;
            layout();
            root.style.transition = "opacity 0.35s ease"; root.style.opacity = "1";
        }, DELAY);
    };
    const _end = Graphics.endLoading;
    Graphics.endLoading = function() {
        clearTimeout(showTimer);
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        if (root) { root.style.transition = "none"; root.style.opacity = "0"; }
        return _end.call(this);
    };

    // ---------- โหลดเทียม: ย้ายแมพ / เข้า-ออกต่อสู้ ----------
    let createdAt = 0;
    const _onCreate = SceneManager.onSceneCreate;
    SceneManager.onSceneCreate = function() {
        createdAt = performance.now();
        _onCreate.call(this);
    };
    const needMin = scene => {
        if (!MIN_MAP || !(window.$gamePlayer)) return false;
        if (scene instanceof Scene_Battle) return true;
        if (scene instanceof Scene_Map) {
            const prev = SceneManager._previousClass;
            return $gamePlayer.isTransferring() || prev === Scene_Battle || prev === Scene_Load;
        }
        return false;
    };
    for (const K of [Scene_Map, Scene_Battle]) {
        const _create = K.prototype.create;
        K.prototype.create = function() {
            this._lrMinLoad = needMin(this);
            _create.call(this);
        };
        const _ready = K.prototype.isReady;
        K.prototype.isReady = function() {
            if (!_ready.call(this)) return false;
            const minMs = (MIN_BATTLE !== null && isBattleLoad()) ? MIN_BATTLE : MIN_MAP;
            if (this._lrMinLoad && performance.now() - createdAt < minMs) return false;
            return true;
        };
    }
})();
