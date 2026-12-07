//=============================================================================
// LR_Preload.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.2] โหลดแผนที่ถัดไปล่วงหน้า — อ่าน Transfer ในแมพอัตโนมัติ อุ่นแคช (เว็บ) + ถือภาพที่ถอดรหัสแล้ว (PC) ลดเวลาโหลดตอนย้ายแมพ
 * @author LightRukGame
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter LR_ParallaxLayers
 * @orderAfter LR_VideoLayer
 *
 * @param AutoFromTransfer
 * @text หาแมพถัดไปจาก Transfer Player ในแมพอัตโนมัติ
 * @type boolean
 * @desc อ่านคำสั่ง Transfer Player ของอีเวนต์ทุกตัวในแมพ (รวม Common Event ที่เรียก) เพื่อรู้ว่าแมพถัดไปคือแมพไหน
 * @default true
 *
 * @param MaxMaps
 * @text โหลดล่วงหน้าไม่เกินกี่แมพต่อครั้ง
 * @type number
 * @min 1
 * @max 12
 * @desc แมพศูนย์กลางที่มีทางออกหลายทาง จะโหลดเฉพาะแมพแรก ๆ ตามลำดับอีเวนต์ (แมพใน Note <LR Preload> มาก่อน)
 * @default 4
 *
 * @param StartDelay
 * @text เริ่มโหลดล่วงหน้าหลังแมพเปิดแล้ว (เฟรม)
 * @type number
 * @min 0
 * @max 3600
 * @desc รอให้แมพปัจจุบันแสดงผลนิ่งก่อน ค่อยเริ่มดึงไฟล์ของแมพถัดไป
 * @default 90
 *
 * @param Concurrent
 * @text ดึงพร้อมกันกี่ไฟล์
 * @type number
 * @min 1
 * @max 6
 * @default 2
 *
 * @param DecodedBudgetPC
 * @text PC: ถือภาพที่ถอดรหัสแล้วไม่เกิน (MB)
 * @type number
 * @min 0
 * @max 2000
 * @desc 0 = ไม่ถือภาพไว้ (อุ่นแคชอย่างเดียว) ภาพที่ถืออยู่จะถูกใช้ทันทีตอนเข้าแมพ ไม่ต้องโหลด/ถอดรหัสใหม่ (ภาพแมพใหญ่ 1 แมพ ≈ 100-160 MB)
 * @default 250
 *
 * @param DecodedBudgetMobile
 * @text มือถือ/แท็บเล็ต: ถือภาพที่ถอดรหัสแล้วไม่เกิน (MB)
 * @type number
 * @min 0
 * @max 1000
 * @desc มือถือหน่วยความจำน้อย ค่าเริ่มต้น 0 = อุ่นแคชเบราว์เซอร์อย่างเดียว (ยังช่วยลดเวลาโหลดได้มาก เพราะไม่ต้องดาวน์โหลดซ้ำ)
 * @default 0
 *
 * @param DecodeAhead
 * @text ถอดรหัสภาพที่ถือไว้ล่วงหน้า
 * @type boolean
 * @desc ใช้ image.decode() ถอดรหัสภาพนอกเธรดหลักตั้งแต่โหลดเสร็จ ลดการกระตุกเฟรมแรกตอนเข้าแมพ
 * @default true
 *
 * @param CurrentMapAssets
 * @text โหลดของที่อีเวนต์ในแมพปัจจุบันใช้ไว้ก่อน
 * @type boolean
 * @desc ตอนเข้าแมพ จะดึง Picture / หน้า / บัสท์ / ศัตรู+ฉากต่อสู้ ที่อีเวนต์และการสุ่มสู้ในแมพนี้ใช้ ไว้ล่วงหน้า (คัตซีน/ต่อสู้ครั้งแรกไม่สะดุด)
 * @default true
 *
 * @param IncludeAudio
 * @text ดึงเพลง/เสียงด้วย (เฉพาะเวอร์ชันเว็บ)
 * @type boolean
 * @default true
 *
 * @param IncludeMovies
 * @text ดึงวิดีโอด้วย (เฉพาะเวอร์ชันเว็บ)
 * @type boolean
 * @default true
 *
 * @param MovieMaxMB
 * @text วิดีโอใหญ่กว่านี้ไม่ดึง (MB)
 * @type number
 * @min 1
 * @max 500
 * @desc กันดาวน์โหลดวิดีโอใหญ่เกินไปบนมือถือ (ตรวจขนาดด้วย HEAD ก่อน ถ้าไม่รู้ขนาดจะดึงตามปกติ)
 * @default 60
 *
 * @param Log
 * @text แสดง log ใน Console (F8)
 * @type boolean
 * @default false
 *
 * @command PreloadMap
 * @text โหลดแมพล่วงหน้า
 * @desc เริ่มดึงไฟล์ของแมพที่ระบุ (ใช้ก่อนคัตซีนที่จะย้ายแมพด้วยตัวแปร หรือแมพที่ไปถึงด้วย Common Event)
 *
 * @arg mapId
 * @text แมพ
 * @type number
 * @min 1
 * @default 1
 *
 * @command PreloadPictures
 * @text โหลด Picture ล่วงหน้า
 * @desc ดึงภาพในโฟลเดอร์ img/pictures ไว้ก่อน (ชุดภาพคัตซีนใหญ่ ๆ)
 *
 * @arg names
 * @text ชื่อไฟล์ (บรรทัดละ 1)
 * @type multiline_string
 * @default
 *
 * @command WaitMap
 * @text รอให้แมพโหลดล่วงหน้าเสร็จ
 * @desc อีเวนต์จะหยุดรอจนไฟล์ของแมพนั้นมาครบ (หรือครบเวลาสูงสุด) ใช้ก่อน Transfer ในคัตซีนที่ไม่อยากให้สะดุด
 *
 * @arg mapId
 * @text แมพ
 * @type number
 * @min 1
 * @default 1
 *
 * @arg timeout
 * @text รอสูงสุด (เฟรม)
 * @type number
 * @min 60
 * @max 7200
 * @default 600
 *
 * @help
 * ============================================================================
 *  LR_Preload — โหลดแผนที่ถัดไปล่วงหน้า
 * ============================================================================
 * MZ ล้างภาพทั้งหมด (ImageManager.clear) ทุกครั้งที่ย้ายแผนที่ แล้วโหลดใหม่หมด
 * ปลั๊กอินนี้ทำให้ตอนย้ายแมพแทบไม่ต้องรอ:
 *
 *   1. เมื่อแมพปัจจุบันเปิดแล้ว (StartDelay) จะอ่านอีเวนต์ทุกตัวในแมพ หาคำสั่ง
 *      Transfer Player (รวมใน Common Event ที่ถูกเรียก) → รู้ว่าแมพถัดไปคือแมพไหน
 *      (+ แมพใน Note ของแมพ <LR Preload: 6, 8>)
 *   2. เปิด data/MapXXX.json ของแมพนั้น รวบรวมไฟล์ที่ต้องใช้: ชั้นภาพของ
 *      LR_ParallaxLayers (Ground/Parallax/Shadow/Light/Reflection/หมอก/Upper ตาม
 *      Note ของแมพนั้นจริง ๆ), parallax, tileset, สไปรต์ตัวละครของอีเวนต์,
 *      Picture/หน้า/บัสท์ ที่อีเวนต์ใช้, battleback, ศัตรูของกลุ่มที่จะสู้,
 *      BGM/BGS/SE, วิดีโอ (Play Movie / LR_VideoLayer)
 *   3. ดึงมาทีละไฟล์แบบเบา ๆ (Concurrent) ไม่แย่งแบนด์วิดท์กับแมพปัจจุบัน
 *      - เวอร์ชันเว็บ: ไฟล์ถูกเก็บในแคชของเบราว์เซอร์ → ตอนย้ายแมพจริงไม่ต้องดาวน์โหลด
 *      - ภาพ: ถ้ามีงบ (DecodedBudget) จะโหลดและ "ถือไว้" เลย → ตอนเข้าแมพ MZ ได้ภาพ
 *        เดิมทันที (ปลั๊กอินกันไม่ให้ ImageManager.clear ทำลายภาพที่ถืออยู่)
 *        พอผู้เล่นไปแมพอื่นที่ไม่ใช่เพื่อนบ้านของแมพนั้นค่อยปล่อย
 *   4. ตอนเข้าแมพ ยังดึงของที่อีเวนต์ในแมพปัจจุบันใช้ (Picture/หน้า/ศัตรู/ฉากต่อสู้)
 *      ไว้ก่อนด้วย (CurrentMapAssets) ให้คัตซีนและการต่อสู้ครั้งแรกไม่สะดุด
 *   5. สไปรต์ของสมาชิกปาร์ตี้/ยานพาหนะ ถือไว้ตลอด (MZ โหลดใหม่ทุกครั้งที่ย้ายแมพ)
 *
 * ไฟล์ที่ไม่มีอยู่จริง (เช่น ชั้นภาพอัตโนมัติที่แมพนั้นไม่มี) จะจำไว้ ไม่ลองซ้ำ
 * บน PC (NW.js) ตรวจว่ามีไฟล์ก่อน จึงไม่มี error ใน Console
 *
 * Note ของแมพ:   <LR Preload: 6, 8>      ← เพิ่มแมพที่อยากให้โหลดไว้ (ย้ายด้วยตัวแปร/Common Event)
 *                <LR No Preload>         ← ปิดอัตโนมัติในแมพนี้
 * Plugin Command: โหลดแมพล่วงหน้า / โหลด Picture ล่วงหน้า / รอให้แมพโหลดล่วงหน้าเสร็จ
 * Script:  LR_Preload.map(6)  LR_Preload.pictures(["Cine_A","Cine_B"])  LR_Preload.isReady(6)
 *          LR_Preload.status()   // { queued, inFlight, done, pinned, pinnedMB, neighbors }
 *
 * ข้อจำกัด: Transfer ที่กำหนดแมพด้วยตัวแปร ไม่รู้ล่วงหน้า → ใช้ Note หรือ Plugin Command ;
 * เสียง/วิดีโอดึงเฉพาะเวอร์ชันเว็บ (PC อ่านจากดิสก์เร็วอยู่แล้ว) ; effects (Effekseer)
 * และ battleback แบบอัตโนมัติตาม tileset ยังไม่รวม
 *
 * v1.0.2 (2026-11-01) วางแผนโหลดแมพถัดไปไม่ทำงานบนแมพ (TorigoyaMZ_SkillCutIn เก็บ Scene_Message.update เดิม) → อัปเดตผ่าน SceneManager.updateScene
 * v1.0.1 (2026-10-25) ไม่โหลดล่วงหน้าภาพ Parallax ที่ชื่อเดียวกับชั้น Ground (LR_ParallaxLayers v1.5.8 ไม่ใช้ภาพนี้แล้ว)
 * v1.0.0 (2026-10-05)
 */
