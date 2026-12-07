/*:
 * @target MZ
 * @plugindesc v1.1 เครดิตแบบเลื่อนขึ้น (Roll Credits) ใช้ข้อมูลเดียวกับ VisuMZ_4_CreditsPage + ปุ่มข้าม
 * @author LR
 * @orderAfter VisuMZ_4_CreditsPage
 *
 * @param ReplaceCreditsPage
 * @text ใช้แทนหน้าเครดิตเดิม (ปุ่มเครดิตหน้า Title)
 * @type boolean
 * @default true
 *
 * @param Speed
 * @text ความเร็วเลื่อน (px/เฟรม)
 * @default 0.8
 *
 * @param Bgm
 * @text เพลงระหว่างเครดิต (ว่าง = ใช้เพลงเดิม)
 * @type file
 * @dir audio/bgm
 * @default
 *
 * @param Logo
 * @text โลโก้ด้านบน (img/pictures)
 * @type file
 * @dir img/pictures
 * @default Title_Logo
 *
 * @param EndText
 * @text ข้อความปิดท้าย
 * @default ขอบคุณที่ร่วมผจญภัยกับพญาคันคาก
 *
 * @param SkipButton
 * @text ปุ่ม "ข้าม" มุมขวาบน
 * @type boolean
 * @desc แตะ/คลิกเพื่อข้ามเครดิต (นอกจาก Esc / ปุ่ม B)  ปิด = ข้ามได้ด้วย Esc/B เท่านั้น
 * @default true
 *
 * @param SkipText
 * @text ข้อความบนปุ่มข้าม
 * @default ข้าม ▶▶
 *
 * @param HintText
 * @text คำแนะนำด้านล่าง (ว่าง = ไม่แสดง)
 * @default กดค้าง = เร็วขึ้น   Esc / B = ข้าม
 *
 * @command Play
 * @text เล่นเครดิต (เช่น ตอนจบเกม)
 * @arg toTitle
 * @text จบแล้วกลับหน้า Title
 * @type boolean
 * @default true
 *
 * @help
 * ดึงข้อความจาก Plugin Parameter "Credits" ของ VisuMZ_4_CreditsPage
 * แก้เครดิตที่เดียว ใช้ได้ทั้งสองแบบ
 * ระหว่างเลื่อน: กด OK ค้าง (หรือแตะค้าง) = เร็วขึ้น, Cancel (Esc / ปุ่ม B บนมือถือ) = ออก
 * v1.1: ปุ่ม "ข้าม" มุมขวาบน แตะ/คลิกได้ + คำแนะนำด้านล่าง (ปิดได้ในพารามิเตอร์)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_RollCredits");
    const REPLACE = P.ReplaceCreditsPage !== "false";
    const SPEED = Number(P.Speed || 0.8);
    const BGM = P.Bgm || "";
    const LOGO = P.Logo === undefined ? "Title_Logo" : P.Logo;
    const END_TEXT = P.EndText || "ขอบคุณที่ร่วมผจญภัยกับพญาคันคาก";
    const SKIP_BTN = P.SkipButton === undefined ? true : P.SkipButton !== "false";
    const SKIP_TEXT = P.SkipText === undefined ? "ข้าม ▶▶" : String(P.SkipText);
    const HINT_TEXT = P.HintText === undefined ? "กดค้าง = เร็วขึ้น   Esc / B = ข้าม" : String(P.HintText);

    const sections = () => {
        const cp = PluginManager.parameters("VisuMZ_4_CreditsPage");
        const out = [];
        try {
            for (const s of JSON.parse(cp["Credits:arraystruct"] || "[]")) {
                const d = JSON.parse(s);
                let text = d["Text:json"] || '""';
                try { text = JSON.parse(text); } catch (e) {}
                out.push({ name: d["Name:str"] || "", text: String(text) });
            }
        } catch (e) { console.warn("LR_RollCredits:", e); }
        return out;
    };

    class Window_LRCreditDraw extends Window_Base {
        constructor() { super(new Rectangle(0, 0, 64, 64)); }
    }

    class Scene_LRRollCredits extends Scene_Base {
        prepare(toTitle) { this._toTitle = toTitle; }
        create() {
            super.create();
            const W = Graphics.width, H = Graphics.height;
            this._bg = new Sprite(new Bitmap(W, H)); this._bg.bitmap.fillAll("#05040a"); this.addChild(this._bg);
            const glow = new Sprite(new Bitmap(W, H)), c = glow.bitmap.context;
            const g = c.createRadialGradient(W / 2, H * 0.55, 20, W / 2, H * 0.55, W * 0.6);
            g.addColorStop(0, "rgba(120,80,30,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
            c.fillStyle = g; c.fillRect(0, 0, W, H); glow.bitmap.baseTexture.update(); this.addChild(glow);
            this._roll = new Sprite(); this.addChild(this._roll);
            this.buildRoll();
            // ขอบบนล่างจางลง
            const fade = new Sprite(new Bitmap(W, H)), fc = fade.bitmap.context;
            const fg = fc.createLinearGradient(0, 0, 0, H);
            fg.addColorStop(0, "rgba(5,4,10,1)"); fg.addColorStop(0.12, "rgba(5,4,10,0)"); fg.addColorStop(0.88, "rgba(5,4,10,0)"); fg.addColorStop(1, "rgba(5,4,10,1)");
            fc.fillStyle = fg; fc.fillRect(0, 0, W, H); fade.bitmap.baseTexture.update(); this.addChild(fade);
            this._y = H; this._out = -1;
            this.createSkipUi();
        }
        createSkipUi() {
            const W = Graphics.width, H = Graphics.height;
            const font = $gameSystem.mainFontFace();
            if (SKIP_BTN) {
                const bw = 150, bh = 44;
                const b = new Bitmap(bw, bh);
                const c = b.context;
                c.save();
                c.beginPath(); c.roundRect ? c.roundRect(1, 1, bw - 2, bh - 2, 10) : c.rect(1, 1, bw - 2, bh - 2);
                c.fillStyle = "rgba(20,14,30,0.75)"; c.fill();
                c.lineWidth = 2; c.strokeStyle = "rgba(230,195,106,0.9)"; c.stroke();
                c.restore();
                b.baseTexture.update();
                b.fontFace = font; b.fontSize = 22; b.textColor = "#f3dfb0"; b.outlineColor = "rgba(0,0,0,0.8)"; b.outlineWidth = 3;
                b.drawText(SKIP_TEXT, 0, 0, bw, bh, "center");
                const s = new Sprite(b);
                s.x = W - bw - 18; s.y = 16; s.opacity = 200;
                this._skipBtn = s; this.addChild(s);
            }
            if (HINT_TEXT) {
                const b = new Bitmap(Math.floor(W * 0.6), 32);
                b.fontFace = font; b.fontSize = 17; b.textColor = "#c9b98a"; b.outlineColor = "rgba(0,0,0,0.8)"; b.outlineWidth = 3;
                b.drawText(HINT_TEXT, 0, 0, b.width, 32, "left");
                const s = new Sprite(b); s.x = 18; s.y = H - 36; s.opacity = 170;
                this._hint = s; this._hintT = 0; this.addChild(s);
            }
        }
        skipTouched() {
            const s = this._skipBtn;
            if (!s || !TouchInput.isTriggered()) return false;
            const x = TouchInput.x, y = TouchInput.y;
            return x >= s.x - 10 && x <= s.x + s.width + 10 && y >= s.y - 10 && y <= s.y + s.height + 10;
        }
        buildRoll() {
            const W = Graphics.width, H = Graphics.height;
            const helper = new Window_LRCreditDraw();
            const lh = helper.lineHeight();
            const blocks = [];
            let y = 0;
            const SH = 2048;
            const fit = (yy, h) => (yy % SH) + h > SH ? Math.ceil(yy / SH) * SH : yy;
            if (LOGO) {
                const s = new Sprite(ImageManager.loadPicture(LOGO)); s.anchor.set(0.5, 0); s.x = W / 2; s.y = y; s.scale.set(0.6);
                this._roll.addChild(s); y += 300;
            }
            for (const sec of sections()) {
                y = fit(y, lh + 8); blocks.push({ y, kind: "head", text: sec.name }); y += lh * 2;
                for (const line of sec.text.split("\n")) { y = fit(y, lh + 8); blocks.push({ y, kind: "line", text: line }); y += lh; }
                y += lh * 2;
            }
            y += H * 0.3;
            y = fit(y, lh + 8); blocks.push({ y, kind: "end", text: END_TEXT }); y += lh * 2;
            this._endY = y;
            // วาดเป็นแผ่นสูงไม่เกิน 2048px ต่อแผ่น
            const sheetH = 2048;
            const sheets = [];
            const sheet = i => {
                if (!sheets[i]) {
                    const b = new Bitmap(W, sheetH); const sp = new Sprite(b); sp.y = i * sheetH;
                    this._roll.addChild(sp); sheets[i] = b;
                }
                return sheets[i];
            };
            for (const bl of blocks) {
                const b = sheet(Math.floor(bl.y / sheetH)), ly = bl.y % sheetH;
                helper.contents = b;
                helper.resetFontSettings();
                if (bl.kind === "head") {
                    b.fontSize = 30; b.textColor = "#e6c36a";
                    b.drawText("— " + bl.text + " —", 0, ly, W, lh + 8, "center");
                } else if (bl.kind === "end") {
                    b.fontSize = 28; b.textColor = "#ffffff";
                    b.drawText(bl.text, 0, ly, W, lh + 8, "center");
                } else if (bl.text.trim()) {
                    const w = helper.textSizeEx(bl.text).width;
                    helper.contents = b;
                    helper.drawTextEx(bl.text, Math.round((W - w) / 2), ly, W);
                }
            }
            helper.contents = new Bitmap(1, 1);
            this._helper = helper;
        }
        start() {
            super.start();
            if (BGM) AudioManager.playBgm({ name: BGM, volume: 90, pitch: 100, pan: 0 });
            this.startFadeIn(30, false);
        }
        update() {
            super.update();
            const H = Graphics.height;
            if (this._out < 0) {
                const skip = this.skipTouched();
                const fast = !skip && (Input.isPressed("ok") || TouchInput.isPressed());
                this._y -= SPEED * (fast ? 5 : 1);
                if (skip || Input.isTriggered("cancel") || TouchInput.isCancelled()) { SoundManager.playCancel(); this._out = 0; }
                if (this._skipBtn) this._skipBtn.opacity = skip ? 255 : 200;
                if (this._hint && ++this._hintT > 480) this._hint.opacity = Math.max(0, this._hint.opacity - 4); // คำแนะนำจางหายหลัง 8 วิ
                if (this._y + this._endY < H * 0.45) { this._hold = (this._hold || 0) + 1; this._y += SPEED * (fast ? 5 : 1); if (this._hold > 240) this._out = 0; }
            }
            this._roll.y = Math.round(this._y);
            if (this._out >= 0 && this._out++ === 0) { this.startFadeOut(45, false); if (BGM) AudioManager.fadeOutBgm(1); }
            if (this._out > 50 && !this._gone) {
                this._gone = true;
                if (this._toTitle) SceneManager.goto(Scene_Title); else SceneManager.pop();
            }
        }
        terminate() { super.terminate(); if (this._helper) this._helper.destroy(); }
    }
    window.Scene_LRRollCredits = Scene_LRRollCredits;

    PluginManager.registerCommand("LR_RollCredits", "Play", function(a) {
        const toTitle = a.toTitle !== "false";
        if (toTitle) SceneManager.goto(Scene_LRRollCredits); else SceneManager.push(Scene_LRRollCredits);
        SceneManager.prepareNextScene(toTitle);
    });

    if (REPLACE) {
        const _push = SceneManager.push;
        SceneManager.push = function(sceneClass) {
            if (typeof Scene_CreditsPage !== "undefined" && sceneClass === Scene_CreditsPage) sceneClass = Scene_LRRollCredits;
            _push.call(this, sceneClass);
        };
    }
})();
