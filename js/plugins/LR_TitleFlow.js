//=============================================================================
// LR_TitleFlow.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.0] กด New Game แล้ววิดีโอหน้า Title เล่นต่อเข้าคัตซีนเปิดเกมเลย ไม่มีจอดำ (สไตล์ DQ11)
 * @author LightRukGame
 * @orderAfter LR_TitleVideo
 * @orderAfter LR_TitleMenu
 * @orderAfter LR_QuoteScreen
 * @orderAfter LR_LoadingMeditate
 * @orderAfter LR_VideoLayer
 *
 * @param Enabled
 * @text เปิดใช้
 * @type boolean
 * @default true
 *
 * @param Slot
 * @text ช่องวิดีโอ (LR_VideoLayer)
 * @type number
 * @min 1
 * @max 9
 * @desc วิดีโอหน้า Title จะกลายเป็นชั้นภาพช่องนี้ในแผนที่แรก ใช้เลขนี้ตอนสั่ง ■ หยุด ในอีเวนต์เปิดเรื่อง
 * @default 1
 *
 * @param Layer
 * @text ชั้นภาพในแผนที่แรก
 * @type select
 * @option บนสุดของแผนที่ ใต้ Picture (top)
 * @value top
 * @option เหนือตัวละคร ใต้ Parallax/แสง/หมอก (above)
 * @value above
 * @option ใต้ตัวละคร เหนือภาพ Ground (ground)
 * @value ground
 * @default top
 *
 * @param OutroFrames
 * @text โลโก้/เมนูจางหาย (เฟรม)
 * @type number
 * @min 1
 * @max 600
 * @desc หลังกด New Game โลโก้ เมนู และประกายจะจางหายในเวลานี้ ส่วนวิดีโอกับเพลงเล่นต่อ
 * @default 36
 *
 * @param KeepTitleBgm
 * @text เพลง Title เล่นต่อในแผนที่แรก
 * @type boolean
 * @on เล่นต่อ (แนะนำ)
 * @off ให้แผนที่เปลี่ยนเพลงเอง
 * @desc เปิด = ไม่เล่น BGM อัตโนมัติของแผนที่แรก ให้อีเวนต์เปิดเรื่องสั่งเปลี่ยนเพลงเองตอนที่ต้องการ
 * @default true
 *
 * @param SkipFakeLoad
 * @text ข้ามโหลดเทียมของ LR_LoadingMeditate
 * @type boolean
 * @default true
 *
 * @help
 * ============================================================================
 *  LR_TitleFlow — ต่อฉากจากหน้า Title เข้าคัตซีนเปิดเกมแบบไม่ตัด
 * ============================================================================
 * ต้องใช้ร่วมกับ LR_TitleVideo (วิดีโอหน้า Title) และ LR_VideoLayer v1.1+
 * วางปลั๊กอินนี้ไว้ "หลัง" LR_TitleVideo, LR_TitleMenu, LR_QuoteScreen, LR_VideoLayer
 *
 * เมื่อผู้เล่นกด New Game:
 *   1. โลโก้ เมนู ประกาย จางหายตาม OutroFrames — วิดีโอและเพลง Title เล่นต่อ ไม่เฟดดำ
 *   2. วิดีโอตัวเดิม (เวลาเดิม) ถูกส่งต่อให้ LR_VideoLayer เป็นชั้นภาพช่อง Slot
 *      ระหว่างโหลดแผนที่แรก วิดีโอยังแสดงต่อเนื่องบนจอ (ไม่ค้าง ไม่มีตัวโหลด)
 *   3. ถ้า LR_QuoteScreen เปิด "ขึ้นตอนกด New Game" และตั้งพื้นหลังเป็นวิดีโอ
 *      คำคมจะขึ้นทับวิดีโอที่หรี่แสงแทนจอดำ
 *   4. แผนที่แรกเปิดโดยไม่เฟดจากดำ วิดีโออยู่บนสุด (ชั้น top) และเพลง Title ยังเล่นอยู่
 *      → ในอีเวนต์เปิดเรื่อง ใส่คำบรรยาย/แถบหนังทับวิดีโอได้เลย แล้วค่อยสั่ง
 *        LR_VideoLayer ■ หยุด (เฟดออก) พร้อม Flash Screen สีขาว = จังหวะ "ตื่น"
 *        และสั่งเปลี่ยนเพลงเองตรงนั้น
 *
 * ไม่กระทบ Continue / Options / การกลับมาหน้า Title (ทำงานแบบเดิม)
 * ถ้าวิดีโอหน้า Title ยังโหลดไม่เสร็จตอนกด New Game จะใช้วิธีเฟดดำแบบเดิมโดยอัตโนมัติ
 *
 * v1.0.0 (2026-10-05)
 */
