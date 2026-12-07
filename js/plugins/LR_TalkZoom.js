/*:
 * @target MZ
 * @plugindesc v1.5 ซูมกล้องเข้าเวลาคุย / ตลอดคัทซีน / ตอนออกจากแมพ (ใช้ VisuMZ_4_MapCameraZoom ; แมพ MZ3D ใช้กล้อง 3D)
 * @author LR
 * @base VisuMZ_4_MapCameraZoom
 * @orderAfter VisuMZ_4_MapCameraZoom
 * @orderAfter LR_Cinematic
 *
 * @param TalkZoom
 * @text ซูมตอนคุย (เท่า)
 * @desc 1.15 = 115%  (ถ้าแมพซูมอยู่แล้วมากกว่านี้ จะไม่ซูมเพิ่ม)
 * @default 1.15
 *
 * @param TalkDuration
 * @text เวลาซูมเข้าตอนคุย (เฟรม)
 * @type number
 * @default 60
 *
 * @param ReleaseDuration
 * @text เวลาซูมกลับ (เฟรม)
 * @type number
 * @default 75
 *
 * @param ReleaseDelay
 * @text รอก่อนซูมกลับ (เฟรม)
 * @desc หลัง Event จบ + ข้อความปิดแล้ว รอเท่านี้ก่อนซูมกลับ
 * @type number
 * @default 20
 *
 * @param CineZoom
 * @text ซูมตอนคัทซีน (เท่า)
 * @desc ระหว่าง LR_Cinematic คัทซีน ซูมครั้งเดียวตั้งแต่ต้นจนจบ  0 = ใช้ค่า TalkZoom
 * @default 1.12
 *
 * @param CineDuration
 * @text เวลาซูมเข้าตอนเริ่มคัทซีน (เฟรม)
 * @type number
 * @default 180
 *
 * @param ExitZoom
 * @text ซูมตอนออกจากแมพ (เท่า)
 * @desc ซูมเข้าระหว่างจอเฟดตอนย้ายแมพ  0 = ไม่ซูม
 * @default 1.08
 *
 * @param Easing
 * @text Easing
 * @default InOutSine
 *
 * @param TagInDuration
 * @text NPC ที่มี <Talk Zoom>: เวลาซูมเข้า (เฟรม)
 * @desc 1 = ตัดภาพทันที ไม่เห็นตอนซูม (แนะนำ)
 * @type number
 * @min 1
 * @default 1
 *
 * @param TagOutDuration
 * @text NPC ที่มี <Talk Zoom>: เวลาซูมกลับ (เฟรม)
 * @desc 1 = ตัดภาพทันที
 * @type number
 * @min 1
 * @default 1
 *
 * @param TagFade
 * @text NPC ที่มี <Talk Zoom>: เฟดดำตอนซูมเข้า/ออก (เฟรม)
 * @desc จอค่อยๆ มืด → ซูม+เลื่อนกล้องตอนมืด → ค่อยๆ สว่าง (0 = ตัดภาพเฉยๆ) ; ถ้าหน้า Event เริ่มด้วย Fadeout Screen อยู่แล้ว จะซูมตอนจอมืดของ Event เอง
 * @type number
 * @min 0
 * @default 15
 *
 * @param TagDelay
 * @text NPC ที่มี <Talk Zoom>: รอก่อนจอมืด (เฟรม)
 * @desc หลังกดคุย รอเท่านี้ก่อนเริ่มเฟดดำ (NPC หันมาหาเรา) ใช้กับหน้า Event ที่มี Fadeout Screen เองด้วย
 * @type number
 * @min 0
 * @default 45
 *
 * @param TagHold
 * @text NPC ที่มี <Talk Zoom>: ค้างจอมืดตอนซูม (เฟรม)
 * @desc รอให้ซูม/กล้องนิ่งก่อนเฟดสว่าง
 * @type number
 * @min 1
 * @default 10
 *
 * @param TagTiltScale
 * @text NPC ที่มี <Talk Zoom>: ความเบลอ Tilt Shift ของ LN_FilmicFilter ระหว่างคุย
 * @desc 0 = ภาพชัดทั้งจอระหว่างคุย (จบแล้วคืนค่าเดิม)  -1 = ไม่แตะ
 * @default 0
 *
 * @param DisableSwitch
 * @text สวิตช์ปิดการซูม
 * @desc เปิดสวิตช์นี้ = ไม่ซูมทั้งตอนคุยและออกแมพ (0 = ไม่ใช้)
 * @type switch
 * @default 0
 *
 * @help
 * v1.1
 * - คุยกับ NPC: ซูมเข้าครั้งเดียวตอนข้อความแรกขึ้น แล้วค้างไว้จน Event นั้นจบ
 *   (ไม่ซูมเข้า-ออกทุกกล่องข้อความอีก)
 * - คัทซีน (LR_Cinematic <Cutscene>): ค่อย ๆ ซูมเข้าตั้งแต่เริ่ม ค้างตลอด
 *   จบคัทซีนแล้วค่อย ๆ ซูมกลับ
 * - ย้ายแมพแบบมีเฟด: ซูมเข้าเบา ๆ (ค่อย ๆ เร่ง) พร้อมจอมืด
 * - Gab / ข้อความลอย ไม่ซูม
 * - ปิดเฉพาะแมพ: Note แผนที่  <No Talk Zoom>
 * - ถ้าใน Event สั่ง Zoom Change เอง ปลั๊กอินจะไม่ซูมกลับทับค่านั้น
 *
 * v1.2 ซูมเฉพาะ NPC — ใส่ Comment ในหน้า Event นั้น:
 *   <Talk Zoom: 1.7>          ซูม 170% และเลื่อนกล้องไปที่ NPC ตัวนี้ตลอดการคุย
 *   <Talk Focus: player>      (เสริม) กล้องอยู่ที่ผู้เล่นแทน
 *   <Talk Focus: 9>           (เสริม) กล้องไปที่ Event ID 9
 *   เริ่มซูมทันทีที่ Event เริ่ม (ระหว่างจอเฟดก็ได้) จบ Event แล้วซูมกลับ + กล้องกลับมาที่ผู้เล่น
 *   สถานะซูมเก็บใน $gameTemp → เข้าเมนู/ฉากได้สมาชิก/ต่อสู้ กลางคุยแล้วกลับมายังซูมกลับถูก
 *
 * v1.3 (NPC ที่มี <Talk Zoom>)
 *   - ซูมเข้า/ออกแบบตัดภาพทันที (TagInDuration / TagOutDuration = 1) ไม่เห็นช่วงซูมที่กระตุก
 *   - ภาพชัด: ระหว่างคุยปิด Tilt Shift ของ LN_FilmicFilter (tiltScale → TagTiltScale)
 *     เพราะตอนซูม 170% ตัวละครที่อยู่ห่างจากแนวโฟกัสแค่ 1 ช่องจะโดนเบลอหนัก ; จบแล้วคืนค่าเดิม
 * v1.4 (NPC ที่มี <Talk Zoom>) เฟดดำแทนการซูมให้เห็น: จอมืด (TagFade) → ซูมตอนมืด → สว่าง
 *   ข้อความแรกรอจนซูมเสร็จ ; จบคุยก็เฟดดำ → ซูมกลับ → สว่าง (ระหว่างนั้นผู้เล่นเดินไม่ได้)
 *   หน้า Event ที่เริ่มด้วย Fadeout Screen อยู่แล้ว (เช่น Map002 EV009 หน้า 1) ใช้จอมืดของ Event นั้นซูมเลย
 *   ลำดับ: กดคุย → รอ TagDelay (45) → จอมืด TagFade (15) → ซูม+ค้างมืด TagHold (10) → สว่าง TagFade → ข้อความ
 * v1.5 แมพ MZ3D (Note มี <mz3d>enable(true)...): ไม่ขยายภาพ 2D แต่เลื่อนกล้อง 3D เข้าใกล้แทน
 *   ระยะกล้อง = ระยะ camera(...|dist) ของแมพ ÷ ค่าซูม  เช่น dist 6 กับ <Talk Zoom: 2.0> → กล้องห่าง 3
 *   Talk Focus ใช้กล้อง 3D ตาม NPC/ผู้เล่น ; ภาพชัด (ปิด tilt shift) ทำเหมือนแมพ 2D
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TalkZoom");
    const TALK = Number(P.TalkZoom || 1.15);
    const TDUR = Math.max(1, Number(P.TalkDuration || 60));
    const RDUR = Math.max(1, Number(P.ReleaseDuration || 75));
    const DELAY = Math.max(0, Number(P.ReleaseDelay || 20));
    const CINE = Number(P.CineZoom || 0) || TALK;
    const CDUR = Math.max(1, Number(P.CineDuration || 180));
    const EXIT = Number(P.ExitZoom === undefined ? 1.08 : P.ExitZoom);
    const EASE = String(P.Easing || "InOutSine");
    const SW = Number(P.DisableSwitch || 0);
    const TAG_IN = Math.max(1, Number(P.TagInDuration || 1));
    const TAG_OUT = Math.max(1, Number(P.TagOutDuration || 1));
    const TAG_FADE = Math.max(0, Number(P.TagFade === undefined || P.TagFade === "" ? 15 : P.TagFade));
    const SETTLE = Math.max(1, Number(P.TagHold || 10));   // ค้างจอมืดให้ซูม/กล้องนิ่งก่อนเฟดสว่าง
    const DELAY_IN = Math.max(0, Number(P.TagDelay === undefined || P.TagDelay === "" ? 45 : P.TagDelay));
    const TAG_TILT = P.TagTiltScale === undefined || P.TagTiltScale === "" ? 0 : Number(P.TagTiltScale);
    // LN_FilmicFilter tilt shift
    const filmic = () => ($gameScreen && $gameScreen._lnFilmicFilter && $gameScreen._lnFilmicFilter.params) || null;
    const sharpOn = st => {
        const f = filmic();
        if (!f || !(TAG_TILT >= 0) || st.tilt !== undefined && st.tilt !== null) return;
        st.tilt = f.tiltScale; f.tiltScale = TAG_TILT;
    };
    const sharpOff = st => {
        const f = filmic();
        if (f && st.tilt !== undefined && st.tilt !== null && Math.abs(f.tiltScale - TAG_TILT) < 0.001) f.tiltScale = st.tilt;
        st.tilt = null;
    };
    const PLUGIN = "VisuMZ_4_MapCameraZoom";
    if (!PluginManager._scripts.includes(PLUGIN)) return;

    const disabled = () => (SW > 0 && $gameSwitches.value(SW)) || ($dataMap && $dataMap.meta && $dataMap.meta["No Talk Zoom"]);
    const zoomTo = (scale, dur, ease = EASE) => {
        PluginManager.callCommand($gameMap._interpreter, PLUGIN, "ZoomChange", {
            "TargetScale:num": String(scale), "Duration:num": String(dur), "EasingType:str": ease
        });
    };
    // v1.5 MZ3D: ซูม = ระยะกล้องของแมพ ÷ ระยะกล้องตอนนี้
    const is3D = () => !!(window.mz3d && mz3d.blendCameraDist && typeof mz3d.is3D === "function" && mz3d.is3D());
    const dist0 = () => {
        const c = mz3d.mapConfigurations || {};
        return Number(c.cameraDist) > 0 ? Number(c.cameraDist) : (Number(mz3d.blendCameraDist.defaultValue()) || 10);
    };
    const distNow = () => Number(mz3d.blendCameraDist.targetValue()) || dist0();
    const zoom2D = zoomTo;
    const zoomAny = (scale, dur, ease = EASE) => {
        if (!is3D()) return zoom2D(scale, dur, ease);
        mz3d.blendCameraDist.setValue(dist0() / Math.max(0.05, scale), dur <= 1 ? 0 : dur / 60);
    };
    const cur = () => is3D() ? dist0() / distNow() : $gameScreen.zoomScale();
    const cineOn = () => !!(window.LR_Cinematic && LR_Cinematic.isActive && LR_Cinematic.isActive());
    const skipping = () => !!(window.LR_Cinematic && LR_Cinematic.isSkipping && LR_Cinematic.isSkipping());
    const cmd = (name, args) => PluginManager.callCommand($gameMap._interpreter, PLUGIN, name, args);
    const focusEvent = (id, dur) => {
        if (is3D()) { const ev = $gameMap.event(id); if (ev) mz3d.setCameraTarget(ev, dur <= 1 ? 0 : dur / 60); return; }
        cmd("CameraFocusTargetEvent", { "EventID:eval": String(id), "Duration:num": String(dur), "EasingType:str": EASE });
    };
    const focusPlayer = dur => {
        if (is3D()) { mz3d.setCameraTarget($gamePlayer, dur <= 1 ? 0 : dur / 60); return; }
        cmd("CameraFocusPlayer", { "Duration:num": String(dur), "EasingType:str": EASE });
    };

    // v1.2 อ่าน <Talk Zoom: x> / <Talk Focus: ...> จากหน้า Event ที่กำลังทำงาน (cache ต่อ list)
    const TAGS = new WeakMap();
    const tagsOf = list => {
        if (!Array.isArray(list)) return null;
        if (TAGS.has(list)) return TAGS.get(list);
        let t = null;
        for (const c of list) {
            if (!c || (c.code !== 108 && c.code !== 408)) continue;
            const s = String(c.parameters[0] || "");
            let m = s.match(/<Talk Zoom:\s*([\d.]+)\s*>/i);
            if (m) { t = t || { focus: "this" }; t.zoom = Number(m[1]) || 0; }
            m = s.match(/<Talk Focus:\s*([^>]+?)\s*>/i);
            if (m) { t = t || { focus: "this" }; t.focus = m[1].toLowerCase(); }
        }
        if (t && !(t.zoom > 0)) t = null;
        TAGS.set(list, t);
        return t;
    };
    // หน้า Event เริ่มด้วย Fadeout Screen (221) ก่อนคำสั่งอื่น (ข้าม Comment)
    const startsWithFade = list => {
        if (!Array.isArray(list)) return false;
        for (const c of list) {
            if (!c || c.code === 108 || c.code === 408) continue;
            return c.code === 221;
        }
        return false;
    };
    // v1.4 ให้ข้อความแรกรอจนจอมืด + ซูมเสร็จ
    const _setupI = Game_Interpreter.prototype.setup;
    Game_Interpreter.prototype.setup = function(list, eventId) {
        _setupI.call(this, list, eventId);
        if (TAG_FADE > 0 && $gameMap && this === $gameMap._interpreter && eventId > 0 && !disabled() && !$gameParty.inBattle()) {
            const t = tagsOf(list);
            if (t) this._waitCount = DELAY_IN + (startsWithFade(list) ? 0 : TAG_FADE + SETTLE + 1);
        }
    };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        const st = $gameTemp && $gameTemp._lrTalkZoom;
        if (st && (st.phase || (st.on && st.tag))) return false;   // ระหว่างซูม NPC จนซูมกลับเสร็จ
        return _canMove.call(this);
    };
    const runningTag = () => {
        const it = $gameMap && $gameMap._interpreter;
        if (!it || !it.isRunning() || !(it.eventId() > 0)) return null;
        const t = tagsOf(it._list);
        return t ? { zoom: t.zoom, focus: t.focus, eventId: it.eventId() } : null;
    };
    const focusIdOf = tag => {
        if (!tag || tag.focus === "player") return 0;
        if (tag.focus === "this") return tag.eventId;
        const n = Number(tag.focus);
        return n > 0 && $gameMap.event(n) ? n : tag.eventId;
    };

    const _update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _update.call(this);
        if (!$gameScreen || $gameParty.inBattle() || this._lrExitZoom) return;
        // v1.2 เก็บใน $gameTemp (ไม่หายเมื่อฉากแมพถูกสร้างใหม่กลางคุย)
        const st = $gameTemp._lrTalkZoom || ($gameTemp._lrTalkZoom = { on: false, base: 1, idle: 0, set: 0, focus: 0 });
        const cine = cineOn();
        const tag = !cine && !disabled() ? runningTag() : null;
        const want = cine ? CINE : tag ? tag.zoom : TALK;
        const engaged = cine || !!tag || $gameMessage.isBusy();
        // ค้างไว้ระหว่าง Event ยังทำงาน (ไม่ซูมออกระหว่างกล่องข้อความ)
        const holding = cine || $gameMessage.isBusy() || $gameMap.isEventRunning();
        // ---- v1.4 NPC ที่มี <Talk Zoom>: ซูมระหว่างจอมืด ----
        if (st.phase) { this.lrTagPhase(st); return; }
        if (tag && !st.on && TAG_FADE > 0) {
            st.on = true; st.base = cur(); st.set = want; st.idle = 0; st.focus = 0; st.tag = true; st.tagInfo = tag; st.wait = 0;
            const it = $gameMap._interpreter;
            if (startsWithFade(it && it._list)) st.phase = "waitBlack";
            else if (DELAY_IN > 0) { st.phase = "delay"; st.wait = DELAY_IN; }
            else { st.phase = "fadeOut"; this.startFadeOut(TAG_FADE, false); }
            this.lrTagPhase(st);
            return;
        }
        if (engaged && !st.on && !disabled() && (cur() < want - 0.001 || tag)) {
            st.on = true; st.base = cur(); st.set = want; st.idle = 0; st.focus = 0; st.tag = !!tag;
            const din = tag ? TAG_IN : cine && !skipping() ? CDUR : TDUR;
            if (Math.abs(cur() - want) > 0.001) zoomAny(want, din);
            const fid = focusIdOf(tag);
            if (fid) { st.focus = fid; focusEvent(fid, din); }
            if (tag) sharpOn(st);
        } else if (st.on && cine && Math.abs(st.set - want) > 0.001 && Math.abs(cur() - st.set) < 0.01) {
            st.set = want; zoomAny(want, TDUR);
        }
        if (!st.on) return;
        if (holding) { st.idle = 0; return; }
        if (++st.idle > DELAY) {
            if (st.tag && TAG_FADE > 0) {
                // จบคุย: จอมืดอยู่แล้ว → ซูมกลับเลย ; ไม่มืด → เฟดดำก่อน
                if ($gameScreen.brightness() <= 0) { this.lrTagZoomOut(st); return; }
                st.phase = "relOut"; this.startFadeOut(TAG_FADE, false); return;
            }
            st.on = false;
            // ถ้า Event เปลี่ยนซูมเองระหว่างคุย ไม่ทับ
            const dout = st.tag ? TAG_OUT : RDUR;
            if (Math.abs(cur() - st.set) < 0.01) zoomAny(st.base, dout);
            if (st.focus) { st.focus = 0; focusPlayer(dout); }
            if (st.tag) { sharpOff(st); st.tag = false; }
        }
    };

    Scene_Map.prototype.lrTagZoomIn = function(st) {
        const t = st.tagInfo;
        if (Math.abs(cur() - st.set) > 0.001) zoomAny(st.set, 1);
        const fid = focusIdOf(t);
        if (fid) { st.focus = fid; focusEvent(fid, 1); }
        sharpOn(st);
    };
    Scene_Map.prototype.lrTagZoomOut = function(st) {
        if (Math.abs(cur() - st.set) < 0.01) zoomAny(st.base, 1);
        if (st.focus) { st.focus = 0; focusPlayer(1); }
        sharpOff(st);
        st.on = false; st.tag = false; st.tagInfo = null;
    };
    Scene_Map.prototype.lrTagPhase = function(st) {
        const fading = this._fadeDuration > 0;
        switch (st.phase) {
            case "waitBlack":   // หน้า Event เฟดดำเอง
                if ($gameScreen.brightness() <= 0 || ++st.wait > 120 + DELAY_IN) { this.lrTagZoomIn(st); st.phase = null; }
                break;
            case "delay":       // NPC หันมาหา รอก่อนจอมืด
                if (--st.wait <= 0) { st.phase = "fadeOut"; this.startFadeOut(TAG_FADE, false); }
                break;
            case "fadeOut":
                if (!fading) { this.lrTagZoomIn(st); st.phase = "settleIn"; st.wait = SETTLE; }
                break;
            case "settleIn":
                if (--st.wait <= 0) { this.startFadeIn(TAG_FADE, false); st.phase = null; }
                break;
            case "relOut":
                if (!fading) { this.lrTagZoomOut(st); st.phase = "settleOut"; st.wait = SETTLE; }
                break;
            case "settleOut":
                if (--st.wait <= 0) { this.startFadeIn(TAG_FADE, false); st.phase = null; }
                break;
            default: st.phase = null;
        }
    };
    // ฉากแมพสร้างใหม่ระหว่างเฟด (เข้าเมนู/ฉากอื่นกลางทาง) → ไม่ให้ค้างจอมืด
    const _startMap = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _startMap.call(this);
        if ($gameTemp && $gameTemp._lr3dExitDist) {
            const d = $gameTemp._lr3dExitDist; $gameTemp._lr3dExitDist = 0;
            if (is3D() && !(Number((mz3d.mapConfigurations || {}).cameraDist) > 0)) mz3d.blendCameraDist.setValue(d, 0);
        }
        const st = $gameTemp && $gameTemp._lrTalkZoom;
        if (st && st.phase) {
            if (st.phase === "delay" || st.phase === "fadeOut" || st.phase === "settleIn") this.lrTagZoomIn(st);
            else if (st.phase === "relOut" || st.phase === "settleOut") this.lrTagZoomOut(st);
            st.phase = null;
        }
    };

    // ออกจากแมพ: ซูมเข้าเบา ๆ ระหว่างเฟด (เริ่มช้า แล้วค่อยเร็ว ไม่กระชาก)
    const _fadeOut = Scene_Map.prototype.fadeOutForTransfer;
    Scene_Map.prototype.fadeOutForTransfer = function() {
        _fadeOut.call(this);
        const type = $gamePlayer.fadeType();
        if (EXIT > 0 && (type === 0 || type === 1) && !disabled() && !$gameParty.inBattle()) {
            this._lrExitZoom = true;
            if (is3D()) $gameTemp._lr3dExitDist = distNow();   // แมพถัดไปไม่มี camera dist → คืนค่าเดิม
            zoomAny(Math.max(cur(), EXIT), Math.max(1, this.fadeSpeed()), "InSine");
        }
    };
})();
