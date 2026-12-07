/*:
 * @target MZ
 * @plugindesc v1.1 ข้อความลอยเหนือหัว NPC อัตโนมัติเมื่อผู้เล่นเดินผ่าน (แนวคิดจาก KMS_MapActiveMessage ของ Kamesoft)
 * @author LR (ต้นฉบับ MV: かめお / Kamesoft, MIT License)
 * @orderAfter VisuMZ_1_EventsMoveCore
 * @orderAfter LR_AmbientNPC
 *
 * @param Range
 * @text ระยะเริ่มพูด (ช่อง)
 * @type number
 * @default 3
 *
 * @param Duration
 * @text เวลาแสดงต่อข้อความ (เฟรม)
 * @type number
 * @default 150
 *
 * @param Gap
 * @text เว้นระหว่างข้อความ (เฟรม)
 * @type number
 * @default 30
 *
 * @param MaxShown
 * @text แสดงพร้อมกันได้สูงสุด (กล่อง)
 * @type number
 * @default 3
 *
 * @param FontSize
 * @text ขนาดตัวอักษร
 * @type number
 * @default 14
 *
 * @param OffsetY
 * @text ยกกล่องขึ้นจากหัว (px)
 * @type number
 * @min -200
 * @default 6
 *
 * @param BgColor
 * @text สีพื้นกล่อง
 * @default rgba(16,12,8,0.82)
 *
 * @param BorderColor
 * @text สีขอบกล่อง
 * @default rgba(230,200,140,0.9)
 *
 * @param DisableSwitch
 * @text สวิตช์ปิดทั้งหมด (0 = ไม่ใช้)
 * @type switch
 * @default 0
 *
 * @help
 * ============================================================================
 * ใส่ Comment ในหน้าอีเวนต์ (เปลี่ยนตามหน้าได้ ; หน้าไม่มีแท็ก = ไม่พูด):
 *   <ActiveMessage: ข้อความ>          หลายบรรทัด = พูดต่อกันตามลำดับ
 *   <ActiveMessage: บรรทัดแรก|บรรทัดสอง>   | = ขึ้นบรรทัดใหม่ในกล่องเดียว
 *   <ActiveMessageRange: 4>            ระยะของอีเวนต์นี้ (ช่อง)
 *   <ActiveMessageDuration: 200>       เวลาแสดงต่อข้อความ (เฟรม)
 *   <ActiveMessageLoop>                พูดวนซ้ำระหว่างผู้เล่นอยู่ใกล้
 *   <ActiveMessageRandom>              สุ่มพูด 1 ข้อความต่อครั้งที่เข้าใกล้
 * ใช้ \C[n] เปลี่ยนสีได้ ; เดินออกนอกระยะแล้วกลับมา = พูดใหม่
 * ไม่พูดระหว่างมีข้อความ/อีเวนต์ทำงาน ; ระหว่างพูด อีโมจิของ LR_AmbientNPC จะซ่อนไว้
 *
 * Script: LR_ActiveMessage.show(eventId, "ข้อความ")
 *
 * เครดิต: KMS_MapActiveMessage (c) Kamesoft — MIT License
 * ============================================================================
 */