(() => {
    "use strict";

    const PLUGIN = "LR_TitleFlow";
    const P = PluginManager.parameters(PLUGIN);
    const ENABLED = String(P.Enabled ?? "true") === "true";
    const SLOT = Math.min(9, Math.max(1, Number(P.Slot || 1)));
    const LAYER = ["top", "above", "ground"].includes(String(P.Layer)) ? String(P.Layer) : "top";
    const OUTRO = Math.max(1, Number(P.OutroFrames || 36));
    const KEEP_BGM = String(P.KeepTitleBgm ?? "true") === "true";
    const SKIP_FAKE = String(P.SkipFakeLoad ?? "true") === "true";

    const TV = PluginManager.parameters("LR_TitleVideo");
    const TITLE_FILE = String(TV.File || "Title_Loop");

    const canHandoff = scene => {
        if (!ENABLED || !window.LR_VideoLayer || typeof LR_VideoLayer.adopt !== "function") return false;
        const el = scene._lrVideo;
        return !!(el && !el._lrDead && el.readyState >= 2 && el.videoWidth > 0 && !el.error);
    };

    //-------------------------------------------------------------------------
    // Scene_Title
    //-------------------------------------------------------------------------
    const _commandNewGame = Scene_Title.prototype.commandNewGame;
    Scene_Title.prototype.commandNewGame = function() {
        if (!canHandoff(this)) return _commandNewGame.call(this);
        const el = this._lrVideo;
        // ให้ลำดับเดิมทำงาน (setupNewGame / ปิดเมนู / goto) แต่ไม่เฟดดำ ไม่หยุดเพลง
        const fadeOutAll = this.fadeOutAll;
        this.fadeOutAll = () => {};
        try {
            _commandNewGame.call(this);
        } finally {
            this.fadeOutAll = fadeOutAll;
        }
        const st = LR_VideoLayer.adopt(el, {
            file: TITLE_FILE,
            slot: SLOT,
            layer: LAYER,
            fit: "cover",
            loop: true,
            volume: 0,
            keepOnTransfer: true,
            bridge: true
        });
        if (!st) return; // รับช่วงไม่ได้ → ปล่อยให้เฟดตามปกติ (fadeOutAll ถูกข้ามไปแล้วแต่ฉากยังเปลี่ยนได้)
        this._lrVideo = null; // LR_TitleVideo จะไม่ทำลายวิดีโอตอน terminate
        this._lrFlowHandoff = true;
        this._lrFlowOutro = OUTRO;
        $gameTemp._lrTitleFlow = { keepBgm: KEEP_BGM, skipFade: true, skipFake: SKIP_FAKE };
    };

    const _isBusy = Scene_Title.prototype.isBusy;
    Scene_Title.prototype.isBusy = function() {
        return (this._lrFlowOutro > 0) || _isBusy.call(this);
    };

    const fadeSprite = (sp, k) => {
        if (!sp) return;
        sp.opacity = Math.min(sp.opacity, Math.round(255 * k));
    };

    const _update = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _update.call(this);
        if (!(this._lrFlowOutro > 0)) return;
        this._lrFlowOutro--;
        const k = this._lrFlowOutro / OUTRO;
        fadeSprite(this._lrLogo, k);
        fadeSprite(this._lrLogoGlow, k);
        fadeSprite(this._gameTitleSprite, k);
        fadeSprite(this._lrPress, k);
        if (this._lrSparks) this._lrSparks.alpha = Math.min(this._lrSparks.alpha, k);
        const w = this._commandWindow;
        if (w) {
            w.contentsOpacity = Math.min(w.contentsOpacity, Math.round(255 * k));
            w.opacity = Math.min(w.opacity, Math.round(255 * k));
            w.backOpacity = Math.min(w.backOpacity, Math.round(255 * k));
        }
    };

    const _terminate = Scene_Title.prototype.terminate;
    Scene_Title.prototype.terminate = function() {
        if (this._lrFlowHandoff && this._lrVideoSprite) {
            // ปล่อยเท็กซ์เจอร์ก่อน ไม่งั้น LR_TitleVideo จะทำลาย base texture ของวิดีโอที่รับช่วงไป
            this._lrVideoSprite.texture = PIXI.Texture.EMPTY;
        }
        _terminate.call(this);
    };

    //-------------------------------------------------------------------------
    // Scene_Map (แผนที่แรกหลังรับช่วง)
    //-------------------------------------------------------------------------
    const flow = () => ($gameTemp && $gameTemp._lrTitleFlow) || null;

    const _fadeInForTransfer = Scene_Map.prototype.fadeInForTransfer;
    Scene_Map.prototype.fadeInForTransfer = function() {
        const f = flow();
        if (f && f.skipFade) {
            f.skipFade = false;
            return;
        }
        _fadeInForTransfer.call(this);
    };

    const _autoplay = Game_Map.prototype.autoplay;
    Game_Map.prototype.autoplay = function() {
        const f = flow();
        if (f && f.keepBgm) {
            f.keepBgm = false;
            if ($dataMap.autoplayBgs) AudioManager.playBgs($dataMap.bgs);
            return;
        }
        _autoplay.call(this);
    };

    const _start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _start.call(this);
        if (flow()) $gameTemp._lrTitleFlow = null;
    };

    // โหลดเทียมของ LR_LoadingMeditate (ถ้ามี) — ข้ามเฉพาะแผนที่แรกหลังรับช่วง
    if (SKIP_FAKE) {
        const _create = Scene_Map.prototype.create;
        Scene_Map.prototype.create = function() {
            _create.call(this);
            const f = flow();
            if (f && f.skipFake && "_lrMinLoad" in this) this._lrMinLoad = false;
        };
    }

    // ระหว่างที่วิดีโอแสดงทับจอ ไม่ต้องโชว์ตัวบอกโหลด
    const _startLoading = Graphics.startLoading;
    Graphics.startLoading = function() {
        if (window.LR_VideoLayer && LR_VideoLayer.isBridging()) return;
        _startLoading.call(this);
    };
})();