(() => {
    "use strict";

    const PLUGIN = "LR_Preload";
    const P = PluginManager.parameters(PLUGIN);
    const bool = (v, d) => (v === undefined ? d : String(v) === "true");
    const num = (v, d, lo, hi) => Math.min(hi, Math.max(lo, Number(v === undefined || v === "" ? d : v) || 0));
    const AUTO = bool(P.AutoFromTransfer, true);
    const MAX_MAPS = num(P.MaxMaps, 4, 1, 12);
    const START_DELAY = num(P.StartDelay, 90, 0, 3600);
    const CONCURRENT = num(P.Concurrent, 2, 1, 6);
    const BUDGET_PC = num(P.DecodedBudgetPC, 250, 0, 2000);
    const BUDGET_MOBILE = num(P.DecodedBudgetMobile, 0, 0, 1000);
    const DECODE_AHEAD = bool(P.DecodeAhead, true);
    const CUR_ASSETS = bool(P.CurrentMapAssets, true);
    const INC_AUDIO = bool(P.IncludeAudio, true);
    const INC_MOVIES = bool(P.IncludeMovies, true);
    const MOVIE_MAX = num(P.MovieMaxMB, 60, 1, 500) * 1024 * 1024;
    const LOG = bool(P.Log, false);

    const isLocal = Utils.isNwjs(); // อ่านจากดิสก์: อุ่นแคชไม่จำเป็น เหลือแค่ถือภาพ
    const budgetBytes = () => (Utils.isMobileDevice() ? BUDGET_MOBILE : BUDGET_PC) * 1024 * 1024;
    const log = (...a) => { if (LOG) console.log("[LR_Preload]", ...a); };
    const pad3 = n => String(n).padStart(3, "0");

    const hasPlugin = name => Array.isArray(PluginManager._scripts) && PluginManager._scripts.includes(name);
    const PL_ON = hasPlugin("LR_ParallaxLayers");
    const PL = PluginManager.parameters("LR_ParallaxLayers");
    const PL_FOLDER = String(PL.Folder || "parallaxMaps").replace(/^\/+|\/+$/g, "");
    const PL_AUTO = PL.AutoLayers !== "false";
    const LAYER_KEYS = ["Ground", "Parallax", "Shadow", "Light", "Reflection"];
    const VL = PluginManager.parameters("LR_VideoLayer");
    const VL_FOLDER = String(VL.Folder || "movies").replace(/[\\/]+$/, "");

    //-------------------------------------------------------------------------
    // local file check (NW.js)
    //-------------------------------------------------------------------------
    let fs = null, pathMod = null, baseDir = "";
    if (isLocal) {
        try {
            fs = require("fs");
            pathMod = require("path");
            baseDir = pathMod.dirname(process.mainModule.filename);
        } catch (e) { fs = null; }
    }
    const existCache = new Map();
    const localExists = url => { // true/false, null = ไม่รู้ (เว็บ)
        if (!fs) return null;
        if (existCache.has(url)) return existCache.get(url);
        let r = null;
        try {
            const p = pathMod.join(baseDir, decodeURIComponent(url));
            r = fs.existsSync(p) || fs.existsSync(p + "_");
        } catch (e) { r = null; }
        existCache.set(url, r);
        return r;
    };

    //-------------------------------------------------------------------------
    // url helpers
    //-------------------------------------------------------------------------
    const img = (folder, name) => (name ? "img/" + folder + "/" + Utils.encodeURI(String(name)) + ".png" : null);
    const audioUrl = (folder, name) => (name ? "audio/" + folder + "/" + Utils.encodeURI(String(name)) + ".ogg" : null);
    const movieUrl = (name, folder) => {
        if (!name) return null;
        let f = String(name).trim();
        if (!f) return null;
        if (/^(https?:)?\/\//i.test(f) || f.startsWith("/")) return f;
        if (!/\.(webm|mp4|m4v|ogv|ogg)$/i.test(f)) f += Utils.canPlayWebm() ? ".webm" : ".mp4";
        return folder + "/" + f;
    };
    // ชื่อไฟล์ชั้นภาพของ LR_ParallaxLayers ("Name" หรือ "folder/Name") → url เหมือนในปลั๊กอินนั้น
    const layerFileUrl = name => {
        const n = String(name || "").trim();
        if (!n) return null;
        const slash = n.lastIndexOf("/");
        const dir = slash >= 0 ? n.slice(0, slash) : PL_FOLDER;
        const file = slash >= 0 ? n.slice(slash + 1) : n;
        return "img/" + dir + "/" + encodeURIComponent(file) + ".png";
    };
    const fetchUrl = item => {
        // ไฟล์จริงที่เบราว์เซอร์ดึง (ภาพ/เสียงที่เข้ารหัสมี _ ต่อท้าย)
        if (item.kind === "img" && Utils.hasEncryptedImages()) return item.url + "_";
        if (item.kind === "audio" && Utils.hasEncryptedAudio()) return item.url + "_";
        return item.url;
    };

    //-------------------------------------------------------------------------
    // pinned (decoded) bitmaps
    //   _lrPinned : ปลั๊กอินถืออยู่ (destroy จากคนอื่นจะถูกเลื่อน)
    //   _lrRefs   : จำนวนผู้ใช้ที่ได้ bitmap นี้ไปผ่าน Bitmap.load และยังไม่ destroy
    //-------------------------------------------------------------------------
    const pins = new Map(); // url -> { bitmap, owners:Set<tag>, bytes }
    const missing = new Set(); // url ที่โหลดไม่สำเร็จ (ไม่มีไฟล์) ไม่ลองซ้ำในรอบเล่นนี้
    let pinnedBytes = 0;

    const _Bitmap_load = Bitmap.load;
    Bitmap.load = function(url) {
        const p = pins.get(url);
        if (p && !p.bitmap.isError()) {
            p.bitmap._lrRefs = (p.bitmap._lrRefs || 0) + 1;
            return p.bitmap;
        }
        return _Bitmap_load.call(this, url);
    };
    const _Bitmap_destroy = Bitmap.prototype.destroy;
    Bitmap.prototype.destroy = function() {
        if (this._lrRefs > 0) this._lrRefs--;
        if (this._lrPinned || this._lrRefs > 0) return; // ยังถืออยู่ / ยังมีคนอื่นใช้ร่วม → ค่อยทำลายทีหลัง
        _Bitmap_destroy.call(this);
    };
    const realDestroy = b => { if (!b._lrPinned && !(b._lrRefs > 0)) _Bitmap_destroy.call(b); };

    const pinBitmap = (url, tag) => {
        let p = pins.get(url);
        if (!p) {
            const bitmap = _Bitmap_load.call(Bitmap, url);
            bitmap._lrPinned = true;
            bitmap._lrRefs = 0;
            p = { bitmap, owners: new Set(), bytes: 0 };
            pins.set(url, p);
            bitmap.addLoadListener(() => {
                if (!bitmap._lrPinned) return;
                p.bytes = bitmap.width * bitmap.height * 4;
                pinnedBytes += p.bytes;
                log("pinned", url, (p.bytes / 1048576).toFixed(1) + "MB", "total", (pinnedBytes / 1048576).toFixed(1) + "MB");
                if (DECODE_AHEAD && bitmap._image && typeof bitmap._image.decode === "function") {
                    bitmap._image.decode().catch(() => {});
                }
            });
        }
        p.owners.add(tag);
        return p.bitmap;
    };
    const releasePin = (url, p) => {
        pins.delete(url);
        pinnedBytes -= p.bytes;
        const b = p.bitmap;
        b._lrPinned = false;
        if (b.isReady() || b.isError()) realDestroy(b);
        else b.addLoadListener(() => realDestroy(b)); // ยังโหลดอยู่: ทำลายหลังโหลดเสร็จ (ถ้าไม่มีใครใช้)
        log("unpinned", url);
    };
    const markMissing = url => {
        missing.add(url);
        const p = pins.get(url);
        if (p) { pins.delete(url); p.bitmap._lrPinned = false; }
        log("missing", url);
    };
    const canPin = () => pinnedBytes < budgetBytes();

    //-------------------------------------------------------------------------
    // queue / pump
    //-------------------------------------------------------------------------
    const queue = []; // { kind, url, pin, tag, optional }
    const queued = new Set(); // tag|url
    const done = new Map(); // tag -> { total, finished }
    const manual = new Map(); // tag -> mapId ที่ขอไว้ (PreloadMap / PreloadPictures)
    let inFlight = 0;
    const tagDone = tag => { const d = done.get(tag); return d ? d.finished >= d.total : false; };
    const allTags = () => {
        const s = new Set(done.keys());
        for (const p of pins.values()) for (const t of p.owners) s.add(t);
        for (const it of queue) s.add(it.tag);
        return s;
    };

    const enqueue = (items, tag) => {
        let n = 0;
        const d = done.get(tag) || { total: 0, finished: 0 };
        for (const it of items) {
            if (!it.url || missing.has(it.url)) continue;
            const key = tag + "|" + it.url;
            if (queued.has(key)) continue;
            if (it.kind === "img" && localExists(it.url) === false) { markMissing(it.url); continue; }
            queued.add(key);
            queue.push(Object.assign({ tag }, it));
            n++;
        }
        d.total += n;
        done.set(tag, d);
        log("queued", n, "for", tag);
    };

    const dropTag = tag => {
        for (const [url, p] of pins) {
            if (p.owners.delete(tag) && p.owners.size === 0) releasePin(url, p);
        }
        for (let i = queue.length - 1; i >= 0; i--) if (queue[i].tag === tag) queue.splice(i, 1);
        for (const k of [...queued]) if (k.startsWith(tag + "|")) queued.delete(k);
        done.delete(tag);
        manual.delete(tag);
    };
    const dropAll = () => { for (const tag of allTags()) dropTag(tag); queue.length = 0; queued.clear(); done.clear(); manual.clear(); };

    const finish = item => {
        inFlight--;
        const d = done.get(item.tag);
        if (d) d.finished++;
    };

    const warmFetch = (url, item) => {
        const opt = { cache: "default" };
        opt.priority = "low";
        const go = () => fetch(url, opt).then(r => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
        let pr;
        if (item.kind === "movie") {
            // วิดีโอ: ดูขนาดก่อน ใหญ่เกิน MovieMaxMB ไม่ดึง
            pr = fetch(url, { method: "HEAD", cache: "no-store" })
                .then(r => { const len = Number(r.headers.get("content-length")); return r.ok && !(len > MOVIE_MAX) ? go() : null; })
                .catch(() => null);
        } else {
            pr = go();
        }
        pr.then(() => finish(item));
    };

    const startItem = item => {
        inFlight++;
        // 1) ภาพ: ถือไว้ถ้ามีงบ (โหลด+ถอดรหัสแล้ว) ไม่งั้นอุ่นแคช
        if (item.kind === "img" && item.pin && canPin()) {
            const b = pinBitmap(item.url, item.tag);
            if (b.isReady() || b.isError()) { finish(item); return; }
            b.addLoadListener(() => finish(item));
            item._bitmap = b; // isError: Bitmap ไม่มี error listener → ตรวจเองใน pump
            return;
        }
        if (isLocal) { finish(item); return; } // PC: อ่านจากดิสก์ ไม่ต้องอุ่นแคช
        warmFetch(fetchUrl(item), item);
    };

    const watching = [];
    const pump = () => {
        while (inFlight < CONCURRENT && queue.length) {
            const item = queue.shift();
            const d = done.get(item.tag);
            if (missing.has(item.url)) { if (d) d.finished++; continue; }
            if (item.kind === "img" && item.pin && pins.has(item.url)) {
                pins.get(item.url).owners.add(item.tag);
                if (d) d.finished++;
                continue;
            }
            startItem(item);
            if (item._bitmap) watching.push(item);
        }
        for (let i = watching.length - 1; i >= 0; i--) {
            const it = watching[i];
            if (it._bitmap.isError()) { markMissing(it.url); finish(it); watching.splice(i, 1); }
            else if (it._bitmap.isReady()) watching.splice(i, 1);
        }
    };

    //-------------------------------------------------------------------------
    // map data + asset collection
    //-------------------------------------------------------------------------
    const xhrJson = url => new Promise(resolve => {
        try {
            const xhr = new XMLHttpRequest();
            xhr.open("GET", url);
            xhr.overrideMimeType("application/json");
            xhr.onload = () => {
                try { resolve(xhr.status < 400 && xhr.responseText ? JSON.parse(xhr.responseText) : null); } catch (e) { resolve(null); }
            };
            xhr.onerror = () => resolve(null);
            xhr.send();
        } catch (e) { resolve(null); }
    });
    const jsonCache = new Map(); // url -> Promise<data|null>
    const loadJson = url => {
        if (localExists(url) === false) return Promise.resolve(null);
        if (!jsonCache.has(url)) jsonCache.set(url, xhrJson(url));
        return jsonCache.get(url);
    };

    // LR_MessageFrame: หน้าใน BustList ใช้ img/pictures/Bust_<หน้า>.png แทนภาพหน้า
    const MF = PluginManager.parameters("LR_MessageFrame");
    const BUST_ON = hasPlugin("LR_MessageFrame") && String(MF.BustMode === undefined ? "true" : MF.BustMode) === "true";
    const BUST_LIST = String(MF.BustList || "").split(",").map(t => t.trim()).filter(Boolean);
    const bustName = face => (BUST_ON && face && BUST_LIST.includes(face) ? "Bust_" + face : null);

    // เดินทุกคำสั่งในอีเวนต์ (รวม Move Route และ Common Event ที่เรียก) เก็บไฟล์ที่ใช้
    const walkList = (list, out, visited) => {
        for (const c of list || []) {
            const p = c.parameters || [];
            switch (c.code) {
                case 101: // Show Text (face + bust)
                    if (p[0]) { out.push({ kind: "img", url: img("faces", p[0]), pin: true }); out.push({ kind: "img", url: img("pictures", bustName(p[0])), pin: true, optional: true }); }
                    break;
                case 117: { // Common Event
                    const ce = $dataCommonEvents && $dataCommonEvents[p[0]];
                    if (ce && !visited.has(ce.id)) { visited.add(ce.id); walkList(ce.list, out, visited); }
                    break;
                }
                case 231: if (p[1]) out.push({ kind: "img", url: img("pictures", p[1]), pin: true }); break; // Show Picture
                case 241: if (p[0] && p[0].name) out.push({ kind: "audio", url: audioUrl("bgm", p[0].name) }); break;
                case 245: if (p[0] && p[0].name) out.push({ kind: "audio", url: audioUrl("bgs", p[0].name) }); break;
                case 249: if (p[0] && p[0].name) out.push({ kind: "audio", url: audioUrl("me", p[0].name) }); break;
                case 250: if (p[0] && p[0].name) out.push({ kind: "audio", url: audioUrl("se", p[0].name) }); break;
                case 261: if (p[0]) out.push({ kind: "movie", url: movieUrl(p[0], "movies") }); break; // Play Movie
                case 282: { // Change Tileset
                    const ts = $dataTilesets && $dataTilesets[p[0]];
                    if (ts) for (const n of ts.tilesetNames) if (n) out.push({ kind: "img", url: img("tilesets", n), pin: true });
                    break;
                }
                case 283: if (p[0]) out.push({ kind: "img", url: img("battlebacks1", p[0]), pin: true }); if (p[1]) out.push({ kind: "img", url: img("battlebacks2", p[1]), pin: true }); break;
                case 284: if (p[0]) out.push({ kind: "img", url: img("parallaxes", p[0]), pin: true }); break;
                case 301: if (p[0] === 0 && p[1]) out.push({ kind: "troop", id: p[1] }); break; // Battle Processing (direct troop)
                case 322: if (p[1]) out.push({ kind: "img", url: img("characters", p[1]), pin: true }); if (p[3]) out.push({ kind: "img", url: img("faces", p[3]), pin: true }); break;
                case 323: if (p[1]) out.push({ kind: "img", url: img("characters", p[1]), pin: true }); break;
                case 205: // Move Route (change image / play SE)
                    for (const mc of (p[1] && p[1].list) || []) {
                        if (mc.code === 41 && mc.parameters && mc.parameters[0]) out.push({ kind: "img", url: img("characters", mc.parameters[0]), pin: true });
                        if (mc.code === 44 && mc.parameters && mc.parameters[0] && mc.parameters[0].name) out.push({ kind: "audio", url: audioUrl("se", mc.parameters[0].name) });
                    }
                    break;
                case 357: { // Plugin Command
                    const name = p[0], args = p[3] || {};
                    if (name === "LR_VideoLayer" && args.file) out.push({ kind: "movie", url: movieUrl(args.file, VL_FOLDER) });
                    if (name === "LR_ParallaxLayers" && args.File && !/^(auto|none)$/i.test(String(args.File).trim())) out.push({ kind: "img", url: layerFileUrl(args.File), pin: true });
                    break;
                }
            }
        }
    };

    const troopAssets = (troopId, out, visited) => {
        const troop = $dataTroops && $dataTroops[troopId];
        if (!troop) return;
        const folder = $gameSystem && $gameSystem.isSideView() ? "sv_enemies" : "enemies";
        for (const m of troop.members) {
            const e = $dataEnemies[m.enemyId];
            if (e && e.battlerName) out.push({ kind: "img", url: img(folder, e.battlerName), pin: true });
        }
        for (const pg of troop.pages || []) walkList(pg.list, out, visited);
    };

    // ชั้นภาพของ LR_ParallaxLayers ตาม Note ของแมพ (เลียนแบบ buildMapState ของปลั๊กอินนั้น)
    const propFile = text => {
        let r = null;
        for (const raw of String(text).split(/[\r\n]+/)) {
            const m = /^\s*(file|name)\s*:\s*(.*?)\s*$/i.exec(raw);
            if (m) r = m[2];
        }
        return r;
    };
    const layerFiles = (id, note) => {
        const out = [];
        if (!PL_ON) return out;
        const auto = PL_AUTO && !/<LR No Auto>/i.test(note);
        const layers = {};
        for (const key of LAYER_KEYS) layers[key] = auto ? "Map" + pad3(id) + "_" + key : "";
        const reLayer = /<LR (Ground|Parallax|Shadow|Light|Reflection)>([\s\S]*?)<\/LR \1>/gi;
        let m;
        while ((m = reLayer.exec(note))) {
            const key = LAYER_KEYS.find(k => k.toLowerCase() === m[1].toLowerCase());
            const f = propFile(m[2]);
            if (key && f !== null) layers[key] = f;
        }
        for (const key of LAYER_KEYS) if (layers[key]) out.push({ key, name: layers[key], optional: auto && layers[key] === "Map" + pad3(id) + "_" + key });
        const reFog = /<LR Fog (\d+)>([\s\S]*?)<\/LR Fog \1>/gi;
        while ((m = reFog.exec(note))) { const f = propFile(m[2]); if (f) out.push({ name: f, optional: false }); }
        return out;
    };

    const dedup = out => { const seen = new Set(); return out.filter(it => it.url && !seen.has(it.url) && seen.add(it.url)); };
    const expand = (evOut, out, visited) => {
        for (const it of evOut) {
            if (it.kind === "troop") troopAssets(it.id, out, visited);
            else if (it.kind === "audio") { if (INC_AUDIO && !isLocal) out.push(it); }
            else if (it.kind === "movie") { if (INC_MOVIES && !isLocal) out.push(it); }
            else out.push(it);
        }
    };
    const eventAssets = (m, out, visited) => {
        const evOut = [];
        for (const ev of m.events || []) {
            if (!ev) continue;
            for (const pg of ev.pages) {
                walkList(pg.list, evOut, visited);
                for (const mc of (pg.moveRoute && pg.moveRoute.list) || []) if (mc.code === 41 && mc.parameters && mc.parameters[0]) evOut.push({ kind: "img", url: img("characters", mc.parameters[0]), pin: true });
            }
        }
        expand(evOut, out, visited);
    };
    const battleAssets = (m, out, visited) => {
        if (m.specifyBattleback) { if (m.battleback1Name) out.push({ kind: "img", url: img("battlebacks1", m.battleback1Name), pin: true }); if (m.battleback2Name) out.push({ kind: "img", url: img("battlebacks2", m.battleback2Name), pin: true }); }
        for (const e of m.encounterList || []) troopAssets(e.troopId, out, visited);
        if (INC_AUDIO && !isLocal) {
            const bb = /<Battle BGM:\s*([^>]+)>/i.exec(m.note || "");
            if (bb) out.push({ kind: "audio", url: audioUrl("bgm", bb[1].trim()) });
        }
    };

    // ของทั้งหมดของแมพอื่น (ฉากพื้นฐาน + ของที่อีเวนต์ใช้)
    const itemsCache = new Map(); // id -> Promise<items>
    const collectMap = id => {
        if (itemsCache.has(id)) return itemsCache.get(id);
        const pr = (async () => {
            const m = await loadJson("data/Map" + pad3(id) + ".json");
            if (!m) return [];
            const out = [], visited = new Set();
            const note = String(m.note || "");
            // --- ฉากพื้นฐาน (ภาพใหญ่ ให้ความสำคัญก่อน)
            const lf = layerFiles(id, note);
            const gl = lf.find(l => l.key === "Ground"), base = n => String(n).replace(/^.*\//, "");
            if (m.parallaxName && !(gl && base(gl.name) === base(m.parallaxName))) out.push({ kind: "img", url: img("parallaxes", m.parallaxName), pin: true });   // v1.0.1
            for (const l of lf) out.push({ kind: "img", url: layerFileUrl(l.name), pin: true, optional: l.optional });
            if (PL_ON && !/<LR Upper:\s*Off>/i.test(note)) {
                const up = await loadJson("data/Map" + pad3(id) + "_Upper.json");
                if (up && Array.isArray(up.pieces)) out.push({ kind: "img", url: layerFileUrl(String(up.image || "Map" + pad3(id) + "_Upper")), pin: true });
            }
            const ts = $dataTilesets && $dataTilesets[m.tilesetId];
            if (ts) for (const n of ts.tilesetNames) if (n) out.push({ kind: "img", url: img("tilesets", n), pin: true });
            for (const ev of m.events || []) {
                if (!ev) continue;
                for (const pg of ev.pages) if (pg.image && pg.image.characterName) out.push({ kind: "img", url: img("characters", pg.image.characterName), pin: true });
            }
            battleAssets(m, out, visited);
            if (INC_AUDIO && !isLocal) {
                if (m.autoplayBgm && m.bgm && m.bgm.name) out.push({ kind: "audio", url: audioUrl("bgm", m.bgm.name) });
                if (m.autoplayBgs && m.bgs && m.bgs.name) out.push({ kind: "audio", url: audioUrl("bgs", m.bgs.name) });
            }
            // --- ของที่อีเวนต์ใช้ระหว่างเล่น
            eventAssets(m, out, visited);
            return dedup(out);
        })();
        itemsCache.set(id, pr);
        return pr;
    };
    // ของที่อีเวนต์/การต่อสู้ในแมพปัจจุบันใช้ (ฉากพื้นฐานโหลดไปแล้ว)
    const collectCurrent = () => {
        const m = $dataMap;
        if (!m) return [];
        const out = [], visited = new Set();
        battleAssets(m, out, visited);
        eventAssets(m, out, visited);
        return dedup(out);
    };
    const partyAssets = () => {
        const out = [];
        if (!$gameParty || !$gameMap) return out;
        for (const a of $gameParty.members()) {
            if (a.characterName()) out.push({ kind: "img", url: img("characters", a.characterName()), pin: true });
            if (a.faceName()) out.push({ kind: "img", url: img("faces", a.faceName()), pin: true });
        }
        for (const v of $gameMap.vehicles() || []) if (v.characterName()) out.push({ kind: "img", url: img("characters", v.characterName()), pin: true });
        return dedup(out);
    };

    //-------------------------------------------------------------------------
    // planning per map
    //-------------------------------------------------------------------------
    let planned = { mapId: 0, neighbors: [] };
    let delay = 0;
    let armed = false;
    let planSeq = 0;
    let prevMapId = 0;

    const transferTargets = () => {
        const ids = new Set();
        if (!$dataMap) return [];
        const cur = $gameMap.mapId();
        const note = String($dataMap.note || "");
        for (const mm of note.matchAll(/<LR Preload:\s*([\d,\s]+)>/gi)) {
            for (const s of mm[1].split(",")) { const n = Number(s.trim()); if (n > 0 && n !== cur) ids.add(n); }
        }
        if (AUTO && !/<LR No Preload>/i.test(note)) {
            const visited = new Set();
            const scan = list => {
                for (const c of list || []) {
                    const p = c.parameters || [];
                    if (c.code === 201 && p[0] === 0 && p[1] > 0 && p[1] !== cur) ids.add(p[1]);
                    else if (c.code === 117) {
                        const ce = $dataCommonEvents && $dataCommonEvents[p[0]];
                        if (ce && !visited.has(ce.id)) { visited.add(ce.id); scan(ce.list); }
                    }
                }
            };
            for (const ev of $dataMap.events || []) if (ev) for (const pg of ev.pages) scan(pg.list);
        }
        return [...ids].slice(0, MAX_MAPS);
    };

    const plan = async () => {
        const seq = ++planSeq;
        const cur = $gameMap.mapId();
        const neighbors = transferTargets();
        planned = { mapId: cur, neighbors };
        // ปล่อยของแมพที่ไม่เกี่ยวแล้ว (เก็บ: แมพนี้ เพื่อนบ้าน ปาร์ตี้ และที่ขอเองในแมพนี้/แมพก่อน)
        const keep = new Set(["party", "map" + cur, "cur" + cur, ...neighbors.map(n => "map" + n)]);
        for (const [tag, on] of manual) if (on === cur || on === prevMapId) keep.add(tag);
        for (const tag of allTags()) if (!keep.has(tag)) dropTag(tag);
        enqueue(partyAssets(), "party");
        if (CUR_ASSETS) enqueue(collectCurrent(), "cur" + cur);
        for (const n of neighbors) {
            const items = await collectMap(n);
            if (seq !== planSeq || $gameMap.mapId() !== cur) return;
            enqueue(items, "map" + n);
        }
        log("plan", cur, "→", neighbors);
    };

    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        delay = START_DELAY;
        armed = true;
    };

    // v1.0.2 อัปเดตผ่าน SceneManager.updateScene ทุกเฟรม: TorigoyaMZ_SkillCutIn เก็บ Scene_Message.update เดิมไว้
    //        ทำให้ฮุก Scene_Base.update ไม่ทำงานใน Scene_Map/Scene_Battle → เดิมไม่เคยวางแผนโหลดแมพถัดไปเลย
    const tick = sc => {
        if (sc instanceof Scene_Title || sc instanceof Scene_Boot) {
            // กลับหน้า Title → ปล่อยทุกอย่าง
            if (pins.size || queue.length || done.size) dropAll();
            armed = false;
            return;
        }
        if (armed && sc instanceof Scene_Map) {
            if (delay > 0) delay--;
            else { armed = false; plan(); }
        }
        pump();
    };
    const _SceneManager_updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function() {
        _SceneManager_updateScene.call(this);
        if (this._scene) {
            try { tick(this._scene); } catch (e) { /* โหลดล่วงหน้าห้ามทำเกมค้าง */ }
        }
    };

    // ย้ายแมพ: ภาพของแมพใหม่ที่ถือไว้จะถูก Bitmap.load หยิบไปใช้เอง (ImageManager.clear ทำลายไม่ได้)
    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        if (this._mapId !== mapId) prevMapId = this._mapId || 0;
        _Game_Map_setup.call(this, mapId);
        armed = false;
        planSeq++; // ยกเลิกแผนที่ยังค้างอยู่
    };

    //-------------------------------------------------------------------------
    // public API + commands
    //-------------------------------------------------------------------------
    window.LR_Preload = {
        map(id) {
            id = Number(id);
            if (!(id > 0) || !$gameMap || id === $gameMap.mapId()) return;
            manual.set("map" + id, $gameMap.mapId());
            collectMap(id).then(items => { if (manual.has("map" + id)) enqueue(items, "map" + id); });
        },
        pictures(names) {
            if (!$gameMap) return;
            manual.set("pics", $gameMap.mapId());
            enqueue((names || []).map(n => ({ kind: "img", url: img("pictures", n), pin: true })), "pics");
        },
        isReady(id) { return tagDone("map" + Number(id)); },
        status() {
            return { queued: queue.length, inFlight, done: Object.fromEntries(done), pinned: pins.size, pinnedMB: +(pinnedBytes / 1048576).toFixed(1), missing: missing.size, neighbors: planned.neighbors };
        },
        _pins: pins, _missing: missing, _dropTag: dropTag
    };
    PluginManager.registerCommand(PLUGIN, "PreloadMap", args => LR_Preload.map(args.mapId));
    PluginManager.registerCommand(PLUGIN, "PreloadPictures", args => {
        let v = String(args.names || "");
        if (/^".*"$/s.test(v)) { try { v = JSON.parse(v); } catch (e) { /* ignore */ } }
        LR_Preload.pictures(v.split(/\r?\n/).map(s => s.trim()).filter(Boolean));
    });
    PluginManager.registerCommand(PLUGIN, "WaitMap", function(args) {
        const id = Number(args.mapId);
        if (!done.has("map" + id)) LR_Preload.map(id);
        this._lrPreloadWait = { id, frames: 0, timeout: Math.max(60, Number(args.timeout) || 600) };
        this.setWaitMode("lrPreload");
    });
    const _updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode !== "lrPreload") return _updateWaitMode.call(this);
        const w = this._lrPreloadWait;
        let waiting = false;
        if (w) {
            w.frames++;
            waiting = !tagDone("map" + w.id) && w.frames < w.timeout;
        }
        if (!waiting) { this._waitMode = ""; this._lrPreloadWait = null; }
        return waiting;
    };
})();