var LR_ActiveMessage = LR_ActiveMessage || {};
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_ActiveMessage");
    const RANGE = Number(P.Range || 3), DUR = Number(P.Duration || 150), GAP = Number(P.Gap || 30);
    const MAXN = Number(P.MaxShown || 3), FS = Number(P.FontSize || 18), OFFY = Number(P.OffsetY || 6);
    const BG = P.BgColor || "rgba(16,12,8,0.82)", BD = P.BorderColor || "rgba(230,200,140,0.9)";
    const OFF_SW = Number(P.DisableSwitch || 0);
    const RE = {
        msg: /<ActiveMessage\s*:\s*([^>]+)>/gi, range: /<ActiveMessageRange\s*:\s*(\d+)\s*>/i,
        dur: /<ActiveMessageDuration\s*:\s*(\d+)\s*>/i, loop: /<ActiveMessageLoop>/i, rnd: /<ActiveMessageRandom>/i
    };

    // ---- อ่าน Comment ของหน้าปัจจุบัน ----
    Game_Event.prototype.lrActiveData = function() {
        const page = this.page();
        if (!page) return null;
        if (this._lrAmPage === page) return this._lrAm;
        this._lrAmPage = page;
        let text = "";
        for (const c of page.list) if (c.code === 108 || c.code === 408) text += c.parameters[0] + "\n";
        const msgs = []; let m; RE.msg.lastIndex = 0;
        while ((m = RE.msg.exec(text))) msgs.push(m[1].trim());
        if (!msgs.length) return (this._lrAm = null);
        const r = RE.range.exec(text), d = RE.dur.exec(text);
        return (this._lrAm = { msgs, range: r ? +r[1] : RANGE, dur: d ? +d[1] : DUR, loop: RE.loop.test(text), rnd: RE.rnd.test(text) });
    };

    // ---- กล่องคำพูด ----
    const measure = new Bitmap(4, 4);
    const plain = s => s.replace(/\\C\[\d+\]/gi, "");
    class Sprite_LRActiveMsg extends Sprite {
        constructor(ev, text, dur) {
            super();
            this._ev = ev; this._t = 0; this._dur = dur; this.anchor.set(0.5, 1); this.opacity = 0; this.z = 9;
            this.bitmap = this.makeBitmap(text);
        }
        makeBitmap(text) {
            measure.fontFace = $gameSystem.mainFontFace(); measure.fontSize = FS;
            const lines = text.split("|"), lh = FS + 5, pad = Math.max(5, Math.round(FS * 0.5));
            const w = Math.ceil(Math.max(...lines.map(l => measure.measureTextWidth(plain(l))))) + pad * 2;
            const h = lines.length * lh + pad * 2 - 4, tail = Math.max(5, Math.round(FS * 0.4));
            const b = new Bitmap(w + 4, h + tail + 4), x = b.context;
            x.save();
            const rx = 2, ry = 2, r = Math.max(5, Math.round(FS * 0.45));
            x.beginPath();
            x.moveTo(rx + r, ry); x.lineTo(rx + w - r, ry); x.quadraticCurveTo(rx + w, ry, rx + w, ry + r);
            x.lineTo(rx + w, ry + h - r); x.quadraticCurveTo(rx + w, ry + h, rx + w - r, ry + h);
            x.lineTo(rx + w / 2 + tail, ry + h); x.lineTo(rx + w / 2, ry + h + tail); x.lineTo(rx + w / 2 - tail, ry + h);
            x.lineTo(rx + r, ry + h); x.quadraticCurveTo(rx, ry + h, rx, ry + h - r);
            x.lineTo(rx, ry + r); x.quadraticCurveTo(rx, ry, rx + r, ry); x.closePath();
            x.fillStyle = BG; x.fill(); x.lineWidth = 2; x.strokeStyle = BD; x.stroke();
            x.restore();
            b.fontFace = $gameSystem.mainFontFace(); b.fontSize = FS; b.outlineWidth = FS < 16 ? 2 : 3; b.outlineColor = "rgba(0,0,0,0.6)";
            lines.forEach((l, i) => {
                // \C[n] แบ่งเป็นช่วงสี
                let cx = rx + pad, col = ColorManager.normalColor();
                const total = measure.measureTextWidth(plain(l)); cx = rx + (w - total) / 2;
                for (const part of l.split(/(\\C\[\d+\])/i)) {
                    const cm = /^\\C\[(\d+)\]$/i.exec(part);
                    if (cm) { col = ColorManager.textColor(+cm[1]); continue; }
                    if (!part) continue;
                    b.textColor = col; const pw = measure.measureTextWidth(part);
                    b.drawText(part, cx, ry + pad - 2 + i * lh, pw + 2, lh, "left"); cx += pw;
                }
            });
            return b;
        }
        isDone() { return this._t >= this._dur; }
        update() {
            super.update();
            this._t++;
            const ev = this._ev, t = this._t;
            const fadeIn = Math.min(1, t / 10), fadeOut = Math.min(1, (this._dur - t) / 14);
            this.opacity = 255 * Math.max(0, Math.min(fadeIn, fadeOut));
            const ch = this._lrCharH || 64;
            this.x = Math.round(ev.screenX());
            this.y = Math.round(ev.screenY() - ch - OFFY - (this._stack || 0) - 6 * (1 - fadeIn));
        }
    }

    // ช่องว่างโปร่งใสเหนือหัวในเฟรมปัจจุบัน — ให้กล่องชิดหัวจริง
    const padCache = new Map();
    const topPad = spr => {
        const b = spr.bitmap, f = spr._frame;
        if (!b || !b.isReady() || !f || f.width <= 0 || f.height <= 0) return 0;
        const key = (b._url || "") + "|" + f.x + "," + f.y + "," + f.width + "," + f.height;
        if (padCache.has(key)) return padCache.get(key);
        let pad = 0;
        try {
            const d = b.context.getImageData(f.x, f.y, f.width, f.height).data;
            pad = f.height;
            outer: for (let y = 0; y < f.height; y++) for (let x = 0; x < f.width; x++) if (d[(y * f.width + x) * 4 + 3] > 40) { pad = y; break outer; }
            if (pad >= f.height) pad = 0;
        } catch (e) { pad = 0; }
        padCache.set(key, pad);
        return pad;
    };
    // ระหว่างพูด ซ่อนอีโมจิของ LR_AmbientNPC
    const _evUpd = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _evUpd.call(this);
        if (this._lrAmTalk && this._lrEmoCur) this._lrEmoCur = null;
    };

    // ---- ตัวจัดการบนแมพ ----
    const dist = ev => Math.abs($gameMap.deltaX(ev.x, $gamePlayer.x)) + Math.abs($gameMap.deltaY(ev.y, $gamePlayer.y));
    const _createUpper = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        _createUpper.call(this);
        this._lrAmLayer = new Sprite(); this._lrAmLayer.z = 9;
        this.addChild(this._lrAmLayer);
        this._lrAm = [];
        for (const ev of $gameMap.events()) ev._lrAmTalk = false;   // กลับจากเมนู = เริ่มใหม่
    };
    Spriteset_Map.prototype.lrAmShow = function(ev, text, dur) {
        if (this._lrAm.length >= MAXN) return false;
        if (this._lrAm.some(s => s._ev === ev)) return false;
        const sp = new Sprite_LRActiveMsg(ev, text, dur);
        const cs = this._characterSprites && this._characterSprites.find(s => s._character === ev);
        if (cs && cs.patternHeight) sp._lrCharH = Math.max(16, cs.patternHeight() - topPad(cs)) * Math.abs(cs.scale ? cs.scale.y : 1);
        ev._lrAmTalk = true;
        this._lrAm.push(sp); this._lrAmLayer.addChild(sp);
        return true;
    };
    const _upd = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _upd.call(this);
        if (!this._lrAm) return;
        for (const sp of this._lrAm.slice()) if (sp.isDone()) { sp._ev._lrAmTalk = false; this._lrAmLayer.removeChild(sp); this._lrAm.splice(this._lrAm.indexOf(sp), 1); }
        const busy = $gameMap.isEventRunning() || $gameMessage.isBusy() || (OFF_SW > 0 && $gameSwitches.value(OFF_SW));
        for (const ev of $gameMap.events()) {
            const d = ev.lrActiveData && !ev._erased ? ev.lrActiveData() : null;
            if (!d) { ev._lrAmState = null; continue; }
            const st = ev._lrAmState || (ev._lrAmState = { idx: 0, wait: 0, near: false, done: false });
            const near = dist(ev) <= d.range;
            if (!near) { if (st.near) { st.near = false; st.idx = 0; st.done = false; st.wait = 0; } continue; }
            if (!st.near) { st.near = true; st.wait = 0; if (d.rnd) st.idx = Math.floor(Math.random() * d.msgs.length); }
            if (busy || st.done) continue;
            if (st.wait > 0) { st.wait--; continue; }
            if (this._lrAm.some(s => s._ev === ev)) continue;
            if (this.lrAmShow(ev, d.msgs[st.idx % d.msgs.length], d.dur)) {
                st.wait = d.dur + GAP;
                if (d.rnd) { st.done = !d.loop; st.idx = Math.floor(Math.random() * d.msgs.length); }
                else { st.idx++; if (st.idx >= d.msgs.length) { if (d.loop) st.idx = 0; else st.done = true; } }
            }
        }
    };

    LR_ActiveMessage.show = (eventId, text, dur) => {
        const sc = SceneManager._scene, ev = $gameMap.event(eventId);
        if (sc instanceof Scene_Map && sc._spriteset && ev) sc._spriteset.lrAmShow(ev, String(text), dur || DUR);
    };
})();
