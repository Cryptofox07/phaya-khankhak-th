/*:
 * @target MZ
 * @plugindesc v1.1 วาร์ปด้วยลูกโป่ง: ผู้เล่นจับลูกโป่งลอยขึ้น → ม่านดำปาดแบบ Star Wars → ลอยลงที่ปลายทาง
 * @author LR
 * @orderAfter LR_ParallaxLayers
 *
 * @param Balloon
 * @text ภาพลูกโป่ง (img/enemies)
 * @type file
 * @dir img/enemies
 * @default LR_GoldBalloon
 *
 * @param BalloonScale
 * @text ขนาดลูกโป่ง
 * @default 0.45
 *
 * @param RiseSe
 * @text เสียงตอนลอยขึ้น
 * @type file
 * @dir audio/se
 * @default Up4
 *
 * @param WipeSe
 * @text เสียงม่านปาด
 * @type file
 * @dir audio/se
 * @default Wind7
 *
 * @param LandSe
 * @text เสียงตอนแตะพื้น
 * @type file
 * @dir audio/se
 * @default Saint5
 *
 * @param HoldPose
 * @text ท่ายกมือจับลูกโป่ง (v1.1)
 * @desc ภาพเดินหัวทีม=ชีตท่าจับ:มือX:มือY (px จากเท้า) คั่นด้วย ; ชีต 3 ช่อง (ขาแกว่ง) ; ตัวที่ไม่มีในรายการใช้ภาพเดิม
 * @default $Khankhak_FrogKing=$Khankhak_FrogKing_Balloon:16:-48
 *
 * @command Go
 * @text วาร์ปด้วยลูกโป่ง
 * @desc ผู้เล่นลอยขึ้นพร้อมลูกโป่ง ม่านดำปาดผ่านจอ แล้วลอยลงที่จุดปลายทาง (อีเวนต์รอจนจบ)
 *
 * @arg mapId
 * @text แผนที่ปลายทาง
 * @type number
 * @default 2
 *
 * @arg x
 * @type number
 * @default 13
 *
 * @arg y
 * @type number
 * @default 5
 *
 * @arg dir
 * @text ทิศหลังลงพื้น (2 ล่าง 4 ซ้าย 6 ขวา 8 บน)
 * @type number
 * @default 2
 *
 * @arg wipeDir
 * @text ทิศม่านปาด
 * @type select
 * @option right
 * @option left
 * @option down
 * @option up
 * @default right
 *
 * @help
 * ลำดับ: ลูกโป่งโผล่เหนือหัว (20 เฟรม) → ลอยขึ้นช้า ๆ แล้วเร่ง (~70 เฟรม)
 *  → ม่านดำปาดเข้าจากซ้ายไปขวา (28 เฟรม) → ย้ายแมพ (ไม่เฟด) → ม่านปาดออกทางเดิม
 *  พร้อมผู้เล่นลอยลงจากฟ้า (~80 เฟรม) → ลูกโป่งหลุดลอยหายไป (~50 เฟรม)
 * - ผู้ติดตามถูกซ่อนระหว่างวาร์ปแล้วกลับมาตามเดิม
 * - v1.1 หัวทีมเปลี่ยนเป็นท่ายกมือจับเชือกลูกโป่ง (HoldPose) ตลอดช่วงลอย ขาแกว่งเบา ๆ
 *   เชือกออกจากกำมือ ; ปล่อยลูกโป่งตอนลงพื้นแล้วกลับเป็นท่าปกติ
 * - Script: LR_BalloonWarp.go(mapId, x, y, dir, wipeDir)
 */
