//=============================================================================
// LR_VideoLayer.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.2.0] วิดีโอเป็นฉากบนแผนที่สไตล์ FF8 — วิดีโอเล่นเป็นชั้นภาพ ตัวละครเดิน/คุยทับได้ เกมไม่หยุด + รับช่วงวิดีโอข้ามฉาก
 * @author LightRukGame
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter LR_ParallaxLayers
 *
 * @param Folder
 * @text โฟลเดอร์วิดีโอ
 * @desc โฟลเดอร์ที่เก็บไฟล์วิดีโอ (ค่าเริ่มต้น movies เหมือนคำสั่ง Play Movie ของ MZ)
 * @default movies
 *
 * @param PauseOutsideMap
 * @text หยุดชั่วคราวเมื่อออกจากแผนที่
 * @type boolean
 * @on หยุดชั่วคราว (แนะนำ)
 * @off เล่นต่อ
 * @desc เปิดเมนู / เข้าฉากต่อสู้ → วิดีโอหยุดค้างไว้ กลับมาแผนที่ → เล่นต่อจากจุดเดิม
 * @default true
 *
 * @param UseBgmVolume
 * @text เสียงตามระดับ BGM ใน Options
 * @type boolean
 * @on ใช้ (แนะนำ)
 * @off ไม่ใช้
 * @desc เสียงจริงของวิดีโอ = ค่าเสียงในคำสั่ง × ระดับเสียง BGM ที่ผู้เล่นตั้งใน Options
 * @default true
 *
 * @param WaitOnSceneStart
 * @text รอวิดีโอก่อนแสดงฉาก (เฟรม)
 * @type number
 * @min 0
 * @max 3600
 * @desc เข้าแผนที่/โหลดเซฟที่มีวิดีโอค้างอยู่ จะรอให้วิดีโอพร้อมก่อนเปิดฉาก สูงสุดกี่เฟรม (0 = ไม่รอ)
 * @default 180
 *
 * @param LoadTimeout
 * @text เวลารอโหลดสูงสุด (เฟรม)
 * @type number
 * @min 60
 * @max 7200
 * @desc คำสั่ง "เล่น" ที่ติ๊ก รอโหลด จะรอไม่เกินกี่เฟรม (กันอีเวนต์ค้างถ้าไฟล์หาย/เน็ตช้า)
 * @default 900
 *
 * ---------------------------------------------------------------------------
 * @command play
 * @text ▶ เล่นวิดีโอเป็นฉาก
 * @desc เริ่มเล่นวิดีโอเป็นชั้นภาพบนแผนที่ ตัวละครยังเดิน/คุย/เปิดเมนูได้ตามปกติ
 *
 * @arg file
 * @text ไฟล์วิดีโอ
 * @desc ชื่อไฟล์ในโฟลเดอร์ movies ไม่ต้องใส่นามสกุล (ใช้ .webm ถ้าเครื่องเล่นได้ ไม่ได้ใช้ .mp4) หรือใส่นามสกุลเอง
 * @default
 *
 * @arg slot
 * @text ช่อง (slot)
 * @type number
 * @min 1
 * @max 9
 * @desc เล่นพร้อมกันได้หลายช่อง เช่น ช่อง 1 = พื้นน้ำ, ช่อง 2 = ฝนทับด้านบน คำสั่งหยุด/พักอ้างตามเลขช่อง
 * @default 1
 *
 * @arg layer
 * @text ชั้นภาพ
 * @type select
 * @option ใต้ตัวละคร เหนือภาพ Ground (z -0.5)
 * @value ground
 * @option ใต้ทุกชั้น รวมเงาสะท้อน (z -3.5)
 * @value bottom
 * @option เหนือตัวละคร ใต้ Parallax/แสง/หมอก (z 5.05)
 * @value above
 * @option บนสุดของแผนที่ ใต้ Picture (z 5.9)
 * @value top
 * @option กำหนดค่า z เอง
 * @value custom
 * @desc ตำแหน่งชั้นเทียบกับตัวละครและชั้นของ LR_ParallaxLayers
 * @default ground
 *
 * @arg z
 * @text ค่า z (เมื่อเลือกกำหนดเอง)
 * @type number
 * @decimals 2
 * @min -99
 * @max 99
 * @default -0.5
 *
 * @arg loop
 * @text วนซ้ำ
 * @type boolean
 * @on วนซ้ำ
 * @off เล่นรอบเดียว
 * @default true
 *
 * @arg fit
 * @text การปรับขนาด
 * @type select
 * @option เต็มจอ ตัดขอบส่วนเกิน (cover)
 * @value cover
 * @option พอดีจอ เห็นครบทั้งภาพ (contain)
 * @value contain
 * @option ยืดเต็มจอ ไม่รักษาสัดส่วน (stretch)
 * @value stretch
 * @option ขนาดจริง × สเกล (none)
 * @value none
 * @desc จอเกม 1104×624 ถ้าวิดีโอ 1280×720 เลือก cover จะพอดีเกือบเป๊ะ
 * @default cover
 *
 * @arg scale
 * @text สเกล % (เฉพาะโหมดขนาดจริง)
 * @type number
 * @min 1
 * @max 1000
 * @default 100
 *
 * @arg scroll
 * @text ยึดกับ
 * @type select
 * @option หน้าจอ (ติดกล้อง ไม่เลื่อนตามแผนที่ — แบบ FF8)
 * @value screen
 * @option แผนที่ (วางที่มุมซ้ายบนของแมพ เลื่อนตามกล้อง)
 * @value map
 * @desc โหมดแผนที่: ขนาด "เต็ม/พอดี" จะคิดจากขนาดแมพทั้งผืน (กว้าง×48, สูง×48) ใช้วิดีโอแทนภาพ Ground ได้
 * @default screen
 *
 * @arg offsetX
 * @text เลื่อน X (พิกเซล)
 * @type number
 * @min -9999
 * @max 9999
 * @default 0
 *
 * @arg offsetY
 * @text เลื่อน Y (พิกเซล)
 * @type number
 * @min -9999
 * @max 9999
 * @default 0
 *
 * @arg opacity
 * @text ความทึบ (0–255)
 * @type number
 * @min 0
 * @max 255
 * @default 255
 *
 * @arg fadeIn
 * @text เฟดเข้า (เฟรม)
 * @type number
 * @min 0
 * @max 3600
 * @default 0
 *
 * @arg blend
 * @text โหมดผสมสี
 * @type select
 * @option ปกติ
 * @value normal
 * @option Add (แสง/ไฟ)
 * @value add
 * @option Multiply (เงา)
 * @value multiply
 * @option Screen (หมอก/ฝน)
 * @value screen
 * @default normal
 *
 * @arg volume
 * @text เสียง (0–100)
 * @type number
 * @min 0
 * @max 100
 * @desc 0 = ปิดเสียง (ใช้ BGM ปกติแทน) — เสียงของวิดีโอจะคูณกับระดับ BGM ใน Options ด้วย
 * @default 100
 *
 * @arg rate
 * @text ความเร็วเล่น
 * @type number
 * @decimals 2
 * @min 0.1
 * @max 4
 * @desc 1 = ปกติ, 0.5 = ช้าครึ่งหนึ่ง, 2 = เร็วสองเท่า
 * @default 1
 *
 * @arg waitLoad
 * @text รอโหลดก่อนไปคำสั่งถัดไป
 * @type boolean
 * @desc แนะนำเปิด: ให้ภาพแรกของวิดีโอพร้อมก่อน แล้วค่อยทำคำสั่งถัดไป (เช่น เดิน/พูด) จะได้ตรงจังหวะ
 * @default true
 *
 * @arg waitEnd
 * @text รอจนวิดีโอจบ
 * @type boolean
 * @desc ใช้กับวิดีโอที่ไม่วนซ้ำ: อีเวนต์จะหยุดรอจนวิดีโอเล่นจบ (ผู้เล่นยังเดินได้ ถ้าไม่ได้ล็อก)
 * @default false
 *
 * @arg onEnd
 * @text เมื่อเล่นจบ
 * @type select
 * @option ค้างเฟรมสุดท้ายไว้
 * @value keep
 * @option ลบชั้นวิดีโอออก
 * @value remove
 * @default keep
 *
 * @arg endSwitch
 * @text เปิด Switch เมื่อจบ
 * @type switch
 * @desc 0 = ไม่ใช้ — ใช้กับอีเวนต์ขนานให้ทำอะไรต่อหลังวิดีโอจบ
 * @default 0
 *
 * @arg keepOnTransfer
 * @text เล่นต่อข้ามแผนที่
 * @type boolean
 * @desc ปกติวิดีโอจะหยุดเมื่อย้ายแผนที่ เปิดถ้าอยากให้เล่นต่อ (เช่น เดินข้ามโบกี้รถไฟ/ลำเรือ)
 * @default false
 *
 * @arg lock
 * @text ล็อกเต็มจอ ไม่ซูมตามกล้อง (v1.2)
 * @type boolean
 * @desc เปิด = วิดีโอยึดหน้าจอพอดีเป๊ะ ไม่ถูกซูม/เลื่อนตามกล้องแมพ (VisuMZ MapCameraZoom, ซูมตอนคุย) — ใช้กับคัทซีนวิดีโอ (เฉพาะ "ยึดกับ: หน้าจอ")
 * @default false
 *
 * ---------------------------------------------------------------------------
 * @command stop
 * @text ■ หยุดและลบชั้นวิดีโอ
 * @desc หยุดวิดีโอ ลบชั้นออกจากแผนที่ (เฟดออกได้)
 *
 * @arg slot
 * @text ช่อง (0 = ทุกช่อง)
 * @type number
 * @min 0
 * @max 9
 * @default 1
 *
 * @arg fadeOut
 * @text เฟดออก (เฟรม)
 * @type number
 * @min 0
 * @max 3600
 * @default 0
 *
 * @arg wait
 * @text รอจนเฟดออกเสร็จ
 * @type boolean
 * @default false
 *
 * ---------------------------------------------------------------------------
 * @command pause
 * @text ❚❚ หยุดชั่วคราว (ค้างภาพ)
 * @desc หยุดวิดีโอค้างไว้ที่เฟรมปัจจุบัน ชั้นภาพยังแสดงอยู่
 *
 * @arg slot
 * @text ช่อง (0 = ทุกช่อง)
 * @type number
 * @min 0
 * @max 9
 * @default 1
 *
 * ---------------------------------------------------------------------------
 * @command resume
 * @text ▶ เล่นต่อ
 * @desc เล่นต่อจากที่หยุดชั่วคราว (ถ้าวิดีโอจบแล้วจะเริ่มใหม่ตั้งแต่ต้น)
 *
 * @arg slot
 * @text ช่อง (0 = ทุกช่อง)
 * @type number
 * @min 0
 * @max 9
 * @default 1
 *
 * ---------------------------------------------------------------------------
 * @command adjust
 * @text ✎ ปรับค่าระหว่างเล่น
 * @desc ปรับความทึบ / เสียง / ความเร็ว ของชั้นที่กำลังเล่น (ค่า -1 = ไม่เปลี่ยน)
 *
 * @arg slot
 * @text ช่อง
 * @type number
 * @min 1
 * @max 9
 * @default 1
 *
 * @arg opacity
 * @text ความทึบใหม่ (0–255, -1 = ไม่เปลี่ยน)
 * @type number
 * @min -1
 * @max 255
 * @default -1
 *
 * @arg fade
 * @text ค่อย ๆ เปลี่ยนความทึบใน (เฟรม)
 * @type number
 * @min 0
 * @max 3600
 * @default 0
 *
 * @arg volume
 * @text เสียงใหม่ (0–100, -1 = ไม่เปลี่ยน)
 * @type number
 * @min -1
 * @max 100
 * @default -1
 *
 * @arg rate
 * @text ความเร็วใหม่ (0 = ไม่เปลี่ยน)
 * @type number
 * @decimals 2
 * @min 0
 * @max 4
 * @default 0
 *
 * @arg restart
 * @text เริ่มเล่นใหม่ตั้งแต่ต้น
 * @type boolean
 * @default false
 *
 * @help
 * ============================================================================
 *  LR_VideoLayer — วิดีโอเป็นฉาก ตัวละครเดินทับได้ (สไตล์ฉากรถไฟ FF8)
 * ============================================================================
 *
 * คำสั่ง Play Movie ของ MZ จะเล่นวิดีโอเต็มจอและหยุดเกมจนกว่าจะจบ
 * ปลั๊กอินนี้เล่นวิดีโอเป็น "ชั้นภาพ" บนแผนที่แทน — เกมเดินต่อ ตัวละครเดินได้
 * คุยได้ เปิดเมนูได้ (วิดีโอหยุดรอ) และ Picture/ข้อความ/บัสท์ยังอยู่บนวิดีโอเสมอ
 *
 * ตัวอย่างการใช้
 *   - นั่งเรือ/ขี่นาคล่องโขง: วิดีโอแม่น้ำไหลเป็นพื้น (ชั้น ground) ตัวละครเดินบนดาดฟ้า
 *   - ขึ้นสู่ฟ้าบนจอมปลวก: วิดีโอเมฆเคลื่อน (ชั้น bottom) + ภาพ Ground เจาะโปร่ง
 *   - ฝนตก/หิมะ/แสงแดดลอด: วิดีโอโปร่ง (webm มี alpha ได้) วางชั้น above โหมด Screen
 *
 * ขั้นตอน
 *   1. วางไฟล์ไว้ที่  movies/ชื่อไฟล์.webm  (และ .mp4 สำรองสำหรับ iPhone/Safari)
 *   2. ในอีเวนต์: Plugin Command → LR_VideoLayer → ▶ เล่นวิดีโอเป็นฉาก
 *      ใส่ชื่อไฟล์ (ไม่ต้องใส่นามสกุล) เลือกชั้น/วนซ้ำ/เสียง
 *   3. เดิน/พูด/Move Route ได้ตามปกติ  พอจบฉาก → ■ หยุดและลบชั้นวิดีโอ (เฟดออกได้)
 *
 * สเปกไฟล์ที่แนะนำ
 *   - ขนาด 1104×624 (เท่าจอเกม) หรือ 1280×720 ใช้โหมด cover จะพอดี
 *   - webm (VP9 หรือ VP8) สำหรับ Windows/Android/Chrome  ตัวอย่าง ffmpeg:
 *       ffmpeg -i in.mp4 -c:v libvpx-vp9 -b:v 2.5M -c:a libopus -b:a 96k out.webm
 *   - mp4 (H.264 + AAC) ชื่อเดียวกัน สำรองสำหรับ iPhone (Safari ไม่เล่น webm)
 *   - วิดีโอโปร่งใส: webm VP9 ที่มี alpha (ffmpeg -pix_fmt yuva420p)
 *
 * พฤติกรรม
 *   - เซฟ/โหลดได้: โหลดเซฟแล้ววิดีโอกลับมาเล่นต่อจากเวลาที่เซฟไว้
 *   - ย้ายแผนที่ → วิดีโอหยุดเอง (ยกเว้นติ๊ก "เล่นต่อข้ามแผนที่")
 *   - กลับหน้า Title → ล้างวิดีโอทั้งหมด
 *   - Play Movie ปกติของ MZ ซ้อนได้ ระหว่างนั้นวิดีโอชั้นจะพักรอ
 *   - มือถือ: ถ้าเบราว์เซอร์ไม่ให้เล่นเสียงอัตโนมัติ จะเริ่มแบบเงียบก่อน
 *     แล้วเปิดเสียงเองทันทีที่ผู้เล่นแตะจอ/กดปุ่ม
 *
 * ชั้น z เทียบกับ LR_ParallaxLayers
 *   Reflection -3 / เงาสะท้อน -2 / Ground -1 / Tile 0 / ตัวละคร 1–5 /
 *   Parallax 5.1 / Shadow 5.2 / Light 5.6 / Fog 5.8 / Picture อยู่เหนือทั้งหมด
 *
 * Script call (ใช้ในปลั๊กอินอื่นหรือ Script ของอีเวนต์)
 *   LR_VideoLayer.play({ file: "River", slot: 1, layer: "ground", loop: true,
 *                        fit: "cover", volume: 60, fadeIn: 30 });
 *   LR_VideoLayer.stop(1, 30);          // ช่อง 1 เฟดออก 30 เฟรม
 *   LR_VideoLayer.pause(1); LR_VideoLayer.resume(1);
 *   LR_VideoLayer.adjust(1, { opacity: 120, fade: 60, volume: 20, rate: 0.5 });
 *   LR_VideoLayer.isActive(1)           // มีชั้นนี้อยู่ไหม
 *   LR_VideoLayer.isReady(1)            // โหลดพร้อมแสดงแล้วไหม
 *   LR_VideoLayer.currentTime(1)        // วินาทีปัจจุบัน
 *   LR_VideoLayer.duration(1)           // ความยาวทั้งหมด (วินาที)
 *
 * รับช่วงวิดีโอข้ามฉาก (สำหรับปลั๊กอินอื่น เช่น LR_TitleFlow)
 *   LR_VideoLayer.adopt(videoElement, { file, slot, layer, fit, bridge: true, ... })
 *       เอา <video> ที่กำลังเล่นอยู่ (เช่นวิดีโอหน้า Title) มาเป็นชั้นภาพต่อเลย
 *       ที่เวลาเดิม ไม่เริ่มใหม่  file = ชื่อไฟล์ใน movies (ใช้ตอนโหลดเซฟ)
 *       bridge: true = ระหว่างเปลี่ยนฉาก/โหลดแมพ วิดีโอจะแสดงทับหน้าจอต่อเนื่อง
 *       (วิธีเดียวกับ Play Movie ของ MZ) จนกว่าชั้นภาพบนแผนที่จะวาดมันเอง
 *   LR_VideoLayer.attach(scene, slot, { opacity })
 *       วางสไปรต์ของวิดีโอช่องนั้นไว้ล่างสุดของฉากอื่น (เช่นหน้าคำคม) คืนค่าสไปรต์
 *   LR_VideoLayer.isBridging()  // กำลังแสดงทับจอระหว่างเปลี่ยนฉากอยู่ไหม
 *
 * ข้อจำกัด
 *   - ไฟล์ในโฟลเดอร์ movies ไม่ถูกเข้ารหัสตอน Deploy (เหมือน Play Movie ปกติ)
 *   - แผนที่แบบวนซ้ำ (Loop Horizontal/Vertical) ไม่รองรับโหมด "ยึดกับแผนที่"
 *
 * v1.1.0 (2026-10-05) adopt / attach / bridge สำหรับต่อฉาก Title → คัตซีนแบบไม่ตัด
 * v1.0.0 (2026-10-05) เวอร์ชันแรก
 */
