//=============================================================================
// LR_LevelUpShow.js  v1.4  (2026-11-01)
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [LR] หน้าเลเวลอัป (VisuMZ VictoryAftermath): เพลง ME + ภาพตัวละครกรอบทองฝั่งซ้าย
 * @author LightRuk
 * @base VisuMZ_3_VictoryAftermath
 * @orderAfter VisuMZ_3_VictoryAftermath
 *
 * @param Me
 * @text เพลงตอนเลเวลอัป (ME)
 * @type file
 * @dir audio/me
 * @default LevelUp2_mes
 *
 * @param MeVolume
 * @text ความดัง ME
 * @type number
 * @max 100
 * @default 90
 *
 * @param Busts
 * @text ภาพตัวละคร (img/pictures)
 * @desc รหัสนักแสดง=ไฟล์@คอลัมน์xแถว:ช่อง คั่นด้วย ; ใส่ /sN = ใช้เมื่อสวิตช์ N เปิด ; ภาพเคลื่อนไหว: @6x5*30/10 (30 เฟรม 10 fps วนลูป) ; ไม่มีในรายการ = ใช้รูปหน้า
 * @default 1=Clap3D_Khankhak@8x6*48/15;1/s1=Bust_anim_Khankhak_Human@3x2:0;3=Clap3D_Kampang@8x6*48/15;4=Bust_anim_Boonma@3x2:1
 *
 * @param FrameBlend
 * @text ผสมเฟรมให้ลื่น (v1.3)
 * @desc ภาพเคลื่อนไหว (เช่น Clap3D 15 fps) ซ้อนเฟรมถัดไปแบบค่อย ๆ จาง 0 = ปิด, 1 = ผสมตลอด, 0.5 = เฉพาะครึ่งท้ายของแต่ละเฟรม
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.5
 *
 * @param Width
 * @text ความกว้างพื้นที่ภาพ (px)
 * @type number
 * @default 260
 *
 * @help
 * ทำงานตอนหน้า "เลเวลอัป" ของ VisuMZ_3_VictoryAftermath แสดงทีละคน:
 *  - เล่น ME (ค่าเริ่ม LevelUp2_mes) ; BGM ชนะหยุดชั่วคราวแล้วเล่นต่อเอง
 *  - ภาพตัวละครเลื่อนเข้าจากซ้าย ในกรอบทองลายกนก + ป้าย "LEVEL UP!"
 *  - ค่าที่เพิ่มขึ้น (HP/MP/พลังโจมตี ฯลฯ) ยังเป็นตารางเดิมของ VisuMZ ฝั่งขวา
 * ภาพแบบชีต (เช่น Bust_anim_*) ระบุ คอลัมน์xแถว:ช่อง (ช่องเริ่มที่ 0 นับซ้าย→ขวา บน→ล่าง)
 * ไม่มีภาพในรายการ = ใช้รูปหน้าตัวละครขยาย
 * v1.4: กล่อง "ได้เรียนรู้ท่าใหม่" ของ VisuMZ ถูกการ์ดบัง → ซ่อนกล่องเดิม แล้วแสดงแผงท่าใหม่ของเราเอง
 *       ที่มุมขวาล่าง (ใต้ตารางค่าพลัง) กรอบทองเข้าชุดกับการ์ด ; คำพูดตอนได้ท่าใหม่ยังเหมือนเดิม
 * v1.3.1: โหลดภาพตัวละครล่วงหน้าตั้งแต่เริ่มการต่อสู้ (ไม่ต้องรอตอนเลเวลอัป) และการ์ดจะโผล่เมื่อภาพพร้อมแล้วเท่านั้น
 *         (เดิมเห็นการ์ดว่างมืดก่อน แล้วภาพเด้งขึ้นสว่าง + กระตุกตอนถอดรหัสภาพใหญ่)
 * v1.3: แยกชั้น (พื้นหลังการ์ด / ภาพตัวละคร / กรอบทอง+ป้าย) — ภาพเคลื่อนไหวเปลี่ยนแค่เฟรมของสไปรต์
 *       ไม่ต้องวาดการ์ดใหม่ทั้งใบทุกเฟรม (เบาลงบนมือถือ) + ผสมเฟรมถัดไปให้ลื่น (FrameBlend)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_LevelUpShow");
    const ME = String(P.Me === undefined ? "LevelUp2_mes" : P.Me);
    const ME_VOL = Number(P.MeVolume || 90);
    const AREA_W = Number(P.Width || 260);
    const FBLEND = Math.max(0, Math.min(1, P.FrameBlend === undefined || P.FrameBlend === "" ? 0.5 : Number(P.FrameBlend)));
    const blendW = frac => { if (FBLEND <= 0) return 0; const a = 1 - FBLEND, x = Math.max(0, Math.min(1, (frac - a) / Math.max(0.0001, FBLEND))); return x * x * (3 - 2 * x); };
    const BUSTS = [];
    String(P.Busts === undefined ? "1=Clap3D_Khankhak@8x6*48/15;1/s1=Bust_anim_Khankhak_Human@3x2:0;3=Clap3D_Kampang@8x6*48/15;4=Bust_anim_Boonma@3x2:1" : P.Busts)
        .split(";").forEach(s => {
            const m = s.trim().match(/^(\d+)(?:\/s(\d+))?=([^@:]+)(?:@(\d+)x(\d+)(?:\*(\d+)(?:\/(\d+))?)?)?(?::(\d+))?$/);
            if (m) BUSTS.push({ id: +m[1], sw: +(m[2] || 0), file: m[3].trim(), cols: +(m[4] || 1), rows: +(m[5] || 1), frames: +(m[6] || 1), fps: +(m[7] || 10), cell: +(m[8] || 0) });
        });
    const bustOf = actor => {
        const list = BUSTS.filter(b => b.id === actor.actorId());
        return list.find(b => b.sw && $gameSwitches.value(b.sw)) || list.find(b => !b.sw) || null;
    };

    const GOLD = "#deba66", GOLDL = "#f7e2a0", GOLDD = "#806028";
    const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

    class Sprite_LRLevelUpBust extends Sprite {
        constructor() {
            super(new Bitmap(AREA_W, 384));
            this._actor = null; this._t = 0; this.opacity = 0;
            // v1.3 ชั้น: [การ์ดหลัง = bitmap ของสไปรต์นี้] → ตัวละคร (มาสก์มุมโค้ง) → กรอบทอง/ป้าย
            this._chrBox = new Sprite();
            this._chr = new Sprite(); this._chr2 = new Sprite(); this._chr2.visible = false;
            this._chrBox.addChild(this._chr); this._chrBox.addChild(this._chr2);
            this._chrMask = new PIXI.Graphics();
            this._front = new Sprite(new Bitmap(AREA_W, 384));
            this.addChild(this._chrBox); this.addChild(this._chrMask); this.addChild(this._front);
            this._chrBox.mask = this._chrMask;
        }
        setActor(actor) {
            this._actor = actor; this._t = 0;
            this.bitmap.clear();
            this._front.bitmap.clear(); this._chrBox.visible = false; this._geo = null;   // v1.3
            if (!actor) return;
            const b = bustOf(actor);
            const img = b ? ImageManager.loadPicture(b.file) : ImageManager.loadFace(actor.faceName());
            this._b = b; this._srcImg = img; this._fr = 0;   // v1.1 ภาพเคลื่อนไหว
            const draw = () => { if (this._actor === actor) { this._ready = true; this.redraw(actor, b, img, 0); } };
            this._ready = false;
            if (img.isReady()) draw(); else img.addLoadListener(draw);
        }
        redraw(actor, b, img, fr) {
            const bmp = this.bitmap, ctx = bmp.context, W = bmp.width, H = bmp.height;
            bmp.clear();
            this._front.bitmap.clear();
            const fx = 6, fy = 6, fw = W - 12, fh = H - 12;
            // แผงหลัง
            ctx.save();
            const g = ctx.createLinearGradient(0, fy, 0, fy + fh);
            g.addColorStop(0, "rgba(60,40,18,0.85)"); g.addColorStop(1, "rgba(14,9,6,0.92)");
            rr(ctx, fx, fy, fw, fh, 8); ctx.fillStyle = g; ctx.fill();
            // v1.2 ฉากหลังการ์ด = ส่วนหนึ่งของฉากต่อสู้ที่เพิ่งชนะ
            const ss = SceneManager._scene && SceneManager._scene._spriteset;
            const bbs = ss ? [ss._back1Sprite, ss._back2Sprite].map(sp => sp && sp.bitmap).filter(bm => bm && bm.isReady() && bm.width > 0) : [];
            if (bbs.length) {
                ctx.save(); rr(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 7); ctx.clip();
                for (const bm of bbs) {
                    const src = bm.canvas || bm._canvas || bm._image; if (!src) continue;
                    const sh = bm.height * 0.78, sw = sh * fw / fh, sx = (bm.width - sw) / 2, sy = bm.height * 0.08;
                    ctx.drawImage(src, sx, sy, sw, sh, fx, fy, fw, fh);
                }
                const dk = ctx.createLinearGradient(0, fy, 0, fy + fh);
                dk.addColorStop(0, "rgba(10,6,3,0.25)"); dk.addColorStop(0.6, "rgba(10,6,3,0.35)"); dk.addColorStop(1, "rgba(10,6,3,0.75)");
                ctx.fillStyle = dk; ctx.fillRect(fx, fy, fw, fh);
                ctx.restore();
            }
            const rg = ctx.createRadialGradient(W / 2, fy + fh * 0.42, 10, W / 2, fy + fh * 0.42, fh * 0.6);
            rg.addColorStop(0, "rgba(255,214,130,0.35)"); rg.addColorStop(1, "rgba(255,214,130,0)");
            ctx.fillStyle = rg; ctx.fill();
            ctx.restore();
            bmp._baseTexture.update();
            // ภาพตัวละคร (v1.3 = สไปรต์ ไม่วาดลงการ์ด)
            this.setupChr(actor, b, img, fx, fy, fw, fh);
            this._chrBox.visible = true;
            this.setChrFrame(fr || 0, -1, 0);
            // กรอบทอง 2 ชั้น + มุมกนก + ป้าย (ชั้นหน้า)
            const fb = this._front.bitmap;
            {
            const ctx = fb.context;
            ctx.save();
            rr(ctx, fx + 0.5, fy + 0.5, fw - 1, fh - 1, 8); ctx.lineWidth = 1.6; ctx.strokeStyle = GOLD; ctx.stroke();
            rr(ctx, fx + 4.5, fy + 4.5, fw - 9, fh - 9, 5); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(128,96,40,0.6)"; ctx.stroke();
            ctx.restore();
            if (window.LR_BattleUI) {
                const K = window.LR_BattleUI;
                K.kanok(ctx, fx + 6, fy + 6, 1, 1, GOLDL); K.kanok(ctx, fx + fw - 6, fy + 6, -1, 1, GOLDL);
                K.kanok(ctx, fx + 6, fy + fh - 6, 1, -1, GOLDL); K.kanok(ctx, fx + fw - 6, fy + fh - 6, -1, -1, GOLDL);
                K.laikhit(ctx, W / 2, fy + 0.5, 120, GOLDL);
            }
            // ป้าย LEVEL UP!
            const by = fy + fh - 34;
            ctx.save();
            const bg = ctx.createLinearGradient(fx, 0, fx + fw, 0);
            bg.addColorStop(0, "rgba(120,70,10,0)"); bg.addColorStop(0.5, "rgba(190,130,30,0.95)"); bg.addColorStop(1, "rgba(120,70,10,0)");
            ctx.fillStyle = bg; ctx.fillRect(fx, by, fw, 30);
            ctx.font = "bold 22px " + $gameSystem.mainFontFace(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.lineWidth = 4; ctx.strokeStyle = "rgba(40,20,4,0.95)"; ctx.strokeText("LEVEL UP!", W / 2, by + 15);
            const tg = ctx.createLinearGradient(0, by + 4, 0, by + 26); tg.addColorStop(0, "#fff8d8"); tg.addColorStop(1, "#ffc850");
            ctx.fillStyle = tg; ctx.fillText("LEVEL UP!", W / 2, by + 15);
            ctx.restore();
            }
            fb._baseTexture.update();
        }
        setupChr(actor, b, img, fx, fy, fw, fh) {
            const m = this._chrMask;
            m.clear(); m.beginFill(0xffffff); m.drawRoundedRect(fx + 3, fy + 3, fw - 6, fh - 6, 6); m.endFill();
            const c1 = this._chr, c2 = this._chr2;
            c1.bitmap = img; c2.bitmap = img;
            if (b) {
                const cw = img.width / b.cols, ch = img.height / b.rows;
                const s = Math.min((fw - 6) / cw, (fh - 6) / ch) * 1.08;
                const dw = cw * s, dh = ch * s;
                this._geo = { cols: b.cols, cw, ch, base: b.cell };
                [c1, c2].forEach(c => { c.scale.set(s, s); c.x = fx + (fw - dw) / 2; c.y = fy + fh - dh; });
            } else {
                const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
                const s = Math.min(fw - 30, fh - 30);
                this._geo = { cols: 4, cw: pw, ch: ph, base: actor.faceIndex() };
                [c1, c2].forEach(c => { c.scale.set(s / pw, s / ph); c.x = fx + (fw - s) / 2; c.y = fy + (fh - s) / 2; });
            }
        }
        setChrFrame(fr, nextFr, w) {
            const g = this._geo; if (!g) return;
            const put = (sp, f) => { const cell = g.base + f; sp.setFrame((cell % g.cols) * g.cw, Math.floor(cell / g.cols) * g.ch, g.cw, g.ch); };
            put(this._chr, fr);
            if (nextFr >= 0 && w > 0.01) { this._chr2.visible = true; put(this._chr2, nextFr); this._chr2.opacity = Math.round(255 * w); }
            else this._chr2.visible = false;
        }
        update() {
            super.update();
            const sc = SceneManager._scene, w = sc && sc._victoryLevelUpWindow;
            const on = !!(this._actor && w && w.visible && w.contentsOpacity > 0);
            if (this._ready || !this._actor) this._t++;   // v1.3.1 เริ่มนับเมื่อภาพพร้อม (สไลด์เข้าพร้อมภาพ)
            const B = this._b;
            if (B && B.frames > 1 && this._ready && this._actor) {
                const fpos = this._t * B.fps / 60, fr = Math.floor(fpos) % B.frames;
                const nx = (fr + 1) % B.frames, w = blendW(fpos - Math.floor(fpos));
                this._fr = fr;
                this.setChrFrame(fr, nx, w);
            }
            const target = on && this._ready ? Math.min(255, w.contentsOpacity) : 0;   // v1.3.1 ไม่โชว์การ์ดว่าง
            this.opacity += (target - this.opacity) * 0.35;
            const k = Math.min(1, this._t / 16), e = 1 - Math.pow(1 - k, 3);
            const cx = Math.round(Graphics.width * 0.2);
            this.x = Math.round(cx - this.bitmap.width / 2 - 40 * (1 - e));
            this.y = 40;
        }
    }
    window.Sprite_LRLevelUpBust = Sprite_LRLevelUpBust;

    // v1.4 แผง "ได้เรียนรู้ท่าใหม่" มุมขวาล่าง
    class Sprite_LRLevelUpSkills extends Sprite {
        constructor() {
            super(new Bitmap(540, 150));
            this.opacity = 0; this._list = null; this._t = 0;
        }
        redraw(list) {
            const b = this.bitmap, c = b.context, W = b.width;
            b.clear();
            const n = Math.min(4, list.length), rows = Math.ceil(n / 2), H = 52 + rows * 40;
            this._h = H;
            c.save();
            rr(c, 1, 1, W - 2, H - 2, 8);
            const g = c.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, "rgba(46,30,12,0.88)"); g.addColorStop(1, "rgba(14,9,6,0.92)");
            c.fillStyle = g; c.fill();
            c.lineWidth = 1.6; c.strokeStyle = GOLD; c.stroke();
            rr(c, 5.5, 5.5, W - 11, H - 11, 5); c.lineWidth = 1; c.strokeStyle = "rgba(128,96,40,0.6)"; c.stroke();
            c.restore();
            if (window.LR_BattleUI) {
                const K = window.LR_BattleUI;
                K.kanok(c, 6, 6, 1, 1, GOLDL); K.kanok(c, W - 6, 6, -1, 1, GOLDL);
                K.kanok(c, 6, H - 6, 1, -1, GOLDL); K.kanok(c, W - 6, H - 6, -1, -1, GOLDL);
            }
            b.fontFace = $gameSystem.mainFontFace(); b.fontBold = true; b.fontSize = 22;
            b.textColor = "#ffd27a"; b.outlineColor = "rgba(40,20,4,0.95)"; b.outlineWidth = 4;
            b.drawText("✦ ได้เรียนรู้ท่าใหม่ ✦", 0, 8, W, 34, "center");
            b.fontBold = false; b.fontSize = 21; b.textColor = "#ffffff"; b.outlineWidth = 3;
            const icons = ImageManager.loadSystem("IconSet");
            const pw = ImageManager.iconWidth, ph = ImageManager.iconHeight;
            for (let i = 0; i < n; i++) {
                const sk = list[i], col = i % 2, row = Math.floor(i / 2);
                const x = 24 + col * (W - 48) / 2, y = 48 + row * 40;
                const ix = sk.iconIndex;
                if (icons.isReady()) b.blt(icons, (ix % 16) * pw, Math.floor(ix / 16) * ph, pw, ph, x, y);
                b.drawText(sk.name, x + pw + 8, y, (W - 48) / 2 - pw - 12, ph, "left");
            }
            if (list.length > 4) { b.fontSize = 16; b.drawText("+ อีก " + (list.length - 4) + " ท่า", 0, H - 26, W - 18, 20, "right"); }
            if (!icons.isReady()) icons.addLoadListener(() => { if (this._list === list) this.redraw(list); });
        }
        update() {
            super.update();
            const sc = SceneManager._scene, w = sc && sc._victoryLevelUpWindow;
            const aw = w && (w._lrNewSkills ? w : w.children.find(ch => window.Window_VictoryLevelUpActor && ch instanceof Window_VictoryLevelUpActor));
            const list = (aw && aw._lrNewSkills) || null;
            if (list !== this._list) { this._list = list; this._t = 0; if (list && list.length) this.redraw(list); else this.bitmap.clear(); }
            const on = !!(list && list.length && w && w.visible && w.contentsOpacity > 0);
            if (on) this._t++;
            const target = on ? Math.min(255, w.contentsOpacity) : 0;
            this.opacity += (target - this.opacity) * 0.3;
            const k = Math.min(1, this._t / 16), e = 1 - Math.pow(1 - k, 3);
            this.x = Math.round(Graphics.width * 0.418 + 30 * (1 - e));
            this.y = Math.round(Graphics.height * 0.69);
        }
    }
    // ซ่อนกล่องท่าใหม่เดิมของ VisuMZ (ถูกการ์ดบัง) แต่เก็บรายการไว้ให้แผงของเรา
    if (window.Window_VictoryLevelUpActor && Window_VictoryLevelUpActor.prototype.drawNewLearnedSkills) {
        Window_VictoryLevelUpActor.prototype.drawNewLearnedSkills = function() {
            let list = [];
            try { list = (this.findNewSkills() || []).filter(Boolean); } catch (e) { list = []; }
            this._lrNewSkills = list;
        };
    }

    // v1.3.1 โหลดภาพการ์ดเลเวลอัปของทุกคนในทีมล่วงหน้าตั้งแต่เริ่มศึก (ถอดรหัสเสร็จก่อนจบศึก)
    const _sbStart = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function() {
        _sbStart.apply(this, arguments);
        try {
            const ids = $gameParty.members().map(a => a.actorId());
            const app = Graphics.app || Graphics._app, prep = app && app.renderer && app.renderer.plugins && app.renderer.plugins.prepare;
            BUSTS.filter(b => ids.includes(b.id)).forEach(b => {
                const bm = ImageManager.loadPicture(b.file);
                // ส่งภาพขึ้นการ์ดจอไว้ก่อน (ภาพใหญ่ ~10MB) ตอนเลเวลอัปจะไม่กระตุก
                if (prep) bm.addLoadListener(() => { try { if (bm.baseTexture) prep.upload(bm.baseTexture); } catch (e) { } });
            });
        } catch (e) { }
    };

    const _setup = Scene_Battle.prototype.setupVictoryLevelUpNextActor;
    if (!_setup) return;
    const _next = BattleManager.nextVictoryLevelUpActor;
    if (_next) BattleManager.nextVictoryLevelUpActor = function() {
        const a = _next.apply(this, arguments);
        this._lrLvActor = a || null;
        return a;
    };
    Scene_Battle.prototype.setupVictoryLevelUpNextActor = function() {
        _setup.apply(this, arguments);
        const actor = BattleManager._lrLvActor || null;
        if (!this._lrLvBust) { this._lrLvBust = new Sprite_LRLevelUpBust(); this.addChild(this._lrLvBust); }
        if (!this._lrLvSkills) { this._lrLvSkills = new Sprite_LRLevelUpSkills(); this.addChild(this._lrLvSkills); }   // v1.4
        this._lrLvBust.setActor(actor || null);
        if (actor && ME) AudioManager.playMe({ name: ME, volume: ME_VOL, pitch: 100, pan: 0 });
    };
})();