(() => {
    "use strict";
    const NAME = "LR_BalloonWarp";
    const P = PluginManager.parameters(NAME);
    const IMG = String(P.Balloon || "LR_GoldBalloon");
    const BSC = Number(P.BalloonScale || 0.45);
    const se = n => { if (n) AudioManager.playSe({ name: n, volume: 85, pitch: 100, pan: 0 }); };
    const ease = u => u * u * (3 - 2 * u);
    const RISE = 320;   // px ที่ลอยขึ้นจนพ้นจอ (นับจากตำแหน่งยืน)
    // v1.1 ท่ายกมือจับลูกโป่ง
    const HOLD = {};
    String(P.HoldPose === undefined ? "$Khankhak_FrogKing=$Khankhak_FrogKing_Balloon:16:-48" : P.HoldPose).split(";").forEach(t => {
        const m = t.split("="); if (m.length < 2) return;
        const [sheet, hx, hy] = m[1].split(":").map(x => x.trim());
        if (sheet) HOLD[m[0].trim()] = { sheet, hx: Number(hx || 0), hy: Number(hy || -48) };
    });
    const leaderBase = () => { const a = $gameParty.leader(); return a ? a.characterName() : ""; };
    const holdNow = () => { const s = S(); return s && s.ph !== "release" ? HOLD[leaderBase()] || null : null; };
    const _pcn = Game_Player.prototype.characterName;
    Game_Player.prototype.characterName = function() { const h = holdNow(); return h ? h.sheet : _pcn.call(this); };
    const _ppat = Game_Player.prototype.pattern;
    Game_Player.prototype.pattern = function() {
        return holdNow() ? [0, 1, 0, 2][Math.floor(Graphics.frameCount / 18) % 4] : _ppat.call(this);
    };

    // สถานะเก็บใน $gameTemp (ไม่เข้าเซฟ) — อยู่ข้ามการย้ายแมพ
    const S = () => $gameTemp._lrBWarp || null;
    window.LR_BalloonWarp = {
        go(mapId, x, y, dir, wipeDir) {
            $gameTemp._lrBWarp = { ph: "appear", t: 0, mapId: Number(mapId), x: Number(x), y: Number(y), dir: Number(dir || 2),
                wd: String(wipeDir || "right"), float: 0, wipe: 0, bAlpha: 0, bDy: 0, foll: $gamePlayer.followers().isVisible() };
            $gamePlayer.followers().hide(); $gamePlayer.refresh();
            const h = HOLD[leaderBase()]; if (h) ImageManager.loadCharacter(h.sheet);
        },
        busy() { return !!S(); }
    };
    PluginManager.registerCommand(NAME, "Go", function(a) {
        LR_BalloonWarp.go(a.mapId, a.x, a.y, a.dir, a.wipeDir);
        this.setWaitMode("lrBalloonWarp");
    });
    const _uwm = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrBalloonWarp") { if (LR_BalloonWarp.busy()) return true; this._waitMode = ""; return false; }
        return _uwm.call(this);
    };
    // ผู้เล่นลอย: เลื่อนจอแนวตั้งของสไปรต์ผู้เล่น
    const _sy = Game_Player.prototype.screenY;
    Game_Player.prototype.screenY = function() {
        const s = S(); return _sy.call(this) - (s ? Math.round(s.float) : 0);
    };
    // ระหว่างวาร์ป ห้ามเดิน/เปิดเมนู
    const _cm = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() { return S() ? false : _cm.call(this); };

    // ---- ตัวควบคุมจังหวะ (ทำงานใน Scene_Map.update) ----
    function step() {
        const s = S(); if (!s) return;
        s.t++;
        switch (s.ph) {
            case "appear":   // ลูกโป่งค่อย ๆ โผล่ลงมาเหนือหัว
                s.bAlpha = Math.min(1, s.t / 16); s.bDy = 24 * (1 - ease(Math.min(1, s.t / 20)));
                if (s.t >= 26) { s.ph = "rise"; s.t = 0; se(P.RiseSe === undefined ? "Up4" : P.RiseSe); }
                break;
            case "rise": {   // ลอยขึ้น: ช้าก่อนแล้วเร่ง
                const u = Math.min(1, s.t / 80); s.float = RISE * u * u;
                if (s.t === 44) se(P.WipeSe === undefined ? "Wind7" : P.WipeSe);
                if (s.t >= 44) s.wipe = Math.min(1, (s.t - 44) / 28);
                if (s.t >= 44 + 28) { s.wipe = 1; s.ph = "transfer"; s.t = 0;
                    $gamePlayer.reserveTransfer(s.mapId, s.x, s.y, s.dir, 2); }
                break;
            }
            case "transfer":   // รอแมพใหม่พร้อม
                if (!$gamePlayer.isTransferring() && SceneManager._scene instanceof Scene_Map && SceneManager._scene.isStarted() && ImageManager.isReady()) {   // รอภาพแมพใหม่โหลดครบก่อนเปิดม่าน
                    s.ph = "land"; s.t = 0; s.float = RISE; $gamePlayer.setDirection(s.dir);
                }
                break;
            case "land": {   // ม่านปาดออก + ลอยลง
                s.wipe = 1 + Math.min(1, s.t / 28);   // 1→2 = ช่วงเปิด (ขอบเดินต่อทางเดิม)
                const u = Math.min(1, s.t / 84); s.float = RISE * (1 - ease(u));
                if (s.t >= 84) { s.float = 0; s.wipe = 0; s.ph = "release"; s.t = 0; se(P.LandSe === undefined ? "Saint5" : P.LandSe); }
                break;
            }
            case "release":   // ลูกโป่งหลุดลอยขึ้นแล้วจางหาย
                s.bDy = -120 * ease(Math.min(1, s.t / 50)); s.bAlpha = 1 - Math.min(1, s.t / 50);
                if (s.t >= 50) {
                    if (s.foll) $gamePlayer.followers().show();
                    $gamePlayer.followers().synchronize($gamePlayer.x, $gamePlayer.y, $gamePlayer.direction());
                    $gamePlayer.refresh(); $gameTemp._lrBWarp = null;
                }
                break;
        }
    }
    const _smu = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smu.call(this);
        if (this.isActive && this.isActive()) step();
    };

    // ---- ภาพ: ลูกโป่ง + เชือก (ในฉากแมพ) และม่านดำ (บนสุด) ----
    class Sprite_LRBWarp extends Sprite {
        constructor() {
            super();
            this._b = new Sprite(ImageManager.loadEnemy(IMG)); this._b.anchor.set(0.5, 1); this._b.scale.set(BSC);
            this._rope = new PIXI.Graphics();
            this.addChild(this._rope); this.addChild(this._b);
            this._ph = Math.random() * 6.28;
        }
        update() {
            super.update();
            const s = S(); this.visible = !!s && s.bAlpha > 0;
            if (!this.visible) return;
            const ps = SceneManager._scene._spriteset && SceneManager._scene._spriteset.findTargetSprite($gamePlayer);
            const hold = HOLD[leaderBase()];
            let hx = $gamePlayer.screenX(), hy = $gamePlayer.screenY() - 40;   // มือ/เหนือหัว
            const t = Graphics.frameCount, sw = Math.sin(t / 24 + this._ph) * 6;
            let bx = hx + sw, by = hy - 34 + s.bDy;
            if (hold) {   // v1.1 เชือกออกจากกำมือ ลูกโป่งลอยเหนือมงกุฎ
                const px = $gamePlayer.screenX(), py = $gamePlayer.screenY();
                bx = px + hold.hx * 0.5 + sw; by = py - 92 + s.bDy;
                hx = px + hold.hx; hy = py + hold.hy - 6;
            }
            this._b.x = bx; this._b.y = by; this._b.rotation = sw * 0.012; this._b.alpha = s.bAlpha;
            const g = this._rope; g.clear();
            if (s.ph !== "release") { g.lineStyle(1.5, 0x5a3a14, 0.85 * s.bAlpha); g.moveTo(hx, hy + 6); g.quadraticCurveTo(hx + sw * 0.4, hy - 14, bx, by - 2); }
            if (ps) ps.visible = true;
        }
    }
    class Sprite_LRWipe extends Sprite {
        constructor() {
            super(new Bitmap(Graphics.width, Graphics.height));
            this.bitmap.fillAll("black");
            this._edge = new Sprite(new Bitmap(48, 8)); // ขอบนุ่ม
            const c = this._edge.bitmap.context, gr = c.createLinearGradient(0, 0, 48, 0);
            gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gr; c.fillRect(0, 0, 48, 8); this._edge.bitmap.baseTexture.update();
            this._edge.scale.set(1, Graphics.height / 8);
            this.addChild(this._edge);
        }
        update() {
            super.update();
            const s = S(), w = s ? s.wipe : 0, W = Graphics.width, H = Graphics.height;
            this.visible = w > 0 && w < 2; if (!this.visible) return;
            // 0→1: ดำบุกเข้าจากซ้าย (กว้าง 0→W) ; 1→2: ดำถอยออกไปทางขวา (เริ่มที่ x 0→W)
            const dirR = !s || s.wd !== "left";
            const a = w <= 1 ? 0 : ease(w - 1), b = w <= 1 ? ease(w) : 1;
            const x0 = W * a, x1 = W * b;
            this.setFrame(0, 0, Math.max(1, Math.round(x1 - x0)), H);
            this.scale.x = dirR ? 1 : -1; this.x = dirR ? x0 : W - x0;
            this._edge.x = Math.round(x1 - x0); this._edge.visible = w < 1;
            this._edge.scale.x = 1;
        }
    }
    const _csm = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        this._lrBWarp = new Sprite_LRBWarp(); this.addChild(this._lrBWarp);
        _csm.call(this);
    };
    const _cdo = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _cdo.call(this);
        this._lrWipe = new Sprite_LRWipe(); this.addChild(this._lrWipe);
        for (const k in HOLD) if (k === leaderBase()) ImageManager.loadCharacter(HOLD[k].sheet);   // v1.1 โหลดท่าจับไว้ก่อน
    };
    // วาร์ประหว่างทาง: ไม่ให้ป้ายชื่อแมพ/เฟดปกติของ MZ ทับม่าน
    const _fadeIn = Scene_Map.prototype.fadeInForTransfer;
    Scene_Map.prototype.fadeInForTransfer = function() { if (S()) return; _fadeIn.call(this); };
    const _fadeOut = Scene_Map.prototype.fadeOutForTransfer;
    Scene_Map.prototype.fadeOutForTransfer = function() { if (S()) return; _fadeOut.call(this); };
})();
