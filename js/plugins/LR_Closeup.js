/*:
 * @target MZ
 * @plugindesc v1.2 คัทซีนโคลสอัปแบบ DQ: กล้อง 3D (MZ3D) เข้าใกล้ตัวละคร + ภาพบัสท์ใหญ่ กระพริบตา/ขยับปาก
 * @author LR
 * @orderAfter mz3d
 * @orderAfter LR_TalkZoom
 *
 * @param BlinkMin
 * @text กระพริบตาทุก ๆ (ต่ำสุด, เฟรม)
 * @type number
 * @default 110
 *
 * @param BlinkMax
 * @text กระพริบตาทุก ๆ (สูงสุด, เฟรม)
 * @type number
 * @default 260
 *
 * @param SlideFrames
 * @text เวลาบัสท์สไลด์เข้า/ออก (เฟรม)
 * @type number
 * @default 24
 *
 * @param BustBottom
 * @text ยกบัสท์ขึ้นจากขอบล่าง (px)
 * @desc ให้หน้า/ปากอยู่เหนือกล่องข้อความ
 * @type number
 * @default 96
 *
 * @command Start
 * @text เริ่มโคลสอัป
 * @arg target
 * @text กล้องจับที่
 * @desc player = ผู้เล่น, this = Event นี้, หรือเลข Event ID
 * @default player
 * @arg bust
 * @text ภาพบัสท์ (img/pictures)
 * @desc แผ่น 3×2: แถวบน = ตาเปิด / ตาปรือ / หลับตา ; แถวล่าง = ปากปิด / ปากเปิด (ว่าง = ไม่แสดงบัสท์)
 * @type file
 * @dir img/pictures
 * @arg side
 * @text บัสท์อยู่ฝั่ง
 * @type select
 * @option left
 * @option right
 * @default right
 * @arg scale
 * @text ขนาดบัสท์ (%)
 * @type number
 * @default 100
 * @arg talk
 * @text ขยับปากตอนข้อความกำลังพิมพ์
 * @type boolean
 * @default false
 * @arg yaw
 * @text Yaw (หมุนรอบตัว, องศา)
 * @default 0
 * @arg pitch
 * @text Pitch (90 = ระดับสายตา, 42 = ก้มมอง)
 * @default 78
 * @arg dist
 * @text ระยะกล้อง
 * @default 2.2
 * @arg height
 * @text ความสูงจุดเล็ง
 * @default 1.0
 * @arg time
 * @text เวลาเคลื่อนกล้อง (วินาที)
 * @default 1.2
 * @arg wait
 * @text รอกล้องเคลื่อนเสร็จ
 * @type boolean
 * @default true
 * @arg cut
 * @text ตัดภาพ (เฟดดำ → กล้องไปทันที → เฟดเข้า)
 * @desc true = ไม่เห็นกล้องหมุน (v1.1)
 * @type boolean
 * @default true
 * @arg hideFront
 * @text ซ่อนตัวที่บังกล้อง (v1.2)
 * @desc ตัวละครที่ยืนระหว่างกล้องกับเป้าหมายจะหายชั่วคราว (ว่าง = ใช้ค่าพารามิเตอร์ HideFront)
 * @type select
 * @option
 * @option true
 * @option false
 * @default
 *
 * @command End
 * @text จบโคลสอัป (กล้องกลับที่เดิม)
 * @arg time
 * @text เวลาเคลื่อนกล้องกลับ (วินาที)
 * @default 0.8
 * @arg wait
 * @text รอกล้องกลับเสร็จ
 * @type boolean
 * @default true
 * @arg cut
 * @text ตัดภาพกลับ (เฟดดำ → กล้องกลับทันที → เฟดเข้า)
 * @type boolean
 * @default true
 *
 * @param CutFrames
 * @text เฟรมเฟดตอนตัดภาพ (v1.1)
 * @type number
 * @default 12
 *
 * @param HideFront
 * @text ซ่อนตัวละครที่บังกล้อง (v1.2)
 * @desc ระหว่างโคลสอัป ตัวละครที่อยู่ระหว่างกล้องกับเป้าหมายจะหายชั่วคราว (ค่าเริ่มต้นของทุกคำสั่ง Start)
 * @type boolean
 * @default true
 *
 * @param HideGap
 * @text ระยะที่นับว่าบังกล้อง (ช่อง) (v1.2)
 * @desc ซ่อนตัวที่อยู่ใกล้กล้องกว่าเป้าหมายเกินค่านี้ (ค่ามาก = ซ่อนน้อยตัวลง)
 * @type number
 * @decimals 2
 * @default 0.35
 *
 * @param HideFrames
 * @text เฟรมที่ใช้จางตัวที่บังกล้อง (v1.2)
 * @type number
 * @default 10
 *
 * @help
 * ใช้คู่กัน: Start → ข้อความ/ME ตามต้องการ → End
 * ระหว่างโคลสอัป: กล้อง 3D เคลื่อนเข้าหาเป้าหมาย, ปิด Tilt Shift ให้ภาพชัด,
 * ซ่อนป้ายชื่อแมพ, บัสท์สไลด์เข้าข้างจอ หายใจเบา ๆ และกระพริบตาเองเป็นระยะ
 * talk = true: ปากขยับตอนกล่องข้อความกำลังพิมพ์ (แถวล่างของภาพ)
 * End คืนมุมกล้อง/ระยะ/เป้าหมายเดิมทุกค่า (ใช้ร่วมกับ <Talk Zoom> ของ LR_TalkZoom ได้)
 * แมพ 2D (ไม่มี MZ3D): แสดงแค่บัสท์ ไม่ขยับกล้อง
 *
 * v1.2 ซ่อนตัวที่บังกล้อง (เฉพาะแมพ 3D): ระหว่างโคลสอัป ตัวละครที่ยืนอยู่ระหว่างกล้องกับเป้าหมาย
 *   (Event ที่มีภาพตัวละครและอยู่ชั้นเดียวกับผู้เล่น, ผู้ติดตาม, ผู้เล่น) จะหายชั่วคราว แล้วกลับมาเองตอน End
 *   ตัวที่อยู่ใกล้กล้องจะดูใหญ่กว่าเป้าหมายตามมุมมองภาพ จึงซ่อนไว้ให้เห็นเป้าหมายชัด
 *   - ไม่ซ่อน: ของ/ประตู (ไฟล์ขึ้นต้นด้วย !), Event ไม่มีภาพ, Event ที่ใส่โน้ต <Closeup Keep>
 *   - ปิดเฉพาะคำสั่ง: arg hideFront = false ; ปิดทั้งเกม: พารามิเตอร์ HideFront = false
 *   - ค่าความทึบที่ซ่อนไม่ถูกเซฟลงเกม (คืนค่าเองเมื่อจบโคลสอัป/ย้ายแมพ)
 */
