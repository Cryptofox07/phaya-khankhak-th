/*:
 * @target MZ
 * @plugindesc v1.5.0 โหมดคัตซีน: แถบดำบน-ล่าง + ฟิลเตอร์ + ปุ่มข้ามคัตซีน + ข้ามวิดีโอ + จอขาวค่อยๆ ชัด + คำบรรยายในแถบล่าง
 * @author LR
 *
 * @param BarTop
 * @text ภาพแถบบน (img/pictures)
 * @type file
 * @dir img/pictures
 * @default Cine_BarTop
 *
 * @param BarBottom
 * @text ภาพแถบล่าง (img/pictures)
 * @type file
 * @dir img/pictures
 * @default Cine_BarBottom
 *
 * @param SkipButton
 * @text ภาพปุ่มข้ามคัตซีน (img/system, เว้นว่าง = ไม่มีปุ่ม)
 * @type file
 * @dir img/system
 * @default Cine_Skip
 *
 * @param SkipHold
 * @text กดค้างปุ่ม Esc/X กี่เฟรมถึงข้าม
 * @type number
 * @default 40
 *
 * @param Duration
 * @text เวลาเลื่อนเข้า/ออก (เฟรม)
 * @type number
 * @default 30
 *
 * @param HideHud
 * @text ซ่อน HUD (มินิแมพ/ชื่อแมพ) ระหว่างคัตซีน
 * @type boolean
 * @default true
 *
 * @command Start
 * @text เริ่มคัตซีน
 * @arg filter
 * @text ฟิลเตอร์
 * @type select
 * @option none
 * @option sepia
 * @option night
 * @default none
 *
 * @command End
 * @text จบคัตซีน
 *
 * @command Subtitle
 * @text คำบรรยายในแถบล่าง
 * @desc ข้อความกลางแถบดำล่าง ค่อยๆ ขึ้นแล้วจางเอง (ไม่หยุด Event)
 * @arg text
 * @text ข้อความ
 * @type multiline_string
 * @arg duration
 * @text แสดงกี่เฟรม (รวมเวลาจาง)
 * @type number
 * @default 240
 * @arg fade
 * @text เวลาจางเข้า/ออก (เฟรม)
 * @type number
 * @default 20
 *
 * @command WhiteIn
 * @text จอขาวค่อยๆ ชัด
 * @desc จอขาวทั้งจอ (ใต้แถบดำ) แล้วค่อยๆ จางจนเห็นฉาก
 * @arg duration
 * @text กี่เฟรม
 * @type number
 * @default 150
 *
 * @command Filter
 * @text เปลี่ยนฟิลเตอร์
 * @arg filter
 * @type select
 * @option none
 * @option sepia
 * @option night
 * @default none
 *
 * @help
 * วิธีที่ 1 (อัตโนมัติ): ใส่ Comment บรรทัดแรกของหน้า Event
 *     <Cutscene>            แถบดำเข้าเมื่อ Event เริ่ม ออกเมื่อจบ
 *     <Cutscene: sepia>     + ฟิลเตอร์ซีเปีย (ย้อนอดีต)
 *     <Cutscene: night>     + ฟิลเตอร์กลางคืน
 * วิธีที่ 2: Plugin Command เริ่มคัตซีน / จบคัตซีน / เปลี่ยนฟิลเตอร์
 * ภาพที่ใช้ (img/pictures): Cine_BarTop, Cine_BarBottom, Cine_Sepia, Cine_Night
 * แถบดำอยู่เหนือแมพและ Picture แต่อยู่ใต้กล่องข้อความ
 * ย้ายแมพระหว่างคัตซีน แถบยังอยู่
 *
 * ปุ่มข้ามคัตซีน (มุมขวาบน) ขึ้นเฉพาะคัตซีนแบบ <Cutscene> ที่เป็น Event หลักของแมพ
 * v1.5.0 ข้ามวิดีโอ (คำสั่ง Play Movie) ได้ทุกที่: กดค้าง Enter/Space/Esc หรือแตะจอค้าง
 *   มีป้าย "กดค้างเพื่อข้าม ▶▶" มุมขวาล่างทับวิดีโอ ข้ามแล้วคำสั่งถัดไปทำงานต่อตามปกติ
 *   แตะ/คลิกปุ่ม  หรือ  กด Esc/X ค้าง  = ข้าม
 *   ข้าม = จอดำ แล้วรันคำสั่งที่เหลือเร็วสุด (ข้ามข้อความ/รอ) ผลลัพธ์ของคัตซีน
 *   (Switch ตัวแปร ย้ายแมพ ได้ของ) ยังเกิดครบ  ตัวเลือกจะเลือกค่าเริ่มต้น
 *   หยุดข้ามเองถ้าเจอการต่อสู้
 *   v1.4.2: ข้ามวิดีโอ (Play Movie) ได้ — กดข้ามระหว่างวิดีโอ = หยุดวิดีโอทันที ; วิดีโอที่เหลือไม่เล่น
 *   ห้ามข้ามบางคัตซีน: Comment  <No Skip>  ในหน้า Event
 *
 * v1.4 ฉากเปิดแบบหนัง:
 *   <Cutscene White In: 150>   (Comment ต้นหน้า Event อัตโนมัติ คู่กับ <Cutscene>)
 *     เข้าแมพนี้ = ไม่เฟดดำ แถบดำขึ้นอยู่แล้ว จอขาวล้วน แล้วค่อยๆ ชัดใน 150 เฟรม
 *     (แถบดำไม่ขาวตาม เพราะชั้นสีขาวอยู่ใต้แถบ)
 *   <Cutscene White In: 150, over>   ขาวทับแถบดำด้วย (จอขาวล้วนทั้งจอ แล้วค่อยๆ ชัด
 *     ทั้งฉากและแถบ) คำบรรยายยังอยู่บนสุด
 *   <Cutscene Steps: Sand, 40, 100>   เสียงเท้าเฉพาะตอนคัตซีน (SE, ความดัง, pitch)
 *     ดังทุกก้าว (ตามจังหวะท่าเดิน) ของตัวเอกและ Event ที่ถูกสั่ง Move Route
 *   Plugin Command "คำบรรยายในแถบล่าง": ข้อความกลางแถบดำล่าง ค่อยๆ ขึ้น/จาง
 *     ไม่หยุด Event ใช้คู่กับ "รอ" เพื่อให้ตรงเสียงพากย์  ข้ามคัตซีน = หายทันที
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Cinematic");
    const TOP = P.BarTop || "Cine_BarTop", BOT = P.BarBottom || "Cine_BarBottom";
    const DUR = Math.max(1, Number(P.Duration || 30));
    const HIDE_HUD = P.HideHud !== "false";
    const FILTERS = { sepia: "Cine_Sepia", night: "Cine_Night" };
    const SKIP_IMG = P.SkipButton === undefined ? "Cine_Skip" : String(P.SkipButton);
    const SKIP_HOLD = Math.max(1, Number(P.SkipHold || 40));

    const state = () => ($gameScreen._lrCine = $gameScreen._lrCine || { on: false, filter: "none" });
    const start = f => { const s = state(); s.on = true; s.filter = f || "none"; };
    const end = () => { const s = state(); s.on = false; s.filter = "none"; s.steps = null; s.whiteOver = false; };
    const ml = v => { v = v === undefined ? "" : String(v); if (/^".*"$/s.test(v)) { try { return JSON.parse(v); } catch (e) {} } return v; };
    const whiteIn = d => { const s = state(); s.whiteD = Math.max(1, Number(d) || 150); s.whiteT = s.whiteD; };
    const subtitle = (text, dur, fade) => {
        const s = state();
        s.subN = (s.subN || 0) + 1;
        s.sub = { text: String(text || ""), d: Math.max(1, Number(dur) || 240), f: Math.max(1, Number(fade) || 20), t: 0, id: s.subN };
    };
    // เสียงเท้าเฉพาะคัตซีน: ดังเมื่อท่าเดินเปลี่ยนเป็นเท้าซ้าย/ขวา
    const _updPattern = Game_CharacterBase.prototype.updatePattern;
    Game_CharacterBase.prototype.updatePattern = function() {
        const before = this._pattern;
        _updPattern.call(this);
        const s = $gameScreen && $gameScreen._lrCine;
        if (!s || !s.on || !s.steps || this._pattern === before || this._pattern === 1 || this._pattern === 3) return;
        if (!this.isMoving() || window.LR_Cinematic.isSkipping()) return;
        if (this !== $gamePlayer && !(this instanceof Game_Event && this.isMoveRouteForcing())) return;
        if (this.isTransparent && this.isTransparent()) return;
        AudioManager.playSe({ name: s.steps.name, volume: s.steps.volume, pitch: s.steps.pitch + Math.randomInt(17) - 8, pan: 0 });
    };
    // นับเวลาฝั่งเกม (ข้ามคัตซีน = เร่งตาม)
    const _gsUpdate = Game_Screen.prototype.update;
    Game_Screen.prototype.update = function() {
        _gsUpdate.call(this);
        const s = this._lrCine;
        if (!s) return;
        if (s.whiteT > 0) s.whiteT--;
        if (s.sub) { s.sub.t++; if (s.sub.t >= s.sub.d) s.sub = null; }
    };
    window.LR_Cinematic = { start, end, isActive: () => !!($gameScreen && state().on) };

    PluginManager.registerCommand("LR_Cinematic", "Start", a => start(a.filter));
    PluginManager.registerCommand("LR_Cinematic", "End", () => end());
    PluginManager.registerCommand("LR_Cinematic", "Filter", a => { state().filter = a.filter || "none"; });
    PluginManager.registerCommand("LR_Cinematic", "Subtitle", a => subtitle(ml(a.text), a.duration, a.fade));
    PluginManager.registerCommand("LR_Cinematic", "WhiteIn", a => whiteIn(a.duration));
    window.LR_Cinematic.subtitle = subtitle; window.LR_Cinematic.whiteIn = whiteIn;

    // <Cutscene White In: n> : ตอนเข้าแมพ ให้แถบดำขึ้นทันที + จอขาว แทนการเฟดดำ
    const whiteInTag = list => {
        if (!list) return 0;
        for (const c of list) {
            if (c.code !== 108 && c.code !== 408) break;
            const m = String(c.parameters[0]).match(/<Cutscene White In:\s*(\d+)\s*(,\s*over)?\s*>/i);
            if (m) return { d: Number(m[1]), over: !!m[2] };
        }
        return null;
    };
    const stepsTag = list => {
        for (const c of list || []) {
            if (c.code !== 108 && c.code !== 408) break;
            const m = String(c.parameters[0]).match(/<Cutscene Steps:\s*([^,>]+?)\s*(?:,\s*(\d+))?\s*(?:,\s*(\d+))?\s*>/i);
            if (m) return { name: m[1], volume: Number(m[2] || 40), pitch: Number(m[3] || 100) };
        }
        return null;
    };
    const _smStart = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _smStart.call(this);
        const ev = $gameMap.events().find(e => e.page() && e.page().trigger === 3 && whiteInTag(e.page().list));
        if (!ev || $gameMap._interpreter.isRunning()) return;
        const w = whiteInTag(ev.page().list);
        start(cutsceneTag(ev.page().list) || "none");
        whiteIn(w.d); state().whiteOver = w.over;
        state().instant = true;
        this._fadeDuration = 0; this._fadeOpacity = 0;
        if (this.updateColorFilter) this.updateColorFilter();
        // v1.4.1: เฟรมแรกหลัง start ยังไม่เรียก update -> จอขาว/แถบดำยังไม่ขึ้น เห็นแมพแดงแวบ
        // อัปเดตชั้นคัตซีนทันที ให้ขาวทั้งจอตั้งแต่เฟรมแรก
        const cine = this._spriteset && this._spriteset._lrCinema;
        if (cine && cine.update) cine.update();
    };

    // อัตโนมัติจาก Comment <Cutscene>
    const cutsceneTag = list => {
        if (!list) return null;
        for (const c of list) {
            if (c.code !== 108 && c.code !== 408) break;
            const m = String(c.parameters[0]).match(/<Cutscene(?::\s*(\w+))?>/i);
            if (m) return (m[1] || "none").toLowerCase();
        }
        return null;
    };
    const _setup = Game_Interpreter.prototype.setup;
    Game_Interpreter.prototype.setup = function(list, eventId) {
        _setup.call(this, list, eventId);
        const tag = this._depth === 0 && $gameMap && this === $gameMap._interpreter ? cutsceneTag(list) : null;
        if (tag !== null) {
            start(tag); this._lrCineAuto = true;
            state().steps = stepsTag(list);
            this._lrCanSkip = !(list || []).some(c => (c.code === 108 || c.code === 408) && /<No Skip>/i.test(String(c.parameters[0])));
        }
    };
    const _terminate = Game_Interpreter.prototype.terminate;
    Game_Interpreter.prototype.terminate = function() {
        if (this._lrCineAuto) { this._lrCineAuto = false; this._lrCanSkip = false; end(); }
        if (this === ($gameMap && $gameMap._interpreter)) Skip.stop();
        _terminate.call(this);
    };

    const cutsceneBusy = () => {
        if ($gameScreen && state().on) return true;
        const sp = SceneManager._scene && SceneManager._scene._spriteset && SceneManager._scene._spriteset._lrCinema;
        if (sp && sp._k > 0) return true;
        const it = $gameMap && $gameMap._interpreter;
        if (it && it.isRunning()) {
            const ev = $gameMap.event(it.eventId());
            if (ev && ev.page() && ev.page().trigger === 3) return true;   // Autorun
        }
        return false;
    };
    window.LR_Cinematic.isBusy = () => cutsceneBusy();


    //-------------------------------------------------------------------------
    // ข้ามคัตซีน
    //-------------------------------------------------------------------------
    const Skip = {
        on: false, fade: 0,
        canSkip() {
            const it = $gameMap && $gameMap._interpreter;
            return !!(it && it.isRunning() && it._lrCineAuto && it._lrCanSkip && state().on && !Skip.on);
        },
        start() { if (!Skip.canSkip()) return; Skip.on = true; $gameMessage.clear(); AudioManager.stopSe(); state().sub = null; state().whiteT = 0; Skip.stopVideo(); },
        stopVideo() {   // v1.4.2 หยุดวิดีโอที่กำลังเล่น/กำลังโหลด
            try {
                if (!Video.isPlaying()) return;
                const v = Video._element;
                if (v) { v.oncanplaythrough = null; v.onloadeddata = null; v.pause(); }
                clearTimeout(Video._lrTimer);
                Video._loading = false;
                Video._onEnd();
            } catch (e) { /* ignore */ }
        },
        stop() { Skip.on = false; }
    };
    window.LR_Cinematic.skip = () => Skip.start();
    window.LR_Cinematic.isSkipping = () => Skip.on;

    // ระหว่างข้าม: ข้ามข้อความ ตัวเลือก การรอ เสียง SE
    const _c101 = Game_Interpreter.prototype.command101;
    Game_Interpreter.prototype.command101 = function(params) {
        if (!Skip.on) return _c101.call(this, params);
        while (this.nextEventCode() === 401) this._index++;
        const n = this.nextEventCode();
        if (n === 102) { this._index++; this.lrSkipChoice(this.currentCommand().parameters); }
        else if (n === 103 || n === 104) { this._index++; }
        return true;
    };
    Game_Interpreter.prototype.lrSkipChoice = function(params) {
        const def = Number(params[2]);
        this._branch[this._indent] = def >= 0 ? def : 0;
    };
    const _c102 = Game_Interpreter.prototype.command102;
    Game_Interpreter.prototype.command102 = function(params) {
        if (!Skip.on) return _c102.call(this, params);
        this.lrSkipChoice(params); return true;
    };
    const _c103 = Game_Interpreter.prototype.command103;
    Game_Interpreter.prototype.command103 = function(params) { return Skip.on ? true : _c103.call(this, params); };
    const _c104 = Game_Interpreter.prototype.command104;
    Game_Interpreter.prototype.command104 = function(params) { return Skip.on ? true : _c104.call(this, params); };
    const _c105 = Game_Interpreter.prototype.command105;
    Game_Interpreter.prototype.command105 = function(params) {
        if (!Skip.on) return _c105.call(this, params);
        while (this.nextEventCode() === 405) this._index++;
        return true;
    };
    const _c261 = Game_Interpreter.prototype.command261;   // v1.4.2 ข้ามวิดีโอ
    Game_Interpreter.prototype.command261 = function(params) { return Skip.on ? true : _c261.call(this, params); };
    const _c230 = Game_Interpreter.prototype.command230;
    Game_Interpreter.prototype.command230 = function(params) { return Skip.on ? true : _c230.call(this, params); };
    const _c301 = Game_Interpreter.prototype.command301;
    Game_Interpreter.prototype.command301 = function(params) { Skip.stop(); return _c301.call(this, params); };
    const _wait = Game_Interpreter.prototype.wait;
    Game_Interpreter.prototype.wait = function(duration) { _wait.call(this, Skip.on ? 0 : duration); };
    const _playSe = AudioManager.playSe;
    AudioManager.playSe = function(se) { if (!Skip.on) _playSe.call(this, se); };
    const _playMe = AudioManager.playMe;
    AudioManager.playMe = function(me) { if (!Skip.on) _playMe.call(this, me); };
    // เร่งเกม 10 เท่าระหว่างข้าม (การเดิน ฉากเฟด ฯลฯ จบเร็ว)
    const _mult = Scene_Map.prototype.updateMainMultiply;
    Scene_Map.prototype.updateMainMultiply = function() {
        _mult.call(this);
        if (Skip.on) for (let i = 0; i < 9 && Skip.on; i++) this.updateMain();
    };
    // ปุ่ม: แตะ/คลิก หรือ กด Esc/X ค้าง
    let hold = 0;
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        const btn = this._spriteset && this._spriteset._lrCinema && this._spriteset._lrCinema._skip;
        if (btn && btn.visible && btn.opacity > 128 && Skip.canSkip()) {
            if (TouchInput.isTriggered() && btn.hit(TouchInput.x, TouchInput.y)) {
                TouchInput.clear(); Skip.start();
            } else if (Input.isPressed("cancel")) {
                if (++hold >= SKIP_HOLD) { hold = 0; Skip.start(); }
            } else hold = 0;
            btn._hold = hold / SKIP_HOLD;
        } else { hold = 0; if (btn) btn._hold = 0; }
        if (Skip.on && $gameMap && !$gameMap.isEventRunning()) Skip.stop();
        _smUpdate.call(this);
    };
    // ระหว่างข้าม ไม่ให้ปุ่ม Esc เปิดเมนู
    const _menuCalled = Scene_Map.prototype.isMenuCalled;
    Scene_Map.prototype.isMenuCalled = function() { return !Skip.on && _menuCalled.call(this); };

    //-------------------------------------------------------------------------
    // v1.5.0 ข้ามวิดีโอ (Play Movie) ได้ทุกที่ — วิดีโอเป็น <video> ทับแคนวาส ป้ายจึงทำเป็น HTML
    //-------------------------------------------------------------------------
    const MovieSkip = {
        hold: 0, armed: false, shown: false, el: null, bar: null,
        make() {
            if (this.el) return;
            const d = document.createElement("div");
            d.id = "lrMovieSkip";
            d.style.cssText = "position:fixed;z-index:3;pointer-events:none;opacity:0;transition:opacity .3s;" +
                "font-family:rmmz-mainfont,Kanit,sans-serif;color:#fff;background:rgba(0,0,0,.55);" +
                "border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:.2em .9em .3em;white-space:nowrap;overflow:hidden;";
            d.innerHTML = "<span>กดค้างเพื่อข้าม ▶▶</span><div style='position:absolute;left:0;bottom:0;height:3px;width:0;background:#ffd84a'></div>";
            document.body.appendChild(d);
            this.el = d; this.bar = d.lastChild;
        },
        place() {
            const c = Graphics._canvas; if (!c) return;
            const r = c.getBoundingClientRect(), k = r.width / Graphics.width;
            this.el.style.fontSize = Math.max(12, Math.round(18 * k)) + "px";
            this.el.style.right = Math.round(window.innerWidth - r.right + 18 * k) + "px";
            this.el.style.bottom = Math.round(window.innerHeight - r.bottom + 18 * k) + "px";
        },
        show(on) { if (this.el && this.shown !== on) { this.el.style.opacity = on ? 1 : 0; this.shown = on; } },
        update() {
            let playing = false;
            try { playing = Video.isPlaying(); } catch (e) { /* ignore */ }
            if (!playing) { this.show(false); this.hold = 0; this.armed = false; return; }
            this.make(); this.place(); this.show(true);
            const down = Input.isPressed("ok") || Input.isPressed("cancel") || TouchInput.isPressed();
            if (!this.armed) { if (!down) this.armed = true; return; }   // ต้องปล่อยปุ่มก่อน (กันกดค้างมาจากข้อความก่อนหน้า)
            this.hold = down ? this.hold + 1 : 0;
            this.bar.style.width = Math.min(100, this.hold / SKIP_HOLD * 100) + "%";
            if (this.hold >= SKIP_HOLD) {
                this.hold = 0; this.armed = false; this.bar.style.width = "0%"; this.show(false);
                Skip.stopVideo(); Input.clear(); TouchInput.clear();
            }
        }
    };
    window.LR_Cinematic.skipMovie = () => Skip.stopVideo();
    const _sbUpdate = Scene_Base.prototype.update;
    Scene_Base.prototype.update = function() { MovieSkip.update(); _sbUpdate.call(this); };

    class Sprite_LRSkipButton extends Sprite {
        constructor() {
            super(ImageManager.loadSystem(SKIP_IMG));
            this.anchor.set(0.5, 0.5);
            this.opacity = 0; this._hold = 0;
            const r = new Bitmap(80, 80);
            this._ring = new Sprite(r); this._ring.anchor.set(0.5, 0.5); this.addChild(this._ring);
            this._lastHold = -1;
            const t = new Bitmap(120, 24);
            t.fontSize = 14; t.outlineWidth = 3; t.drawText("ข้าม", 0, 0, 120, 24, "center");
            this._label = new Sprite(t); this._label.anchor.set(0.5, 0); this._label.y = 30; this.addChild(this._label);
        }
        hit(x, y) {
            const w = Math.max(48, this.width), h = Math.max(48, this.height);
            const wt = this.worldTransform, gx = wt.tx, gy = wt.ty;
            return Math.abs(x - gx) <= w / 2 + 6 && Math.abs(y - gy) <= h / 2 + 6;
        }
        update() {
            super.update();
            this.x = Graphics.width - 46; this.y = 40;
            const want = Skip.canSkip() && !$gameMessage.isChoice();
            this.opacity += want ? 16 : -24;
            this.visible = this.opacity > 0;
            const k = Math.round((this._hold || 0) * 36);
            if (k !== this._lastHold) {
                this._lastHold = k;
                const b = this._ring.bitmap, c = b.context; b.clear();
                if (k > 0) {
                    c.strokeStyle = "rgba(255,220,140,0.95)"; c.lineWidth = 4; c.beginPath();
                    c.arc(40, 40, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k / 36); c.stroke();
                    b.baseTexture.update();
                }
            }
            const s = 1 + (this._hold || 0) * 0.08; this.scale.set(s, s);
        }
    }

    class Sprite_LRSkipCurtain extends Sprite {
        constructor() {
            super(new Bitmap(Graphics.width, Graphics.height));
            this.bitmap.fillAll("#000000"); this.opacity = Skip.on ? 255 : 0;
            const t = new Bitmap(300, 30); t.fontSize = 18; t.outlineWidth = 0; t.textColor = "#d9b45a";
            t.drawText("กำลังข้ามคัตซีน...", 0, 0, 300, 30, "center");
            this._t = new Sprite(t); this._t.anchor.set(0.5, 0.5); this.addChild(this._t);
        }
        update() {
            super.update();
            this._t.x = Graphics.width / 2; this._t.y = Graphics.height / 2;
            this.opacity += Skip.on ? 48 : -12;
            this.visible = this.opacity > 0;
        }
    }

    class Sprite_LRCinema extends Sprite {
        constructor() {
            super();
            this._k = state().on ? 1 : 0; this._fk = {}; this._filter = "none";
            this._ov = {};
            for (const f in FILTERS) {
                const s = new Sprite(ImageManager.loadPicture(FILTERS[f]));
                s.opacity = 0; this.addChild(s); this._ov[f] = s;
                s.bitmap.addLoadListener(b => s.scale.set(Graphics.width / b.width, Graphics.height / b.height));
                this._fk[f] = 0;
            }
            this._white = new Sprite(new Bitmap(Graphics.width, Graphics.height));
            this._white.bitmap.fillAll("#ffffff"); this._white.opacity = 0; this.addChild(this._white);
            this._top = new Sprite(ImageManager.loadPicture(TOP));
            this._bot = new Sprite(ImageManager.loadPicture(BOT));
            this.addChild(this._top); this.addChild(this._bot);
            this._sub = new Sprite(new Bitmap(Graphics.width, 80)); this._sub.anchor.set(0.5, 0.5);
            this._sub.opacity = 0; this._subId = -1; this.addChild(this._sub);
            if (SKIP_IMG) { this._skip = new Sprite_LRSkipButton(); this.addChild(this._skip); }
            this._curtain = new Sprite_LRSkipCurtain(); this.addChild(this._curtain);
            this.update();
        }
        update() {
            super.update();
            // ไม่ซูมตามกล้อง (VisuMZ_4_MapCameraZoom ขยาย Spriteset ทั้งชุด) ให้แถบดำ/ปุ่มติดจอเสมอ
            const par = this.parent;
            if (par && par.scale) {
                const sx = par.scale.x || 1, sy = par.scale.y || 1;
                this.scale.set(1 / sx, 1 / sy);
                this.x = -par.x / sx; this.y = -par.y / sy;
            }
            const s = state(), step = 1 / DUR;
            if (s.instant) { s.instant = false; if (s.on) this._k = 1; }
            this._k = Math.max(0, Math.min(1, this._k + (s.on ? step : -step)));
            // v1.4 จอขาว (ใต้แถบดำ หรือทับแถบถ้า over)
            const curIdx = this.children.indexOf(this._white);
            if (s.whiteOver && curIdx < this.children.indexOf(this._bot)) { this.removeChild(this._white); this.addChildAt(this._white, this.children.indexOf(this._bot) + 1); }
            else if (!s.whiteOver && curIdx > this.children.indexOf(this._top)) { this.removeChild(this._white); this.addChildAt(this._white, this.children.indexOf(this._top)); }
            const wp = 1 - s.whiteT / (s.whiteD || 1);   // ขาวค้างช่วงแรก แล้วค่อยๆ ใส
            this._white.opacity = s.whiteT > 0 ? 255 * (1 - wp * wp) : 0;
            this._white.visible = this._white.opacity > 0;
            // v1.4 คำบรรยายในแถบล่าง
            const sub = s.sub;
            if (sub && sub.id !== this._subId) {
                this._subId = sub.id;
                const b = this._sub.bitmap; b.clear();
                b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 26;
                b.textColor = "#f3e6c4"; b.outlineColor = "rgba(0,0,0,0.85)"; b.outlineWidth = 5;
                const lines = sub.text.split("\n").filter(l => l !== "");
                const lh = 34, y0 = (80 - lines.length * lh) / 2;
                lines.forEach((l, i) => b.drawText(l, 0, y0 + i * lh, b.width, lh, "center"));
            }
            if (sub) {
                const a = Math.min(1, sub.t / sub.f, (sub.d - sub.t) / sub.f);
                this._sub.opacity = 255 * Math.max(0, a);
                this._sub.y = Graphics.height - Graphics.height * 0.08 + 6 * (1 - Math.min(1, sub.t / sub.f));
            } else this._sub.opacity = 0;
            this._sub.x = Graphics.width / 2;
            this._sub.visible = this._sub.opacity > 0;
            const e = this._k * this._k * (3 - 2 * this._k);
            const h = Graphics.height * 0.16;
            this._top.y = -h * (1 - e); this._bot.y = h * (1 - e);
            this._top.visible = this._bot.visible = this._k > 0;
            for (const f in this._ov) {
                const want = s.filter === f ? 1 : 0;
                this._fk[f] = Math.max(0, Math.min(1, this._fk[f] + (want ? step : -step)));
                this._ov[f].opacity = 255 * this._fk[f];
            }
        }
    }

    const _createUpper = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        _createUpper.call(this);
        this._lrCinema = new Sprite_LRCinema();
        this.addChild(this._lrCinema);
    };

    // ซ่อน HUD ระหว่างคัตซีน (มินิแมพ, ป้ายชื่อแมพ, ไอคอน Event)
    if (HIDE_HUD) {
        let fade = 1;
        const _upd = Spriteset_Map.prototype.update;
        Spriteset_Map.prototype.update = function() {
            _upd.call(this);
            const on = !!($gameScreen && state().on);
            fade = Math.max(0, Math.min(1, fade + (on ? -0.08 : 0.08)));
            const sc = SceneManager._scene;
            if (window.LR_HudHidden && !window.LR_HudHidden._lrCine) {
                const orig = window.LR_HudHidden;
                window.LR_HudHidden = () => orig() || !!($gameScreen && state().on);
                window.LR_HudHidden._lrCine = true;
            }
            const mm = sc && sc._lrMinimap;
            if (mm && !mm._lrCinePatched) {
                mm._lrCinePatched = true;
                const u = mm.update;
                // เก็บค่าจางของมินิแมปเอง (เช่น <NoMinimap>) แล้วค่อยคูณกับค่าจางคัตซีน
                mm.update = function() {
                    if (this._lrOwnAlpha !== undefined) this.alpha = this._lrOwnAlpha;
                    u.apply(this, arguments);
                    this._lrOwnAlpha = this.alpha;
                    this.alpha = this._lrOwnAlpha * fade;
                    this.visible = this.visible && this.alpha > 0;
                };
            }
            // ป้ายชื่อแมพ: รอให้คัตซีน (หรือ Event อัตโนมัติ) จบก่อนค่อยขึ้น
            const mn = sc && sc._lrMapName;
            if (mn && !mn._lrCinePatched) {
                mn._lrCinePatched = true;
                const u = mn.update;
                mn.update = function() {
                    if (cutsceneBusy()) { this.alpha = 0; return; }
                    this.alpha = 1;
                    u.apply(this, arguments);
                };
            }
        };
    }
})();
