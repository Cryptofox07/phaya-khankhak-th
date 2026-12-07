//=============================================================================
// LR_TouchPad.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.2.1] ปุ่มบังคับบนจอสำหรับมือถือ — D-pad ซ้ายล่าง + ปุ่ม A/B ขวาล่าง + ปุ่มวิ่ง (โปร่งใส ปรับขนาดได้)
 * @author LightRukGame
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @param ShowMode
 * @text แสดงเมื่อไหร่
 * @type select
 * @option อัตโนมัติ (เฉพาะมือถือ/แท็บเล็ต)
 * @value auto
 * @option แสดงเสมอ (ทดสอบบนคอมได้)
 * @value always
 * @option ไม่แสดง
 * @value never
 * @default auto
 *
 * @param Opacity
 * @text ความทึบของปุ่ม (0–100)
 * @type number
 * @min 0
 * @max 100
 * @default 55
 *
 * @param Scale
 * @text ขนาดปุ่ม (%)
 * @type number
 * @min 50
 * @max 200
 * @default 100
 *
 * @param Margin
 * @text ระยะห่างจากขอบจอ (px ของเกม)
 * @type number
 * @min 0
 * @max 200
 * @default 18
 *
 * @param ShowDash
 * @text ปุ่มวิ่ง (ค้างไว้ = เดินเร็ว)
 * @type boolean
 * @default true
 *
 * @param ShowMenu
 * @text ปุ่มเมนู
 * @type boolean
 * @desc ปกติ MZ มีปุ่ม ☰ มุมขวาบนอยู่แล้ว เปิดถ้าต้องการปุ่มเมนูเพิ่มที่ฝั่งขวาล่าง
 * @default false
 *
 * @param HideOnTitle
 * @text ซ่อนบนหน้า Title
 * @type boolean
 * @desc หน้า Title ใช้แตะจอได้อยู่แล้ว ซ่อนให้ภาพสะอาด (ปุ่ม A ยังกดเริ่มเกมได้ถ้าไม่ซ่อน)
 * @default true
 *
 * @param DpadDiagonal
 * @text D-pad กดเฉียงได้ (8 ทิศ)
 * @type boolean
 * @desc ต้องมีปลั๊กอินเดินเฉียง (เช่น VisuMZ MovementEffects) ถึงจะเดินเฉียงจริง ถ้าปิด = 4 ทิศ
 * @default true
 *
 * @param ColorMain
 * @text สีปุ่ม
 * @default #ffffff
 *
 * @param ColorA
 * @text สีปุ่ม A
 * @default #ffcf5a
 *
 * @param ColorB
 * @text สีปุ่ม B
 * @default #ff7a7a
 *
 * @command Show
 * @text แสดงปุ่มบังคับ
 *
 * @command Hide
 * @text ซ่อนปุ่มบังคับ (เช่น ระหว่างคัตซีน/มินิเกม)
 *
 * @help
 * ============================================================================
 *  LR_TouchPad — ปุ่มบังคับบนจอ
 * ============================================================================
 * มือถือ: MZ ให้แตะจอเพื่อเดินได้อยู่แล้ว ปลั๊กอินนี้เพิ่มปุ่มแบบเกมคอนโซล
 *   ซ้ายล่าง  D-pad (ลากนิ้วได้ 4 หรือ 8 ทิศ)
 *   ขวาล่าง   A = ตกลง/คุย/เลือก (ปุ่ม OK)   B = ยกเลิก/เปิดเมนู (ปุ่ม Cancel)
 *            วิ่ง = ค้างไว้เท่ากับกด Shift   (เมนู = ปุ่ม Menu ถ้าเปิด)
 * ปุ่มทำงานผ่านระบบ Input ของ MZ โดยตรง จึงใช้ได้ทุกฉาก (แผนที่ ต่อสู้ เมนู ข้อความ)
 * และไม่รบกวนการแตะจอเดินปกติ (แตะที่ปุ่มจะไม่ถูกนับเป็นแตะแผนที่)
 *
 * แสดงอัตโนมัติเฉพาะมือถือ/แท็บเล็ต (ดูจาก User Agent) บนคอมไม่แสดง
 * ทดสอบบนคอม: ตั้ง "แสดงเมื่อไหร่" = แสดงเสมอ
 * ซ่อนเอง: Plugin Command "ซ่อนปุ่มบังคับ" / "แสดงปุ่มบังคับ" หรือ
 *   LR_TouchPad.hide() / LR_TouchPad.show() ใน Script
 * ซ่อนอัตโนมัติระหว่าง Play Movie
 *
 * หมายเหตุ Always Dash ใน Options: ถ้าเปิด Always Dash ปุ่มวิ่ง (Shift) จะกลายเป็น "เดิน"
 * ตามกติกาของ MZ
 *
 * v1.2.1 (2026-11-01) ปุ่มไม่อัปเดตในแมพ/ฉากต่อสู้ (TorigoyaMZ_SkillCutIn เก็บ Scene_Message.update เดิม) → อัปเดตผ่าน SceneManager.updateScene
 * v1.2.0 (2026-10-06) แตะเร็วมาก (กด-ปล่อยในเฟรมเดียว) ไม่หลุดอีก: ค้างปุ่มไว้จนเกมอ่านครบ 1 เฟรม
 * v1.1.0 (2026-10-05) ต่อสู้/เมนู: ปุ่มย้ายไปกลางขอบซ้าย-ขวา ไม่ทับหน้าต่างคำสั่งด้านล่าง (ปุ่มวิ่งซ่อน) ; D-pad แสดงทุกฉาก: แผนที่เต็มขนาด / เมนู-ต่อสู้-ตัวเลือก ย่อเล็ก (ใช้เลือกเมนู) /
 *        ซ่อนเฉพาะข้อความธรรมดาและคัตซีนที่กดอะไรไม่ได้
 * v1.0.0 (2026-10-05)
 */