var LR_Closeup = LR_Closeup || {};
(() => {
    "use strict";
    const NAME = "LR_Closeup";
    const P = PluginManager.parameters(NAME);
    const BMIN = Math.max(20, Number(P.BlinkMin || 110));
    const BMAX = Math.max(BMIN, Number(P.BlinkMax || 260));
    const SLIDE = Math.max(1, Number(P.SlideFrames || 24));
    const BOTTOM = Number(P.BustBottom === undefined || P.BustBottom === "" ? 96 : P.BustBottom);
    const BLINK_SEQ = [1, 2, 2, 1];          // ตาปรือ → หลับ → หลับ → ปรือ (เฟรมละ 3)
    const BLINK_STEP = 3, TALK_STEP = 7;

    const is3D = () => !!(window.mz3d && mz3d.blendCameraDist && typeof mz3d.is3D === "function" && mz3d.is3D());
    const filmic = () => ($gameScreen && $gameScreen._lnFilmicFilter && $gameScreen._lnFilmicFilter.params) || null;
    const bool = v => String(v) === "true";
    const charOf = (t, interp) => {
        const s = String(t || "player").trim().toLowerCase();
        if (s === "player" || s === "") return $gamePlayer;
        if (s === "this") return interp && $gameMap.event(interp.eventId()) || $gamePlayer;
        return $gameMap.event(Number(s)) || $gamePlayer;
    };
    const targetKey = ch => ch === $gamePlayer ? "player" : (ch && ch.eventId ? ch.eventId() : "player");
    const st = () => $gameTemp && $gameTemp._lrCloseup;
    // ---------- v1.2 ซ่อนตัวละครที่บังกล้อง ----------
    const pv = (k, d) => (P[k] === undefined || P[k] === "") ? d : P[k];
    const HIDE_DEF = String(pv("HideFront", "true")) === "true";
    const HIDE_GAP = Math.max(0, Number(pv("HideGap", 0.35)) || 0);
    const HIDE_FRAMES = Math.max(1, Number(pv("HideFrames", 10)) || 10);
    const FADE = new Map();                 // Game_Character → { f: 0..1 } (ไม่ถูกเซฟ)
    const _opacity = Game_CharacterBase.prototype.opacity;
    const _isTransparent = Game_CharacterBase.prototype.isTransparent;
    Game_CharacterBase.prototype.opacity = function() {
        const o = _opacity.call(this);
        if (!FADE.size) return o;
        const e = FADE.get(this);
        return e ? Math.round(o * e.f) : o;
    };
    Game_CharacterBase.prototype.isTransparent = function() {
        if (FADE.size) { const e = FADE.get(this); if (e && e.f <= 0.001) return true; }
        return _isTransparent.call(this);
    };
    const markDirty = ch => { const sp = ch && ch.mv3d_sprite; if (sp) sp.needsMaterialUpdate = true; };
    const setFade = (ch, f) => {
        let e = FADE.get(ch);
        if (!e) { if (f >= 1) return; e = { f: 1 }; FADE.set(ch, e); }
        if (e.f !== f) { e.f = f; markDirty(ch); }
        if (f >= 1) FADE.delete(ch);
    };
    const showAll = () => { for (const ch of Array.from(FADE.keys())) setFade(ch, 1); FADE.clear(); };
    const targetOf = s => (s.tkey === undefined || s.tkey === "player") ? $gamePlayer : ($gameMap.event(s.tkey) || $gamePlayer);
    const hideable = (ch, target) => {
        if (!ch || ch === target || ch._erased) return false;
        const name = ch.characterName ? ch.characterName() : "";
        if (!name || ImageManager.isObjectCharacter(name)) return false;     // ไม่มีภาพ / ของ-ประตู (!...)
        if (ch._priorityType !== 1) return false;                             // เฉพาะชั้นเดียวกับตัวละคร
        if (_isTransparent.call(ch)) return false;
        const ev = typeof ch.event === "function" ? ch.event() : null;
        if (ev && /<closeup\s*keep>/i.test(ev.note || "")) return false;
        return true;
    };
    // ตำแหน่งกล้องบนระนาบแมพ (ตามสูตร MZ3D: yaw 0 = กล้องอยู่ทิศใต้ของเป้าหมาย, pitch 90 = ระดับสายตา)
    const camXY = (tx, ty, yaw, pitch, dist) => {
        const a = yaw * Math.PI / 180, b = (90 - pitch) * Math.PI / 180;
        const hd = Math.max(0.05, dist * Math.cos(b));
        return { x: tx + hd * Math.sin(a), y: ty + hd * Math.cos(a) };
    };
    const fovK = () => {
        let fov = 70 * Math.PI / 180;
        if (window.mz3d && mz3d.camera && mz3d.camera.fov > 0) fov = mz3d.camera.fov;
        return Math.tan(fov / 2) * (Graphics.width / Math.max(1, Graphics.height));
    };
    const occluders = (target, cam) => {
        const out = new Set();
        const tx = target._realX, ty = target._realY;
        const ux = tx - cam.x, uy = ty - cam.y, D = Math.hypot(ux, uy);
        if (!(D > 0.05)) return out;
        const nx = ux / D, ny = uy / D, K = fovK();
        const test = ch => {
            if (!hideable(ch, target)) return;
            const vx = ch._realX - cam.x, vy = ch._realY - cam.y;
            const depth = vx * nx + vy * ny, lat = Math.abs(vx * ny - vy * nx);
            const gap = FADE.has(ch) ? HIDE_GAP - 0.15 : HIDE_GAP;            // กันกระพริบตรงขอบ
            if (depth > -0.6 && depth < D - gap && lat <= Math.max(depth, 0) * K + 0.9) out.add(ch);
        };
        $gameMap.events().forEach(test);
        if (target !== $gamePlayer) test($gamePlayer);
        $gamePlayer.followers().visibleFollowers().forEach(test);
        return out;
    };
    // ตัดภาพ (กล้องไปทันที): ซ่อนทันทีตอนจอดำ
    const snapHide = (s, a) => {
        if (!s.hide || !is3D()) return;
        const t = targetOf(s);
        const cam = camXY(t._realX, t._realY, Number(a.yaw || 0), Number(a.pitch || 78), Number(a.dist || 2.2));
        for (const ch of occluders(t, cam)) setFade(ch, 0);
    };
    let hideErr = false;
    LR_Closeup._updateHide = () => {
        if (hideErr) return;
        try {
            const s = st();
            let occ = null;
            if (s && s.on && s.hide && is3D()) {
                const t = targetOf(s);
                let dist = mz3d.blendCameraDist.currentValue();
                const cd = mz3d.camera && mz3d.camera.dist;
                if (typeof cd === "number" && cd > 0 && cd < dist) dist = cd;   // กล้องชนกำแพงแล้วเลื่อนเข้า
                const cam = camXY(t._realX, t._realY, mz3d.blendCameraYaw.currentValue(), mz3d.blendCameraPitch.currentValue(), dist);
                occ = occluders(t, cam);
                for (const ch of occ) if (!FADE.has(ch)) FADE.set(ch, { f: 1 });
            }
            if (!FADE.size) return;
            const step = 1 / HIDE_FRAMES;
            for (const [ch, e] of Array.from(FADE)) {
                const hide = !!(occ && occ.has(ch));
                setFade(ch, hide ? Math.max(0, e.f - step) : Math.min(1, e.f + step));
            }
        } catch (err) {
            hideErr = true; showAll();
            console.error("LR_Closeup: ปิดระบบซ่อนตัวที่บังกล้อง เพราะ", err);
        }
    };
    LR_Closeup._hidden = () => Array.from(FADE.keys());

    // ---------- กล้อง ----------
    const camStart = (a, interp) => {
        if (!is3D()) return 0;
        const s = st();
        if (!s.saved) {
            const cur = mz3d.getCameraTarget();
            s.saved = {
                yaw: mz3d.blendCameraYaw.targetValue(), pitch: mz3d.blendCameraPitch.targetValue(),
                dist: mz3d.blendCameraDist.targetValue(), height: mz3d.blendCameraHeight.targetValue(),
                target: targetKey(cur)
            };
        }
        const time = Math.max(0, Number(a.time || 0));
        const ch = charOf(a.target, interp);
        mz3d.setCameraTarget(ch, time);
        mz3d.blendCameraYaw.setValue(Number(a.yaw || 0), time);
        mz3d.blendCameraPitch.setValue(Number(a.pitch || 78), time);
        mz3d.blendCameraDist.setValue(Number(a.dist || 2.2), time);
        mz3d.blendCameraHeight.setValue(Number(a.height || 1), time);
        return Math.round(time * 60);
    };
    const camEnd = time => {
        const s = st();
        if (!is3D() || !s || !s.saved) return 0;
        const v = s.saved; s.saved = null;
        const ch = v.target === "player" ? $gamePlayer : ($gameMap.event(v.target) || $gamePlayer);
        mz3d.setCameraTarget(ch, time);
        mz3d.blendCameraYaw.setValue(v.yaw, time);
        mz3d.blendCameraPitch.setValue(v.pitch, time);
        mz3d.blendCameraDist.setValue(v.dist, time);
        mz3d.blendCameraHeight.setValue(v.height, time);
        return Math.round(time * 60);
    };

    // ---------- คำสั่ง ----------
    const CUT = Math.max(1, Number(P.CutFrames || 12));
    const wantCut = (a, def) => (a.cut === undefined || a.cut === "") ? def : bool(a.cut);
    // ตัดภาพ: เฟดดำ CUT เฟรม → ทำ apply() (กล้องไปทันที) → เฟดเข้า CUT เฟรม
    const runCut = (interp, apply) => {
        if (!is3D() || $gameScreen.brightness() < 10) { apply(); return; }
        $gameScreen.startFadeOut(CUT);
        LR_Closeup._pending = { t: CUT, apply };
        interp.wait(CUT * 2 + 2);
    };
    const _gsUpdate = Game_Screen.prototype.update;
    Game_Screen.prototype.update = function() {
        _gsUpdate.call(this);
        const p = LR_Closeup._pending;
        if (p && --p.t <= 0) { LR_Closeup._pending = null; p.apply(); this.startFadeIn(CUT); }
    };
    const doStart = (a, interp, time) => {
        const s = $gameTemp._lrCloseup || ($gameTemp._lrCloseup = {});
        s.on = true;
        s.bust = String(a.bust || "");
        s.side = a.side === "left" ? "left" : "right";
        s.scale = Math.max(10, Number(a.scale || 100)) / 100;
        s.talk = bool(a.talk);
        s.serial = (s.serial || 0) + 1;
        s.tkey = targetKey(charOf(a.target, interp));
        s.hide = (a.hideFront === undefined || a.hideFront === "") ? HIDE_DEF : bool(a.hideFront);
        const f = filmic();
        if (f && (s.tilt === undefined || s.tilt === null)) { s.tilt = f.tiltScale; f.tiltScale = 0; }
        const w = camStart(Object.assign({}, a, { time: String(time) }), interp);
        if (!(time > 0)) { try { snapHide(s, a); } catch (err) { console.error("LR_Closeup snapHide", err); } }
        return w;
    };
    const doEnd = time => {
        const s = st();
        if (!s || !s.on) return 0;
        s.on = false;
        s.serial = (s.serial || 0) + 1;
        const f = filmic();
        if (f && s.tilt !== undefined && s.tilt !== null && Math.abs(f.tiltScale) < 0.001) f.tiltScale = s.tilt;
        s.tilt = null;
        if (!(time > 0)) showAll();           // กล้องกลับทันที (ตัดภาพ/เวลา 0) = คืนตัวที่ซ่อนทันที
        return camEnd(time);
    };
    PluginManager.registerCommand(NAME, "Start", function(a) {
        if (wantCut(a, true) && is3D()) { const it = this; runCut(this, () => doStart(a, it, 0)); return; }
        const w = doStart(a, this, Math.max(0, Number(a.time || 0)));
        if (bool(a.wait) && w > 0) this.wait(w);
    });
    PluginManager.registerCommand(NAME, "End", function(a) {
        const s = st();
        if (!s || !s.on) return;
        const t = Math.max(0, Number(a.time || 0));
        if (wantCut(a, t > 0) && is3D()) { runCut(this, () => doEnd(0)); return; }
        const w = doEnd(t);
        if (bool(a.wait)) this.wait(Math.max(w, SLIDE));
    });
    LR_Closeup.isActive = () => !!(st() && st().on);

    // ---------- บัสท์ ----------
    class Sprite_LRBust extends Sprite {
        constructor() {
            super();
            this.anchor.set(0.5, 1);
            this._serial = -1; this._name = ""; this._t = 0; this._show = 0;
            this._blinkWait = BMIN; this._blinkT = -1; this._talkT = 0;
            this.opacity = 0;
        }
        update() {
            super.update();
            const s = st();
            if (s && s.serial !== this._serial) {
                this._serial = s.serial;
                if (s.on && s.bust && s.bust !== this._name) {
                    this._name = s.bust;
                    this.bitmap = ImageManager.loadPicture(s.bust);
                    this._show = 0;
                }
                this._side = s.side; this._scale = s.scale; this._talk = s.talk;
            }
            const want = s && s.on && this._name ? 1 : 0;
            this._show += (want ? 1 : -1) / SLIDE;
            this._show = this._show.clamp(0, 1);
            if (this._show <= 0 && !want) { this.visible = false; if (this._name && !(s && s.on)) this._name = ""; return; }
            if (!this.bitmap || !this.bitmap.isReady()) { this.visible = false; return; }
            this.visible = true;
            this.updateFrame();
            this.updatePos();
        }
        updateFrame() {
            const fw = Math.floor(this.bitmap.width / 3), fh = Math.floor(this.bitmap.height / 2);
            let row = 0, col = 0;
            const talking = this._talk && this.isPrinting();
            if (talking) {
                row = 1; col = Math.floor(this._talkT++ / TALK_STEP) % 2;
            } else {
                this._talkT = 0;
                if (this._blinkT >= 0) {
                    const i = Math.floor(this._blinkT++ / BLINK_STEP);
                    if (i < BLINK_SEQ.length) col = BLINK_SEQ[i]; else { this._blinkT = -1; this._blinkWait = BMIN + Math.randomInt(BMAX - BMIN + 1); }
                } else if (--this._blinkWait <= 0) this._blinkT = 0;
            }
            this.setFrame(col * fw, row * fh, fw, fh);
        }
        isPrinting() {
            const sc = SceneManager._scene, w = sc && sc._messageWindow;
            return !!(w && w.isOpen() && w._textState && !w.pause && $gameMessage.isBusy());
        }
        updatePos() {
            const e = 1 - Math.pow(1 - this._show, 3);       // easeOutCubic
            const fw = this._frame.width * this._scale;
            const left = this._side === "left";
            const homeX = left ? fw * 0.5 + 24 : Graphics.boxWidth - fw * 0.5 - 24;
            const off = (left ? -1 : 1) * 90 * (1 - e);
            this._t++;
            const breathe = 1 + Math.sin(this._t / 38) * 0.006;
            this.x = Math.round(homeX + off);
            this.y = Graphics.boxHeight - BOTTOM;
            this.scale.set(this._scale, this._scale * breathe);
            this.opacity = Math.round(255 * e);
        }
    }
    LR_Closeup.Sprite = Sprite_LRBust;

    const _createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _createDisplayObjects.call(this);
        this._lrBust = new Sprite_LRBust();
        const idx = this._windowLayer ? this.children.indexOf(this._windowLayer) : -1;
        if (idx >= 0) this.addChildAt(this._lrBust, idx); else this.addChild(this._lrBust);
    };
    // ซ่อนป้ายชื่อแมพระหว่างโคลสอัป (ปุ่มเมนูซ่อนเองระหว่าง Event)
    const _update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _update.call(this);
        if (LR_Closeup.isActive() && this._mapNameWindow && this._mapNameWindow.isOpen()) this._mapNameWindow.close();
        LR_Closeup._updateHide();
    };
    // ออกจากแมพกลางโคลสอัป: ล้างสถานะ (กล้องแมพใหม่ตั้งค่าเอง)
    const _performTransfer = Game_Player.prototype.performTransfer;
    Game_Player.prototype.performTransfer = function() {
        if (this.isTransferring()) showAll();
        if (this.isTransferring() && $gameTemp._lrCloseup) {
            const s = $gameTemp._lrCloseup, f = filmic();
            if (f && s.tilt !== undefined && s.tilt !== null) f.tiltScale = s.tilt;
            $gameTemp._lrCloseup = null;
        }
        _performTransfer.call(this);
    };
})();
