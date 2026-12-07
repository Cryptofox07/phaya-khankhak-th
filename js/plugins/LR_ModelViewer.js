/*:
 * @target MZ
 * @plugindesc v1.0 ตรวจดูวัตถุแบบ 3 มิติ — กดดูรูปปั้น/ของสำคัญ แล้วหมุนดูโมเดล 3D ได้รอบตัว (ใช้ Babylon ของ MZ3D)
 * @author LR
 * @orderAfter mz3d
 *
 * @param Folder
 * @text โฟลเดอร์โมเดล
 * @default models/
 *
 * @param Dim
 * @text ความมืดฉากหลัง (0-1)
 * @default 0.72
 *
 * @param SpinSpeed
 * @text หมุนเองช้าๆ (องศา/วินาที)
 * @desc 0 = ไม่หมุนเอง (หยุดหมุนเองทันทีที่ผู้เล่นลากหรือกดปุ่ม)
 * @default 14
 *
 * @param OpenSe
 * @text เสียงตอนเปิด
 * @type file
 * @dir audio/se/
 * @default Book1
 *
 * @param Hint
 * @text ข้อความวิธีใช้
 * @default ลาก / ← → ↑ ↓ หมุน   ล้อเมาส์ / Q W ซูม   Enter / Esc ปิด
 *
 * @param HintTouch
 * @text ข้อความวิธีใช้ (มือถือ)
 * @default ลากนิ้วเพื่อหมุน   ถ่างสองนิ้วเพื่อซูม   แตะ ✕ เพื่อปิด
 *
 * @command Show
 * @text แสดงโมเดล 3D
 * @desc เปิดหน้าตรวจดูวัตถุ อีเวนต์จะรอจนผู้เล่นปิด
 *
 * @arg model
 * @text ไฟล์โมเดล
 * @desc ชื่อไฟล์ในโฟลเดอร์ models/ (.glb .gltf .obj) เช่น termite_statue.glb
 * @default lr_termite_statue.obj
 *
 * @arg title
 * @text ชื่อวัตถุ
 * @default รูปปั้นปลวกโบราณ
 *
 * @arg desc
 * @text คำบรรยาย
 * @type multiline_string
 * @default
 *
 * @arg yaw
 * @text มุมเริ่ม (องศา)
 * @type number
 * @min -360
 * @default 25
 *
 * @arg pitch
 * @text มุมก้ม (องศา)
 * @type number
 * @min -80
 * @max 80
 * @default 12
 *
 * @arg zoom
 * @text ระยะกล้อง (1 = พอดีจอ, มากกว่า = ไกลขึ้น)
 * @default 1
 *
 * @arg light
 * @text สีแสงหลัก
 * @default #ffd7a0
 *
 * @help
 * ============================================================================
 *  วิธีใช้
 * ============================================================================
 * 1) วางไฟล์โมเดลใน  models/  (โฟลเดอร์เดียวกับโมเดล MZ3D)
 *    รองรับ .glb (แนะนำ — ไฟล์เดียวมีลายในตัว) .gltf .obj(+.mtl+ภาพ)
 *    ควรลดโพลีให้ไม่เกิน ~50,000 เหลี่ยม (โมเดลจาก AI มักเป็นล้าน → ช้าบนมือถือ)
 * 2) อีเวนต์รูปปั้น → Plugin Command  LR_ModelViewer → แสดงโมเดล 3D
 *    ใส่ชื่อไฟล์ ชื่อวัตถุ และคำบรรยาย
 * 3) เล่นเกม: กดตรวจรูปปั้น → จอมืดลง โมเดลหมุนช้าๆ กลางจอ
 *    ลากเมาส์/นิ้ว หรือปุ่มลูกศร = หมุน   ล้อเมาส์/Q W/ถ่างนิ้ว = ซูม
 *    Enter / Esc / คลิกขวา / ปุ่ม ✕ = ปิด แล้วอีเวนต์ทำงานต่อ
 *
 * ใช้ได้ทั้งแมพ 2D และ 3D (สร้างหน้าจอ 3D แยกของตัวเอง ไม่ยุ่งกับฉาก MZ3D)
 * ต้องเปิดปลั๊กอิน mz3d ไว้ (ใช้ไลบรารี Babylon ที่มากับ MZ3D)
 *
 * Script:  LR_ModelViewer.isOpen()
 */
