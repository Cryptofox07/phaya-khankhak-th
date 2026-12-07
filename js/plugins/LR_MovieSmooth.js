/*:
 * @target MZ
 * @plugindesc v1.0 วิดีโอคัตซีน (Play Movie) ลื่นขึ้น: โหลด/บัฟเฟอร์ล่วงหน้าตอนเข้าแมพ + หยุดวาดฉากเกมระหว่างวิดีโอเล่น
 * @author LR
 * @orderAfter LR_Preload
 * @orderAfter LR_VideoLayer
 *
 * @param Prebuffer
 * @text โหลดวิดีโอล่วงหน้าตอนเข้าแมพ
 * @desc หาคำสั่ง Play Movie ใน Event ของแมพปัจจุบัน แล้วโหลดเก็บไว้ในหน่วยความจำ (เล่นทันที ไม่ต้องรอ)
 * @type boolean
 * @default true
 *
 * @param MaxCached
 * @text เก็บล่วงหน้าได้สูงสุด (ไฟล์)
 * @type number
 * @min 1
 * @default 3
 *
 * @param WaitBuffered
 * @text รอบัฟเฟอร์พอก่อนเริ่มเล่น
 * @desc เดิม MZ เริ่มเล่นทันทีที่ได้เฟรมแรก (มักกระตุกช่วงต้น) ; true = รอจนเล่นต่อเนื่องได้ (canplaythrough)
 * @type boolean
 * @default true
 *
 * @param WaitLimit
 * @text รอบัฟเฟอร์นานสุด (มิลลิวินาที)
 * @type number
 * @default 1500
 *
 * @param PauseRender
 * @text หยุดวาดฉากเกมระหว่างวิดีโอ
 * @desc ฉากแมพถูกซ่อนอยู่หลังวิดีโออยู่แล้ว แต่ MZ ยังวาดทุกเฟรม (แสง/อนุภาค/ฟิลเตอร์) แย่ง GPU กับวิดีโอ
 * @type boolean
 * @default true
 *
 * @help
 * ใช้กับคำสั่ง Event "Play Movie" ปกติ ไม่ต้องตั้งอะไรเพิ่ม
 *
 * สาเหตุที่วิดีโอกระตุก (ตรวจ cutscene_0001: VP9 1104x624 24fps 1.7Mbps — ไฟล์ปกติ):
 *  1) MZ เริ่มเล่นตอน loadeddata (เพิ่งได้เฟรมแรก) ตัวถอดรหัสยังไม่ทันอุ่นเครื่อง
 *  2) ระหว่างวิดีโอ ฉากแมพข้างหลังยังวาดเต็มที่ทุกเฟรม แย่งเครื่องกับตัวเล่นวิดีโอ
 *  3) LR_Preload ข้ามไฟล์วิดีโอเมื่อเล่นบน PC (ไฟล์ในเครื่อง) จึงไม่มีการโหลดล่วงหน้า
 * ปลั๊กอินนี้แก้ทั้ง 3 ข้อ:
 *  - เข้าแมพที่มี Play Movie → สร้างตัวเล่นซ่อนไว้ โหลดไฟล์ + ถอดรหัสเฟรมแรกรอ
 *  - ถึงคำสั่ง Play Movie → สลับเอาตัวที่โหลดไว้มาเล่นทันที
 *  - ระหว่างวิดีโอเต็มจอ หยุดวาดฉากเกม (เกมยังทำงานตามปกติ) วิดีโอจบแล้ววาดต่อ
 * หน่วยความจำ: เก็บล่วงหน้าไม่เกิน MaxCached ไฟล์ ; เข้าแมพใหม่ = เคลียร์ไฟล์ของแมพเก่าที่ไม่ใช้ แล้วโหลดของแมพใหม่
 *   วิดีโอที่เล่นจบแล้วคืนหน่วยความจำทันที
 * Script: LR_MovieSmooth.preload("cutscene_0001")  โหลดล่วงหน้าเองได้ (เช่น ก่อนย้ายแมพ) เก็บไว้จนกว่าจะเล่น
 */
