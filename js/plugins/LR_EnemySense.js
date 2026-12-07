//=============================================================================
// LR_EnemySense.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0] สัมผัสศัตรู: ยันต์เตือนระยะ + จุดศัตรูบนมินิแมปเฉพาะในรัศมี + ลูกศรขอบจอ + คำแพงขยายรัศมี / บุญมาเห็นผี
 * @author LightRukGame
 * @orderAfter LR_Minimap
 * @orderAfter mz3d
 *
 * @param Radius
 * @text รัศมีสัมผัส (ช่อง)
 * @type number
 * @decimals 1
 * @default 8
 *
 * @param NearRatio
 * @text สัดส่วนระยะอันตราย (แดง)
 * @desc ศัตรูอยู่ใกล้กว่า รัศมี × ค่านี้ = ยันต์แดงกะพริบเร็ว
 * @type number
 * @decimals 2
 * @default 0.5
 *
 * @param WideActors
 * @text นักแสดงที่ขยายรัศมี
 * @desc ID คั่นด้วย , (ค่าเริ่ม 3 = คำแพง นักล่า สายตาไกล)
 * @default 3
 *
 * @param WideBonus
 * @text รัศมีเพิ่ม (ช่อง)
 * @type number
 * @decimals 1
 * @default 4
 *
 * @param SeerActors
 * @text นักแสดงที่เห็นผี
 * @desc ID คั่นด้วย , (ค่าเริ่ม 4 = บุญมา หมอผี)
 * @default 4
 *
 * @param GhostPattern
 * @text ชื่อภาพที่นับเป็นผี
 * @desc Regex ชื่อไฟล์ตัวละคร (ไม่สนตัวพิมพ์) หรือใส่ <Sense Ghost> ในคอมเมนต์อีเวนต์
 * @default Ghost
 *
 * @param GhostHide
 * @text ผีล่องหนถ้าไม่มีคนเห็นผี
 * @desc เปิด = ไม่มีบุญมาในทีม ผีจางเหลือเงาวูบวาบ ไม่ขึ้นมินิแมป/ยันต์/ลูกศร
 * @type boolean
 * @default true
 *
 * @param GhostAlpha
 * @text ความทึบผีตอนล่องหน
 * @desc ต่ำสุด,สูงสุด (0-1) วูบวาบระหว่างสองค่านี้
 * @default 0.12,0.38
 *
 * @param IconFile
 * @text ไฟล์ยันต์ (img/system)
 * @desc 4 ช่องแนวนอน: เขียว / เหลือง / แดง / เทา
 * @default LR_SenseYantra
 *
 * @param IconX
 * @text ยันต์ X (กึ่งกลาง)
 * @default Graphics.width - 262
 *
 * @param IconY
 * @text ยันต์ Y (กึ่งกลาง)
 * @default 44
 *
 * @param Arrows
 * @text ลูกศรขอบจอ
 * @desc ชี้ไปยังศัตรูในรัศมีที่อยู่นอกจอ (หรืออยู่หลังกล้องใน 3D)
 * @type boolean
 * @default true
 *
 * @param MaxArrows
 * @text จำนวนลูกศรสูงสุด
 * @type number
 * @default 3
 *
 * @param MinimapFilter
 * @text มินิแมปแสดงศัตรูเฉพาะในรัศมี
 * @desc ต้องใช้ LR_Minimap v1.5 ขึ้นไป
 * @type boolean
 * @default true
 *
 * @param MinimapRing
 * @text วาดวงรัศมีบนมินิแมป
 * @type boolean
 * @default true
 *
 * @param AlertSe
 * @text เสียงตอนเข้าระยะแดง
 * @desc ชื่อ:เสียง:pitch ว่าง = ไม่มีเสียง (เช่น Stare:40:120)
 * @default
 *
 * @command Enable
 * @text เปิดสัมผัสศัตรู
 *
 * @command Disable
 * @text ปิดสัมผัสศัตรู
 *
 * @help
 * LR_EnemySense v1.0 — สัมผัสศัตรูแบบ "ยันต์ตาทิพย์"
 *
 * ศัตรู = อีเวนต์ที่หน้าปัจจุบันมีคำสั่ง Battle Processing (หรือคอมเมนต์ <Sense Enemy>)
 *   ไม่นับ: คอมเมนต์ <Sense: none> ในหน้านั้น / อีเวนต์ที่ถูกลบ (Erase Event)
 * ผี = ศัตรูที่ชื่อภาพตรงกับ GhostPattern (ค่าเริ่ม "Ghost" เช่น $Ghost_Vengeful) หรือคอมเมนต์ <Sense Ghost>
 *
 * 1) ยันต์มุมขวาบน (ซ้ายของมินิแมป)
 *    เขียว = ไม่มีศัตรูในรัศมี (หายใจช้า) / เหลือง = มีศัตรูในรัศมี (คลื่นเต้นทุก 1.2 วิ)
 *    แดง = ศัตรูใกล้มาก (รัศมี × NearRatio) กะพริบเร็ว + สั่น
 *    แสดงเฉพาะแมพที่มีอีเวนต์ศัตรู ; ซ่อนตอนข้อความ/วิดีโอ/อีเวนต์ทำงาน/ซ่อน HUD
 * 2) มินิแมป (LR_Minimap v1.5+) แสดงจุดศัตรูเฉพาะในรัศมี + วงรัศมีสีตามระดับ
 * 3) ลูกศรขอบจอ ชี้ศัตรูในรัศมีที่อยู่นอกจอ (3D: ใช้ตำแหน่งจากกล้อง MZ3D รวมถึงที่อยู่หลังกล้อง)
 * 4) ทีม: คำแพง (actor 3) อยู่ในปาร์ตี้ = รัศมี +4 ช่อง
 *          บุญมา (actor 4) อยู่ในปาร์ตี้ = เห็นผี (ผีชัดเต็มตัว + ประกายฟ้า, ขึ้นยันต์/มินิแมป/ลูกศร)
 *          ไม่มีบุญมา = ผีจางเหลือเงาวูบวาบ ยันต์จับไม่ได้
 *
 * แท็กโน้ตแมพ: <No Sense> = ปิดในแมพนี้ ; <Sense Radius: 6> = รัศมีพื้นฐานเฉพาะแมพ
 * สคริปต์: LR_EnemySense.radius() / .level() / .isSeer() / .isWide()
 *          $gameSystem._lrSenseOff = true (ปิดทั้งเกม) หรือใช้คำสั่งปลั๊กอิน
 */