(() => {
    "use strict";

    const PLUGIN = "LR_VideoLayer";
    const P = PluginManager.parameters(PLUGIN);
    const FOLDER = String(P.Folder || "movies").replace(/[\\/]+$/, "");
    const PAUSE_OUTSIDE = String(P.PauseOutsideMap ?? "true") === "true";
    const USE_BGM = String(P.UseBgmVolume ?? "true") === "true";
    const WAIT_SCENE = Math.max(0, Number(P.WaitOnSceneStart ?? 180) || 0);
    const LOAD_TIMEOUT = Math.max(60, Number(P.LoadTimeout ?? 900) || 900);
    const WAIT_MODE = "lrVideoLayer";

    const Z_PRESET = { bottom: -3.5, ground: -0.5, above: 5.05, top: 5.9 };
    const BLEND = {
        normal: PIXI.BLEND_MODES.NORMAL,
        add: PIXI.BLEND_MODES.ADD,
        multiply: PIXI.BLEND_MODES.MULTIPLY,
        screen: PIXI.BLEND_MODES.SCREEN
    };

    //-------------------------------------------------------------------------
    // helpers
    //-------------------------------------------------------------------------
    const isBlank = v => v === undefined || v === null || String(v).trim() === "";
    const num = (v, d) => {
        if (isBlank(v)) return d;
        const n = Number(v);
        return Number.isFinite(n) ? n : d;
    };
    const bool = (v, d) => {
        if (isBlank(v)) return d;
        if (typeof v === "boolean") return v;
        return String(v).trim().toLowerCase() === "true";
    };
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const pick = (v, list, d) => (list.includes(v) ? v : d);

    let tokenSeq = 0;
    const newToken = () =>
        Date.now().toString(36) + "-" + (++tokenSeq).toString(36) + "-" + Math.random().toString(36).slice(2, 7);

    const videoUrl = file => {
        let f = String(file || "").trim();
        if (!f) return "";
        if (!/\.(webm|mp4|m4v|ogv|ogg)$/i.test(f)) {
            f += Utils.canPlayWebm() ? ".webm" : ".mp4";
        }
        if (/^(https?:)?\/\//i.test(f) || f.startsWith("/")) return f;
        return FOLDER + "/" + f;
    };

    //-------------------------------------------------------------------------
    // state (saved inside $gameMap) / runtime (DOM + texture, never saved)
    //-------------------------------------------------------------------------
    const states = () => {
        if (!$gameMap) return null;
        if (!$gameMap._lrVideoLayers) $gameMap._lrVideoLayers = {};
        return $gameMap._lrVideoLayers;
    };
    const state = slot => {
        const s = states();
        return s ? s[slot] || null : null;
    };

    const RT = {}; // slot -> runtime

    const createRuntime = (slot, st, existing) => {
        const rt = {
            token: st.token,
            el: null,
            tex: null,
            res: null,
            ready: false,
            error: false,
            playP: null,
            needUpload: true,
            uploadFrame: -1,
            drawFrame: -1,
            waitFrames: 0,
            mutedByPolicy: false,
            dead: false,
            adopted: !!existing,
            bridged: false,
            sprites: new Set()
        };
        const el = existing || document.createElement("video");
        const url = existing ? el.currentSrc || el.src : videoUrl(st.file);
        el.loop = !!st.loop;
        el.playsInline = true;
        el.setAttribute("playsinline", "");
        el.oncontextmenu = () => false;
        if (!existing) {
            el.preload = "auto";
            el.muted = st.volume <= 0;
            if (/^(https?:)?\/\//i.test(url)) el.crossOrigin = "anonymous";
        }
        const startTime = existing || st.ended ? 0 : st.time || 0;
        el.addEventListener("error", () => {
            if (rt.dead) return; // error ที่เกิดตอนล้าง src หลังสั่งหยุด ไม่นับ
            rt.error = true;
            console.warn(PLUGIN + ": เล่นไฟล์ไม่ได้ → " + url);
        });
        el.addEventListener("loadedmetadata", () => {
            if (startTime > 0) {
                try {
                    el.currentTime = Math.min(startTime, (el.duration || startTime) - 0.05);
                } catch (e) {
                    // ignore
                }
            }
        });
        el.addEventListener("seeked", () => {
            rt.needUpload = true;
        });
        el.addEventListener("ended", () => {
            rt.needUpload = true;
        });
        if (!existing) {
            el.src = url;
            try {
                el.load();
            } catch (e) {
                // ignore
            }
        }
        rt.el = el;
        const tex = PIXI.Texture.from(el, {
            resourceOptions: { autoPlay: false, autoLoad: true, updateFPS: 0 }
        });
        const res = tex.baseTexture && tex.baseTexture.resource;
        if (res && typeof res.update === "function" && "autoUpdate" in res) {
            res.autoUpdate = false; // อัปเดตเท็กซ์เจอร์เองในลูปของเกม (เฟรมละครั้ง)
            rt.res = res;
        }
        rt.tex = tex;
        RT[slot] = rt;
        poll(rt);
        return rt;
    };

    // อัปโหลดเฟรมวิดีโอเข้าเท็กซ์เจอร์ เฟรมเกมละครั้งเดียว
    const upload = rt => {
        if (!rt.res || rt.uploadFrame === Graphics.frameCount) return;
        if (rt.needUpload || !rt.el.paused) {
            rt.res.update();
            rt.needUpload = false;
            rt.uploadFrame = Graphics.frameCount;
        }
    };

    //-------------------------------------------------------------------------
    // bridge: แสดง <video> ทับจอระหว่างเปลี่ยนฉาก (ไม่มี Sprite วาดให้)
    //-------------------------------------------------------------------------
    const bridgeStyle = (rt, st) => {
        const s = rt.el.style;
        const w = Graphics._width * Graphics._realScale;
        const h = Graphics._height * Graphics._realScale;
        s.position = "absolute";
        s.margin = "auto";
        s.top = s.left = s.right = s.bottom = "0";
        s.width = w + "px";
        s.height = h + "px";
        s.zIndex = "3"; // เหนือ canvas (1) และวิดีโอ Play Movie (2) แต่ใต้ตัวบอกโหลด/ข้อความ error
        s.pointerEvents = "none";
        s.objectFit = st.fit === "stretch" ? "fill" : st.fit === "cover" ? "cover" : "contain";
        s.opacity = String(clamp(st.opacity / 255, 0, 1));
        s.transform = st.ox || st.oy ? "translate(" + st.ox + "px," + st.oy + "px)" : "";
    };
    const bridgeShow = (rt, st) => {
        if (!rt || rt.dead || !st || !st.bridge || !rt.ready || rt.error) return;
        bridgeStyle(rt, st);
        if (!rt.el.parentNode) document.body.appendChild(rt.el);
        rt.el.style.visibility = "visible";
        rt.bridged = true;
    };
    // หมายเหตุ: ไม่ถอด <video> ออกจาก DOM ตอนซ่อน เพราะเบราว์เซอร์จะสั่ง pause วิดีโอที่ถูกถอดออกเอง
    const bridgeHide = rt => {
        if (rt.el.parentNode) rt.el.style.visibility = "hidden";
        rt.bridged = false;
    };
    const bridgeEnd = (rt, st) => {
        bridgeHide(rt);
        if (st) st.bridge = false;
    };

    const kill = slot => {
        const rt = RT[slot];
        if (!rt) return;
        delete RT[slot];
        rt.dead = true;
        if (rt.el.parentNode) rt.el.parentNode.removeChild(rt.el);
        rt.bridged = false;
        for (const sp of rt.sprites) {
            sp.texture = PIXI.Texture.EMPTY;
            sp.visible = false;
            sp._rt = null;
            sp._token = null;
        }
        rt.sprites.clear();
        const fin = () => {
            try {
                rt.el.pause();
                rt.el.removeAttribute("src");
                rt.el.load(); // ปล่อยตัวถอดรหัสวิดีโอ/หน่วยความจำ
            } catch (e) {
                // ignore
            }
            try {
                if (rt.tex) rt.tex.destroy(true); // ทำลาย base texture + ล้างแคชของ PIXI
            } catch (e) {
                // ignore
            }
        };
        if (rt.playP) rt.playP.then(fin, fin);
        else fin();
    };

    const killAll = () => {
        for (const slot of Object.keys(RT)) kill(slot);
    };

    const ensure = (slot, st) => {
        st = st || state(slot);
        if (!st) return null;
        const rt = RT[slot];
        if (rt && rt.token === st.token) return rt;
        if (rt) kill(slot);
        return createRuntime(slot, st);
    };

    const poll = rt => {
        if (rt.ready || rt.error || rt.dead) return;
        const el = rt.el;
        if (el.readyState >= 2 && el.videoWidth > 0 && el.videoHeight > 0) {
            rt.ready = true;
            rt.needUpload = true;
        }
    };

    const safePlay = rt => {
        const el = rt.el;
        if (rt.dead || rt.playP || !el.paused) return;
        let p;
        try {
            p = el.play();
        } catch (e) {
            return;
        }
        if (p && typeof p.then === "function") {
            rt.playP = p;
            p.then(
                () => {
                    rt.playP = null;
                },
                err => {
                    rt.playP = null;
                    if (err && err.name === "NotAllowedError" && !el.muted) {
                        // เบราว์เซอร์ไม่ให้เล่นเสียงอัตโนมัติ → เล่นเงียบก่อน รอผู้เล่นแตะจอ
                        rt.mutedByPolicy = true;
                        el.muted = true;
                    }
                }
            );
        }
    };

    const onUserGesture = () => {
        for (const slot of Object.keys(RT)) {
            const rt = RT[slot];
            if (rt.mutedByPolicy) {
                rt.mutedByPolicy = false;
                try {
                    rt.el.muted = false;
                } catch (e) {
                    // ignore
                }
            }
        }
    };
    document.addEventListener("keydown", onUserGesture);
    document.addEventListener("mousedown", onUserGesture);
    document.addEventListener("touchend", onUserGesture);

    // play() ที่ถูก pause()/load() ขัดจะโยน AbortError — ไม่ใช่ความผิดพลาดของเกม
    window.addEventListener("unhandledrejection", ev => {
        const r = ev.reason;
        if (r && r.name === "AbortError" && /play\(\)/.test(String(r.message))) {
            ev.preventDefault();
        }
    });

    //-------------------------------------------------------------------------
    // public API
    //-------------------------------------------------------------------------
    const buildState = args => {
        const layer = pick(String(args.layer || "ground"), ["ground", "bottom", "above", "top", "custom"], "ground");
        const targetOpacity = clamp(num(args.opacity, 255), 0, 255);
        const fadeIn = Math.max(0, num(args.fadeIn, 0));
        return {
            token: newToken(),
            slot: clamp(Math.round(num(args.slot, 1)), 1, 9),
            file: String(args.file || "").trim(),
            loop: bool(args.loop, true),
            z: layer === "custom" ? num(args.z, Z_PRESET.ground) : Z_PRESET[layer],
            fit: pick(String(args.fit || "cover"), ["cover", "contain", "stretch", "none"], "cover"),
            scale: Math.max(1, num(args.scale, 100)),
            scroll: pick(String(args.scroll || "screen"), ["screen", "map"], "screen"),
            ox: num(args.offsetX, 0),
            oy: num(args.offsetY, 0),
            opacity: fadeIn > 0 ? 0 : targetOpacity,
            targetOpacity,
            fadeStep: fadeIn > 0 ? targetOpacity / fadeIn : 255,
            blend: pick(String(args.blend || "normal"), Object.keys(BLEND), "normal"),
            volume: clamp(num(args.volume, 100), 0, 100),
            rate: clamp(num(args.rate, 1) || 1, 0.1, 4),
            onEnd: pick(String(args.onEnd || "keep"), ["keep", "remove"], "keep"),
            endSwitch: Math.max(0, Math.round(num(args.endSwitch, 0))),
            keepOnTransfer: bool(args.keepOnTransfer, false),
            lock: bool(args.lock, false),
            bridge: false,
            paused: false,
            ended: false,
            stopping: false,
            time: 0
        };
    };

    const slotsOf = slot => {
        const s = states();
        if (!s) return [];
        slot = Math.round(num(slot, 1));
        return slot === 0 ? Object.keys(s) : s[slot] ? [String(slot)] : [];
    };

    const API = {
        play(args) {
            const st = buildState(args || {});
            if (!st.file) {
                console.warn(PLUGIN + ": ไม่ได้ระบุชื่อไฟล์วิดีโอ");
                return null;
            }
            const s = states();
            if (!s) return null;
            if (s[st.slot]) kill(st.slot);
            s[st.slot] = st;
            ensure(st.slot, st);
            return st;
        },
        // รับช่วง <video> ที่เล่นอยู่แล้ว (เช่นวิดีโอหน้า Title) มาเป็นชั้นภาพต่อที่เวลาเดิม
        adopt(el, args) {
            if (!el || typeof el.play !== "function" || el._lrDead) return null;
            args = args || {};
            const st = buildState(args);
            st.file = String(args.file || st.file || "").trim();
            st.bridge = bool(args.bridge, true);
            st.keepOnTransfer = bool(args.keepOnTransfer, true);
            st.time = el.currentTime || 0;
            st.ended = !!el.ended;
            const s = states();
            if (!s) return null;
            if (s[st.slot]) kill(st.slot);
            s[st.slot] = st;
            createRuntime(st.slot, st, el);
            return st;
        },
        // วางสไปรต์ของช่องนั้นไว้ล่างสุดของฉากอื่น (ไม่ใช่แผนที่) เช่นหน้าคำคม
        attach(scene, slot, opts) {
            if (!scene || !scene.addChildAt) return null;
            const sp = new Sprite_LRVideoScreen(String(Math.round(num(slot, 1))), opts || {});
            scene.addChildAt(sp, 0);
            sp.update();
            return sp;
        },
        isBridging() {
            return Object.keys(RT).some(k => RT[k].bridged);
        },
        stop(slot, fadeOut) {
            fadeOut = Math.max(0, num(fadeOut, 0));
            const s = states();
            for (const key of slotsOf(slot)) {
                const st = s[key];
                if (fadeOut > 0 && st.opacity > 0) {
                    st.stopping = true;
                    st.targetOpacity = 0;
                    st.fadeStep = Math.max(0.01, st.opacity / fadeOut);
                } else {
                    kill(key);
                    delete s[key];
                }
            }
        },
        pause(slot) {
            for (const key of slotsOf(slot)) states()[key].paused = true;
        },
        resume(slot) {
            for (const key of slotsOf(slot)) {
                const st = states()[key];
                st.paused = false;
                if (st.ended) API.restart(key);
            }
        },
        restart(slot) {
            for (const key of slotsOf(slot)) {
                const st = states()[key];
                st.ended = false;
                st.time = 0;
                const rt = RT[key];
                if (rt && rt.ready) {
                    try {
                        rt.el.currentTime = 0;
                    } catch (e) {
                        // ignore
                    }
                    rt.needUpload = true;
                }
            }
        },
        adjust(slot, opts) {
            opts = opts || {};
            for (const key of slotsOf(slot)) {
                const st = states()[key];
                if (st.stopping) continue;
                const opacity = num(opts.opacity, -1);
                if (opacity >= 0) {
                    const fade = Math.max(0, num(opts.fade, 0));
                    st.targetOpacity = clamp(opacity, 0, 255);
                    st.fadeStep = fade > 0 ? Math.max(0.01, Math.abs(st.targetOpacity - st.opacity) / fade) : 255;
                }
                const volume = num(opts.volume, -1);
                if (volume >= 0) st.volume = clamp(volume, 0, 100);
                const rate = num(opts.rate, 0);
                if (rate > 0) st.rate = clamp(rate, 0.1, 4);
                if (bool(opts.restart, false)) API.restart(key);
            }
        },
        isActive(slot) {
            return !!state(Math.round(num(slot, 1)));
        },
        isReady(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            return !!(rt && rt.ready && !rt.error);
        },
        isPlaying(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            return !!(rt && rt.ready && !rt.el.paused && !rt.el.ended);
        },
        hasError(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            return !!(rt && rt.error);
        },
        currentTime(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            return rt ? rt.el.currentTime || 0 : 0;
        },
        duration(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            const d = rt ? rt.el.duration : 0;
            return Number.isFinite(d) ? d : 0;
        },
        element(slot) {
            const rt = RT[Math.round(num(slot, 1))];
            return rt ? rt.el : null;
        },
        state,
        killAll
    };
    window.LR_VideoLayer = API;

    //-------------------------------------------------------------------------
    // per-frame driver (runs in every scene, so menus/battles pause correctly)
    //-------------------------------------------------------------------------
    const updateAll = () => {
        const scene = SceneManager._scene;
        if (!scene || scene instanceof Scene_Boot) {
            killAll();
            return;
        }
        const s = $gameMap ? states() : null;
        const onTitle = scene instanceof Scene_Title;
        for (const slot of Object.keys(RT)) {
            if (!s || !s[slot] || s[slot].token !== RT[slot].token) kill(slot);
            else if (onTitle && !s[slot].bridge) kill(slot); // กลับหน้า Title → ล้าง (เว้นวิดีโอที่กำลังรับช่วงไปเปิดเกม)
        }
        if (!s) return;
        const onMap = scene instanceof Scene_Map;
        const coreVideo = Video.isPlaying();
        for (const slot of Object.keys(s)) {
            const st = s[slot];
            if (onTitle && !st.bridge) continue;
            if (st.opacity !== st.targetOpacity) {
                const step = st.fadeStep > 0 ? st.fadeStep : 255;
                st.opacity =
                    st.opacity < st.targetOpacity
                        ? Math.min(st.targetOpacity, st.opacity + step)
                        : Math.max(st.targetOpacity, st.opacity - step);
            }
            if (st.stopping && st.opacity <= 0) {
                kill(slot);
                delete s[slot];
                continue;
            }
            const rt = RT[slot];
            if (!rt) continue; // สร้างตอนสไปรต์บนแผนที่ต้องการ
            poll(rt);
            const el = rt.el;
            if (el.ended && !st.ended) {
                st.ended = true;
                if (st.endSwitch > 0) $gameSwitches.setValue(st.endSwitch, true);
                if (st.onEnd === "remove") {
                    kill(slot);
                    delete s[slot];
                    continue;
                }
            }
            const shouldPlay =
                rt.ready &&
                !rt.error &&
                !st.paused &&
                !st.ended &&
                !coreVideo &&
                (onMap || st.bridge || !PAUSE_OUTSIDE);
            if (shouldPlay) {
                if (el.paused && !rt.playP) safePlay(rt);
            } else if (!el.paused && !rt.playP) {
                el.pause();
            }
            let vol = clamp(st.volume / 100, 0, 1);
            if (USE_BGM) vol *= clamp(AudioManager.bgmVolume / 100, 0, 1);
            if (Math.abs(el.volume - vol) > 0.005) el.volume = vol;
            const mute = vol <= 0 || rt.mutedByPolicy;
            if (el.muted !== mute) el.muted = mute;
            if (el.playbackRate !== st.rate) el.playbackRate = st.rate;
            if (rt.ready && !el.ended) st.time = el.currentTime;
            if (st.bridge) {
                // ยังไม่มีสไปรต์ของเราวาดในเฟรมนี้ (เช่นช่วงท้ายหน้า Title ที่สไปรต์เดิมยังใช้เท็กซ์เจอร์ร่วมอยู่)
                if (rt.drawFrame !== Graphics.frameCount) upload(rt);
                if (rt.bridged) bridgeStyle(rt, st);
            }
        }
    };

    // ฉากกำลังจะเปลี่ยน → วิดีโอที่กำลังรับช่วงให้แสดงทับจอไว้ก่อน จนกว่าฉากใหม่จะวาดเอง
    const _Scene_Base_terminate = Scene_Base.prototype.terminate;
    Scene_Base.prototype.terminate = function() {
        _Scene_Base_terminate.call(this);
        const s = $gameMap ? states() : null;
        if (!s) return;
        for (const slot of Object.keys(s)) {
            if (s[slot].bridge) bridgeShow(ensure(slot, s[slot]), s[slot]);
        }
    };

    const _Scene_Base_update = Scene_Base.prototype.update;
    Scene_Base.prototype.update = function() {
        _Scene_Base_update.call(this);
        updateAll();
    };

    // ออกจากแผนที่ไปเมนู/ต่อสู้ → หยุดทันที (ไม่รอให้ฉากถัดไปเริ่ม) ภาพที่ค้างจะถูกใช้เป็นพื้นหลังเมนู
    const _Scene_Map_terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        _Scene_Map_terminate.call(this);
        if (PAUSE_OUTSIDE && !SceneManager.isNextScene(Scene_Map)) {
            for (const slot of Object.keys(RT)) {
                const rt = RT[slot];
                if (!rt.el.paused && !rt.playP) rt.el.pause();
            }
        }
    };

    //-------------------------------------------------------------------------
    // Sprite_LRVideoLayer — child of the tilemap, sorted by z like characters
    //-------------------------------------------------------------------------
    class Sprite_LRVideoLayer extends Sprite {
        constructor(slot) {
            super();
            this._slot = slot;
            this._rt = null;
            this._token = null;
            this._baseX = 0;
            this._baseY = 0;
            this.z = Z_PRESET.ground;
            this.visible = false;
        }

        bindRuntime(rt) {
            if (this._rt === rt) return;
            if (this._rt) this._rt.sprites.delete(this);
            this._rt = rt;
            this._token = rt ? rt.token : null;
            this.texture = rt ? rt.tex : PIXI.Texture.EMPTY;
            if (rt) rt.sprites.add(this);
        }

        isScreenSprite() {
            return false;
        }

        update() {
            super.update();
            const st = state(this._slot);
            if (!st) {
                this.bindRuntime(null);
                this.visible = false;
                return;
            }
            const rt = ensure(this._slot, st);
            this.bindRuntime(rt);
            poll(rt);
            this.z = st.z;
            this.opacity = this._opacityOverride >= 0 ? this._opacityOverride : st.opacity;
            this.blendMode = BLEND[st.blend] ?? PIXI.BLEND_MODES.NORMAL;
            this.visible = rt.ready && !rt.error && this.opacity > 0;
            if (!this.visible) return;
            upload(rt);
            rt.drawFrame = Graphics.frameCount;
            // ซ่อนตัวทับจอเมื่อฉากนี้เริ่มวาดจริงแล้วเท่านั้น (บางปลั๊กอินอัปเดต spriteset ก่อนฉากเริ่ม)
            if (st.bridge && SceneManager._scene && SceneManager._scene.isStarted()) {
                if (this.isScreenSprite()) bridgeHide(rt); // ฉากอื่นวาดเอง → ซ่อนตัวทับจอไว้ก่อน
                else bridgeEnd(rt, st); // ถึงแผนที่แล้ว → จบการรับช่วง
            }
            this.layout(st, rt);
        }

        layout(st, rt) {
            const vw = rt.el.videoWidth;
            const vh = rt.el.videoHeight;
            if (!vw || !vh) return;
            let W, H;
            if (st.scroll === "map" && !this.isScreenSprite()) {
                W = $gameMap.width() * $gameMap.tileWidth();
                H = $gameMap.height() * $gameMap.tileHeight();
            } else {
                W = Graphics.width;
                H = Graphics.height;
            }
            let sx, sy;
            switch (st.fit) {
                case "contain":
                    sx = sy = Math.min(W / vw, H / vh);
                    break;
                case "stretch":
                    sx = W / vw;
                    sy = H / vh;
                    break;
                case "none":
                    sx = sy = st.scale / 100;
                    break;
                default:
                    sx = sy = Math.max(W / vw, H / vh);
            }
            this.scale.set(sx, sy);
            this._baseX = Math.round((W - vw * sx) / 2 + st.ox);
            this._baseY = Math.round((H - vh * sy) / 2 + st.oy);
            if (st.scroll !== "map" || this.isScreenSprite()) {
                this.x = this._baseX;
                this.y = this._baseY;
                // v1.2 lock: หักล้างการซูม/เลื่อนของชั้นแม่ (กล้องแมพ) ให้ภาพพอดีจอเสมอ
                if (st.lock && !this.isScreenSprite() && this.parent && this.parent.worldTransform) {
                    const inv = this.parent.worldTransform.clone().invert();
                    const p = inv.apply(new PIXI.Point(this._baseX, this._baseY));
                    this.x = p.x;
                    this.y = p.y;
                    this.scale.set(sx * inv.a, sy * inv.d);
                }
            }
        }

        updatePosition(ox, oy) {
            const st = state(this._slot);
            if (!st || st.scroll !== "map" || this.isScreenSprite()) return;
            this.x = -ox + this._baseX;
            this.y = -oy + this._baseY;
        }

        destroy() {
            this.bindRuntime(null);
            super.destroy();
        }
    }
    Sprite_LRVideoLayer.prototype._opacityOverride = -1;

    // สไปรต์แบบยึดหน้าจอ สำหรับวางในฉากอื่น (หน้าคำคม ฯลฯ) ผ่าน LR_VideoLayer.attach
    class Sprite_LRVideoScreen extends Sprite_LRVideoLayer {
        constructor(slot, opts) {
            super(slot);
            const o = num(opts.opacity, -1);
            this._opacityOverride = o >= 0 ? clamp(o, 0, 255) : -1;
        }
        isScreenSprite() {
            return true;
        }
    }
    window.Sprite_LRVideoLayer = Sprite_LRVideoLayer;
    window.Sprite_LRVideoScreen = Sprite_LRVideoScreen;

    //-------------------------------------------------------------------------
    // Spriteset_Map
    //-------------------------------------------------------------------------
    const _Spriteset_Map_createLowerLayer = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _Spriteset_Map_createLowerLayer.call(this);
        this._lrvSprites = {};
        this.lrvSync();
    };

    Spriteset_Map.prototype.lrvSync = function() {
        const s = states() || {};
        for (const slot of Object.keys(this._lrvSprites)) {
            if (!s[slot]) {
                const sp = this._lrvSprites[slot];
                this._tilemap.removeChild(sp);
                sp.destroy();
                delete this._lrvSprites[slot];
            }
        }
        for (const slot of Object.keys(s)) {
            if (!this._lrvSprites[slot]) {
                const sp = new Sprite_LRVideoLayer(slot);
                this._lrvSprites[slot] = sp;
                this._tilemap.addChild(sp);
            }
        }
    };

    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        if (this._lrvSprites) this.lrvSync();
        _Spriteset_Map_update.call(this);
    };

    // วางตำแหน่งหลัง origin ของ tilemap อัปเดตแล้ว (โหมดยึดกับแผนที่)
    const _Spriteset_Map_updateTilemap = Spriteset_Map.prototype.updateTilemap;
    Spriteset_Map.prototype.updateTilemap = function() {
        _Spriteset_Map_updateTilemap.call(this);
        if (!this._lrvSprites) return;
        const ox = Math.ceil(this._tilemap.origin.x);
        const oy = Math.ceil(this._tilemap.origin.y);
        for (const slot of Object.keys(this._lrvSprites)) {
            this._lrvSprites[slot].updatePosition(ox, oy);
        }
    };

    //-------------------------------------------------------------------------
    // Scene_Map — wait (bounded) for videos restored from save/transfer
    //-------------------------------------------------------------------------
    const _Scene_Map_isReady = Scene_Map.prototype.isReady;
    Scene_Map.prototype.isReady = function() {
        const ready = _Scene_Map_isReady.call(this);
        if (!ready || WAIT_SCENE <= 0) return ready;
        const s = states();
        if (!s) return ready;
        for (const slot of Object.keys(s)) {
            const rt = ensure(slot, s[slot]);
            if (!rt) continue;
            poll(rt);
            if (!rt.ready && !rt.error && rt.waitFrames < WAIT_SCENE) {
                rt.waitFrames++;
                return false;
            }
        }
        return true;
    };

    //-------------------------------------------------------------------------
    // Game_Map — map transfer clears layers unless keepOnTransfer
    //-------------------------------------------------------------------------
    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        const s = this._lrVideoLayers;
        if (s) {
            for (const slot of Object.keys(s)) {
                if (!s[slot].keepOnTransfer || s[slot].stopping) {
                    kill(slot);
                    delete s[slot];
                }
            }
        }
        _Game_Map_setup.call(this, mapId);
    };

    //-------------------------------------------------------------------------
    // Game_Interpreter — wait modes + plugin commands
    //-------------------------------------------------------------------------
    const _Game_Interpreter_updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode !== WAIT_MODE) return _Game_Interpreter_updateWaitMode.call(this);
        const w = this._lrvWait;
        let waiting = false;
        if (w) {
            const st = state(w.slot);
            const rt = st ? ensure(w.slot, st) : null;
            if (st && rt) {
                poll(rt);
                w.frames++;
                for (const kind of w.kinds) {
                    if (kind === "load" && !rt.ready && !rt.error && w.frames < LOAD_TIMEOUT) waiting = true;
                    if (kind === "end" && !st.ended && !rt.error && !st.loop && w.frames < LOAD_TIMEOUT + 36000) waiting = true;
                    if (kind === "stop") waiting = true;
                }
            }
        }
        if (!waiting) {
            this._waitMode = "";
            this._lrvWait = null;
        }
        return waiting;
    };

    Game_Interpreter.prototype.lrvWaitFor = function(slot, kinds) {
        if (!kinds.length) return;
        this._lrvWait = { slot: String(slot), kinds, frames: 0 };
        this.setWaitMode(WAIT_MODE);
    };

    PluginManager.registerCommand(PLUGIN, "play", function(args) {
        const st = API.play(args);
        if (!st) return;
        const kinds = [];
        if (bool(args.waitLoad, true)) kinds.push("load");
        if (bool(args.waitEnd, false)) {
            if (st.loop) console.warn(PLUGIN + ": 'รอจนวิดีโอจบ' ใช้กับวิดีโอวนซ้ำไม่ได้ (ข้ามการรอ)");
            else kinds.push("end");
        }
        this.lrvWaitFor(st.slot, kinds);
    });

    PluginManager.registerCommand(PLUGIN, "stop", function(args) {
        const slot = Math.round(num(args.slot, 1));
        const fade = Math.max(0, num(args.fadeOut, 0));
        const targets = slotsOf(slot);
        API.stop(slot, fade);
        if (fade > 0 && bool(args.wait, false) && targets.length) {
            this.lrvWaitFor(targets[0], ["stop"]);
        }
    });

    PluginManager.registerCommand(PLUGIN, "pause", function(args) {
        API.pause(num(args.slot, 1));
    });

    PluginManager.registerCommand(PLUGIN, "resume", function(args) {
        API.resume(num(args.slot, 1));
    });

    PluginManager.registerCommand(PLUGIN, "adjust", function(args) {
        API.adjust(num(args.slot, 1), {
            opacity: args.opacity,
            fade: args.fade,
            volume: args.volume,
            rate: args.rate,
            restart: args.restart
        });
    });
})();