var LR_MovieSmooth = LR_MovieSmooth || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_MovieSmooth");
    const PREBUF = P.Prebuffer !== "false";
    const MAXC = Math.max(1, Number(P.MaxCached || 3));
    const WAITBUF = P.WaitBuffered !== "false";
    const WAITLIM = Math.max(0, Number(P.WaitLimit || 1500));
    const PAUSE = P.PauseRender !== "false";

    const ext = () => Game_Interpreter.prototype.videoFileExt.call(null);
    const srcOf = name => "movies/" + name + ext();
    const cache = new Map();                       // src -> <video>
    LR_MovieSmooth.cached = () => [...cache.keys()];

    const manual = new Set();                      // โหลดด้วย Script เอง = เก็บไว้จนกว่าจะเล่น
    const toSrc = name => /\.(webm|mp4)$/i.test(name) ? name : srcOf(name);
    LR_MovieSmooth.preload = (name, keep) => {
        if (!name || typeof document === "undefined") return;
        const src = toSrc(name);
        if (keep !== false) manual.add(src);
        if (cache.has(src)) return;
        while (cache.size >= MAXC) { const k = cache.keys().next().value; drop(cache.get(k)); cache.delete(k); }
        const v = document.createElement("video");
        v.preload = "auto"; v.muted = true; v.setAttribute("playsinline", "");
        v.style.display = "none";
        v.src = src; v.load();
        cache.set(src, v);
    };
    const drop = v => { try { v.onerror = v.onended = v.onloadeddata = v.oncanplaythrough = null; v.removeAttribute("src"); v.load(); } catch (e) { /* ignore */ } };

    // ---- หาคำสั่ง Play Movie ในแมพปัจจุบัน ----
    const moviesInMap = () => {
        const out = new Set();
        const scan = list => { for (const c of list || []) if (c.code === 261 && c.parameters[0]) out.add(c.parameters[0]); };
        if ($dataMap && $dataMap.events) for (const ev of $dataMap.events) if (ev) for (const pg of ev.pages) scan(pg.list);
        return [...out];
    };
    // เข้าแมพใหม่: เคลียร์วิดีโอที่แมพนี้ไม่ใช้ออกจากหน่วยความจำ แล้วโหลดของแมพนี้แทน
    LR_MovieSmooth.refresh = () => {
        const names = moviesInMap(), want = new Set(names.map(toSrc));
        for (const [src, v] of [...cache]) if (!want.has(src) && !manual.has(src)) { drop(v); cache.delete(src); }
        for (const n of names) LR_MovieSmooth.preload(n, false);
    };
    if (PREBUF) {
        const _start = Scene_Map.prototype.start;
        Scene_Map.prototype.start = function() {
            _start.call(this);
            try { LR_MovieSmooth.refresh(); } catch (e) { /* ignore */ }
        };
    }

    // ---- เล่น: ใช้ตัวที่โหลดไว้ / รอบัฟเฟอร์ ----
    const _play = Video.play;
    Video.play = function(src) {
        const pre = cache.get(src);
        if (pre) {
            cache.delete(src); manual.delete(src);
            const old = this._element;
            pre.id = old.id; pre.style.cssText = old.style.cssText; pre.style.display = "";
            pre.setAttribute("playsinline", ""); pre.oncontextmenu = () => false;
            pre.muted = false; pre.currentTime = 0;
            if (old.parentNode) old.parentNode.replaceChild(pre, old); else document.body.appendChild(pre);
            drop(old);
            this._element = pre;
            pre.onerror = this._onError.bind(this);
            pre.onended = this._onEnd.bind(this);
            pre.onloadeddata = null;
            this._loading = true;
            this._lrArm(pre, true);
            return;
        }
        _play.call(this, src);
        if (WAITBUF) this._lrArm(this._element, false);
    };
    Video._lrArm = function(el, ready) {
        let done = false;
        const go = () => {
            if (done || this._element !== el) return; done = true;
            el.oncanplaythrough = null; el.onloadeddata = null; clearTimeout(this._lrTimer);
            this._onLoad();
        };
        if (ready && el.readyState >= 4) { setTimeout(go, 0); return; }
        el.oncanplaythrough = go;
        // ได้เฟรมแรกแล้วแต่บัฟเฟอร์ยังไม่ครบ: รอไม่เกิน WaitLimit
        el.onloadeddata = () => { clearTimeout(this._lrTimer); this._lrTimer = setTimeout(go, WAITLIM); };
        if (el.readyState >= 2) el.onloadeddata();
        if (el.readyState >= 4) go();
    };

    // ---- เล่นจบ: คืนหน่วยความจำของวิดีโอที่เล่นแล้ว ----
    const _end = Video._onEnd;
    Video._onEnd = function() {
        _end.call(this);
        const el = this._element;
        setTimeout(() => { if (this._element === el && !this._loading && el.ended) drop(el); }, 0);
    };

    // ---- หยุดวาดฉากระหว่างวิดีโอเต็มจอ ----
    if (PAUSE) {
        const _can = Graphics._canRender;
        Graphics._canRender = function() {
            const v = Video._element;
            if (v && Video._isVisible() && !v.paused && !v.ended) return false;
            return _can.call(this);
        };
    }
})();