(() => {
    "use strict";

    const PLUGIN = "LR_TouchPad";
    const P = PluginManager.parameters(PLUGIN);
    const MODE = ["auto", "always", "never"].includes(String(P.ShowMode)) ? String(P.ShowMode) : "auto";
    const OPACITY = Math.min(100, Math.max(0, Number(P.Opacity ?? 55))) / 100;
    const SCALE = Math.min(200, Math.max(50, Number(P.Scale ?? 100))) / 100;
    const MARGIN = Math.max(0, Number(P.Margin ?? 18));
    const SHOW_DASH = String(P.ShowDash ?? "true") === "true";
    const SHOW_MENU = String(P.ShowMenu ?? "false") === "true";
    const HIDE_TITLE = String(P.HideOnTitle ?? "true") === "true";
    const DIAG = String(P.DpadDiagonal ?? "true") === "true";
    const COL = String(P.ColorMain || "#ffffff");
    const COL_A = String(P.ColorA || "#ffcf5a");
    const COL_B = String(P.ColorB || "#ff7a7a");

    const isTouchDevice = () => Utils.isMobileDevice() || (navigator.maxTouchPoints > 0 && /Mobi|Tablet|Touch/i.test(navigator.userAgent));

    //-------------------------------------------------------------------------
    // DOM
    //-------------------------------------------------------------------------
    let root = null;
    let dpad = null;
    const buttons = {}; // name -> element
    let userHidden = false;
    let built = false;
    const held = {}; // Input key -> true while a touch holds it
    const dpadTouch = { id: null };
    const dirKeys = ["up", "down", "left", "right"];

    // แตะเร็วมาก (กด-ปล่อยภายในเฟรมเดียว เช่น เครื่องช้า/กำลังโหลด) MZ จะไม่เห็นปุ่ม →
    // ค้างสถานะ "กด" ไว้จน Input.update อ่านไปอย่างน้อย 1 รอบ แล้วค่อยปล่อย
    let inputTick = 0;
    const downTick = {}; // key -> inputTick ตอนกด
    const pendingUp = {}; // key -> true รอปล่อยหลัง Input.update ถัดไป
    const setKey = (key, on) => {
        if (on) {
            held[key] = true;
            delete pendingUp[key];
            downTick[key] = inputTick;
            Input._currentState[key] = true;
        } else {
            delete held[key];
            if (downTick[key] === inputTick) { pendingUp[key] = true; return; } // ยังไม่ถูกอ่าน → ปล่อยทีหลัง
            Input._currentState[key] = false;
        }
    };
    const _Input_update = Input.update;
    Input.update = function() {
        _Input_update.call(this);
        inputTick++;
        for (const k of Object.keys(pendingUp)) {
            delete pendingUp[k];
            if (!held[k]) this._currentState[k] = false;
        }
    };

    const stop = ev => {
        ev.preventDefault();
        ev.stopPropagation();
    };

    const svgArrow = (rot, color) =>
        `<svg viewBox="0 0 24 24" width="100%" height="100%" style="transform:rotate(${rot}deg)"><path d="M12 4 L20 14 H15 V20 H9 V14 H4 Z" fill="${color}"/></svg>`;

    const mkButton = (name, label, color, extraStyle) => {
        const el = document.createElement("div");
        el.className = "lr-tp-btn";
        el.dataset.key = name;
        el.style.cssText =
            "position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;" +
            "font-family:Kanit, 'Segoe UI', sans-serif;font-weight:bold;color:#222;user-select:none;-webkit-user-select:none;" +
            "touch-action:none;pointer-events:auto;box-shadow:0 0 0 3px rgba(0,0,0,0.35) inset, 0 2px 8px rgba(0,0,0,0.35);" +
            `background:${color};` + (extraStyle || "");
        el.textContent = label;
        return el;
    };

    const build = () => {
        if (built) return;
        built = true;
        root = document.createElement("div");
        root.id = "lrTouchPad";
        root.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:5;opacity:" + OPACITY + ";";

        // D-pad
        dpad = document.createElement("div");
        dpad.style.cssText =
            "position:absolute;border-radius:50%;background:rgba(0,0,0,0.28);box-shadow:0 0 0 3px rgba(255,255,255,0.35) inset;" +
            "touch-action:none;pointer-events:auto;";
        const arrows = [
            [0, "50%", "6%"],
            [90, "82%", "50%"],
            [180, "50%", "94%"],
            [270, "18%", "50%"]
        ];
        for (const [rot, x, y] of arrows) {
            const a = document.createElement("div");
            a.style.cssText = `position:absolute;left:${x};top:${y};width:26%;height:26%;transform:translate(-50%,-50%);pointer-events:none;`;
            a.innerHTML = svgArrow(rot, COL);
            dpad.appendChild(a);
        }
        const knob = document.createElement("div");
        knob.className = "lr-tp-knob";
        knob.style.cssText = "position:absolute;left:50%;top:50%;width:34%;height:34%;transform:translate(-50%,-50%);border-radius:50%;background:rgba(255,255,255,0.35);pointer-events:none;";
        dpad.appendChild(knob);
        dpad._knob = knob;
        root.appendChild(dpad);

        buttons.ok = mkButton("ok", "A", COL_A);
        buttons.escape = mkButton("escape", "B", COL_B); // escape = ยกเลิกในหน้าต่าง + เปิดเมนูบนแผนที่ (MZ นับ escape เป็นทั้ง cancel และ menu)
        root.appendChild(buttons.ok);
        root.appendChild(buttons.escape);
        if (SHOW_DASH) {
            buttons.shift = mkButton("shift", "วิ่ง", "rgba(255,255,255,0.85)");
            root.appendChild(buttons.shift);
        }
        if (SHOW_MENU) {
            buttons.menu = mkButton("menu", "☰", "rgba(255,255,255,0.85)");
            root.appendChild(buttons.menu);
        }

        // ---- button events (hold = pressed)
        for (const name of Object.keys(buttons)) {
            const el = buttons[name];
            const press = ev => {
                stop(ev);
                el.style.filter = "brightness(1.25)";
                el.style.transform = "scale(0.94)";
                setKey(name, true);
            };
            const release = ev => {
                stop(ev);
                el.style.filter = "";
                el.style.transform = "";
                setKey(name, false);
            };
            el.addEventListener("touchstart", press, { passive: false });
            el.addEventListener("touchend", release, { passive: false });
            el.addEventListener("touchcancel", release, { passive: false });
            el.addEventListener("mousedown", press);
            el.addEventListener("mouseup", release);
            el.addEventListener("mouseleave", ev => { if (held[name]) release(ev); });
        }

        // ---- d-pad events
        const dpadSet = (clientX, clientY) => {
            const r = dpad.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = clientX - cx;
            const dy = clientY - cy;
            const dist = Math.hypot(dx, dy);
            const dead = r.width * 0.12;
            const next = { up: false, down: false, left: false, right: false };
            if (dist > dead) {
                const ang = (Math.atan2(dy, dx) * 180) / Math.PI; // 0 = right, 90 = down
                if (DIAG) {
                    if (ang > -157.5 && ang < -22.5) next.up = true;
                    if (ang > 22.5 && ang < 157.5) next.down = true;
                    if (ang > 112.5 || ang < -112.5) next.left = true;
                    if (ang > -67.5 && ang < 67.5) next.right = true;
                } else {
                    if (ang >= -135 && ang < -45) next.up = true;
                    else if (ang >= 45 && ang < 135) next.down = true;
                    else if (ang >= 135 || ang < -135) next.left = true;
                    else next.right = true;
                }
            }
            for (const k of dirKeys) setKey(k, next[k]);
            const lim = r.width * 0.3;
            const kx = dist > lim ? (dx / dist) * lim : dx;
            const ky = dist > lim ? (dy / dist) * lim : dy;
            dpad._knob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;
        };
        const dpadClear = () => {
            dpadTouch.id = null;
            for (const k of dirKeys) setKey(k, false);
            dpad._knob.style.transform = "translate(-50%,-50%)";
        };
        dpad.addEventListener("touchstart", ev => {
            stop(ev);
            const t = ev.changedTouches[0];
            dpadTouch.id = t.identifier;
            dpadSet(t.clientX, t.clientY);
        }, { passive: false });
        dpad.addEventListener("touchmove", ev => {
            stop(ev);
            for (const t of ev.changedTouches) if (t.identifier === dpadTouch.id) dpadSet(t.clientX, t.clientY);
        }, { passive: false });
        const dpadEnd = ev => {
            stop(ev);
            for (const t of ev.changedTouches) if (t.identifier === dpadTouch.id) dpadClear();
        };
        dpad.addEventListener("touchend", dpadEnd, { passive: false });
        dpad.addEventListener("touchcancel", dpadEnd, { passive: false });
        // mouse (ทดสอบบนคอม)
        let mouseDown = false;
        dpad.addEventListener("mousedown", ev => { stop(ev); mouseDown = true; dpadSet(ev.clientX, ev.clientY); });
        window.addEventListener("mousemove", ev => { if (mouseDown) dpadSet(ev.clientX, ev.clientY); });
        window.addEventListener("mouseup", () => { if (mouseDown) { mouseDown = false; dpadClear(); } });

        document.body.appendChild(root);
        layout();
    };

    //-------------------------------------------------------------------------
    // layout: ยึดกับกรอบ canvas ของเกม (รองรับ fullscreen / หมุนจอ)
    //-------------------------------------------------------------------------
    let lastSig = "";
    let dpadMode = "full";
    let sideMode = false;
    const layout = () => {
        if (!root) return;
        const cv = Graphics._canvas;
        if (!cv) return;
        const r = cv.getBoundingClientRect();
        const sig = [r.left, r.top, r.width, r.height, window.scrollX, window.scrollY].join(",");
        if (sig === lastSig) return;
        lastSig = sig;
        const k = (r.width / Graphics.width) * SCALE; // px ต่อ 1 px ของเกม × สเกลปุ่ม
        const H = r.height;
        root.style.left = (r.left + window.scrollX) + "px";
        root.style.top = (r.top + window.scrollY) + "px";
        root.style.width = r.width + "px";
        root.style.height = H + "px";
        const m = MARGIN * k;
        const side = sideMode; // ต่อสู้/เมนู: วางปุ่มกลางขอบซ้าย-ขวา ไม่ทับหน้าต่างด้านล่าง
        const dsize = Math.min(r.width * 0.27, 200 * k) * (dpadMode === "small" ? 0.68 : 1);
        dpad.style.width = dpad.style.height = dsize + "px";
        dpad.style.left = m + "px";
        dpad.style.top = (side ? (H - dsize) / 2 : H - dsize - m) + "px";
        const b = Math.min(r.width * 0.115, 84 * k) * (side ? 0.8 : 1); // A
        const bs = b * 0.82; // B
        const small = b * 0.62; // วิ่ง / เมนู
        const fontA = Math.round(b * 0.42);
        const setBtn = (el, size, right, bottom, font, show) => {
            if (!el) return;
            el.style.display = show === false ? "none" : "flex";
            el.style.width = el.style.height = size + "px";
            el.style.left = (r.width - right - size) + "px";
            el.style.top = (H - bottom - size) + "px";
            el.style.fontSize = font + "px";
        };
        if (side) {
            const mid = H / 2; // วัดจากขอบล่าง: bottom = H - (top + size)
            setBtn(buttons.ok, b, m, H - (mid - b * 0.9 + b), fontA, true);
            setBtn(buttons.escape, bs, m + b * 0.95, H - (mid + bs * 0.15 + bs), Math.round(bs * 0.42), true);
            setBtn(buttons.shift, small, 0, 0, 0, false);
            setBtn(buttons.menu, small, m + b * 1.0, H - (mid - b * 0.9 - small * 1.15 + small), Math.round(small * 0.4), true);
        } else {
            setBtn(buttons.ok, b, m, m + bs * 0.55, fontA, true);
            setBtn(buttons.escape, bs, m + b * 1.05, m, Math.round(bs * 0.42), true);
            setBtn(buttons.shift, small, m + b * 0.15, m + b + bs * 0.75, Math.round(small * 0.34), true);
            setBtn(buttons.menu, small, m + b * 1.35, m + b + bs * 0.75, Math.round(small * 0.4), true);
        }
    };
    window.addEventListener("resize", () => { lastSig = ""; layout(); });
    window.addEventListener("orientationchange", () => { lastSig = ""; setTimeout(layout, 300); });

    //-------------------------------------------------------------------------
    // visibility
    //-------------------------------------------------------------------------
    const wantVisible = () => {
        if (MODE === "never" || userHidden) return false;
        if (MODE === "auto" && !isTouchDevice()) return false;
        const sc = SceneManager._scene;
        if (!sc || sc instanceof Scene_Boot) return false;
        if (HIDE_TITLE && sc instanceof Scene_Title) return false;
        if (Video.isPlaying()) return false;
        return true;
    };
    let shown = false;
    const applyVisibility = () => {
        const v = wantVisible();
        if (v && !built) build();
        if (!root) return;
        if (v !== shown) {
            shown = v;
            root.style.display = v ? "block" : "none";
            if (!v) {
                for (const k of Object.keys(held)) setKey(k, false);
                dpadTouch.id = null;
            }
        }
        if (v) {
            layout();
            // D-pad: แผนที่ที่เดินได้ = ขนาดเต็ม / เมนู-ต่อสู้-ตัวเลือก = ย่อเล็ก (ใช้เป็นลูกศรเลือก) /
            // ข้อความธรรมดาหรือคัตซีนที่ไม่ต้องกดอะไร = ซ่อน
            const sc = SceneManager._scene;
            const msg = $gameMessage.isBusy();
            const needsInput = msg && ($gameMessage.isChoice() || $gameMessage.isNumberInput() || $gameMessage.isItemChoice());
            let mode;
            if (sc instanceof Scene_Map) {
                if (needsInput) mode = "small";
                else if (msg || $gameMap.isEventRunning() || !$gamePlayer.canMove()) mode = "hidden";
                else mode = "full";
            } else {
                mode = msg && !needsInput ? "hidden" : "small";
            }
            const side = !(sc instanceof Scene_Map);
            if (side !== sideMode) { sideMode = side; lastSig = ""; layout(); }
            if (dpadMode !== mode) {
                dpadMode = mode;
                lastSig = "";
                dpad.style.display = mode === "hidden" ? "none" : "block";
                if (mode === "hidden") { for (const k of dirKeys) if (held[k]) setKey(k, false); dpadTouch.id = null; dpad._knob.style.transform = "translate(-50%,-50%)"; }
                layout();
            }
            const dim = $gameMessage.isBusy() ? "0.6" : "1";
            for (const name of Object.keys(buttons)) if (buttons[name].style.opacity !== dim) buttons[name].style.opacity = dim;
            if (buttons.shift) {
                const label = ConfigManager.alwaysDash ? "เดิน" : "วิ่ง"; // Always Dash เปิด = ค้างปุ่มแล้วเดินช้า
                if (buttons.shift.textContent !== label) buttons.shift.textContent = label;
            }
        }
    };

    // v1.2.1 อัปเดตผ่าน SceneManager ทุกเฟรม: TorigoyaMZ_SkillCutIn เก็บ Scene_Message.update ตัวเก่าไว้
    // ทำให้ฮุก Scene_Base.update ไม่ทำงานในแมพ/ฉากต่อสู้ (ปุ่มค้างผังเมนู, D-pad ไม่ซ่อนตอนมีข้อความ)
    const _SceneManager_updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function() {
        _SceneManager_updateScene.call(this);
        try { applyVisibility(); } catch (e) { /* ปุ่มบนจอห้ามทำเกมค้าง */ }
    };
    // Input.clear() ตอนเปลี่ยนฉากจะล้างสถานะปุ่ม → กดค้างข้ามฉากให้ยังทำงาน
    const _Input_clear = Input.clear;
    Input.clear = function() {
        _Input_clear.call(this);
        for (const k of Object.keys(held)) this._currentState[k] = true;
    };

    window.LR_TouchPad = {
        show() { userHidden = false; applyVisibility(); },
        hide() { userHidden = true; applyVisibility(); },
        isVisible() { return shown; },
        refresh() { lastSig = ""; layout(); }
    };
    PluginManager.registerCommand(PLUGIN, "Show", () => LR_TouchPad.show());
    PluginManager.registerCommand(PLUGIN, "Hide", () => LR_TouchPad.hide());
})();