(() => {
    "use strict";
    const NAME = "LR_ModelViewer";
    const P = PluginManager.parameters(NAME);
    const FOLDER = String(P.Folder || "models/").replace(/\\/g, "/").replace(/([^/])$/, "$1/");
    const DIM = Math.max(0, Math.min(1, Number(P.Dim === undefined ? 0.72 : P.Dim)));
    const SPIN = Number(P.SpinSpeed === undefined ? 14 : P.SpinSpeed);
    const OPEN_SE = String(P.OpenSe || "");
    const HINT = String(Utils.isMobileDevice() ? (P.HintTouch || "") : (P.Hint || ""));
    const D2R = Math.PI / 180;

    let view = null;    // สถานะหน้าจอที่เปิดอยู่

    const hexColor = (s, def) => {
        const m = /^#?([0-9a-f]{6})$/i.exec(String(s || "").trim());
        const v = m ? m[1] : def;
        return new BABYLON.Color3(parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255);
    };

    const el = (tag, css, parent) => {
        const e = document.createElement(tag);
        if (css) e.style.cssText = css;
        if (parent) parent.appendChild(e);
        return e;
    };

    // วางชั้น HTML ให้ทับพื้นที่จอเกมพอดี (รองรับย่อ/ขยายหน้าต่าง)
    const fitToGame = root => {
        const c = Graphics._canvas || document.querySelector("canvas");
        if (!c) return;
        const r = c.getBoundingClientRect();
        root.style.left = r.left + "px"; root.style.top = r.top + "px";
        root.style.width = r.width + "px"; root.style.height = r.height + "px";
        const k = r.width / Graphics.width;
        root.style.setProperty("--k", String(k));
    };

    function open(args) {
        if (view) close(true);
        if (!window.BABYLON) { console.warn(NAME + ": ไม่พบ BABYLON (ต้องเปิดปลั๊กอิน mz3d)"); return false; }
        const font = ($gameSystem && $gameSystem.mainFontFace && $gameSystem.mainFontFace()) || "sans-serif";
        const root = el("div", "position:fixed;z-index:20;pointer-events:auto;opacity:0;transition:opacity .25s;" +
            "background:rgba(6,4,2," + DIM + ");overflow:hidden;font-family:" + font + ";user-select:none;touch-action:none;", document.body);
        const glow = el("div", "position:absolute;left:50%;top:46%;width:70%;height:80%;transform:translate(-50%,-50%);" +
            "background:radial-gradient(ellipse at center, rgba(255,190,110,.20) 0%, rgba(255,160,80,.06) 45%, rgba(0,0,0,0) 70%);pointer-events:none;", root);
        const canvas = el("canvas", "position:absolute;left:0;top:0;width:100%;height:100%;outline:none;", root);
        const title = el("div", "position:absolute;left:0;right:0;top:calc(18px * var(--k));text-align:center;color:#ffe9b8;" +
            "font-size:calc(34px * var(--k));letter-spacing:.04em;text-shadow:0 0 calc(10px * var(--k)) rgba(255,170,60,.65), 0 2px 3px #000;pointer-events:none;", root);
        title.textContent = String(args.title || "");
        const desc = el("div", "position:absolute;left:12%;right:12%;bottom:calc(58px * var(--k));text-align:center;color:#f3e6cf;white-space:pre-line;" +
            "font-size:calc(21px * var(--k));line-height:1.45;text-shadow:0 2px 3px #000;pointer-events:none;", root);
        desc.textContent = String(args.desc || "").replace(/\\n/g, "\n");
        const hint = el("div", "position:absolute;left:0;right:0;bottom:calc(16px * var(--k));text-align:center;color:rgba(255,240,215,.62);" +
            "font-size:calc(15px * var(--k));pointer-events:none;", root);
        hint.textContent = HINT;
        const x = el("div", "position:absolute;right:calc(18px * var(--k));top:calc(14px * var(--k));width:calc(46px * var(--k));height:calc(46px * var(--k));" +
            "border-radius:50%;border:2px solid rgba(255,225,170,.7);color:#ffe2a8;font-size:calc(26px * var(--k));display:flex;align-items:center;justify-content:center;" +
            "cursor:pointer;background:rgba(30,18,6,.55);", root);
        x.textContent = "✕";
        const loading = el("div", "position:absolute;left:0;right:0;top:48%;text-align:center;color:rgba(255,230,190,.8);font-size:calc(20px * var(--k));pointer-events:none;", root);
        loading.textContent = "…";
        fitToGame(root);

        const engine = new BABYLON.Engine(canvas, true, { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: false, stencil: false, antialias: true });
        engine.setHardwareScalingLevel(1 / Math.min(2, window.devicePixelRatio || 1));
        const scene = new BABYLON.Scene(engine);
        scene.clearColor = new BABYLON.Color4(0, 0, 0, 0);
        scene.ambientColor = new BABYLON.Color3(0.25, 0.22, 0.2);

        const cam = new BABYLON.ArcRotateCamera("lrmvCam", (-90 + Number(args.yaw || 0)) * D2R, (90 - Number(args.pitch || 0)) * D2R, 10, BABYLON.Vector3.Zero(), scene);
        cam.lowerBetaLimit = 10 * D2R; cam.upperBetaLimit = 170 * D2R;
        cam.minZ = 0.01; cam.fov = 0.6;
        cam.wheelPrecision = 60; cam.pinchPrecision = 60; cam.panningSensibility = 0;
        cam.angularSensibilityX = 400; cam.angularSensibilityY = 400;
        cam.inertia = 0.88;
        cam.attachControl(canvas, true);
        if (cam.inputs && cam.inputs.attached && cam.inputs.attached.keyboard) cam.inputs.removeByType("ArcRotateCameraKeyboardMoveInput");

        const hemi = new BABYLON.HemisphericLight("lrmvHemi", new BABYLON.Vector3(0, 1, 0), scene);
        hemi.intensity = 0.55; hemi.diffuse = new BABYLON.Color3(1, 0.95, 0.88); hemi.groundColor = new BABYLON.Color3(0.18, 0.13, 0.1);
        const key = new BABYLON.DirectionalLight("lrmvKey", new BABYLON.Vector3(-0.6, -0.7, 0.5), scene);
        key.intensity = 1.6; key.diffuse = hexColor(args.light, "ffd7a0"); key.specular = new BABYLON.Color3(0.35, 0.3, 0.25);
        const rim = new BABYLON.DirectionalLight("lrmvRim", new BABYLON.Vector3(0.7, 0.2, -0.8), scene);
        rim.intensity = 0.9; rim.diffuse = new BABYLON.Color3(1, 0.75, 0.45); rim.specular = new BABYLON.Color3(0, 0, 0);

        const st = view = { root, engine, scene, cam, args, closing: false, done: false, auto: SPIN !== 0, t0: performance.now(), userTouched: false };

        const stopAuto = () => { st.auto = false; };
        canvas.addEventListener("pointerdown", stopAuto);
        canvas.addEventListener("wheel", e => { stopAuto(); e.preventDefault(); }, { passive: false });
        canvas.addEventListener("contextmenu", e => { e.preventDefault(); close(); });
        x.addEventListener("pointerdown", e => { e.stopPropagation(); e.preventDefault(); close(); });
        st.onResize = () => { fitToGame(root); engine.resize(); };
        // ปิดด้วยคีย์โดยตรง (ไม่พลาดแม้เฟรมเรตต่ำ)
        st.onKey = e => {
            if (!st.ready || st.closing) return;
            if (["Enter", "Escape", " ", "z", "Z", "x", "X", "Backspace"].includes(e.key)) { e.preventDefault(); close(); }
        };
        document.addEventListener("keydown", st.onKey, true);
        window.addEventListener("resize", st.onResize);

        // โหลดโมเดล
        const file = String(args.model || "").trim();
        const dir = FOLDER + (file.includes("/") ? file.slice(0, file.lastIndexOf("/") + 1) : "");
        const base = file.slice(file.lastIndexOf("/") + 1);
        BABYLON.SceneLoader.ImportMeshAsync("", dir, base, scene).then(res => {
            if (st.done) return;
            loading.remove();
            const meshes = res.meshes.filter(m => m.getTotalVertices && m.getTotalVertices() > 0);
            const pivot = new BABYLON.TransformNode("lrmvPivot", scene);
            for (const m of res.meshes) if (!m.parent) m.parent = pivot;
            // วัสดุ: PBR ที่ไม่มี environment จะมืด → ปรับเป็นด้าน
            for (const m of meshes) {
                const mat = m.material;
                if (!mat) continue;
                if (mat instanceof BABYLON.PBRMaterial) { mat.metallic = 0; mat.roughness = Math.max(0.55, mat.roughness == null ? 0.8 : mat.roughness); mat.directIntensity = 1.6; mat.environmentIntensity = 0; }
                else if (mat.specularColor) mat.specularColor = new BABYLON.Color3(0.12, 0.1, 0.08);
                mat.backFaceCulling = false;
            }
            // จัดกึ่งกลาง + กล้องพอดีขนาด
            let min = new BABYLON.Vector3(Infinity, Infinity, Infinity), max = min.scale(-1);
            for (const m of meshes) {
                m.computeWorldMatrix(true);
                const b = m.getBoundingInfo().boundingBox;
                min = BABYLON.Vector3.Minimize(min, b.minimumWorld); max = BABYLON.Vector3.Maximize(max, b.maximumWorld);
            }
            const center = min.add(max).scale(0.5), size = max.subtract(min);
            const radius = Math.max(size.x, size.y, size.z) * 0.5 || 1;
            pivot.position = center.scale(-1);
            // ระยะกล้องที่วัตถุพอดีจอ (เผื่อพื้นที่ชื่อ/คำบรรยายบน-ล่าง)
            const aspect = engine.getRenderWidth() / Math.max(1, engine.getRenderHeight());
            const wide = Math.max(size.x, size.z);
            const fitV = (size.y * 0.5) / Math.tan(cam.fov / 2);
            const fitH = (wide * 0.5) / Math.tan(Math.atan(Math.tan(cam.fov / 2) * aspect));
            const fit = Math.max(fitV, fitH) * 1.08 + wide * 0.35;
            cam.radius = fit * Number(args.zoom || 1);
            cam.lowerRadiusLimit = fit * 0.45; cam.upperRadiusLimit = fit * 2.2;
            cam.target = new BABYLON.Vector3(0, -radius * 0.06, 0);
            cam.minZ = radius * 0.01; cam.maxZ = radius * 50;
            // เงาวงรีใต้วัตถุ
            const sh = BABYLON.MeshBuilder.CreateDisc("lrmvShadow", { radius: Math.max(size.x, size.z) * 0.62, tessellation: 48 }, scene);
            sh.rotation.x = Math.PI / 2; sh.position.y = -size.y * 0.5 - radius * 0.005;
            const sm = new BABYLON.StandardMaterial("lrmvShadowMat", scene);
            const tex = new BABYLON.DynamicTexture("lrmvShadowTex", 128, scene, false);
            const g = tex.getContext(), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
            gr.addColorStop(0, "rgba(0,0,0,0.55)"); gr.addColorStop(1, "rgba(0,0,0,0)");
            g.fillStyle = gr; g.fillRect(0, 0, 128, 128); tex.hasAlpha = true; tex.update();
            sm.diffuseTexture = tex; sm.useAlphaFromDiffuseTexture = true; sm.disableLighting = true; sm.emissiveColor = new BABYLON.Color3(1, 1, 1);
            sh.material = sm;
            st.ready = true;
        }).catch(e => {
            console.error(NAME, e);
            loading.textContent = "โหลดโมเดลไม่ได้: " + file;
            st.ready = true;
        });

        engine.runRenderLoop(() => {
            if (st.auto && SPIN) cam.alpha += SPIN * D2R * engine.getDeltaTime() / 1000;
            scene.render();
        });
        requestAnimationFrame(() => { root.style.opacity = "1"; });
        if (OPEN_SE) AudioManager.playSe({ name: OPEN_SE, volume: 85, pitch: 100, pan: 0 });
        Input.clear(); TouchInput.clear();
        return true;
    }

    function close(immediate) {
        const st = view;
        if (!st || st.closing) return;
        st.closing = true;
        SoundManager.playCancel();
        const finish = () => {
            st.done = true;
            window.removeEventListener("resize", st.onResize);
            document.removeEventListener("keydown", st.onKey, true);
            try { st.engine.stopRenderLoop(); st.scene.dispose(); st.engine.dispose(); } catch (e) { /* ignore */ }
            st.root.remove();
            if (view === st) view = null;
            Input.clear(); TouchInput.clear();
        };
        if (immediate) finish();
        else { st.root.style.opacity = "0"; setTimeout(finish, 260); }
    }

    // ปุ่มคีย์บอร์ด/จอย (อ่านผ่าน Input ของ MZ ทุกเฟรม)
    function updateInput() {
        const st = view;
        if (!st || st.closing) return;
        fitToGame(st.root);
        const cam = st.cam, sp = 2.2 * D2R;
        if (Input.isPressed("left")) { cam.alpha += sp; st.auto = false; }
        if (Input.isPressed("right")) { cam.alpha -= sp; st.auto = false; }
        if (Input.isPressed("up")) { cam.beta = Math.max(cam.lowerBetaLimit, cam.beta - sp); st.auto = false; }
        if (Input.isPressed("down")) { cam.beta = Math.min(cam.upperBetaLimit, cam.beta + sp); st.auto = false; }
        if (Input.isPressed("pageup")) { cam.radius = Math.max(cam.lowerRadiusLimit || 0, cam.radius * 0.98); st.auto = false; }
        if (Input.isPressed("pagedown")) { cam.radius = Math.min(cam.upperRadiusLimit || 1e9, cam.radius * 1.02); st.auto = false; }
        if (st.ready && (Input.isTriggered("ok") || Input.isTriggered("cancel") || Input.isTriggered("escape"))) close();
    }

    window.LR_ModelViewer = { isOpen: () => !!view, open, close };

    PluginManager.registerCommand(NAME, "Show", function(args) {
        if (open(args)) this.setWaitMode("lrModelViewer");
    });

    const _updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrModelViewer") {
            if (view) return true;
            this._waitMode = "";
            return false;
        }
        return _updateWaitMode.call(this);
    };

    // ระหว่างเปิด: หยุดผู้เล่นเดิน/เปิดเมนู และอ่านปุ่ม
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        if (view) updateInput();
        _smUpdate.call(this);
    };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() { return view ? false : _canMove.call(this); };
    const _isMenu = Scene_Map.prototype.isMenuCalled;
    Scene_Map.prototype.isMenuCalled = function() { return view ? false : _isMenu.call(this); };
    const _onMapTouch = Scene_Map.prototype.processMapTouch;
    Scene_Map.prototype.processMapTouch = function() { if (!view) _onMapTouch.call(this); };
    // ออกจากฉาก (เช่น โหลดเกม) → ปิด
    const _smTerminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() { if (view) close(true); _smTerminate.call(this); };
})();