(() => {
    "use strict";
    const PN = "LR_EnemySense";
    const P = PluginManager.parameters(PN);
    const evalNum = (s, d) => { if (s === undefined || s === "") return d; try { const v = Number(eval(String(s))); return isNaN(v) ? d : v; } catch (e) { return d; } };
    const num = (s, d) => (s === undefined || s === "" || isNaN(Number(s))) ? d : Number(s);
    const bool = (s, d) => s === undefined || s === "" ? d : String(s) === "true";
    const ids = (s, d) => String(s === undefined ? d : s).split(",").map(Number).filter(n => n > 0);

    const RADIUS = num(P.Radius, 8);
    const NEAR = num(P.NearRatio, 0.5);
    const WIDE = ids(P.WideActors, "3");
    const WIDE_BONUS = num(P.WideBonus, 4);
    const SEER = ids(P.SeerActors, "4");
    const GHOST_RE = new RegExp(String(P.GhostPattern === undefined ? "Ghost" : P.GhostPattern) || "(?!)", "i");
    const GHOST_HIDE = bool(P.GhostHide, true);
    const GA = String(P.GhostAlpha || "0.12,0.38").split(",").map(Number);
    const GA_MIN = isNaN(GA[0]) ? 0.12 : GA[0], GA_MAX = isNaN(GA[1]) ? 0.38 : GA[1];
    const ICON = String(P.IconFile || "LR_SenseYantra");
    const ARROWS = bool(P.Arrows, true);
    const MAX_ARROWS = num(P.MaxArrows, 3);
    const MM_FILTER = bool(P.MinimapFilter, true);
    const MM_RING = bool(P.MinimapRing, true);
    const ALERT = String(P.AlertSe || "").split(":");
    const ALERT_SE = ALERT[0] ? { name: ALERT[0], volume: Number(ALERT[1] || 40), pitch: Number(ALERT[2] || 100), pan: 0 } : null;
    const LV_COL = [0x5aeb8c, 0xffce46, 0xff463c, 0x96a0af];

    PluginManager.registerCommand(PN, "Enable", () => { $gameSystem._lrSenseOff = false; });
    PluginManager.registerCommand(PN, "Disable", () => { $gameSystem._lrSenseOff = true; });

    // ---- ทีม ----
    const inParty = list => !!$gameParty && $gameParty.members().some(a => list.includes(a.actorId()));
    const isSeer = () => inParty(SEER);
    const isWide = () => inParty(WIDE);
    const mapNote = () => ($dataMap && $dataMap.meta) || {};
    const baseRadius = () => { const m = mapNote()["Sense Radius"]; return m !== undefined && !isNaN(Number(m)) ? Number(m) : RADIUS; };
    const radius = () => baseRadius() + (isWide() ? WIDE_BONUS : 0);

    // ---- ชนิดอีเวนต์: 0 = ไม่ใช่, 1 = ศัตรู, 2 = ผี (แคชตามหน้า) ----
    const comments = list => (list || []).filter(c => c.code === 108 || c.code === 408).map(c => String(c.parameters[0])).join("\n");
    Game_Event.prototype.lrSenseKind = function() {
        if (this._erased) return 0;
        const pg = this.page();
        if (!pg) return 0;
        const cn = this.characterName();
        if (this._lrSenseKey !== this._pageIndex || this._lrSenseCn !== cn) {
            this._lrSenseKey = this._pageIndex; this._lrSenseCn = cn;
            const list = pg.list || [], cm = comments(list);
            let k = 0;
            if (/<Sense:\s*none\s*>/i.test(cm)) k = 0;
            else if (/<Sense Ghost>/i.test(cm)) k = 2;
            else if (/<Sense Enemy>/i.test(cm) || list.some(c => c.code === 301)) k = GHOST_RE.test(cn) ? 2 : 1;
            this._lrSenseK = k;
        }
        return this._lrSenseK;
    };
    // ศัตรูที่ "สัมผัสได้" (ผีต้องมีคนเห็นผี)
    const sensible = ev => { const k = ev.lrSenseKind(); return k === 1 || (k === 2 && (!GHOST_HIDE || isSeer())); };
    const distOf = ev => Math.hypot($gameMap.deltaX(ev._realX, $gamePlayer._realX), $gameMap.deltaY(ev._realY, $gamePlayer._realY));

    let mapHasEnemy = false, mapScanId = -1;
    const scanMap = () => {
        mapScanId = $gameMap.mapId(); mapHasEnemy = false;
        for (const e of ($dataMap && $dataMap.events) || []) {
            if (!e) continue;
            for (const pg of e.pages) {
                const cm = comments(pg.list);
                if (/<Sense:\s*none\s*>/i.test(cm)) continue;
                if ((pg.list || []).some(c => c.code === 301) || /<Sense (Enemy|Ghost)>/i.test(cm)) { mapHasEnemy = true; return; }
            }
        }
    };

    // สถานะรวมของเฟรมนี้ (คำนวณครั้งเดียวต่อเฟรม)
    const S = { frame: -1, r: 8, level: 0, near: [] };
    const compute = () => {
        if (S.frame === Graphics.frameCount) return S;
        S.frame = Graphics.frameCount;
        if (mapScanId !== $gameMap.mapId()) scanMap();
        const r = radius(); S.r = r; S.near = [];
        let best = Infinity;
        for (const ev of $gameMap.events()) {
            if (!sensible(ev)) continue;
            const d = distOf(ev);
            if (d <= r) S.near.push({ ev, d });
            if (d < best) best = d;
        }
        S.near.sort((a, b) => a.d - b.d);
        S.level = best <= r * NEAR ? 2 : best <= r ? 1 : 0;
        return S;
    };
    const active = () => !!$gameMap && !!$dataMap && !$gameSystem._lrSenseOff && !mapNote()["No Sense"] && (compute(), mapHasEnemy);

    // ---- ผี: จางวูบวาบถ้าไม่มีคนเห็นผี ----
    const _op = Game_Event.prototype.opacity;
    Game_Event.prototype.opacity = function() {
        const o = _op.call(this);
        if (!GHOST_HIDE || this.lrSenseKind() !== 2 || isSeer()) return o;
        const t = Graphics.frameCount / 60 + this.eventId() * 1.7;
        const w = 0.5 + 0.5 * Math.sin(t * 2.1) * Math.sin(t * 0.73 + 1.3);
        return Math.round(o * (GA_MIN + (GA_MAX - GA_MIN) * w));
    };
    // คนเห็นผีอยู่ในทีม: ผีมีประกายฟ้า (2D)
    const _updOther = Sprite_Character.prototype.updateOther;
    Sprite_Character.prototype.updateOther = function() {
        _updOther.call(this);
        const c = this._character;
        if (c instanceof Game_Event && c.lrSenseKind() === 2 && isSeer()) {
            const k = 0.5 + 0.5 * Math.sin(Graphics.frameCount / 18 + c.eventId());
            this.setBlendColor([120, 200, 255, Math.round(40 + 50 * k)]);
            this._lrSenseTint = true;
        } else if (this._lrSenseTint) { this.setBlendColor([0, 0, 0, 0]); this._lrSenseTint = false; }
    };

    // ---- 1) ยันต์ + 3) ลูกศร ----
    class Sprite_LRSense extends Sprite {
        initialize() {
            super.initialize();
            this._hud = new Sprite(); this.addChild(this._hud);
            this._hud.x = evalNum(P.IconX, Graphics.width - 262);
            this._hud.y = evalNum(P.IconY, 44);
            this._ring = new PIXI.Graphics(); this._hud.addChild(this._ring);
            this._icon = new Sprite(ImageManager.loadSystem(ICON));
            this._icon.anchor.set(0.5); this._hud.addChild(this._icon);
            this._arrows = new PIXI.Graphics(); this.addChild(this._arrows);
            this._lv = -1; this._pop = 0; this._t = 0; this.opacity = 0;
        }
        wanted() {
            if (!active()) return false;
            if (window.LR_HudHidden && window.LR_HudHidden()) return false;
            if ($gameMessage.isBusy() || $gameMap.isEventRunning()) return false;
            if (window.Video && Video.isPlaying && Video.isPlaying()) return false;
            return true;
        }
        update() {
            super.update();
            const want = this.wanted();
            this.opacity = Math.max(0, Math.min(255, this.opacity + (want ? 20 : -34)));
            this.visible = this.opacity > 0;
            if (!this.visible) { this._lv = -1; return; }
            const s = compute(), lv = s.level;
            this._t++;
            const bmp = this._icon.bitmap;
            if (lv !== this._lv) {
                if (lv === 2 && this._lv >= 0 && this._lv < 2 && ALERT_SE && want) AudioManager.playSe(ALERT_SE);
                if (this._lv >= 0) this._pop = 12;
                this._lv = lv; this._t = 0;
            }
            if (bmp.isReady()) { const fw = bmp.width / 4; this._icon.setFrame(fw * lv, 0, fw, bmp.height); }
            // จังหวะเต้น
            const t = this._t, col = LV_COL[lv];
            const period = lv === 2 ? 26 : lv === 1 ? 72 : 180;
            const ph = (t % period) / period;
            let sc = 1 + (this._pop > 0 ? 0.18 * (this._pop-- / 12) : 0);
            if (lv === 0) sc *= 1 + 0.025 * Math.sin(ph * Math.PI * 2);
            else sc *= 1 + (lv === 2 ? 0.09 : 0.05) * Math.max(0, 1 - ph * 3);
            this._icon.scale.set(sc);
            this._icon.x = lv === 2 ? (Math.random() - 0.5) * 2.4 : 0;
            this._icon.y = lv === 2 ? (Math.random() - 0.5) * 2.4 : 0;
            const g = this._ring; g.clear();
            const R0 = 30;
            if (lv > 0) {   // คลื่นวงแหวนขยายออก
                const rr = R0 + ph * (lv === 2 ? 16 : 22), a = (1 - ph) * (lv === 2 ? 0.95 : 0.7);
                g.lineStyle(lv === 2 ? 3 : 2, col, a); g.drawCircle(0, 0, rr);
                if (lv === 2) { const p2 = ((t + period / 2) % period) / period; g.lineStyle(2, col, (1 - p2) * 0.6); g.drawCircle(0, 0, R0 + p2 * 16); }
            }
            g.lineStyle(0); g.beginFill(col, lv === 2 ? 0.16 + 0.12 * (1 - ph) : 0.07); g.drawCircle(0, 0, R0 + 2); g.endFill();
            this.updateArrows(s);
        }
        updateArrows(s) {
            const g = this._arrows; g.clear();
            if (!ARROWS || !s.near.length) return;
            const W = Graphics.width, H = Graphics.height, M = 30;
            const pcx = $gamePlayer.screenX(), pcy = $gamePlayer.screenY() - 24;
            const m3 = window.mz3d && typeof mz3d.isDisabled === "function" && !mz3d.isDisabled() && typeof mz3d.getScreenPosition === "function";
            let n = 0;
            for (const { ev, d } of s.near) {
                if (n >= MAX_ARROWS) break;
                let x = ev.screenX(), y = ev.screenY() - 24, behind = false;
                if (m3 && ev.mv3d_sprite) { try { behind = !!mz3d.getScreenPosition(ev.mv3d_sprite).behindCamera; } catch (e) { /* ignore */ } }
                if (!behind && x >= -8 && x <= W + 8 && y >= -8 && y <= H + 8) continue;   // อยู่ในจอ เห็นเอง
                let dx = x - pcx, dy = y - pcy;
                if (behind) { dx = -dx; dy = -dy; }
                if (Math.abs(dx) + Math.abs(dy) < 1) { dx = 0; dy = 1; }
                const ang = Math.atan2(dy, dx);
                // จุดตัดขอบจอ (ขอบใน M) จากตำแหน่งผู้เล่น
                const cx = Math.min(W - M, Math.max(M, pcx)), cy = Math.min(H - M, Math.max(M, pcy));
                const kx = dx > 0 ? (W - M - cx) / dx : dx < 0 ? (M - cx) / dx : Infinity;
                const ky = dy > 0 ? (H - M - cy) / dy : dy < 0 ? (M - cy) / dy : Infinity;
                const k = Math.min(kx, ky);
                const ax = cx + dx * k, ay = cy + dy * k;
                const lv = d <= s.r * NEAR ? 2 : 1, col = LV_COL[lv];
                const per = lv === 2 ? 26 : 60, a = 0.55 + 0.45 * Math.cos((this._t % per) / per * Math.PI * 2);
                const sz = lv === 2 ? 15 : 12, push = 3 * Math.sin(this._t / (lv === 2 ? 4 : 8));
                const c = Math.cos(ang), sn = Math.sin(ang);
                const pt = (u, v) => [ax + (u + push) * c - v * sn, ay + (u + push) * sn + v * c];
                g.lineStyle(3, 0x14080a, 0.75 * a);
                g.beginFill(col, a);
                g.drawPolygon([...pt(sz, 0), ...pt(-sz * 0.7, -sz * 0.8), ...pt(-sz * 0.25, 0), ...pt(-sz * 0.7, sz * 0.8)]);
                g.endFill(); g.lineStyle(0);
                g.beginFill(col, 0.18 * a); g.drawCircle(ax, ay, sz * 1.6); g.endFill();
                n++;
            }
        }
    }
    window.Sprite_LRSense = Sprite_LRSense;

    const _createAll = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        this._lrSense = new Sprite_LRSense();
        const idx = this.children.indexOf(this._windowLayer);
        if (idx >= 0) this.addChildAt(this._lrSense, idx); else this.addChild(this._lrSense);
        _createAll.call(this);   // LR_Minimap สร้างทีหลัง = อยู่บนลูกศร
    };
    const _mapLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function() { ImageManager.loadSystem(ICON); _mapLoaded.call(this); };

    // ---- 2) ตัวกรองมินิแมป (LR_Minimap v1.5 เรียกใช้) ----
    window.LR_EnemySense = {
        radius, isSeer, isWide,
        level: () => (active() ? compute().level : 0),
        kind: ev => ev.lrSenseKind(),
        // false = ไม่ต้องวาดจุดนี้บนมินิแมป
        minimapVisible(ev) {
            const k = ev.lrSenseKind();
            if (!k) return true;
            if (k === 2 && GHOST_HIDE && !isSeer()) return false;
            if (!MM_FILTER || !active()) return true;
            return distOf(ev) <= compute().r;
        },
        drawMinimap(g, px, py, G) {
            if (!MM_RING || !active()) return;
            const s = compute(), col = LV_COL[s.level], R = s.r * G;
            const ph = (Graphics.frameCount % 90) / 90;
            g.lineStyle(1.5, col, 0.55); g.drawCircle(px, py, R);
            g.lineStyle(1, col, 0.35 * (1 - ph)); g.drawCircle(px, py, R * (0.35 + 0.65 * ph));
            g.lineStyle(0);
        }
    };
})();
