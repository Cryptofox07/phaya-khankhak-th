/*:
 * @target MZ
 * @plugindesc v1.4 ปรับ MOG ให้เข้ากับ Project6 (วางไว้ใต้ปลั๊กอิน MOG ทั้งหมด)
 * @author LR (Claude)
 * @help
 * - Footsteps / CharDustTrail ใช้ Terrain Tag ของไทล์ แต่แผนที่ภาพวาด (parallax)
 *   ไทล์ไม่มี Terrain Tag — ใส่ Note แผนที่  <LR Terrain: 1>
 *   ช่องที่ Terrain Tag = 0 และไม่ใช่ Region กำแพง (11) จะถือเป็น Terrain 1
 * - ตัวติดตามเควส: แถบบรรทัดเดียว (เป้าหมายปัจจุบัน) กรอบ img/system/QuestBar.png
 *   v1.2 \V[n] ในเป้าหมายแสดงค่าตัวแปรจริงและอัปเดตเอง (เช่น 0/3 → 1/3) ;
 *        เป้าหมายเพิ่งสำเร็จ = แถบขึ้น "✓ …" ค้าง ~2.5 วิ แล้วค่อยเปลี่ยนเป็นเป้าหมายถัดไป
 *   v1.3 เควสเสริม (หมวดที่ 2 ขึ้นไปใน VisuMZ_2_QuestSystem) = แถบเล็กกว่า สีเขียวหยก (QuestBar_Side.png)
 *        ตัวหนังสือเล็กลง ขึ้นต้น ◇ ; เควสหลัก (หมวดแรก) = แถบทองครีมเดิม ขึ้นต้น ◎
 * - MOG_EventIndicators: ย้ายชั้นไอคอนเหนือหัวออกจากชั้นแผนที่
 *   ไอคอนจึงไม่โดนเบลอ Tilt Shift / หมอก ของ LN_FilmicFilter
 *   และซ่อนไอคอนอัตโนมัติระหว่างที่อีเวนต์ทำงาน (คุย/คัตซีน/ตัวเลือก)
 * - v1.4 ไอคอนเหนือหัวของอีเวนต์ (หีบ/ป้าย/NPC) ที่ทับหน้าผู้เล่น (เช่น ยืนหน้าหีบ ตัวผู้เล่นบังหีบ
 *   แต่ไอคอนลอยอยู่กลางตัว) → ยกขึ้นไปเหนือหัวผู้เล่นเองแบบนุ่ม ๆ ; พ้นตัวแล้วกลับที่เดิม
 * - v1.1 รอยเท้าตามตัวละคร (ผู้เล่น + สมาชิกที่เดินตาม):
 *   คันคากร่างกบ (Actor 1) = img/footstep/FootStepFrog.png (ตีนกบ)
 *   สมาชิกอื่น / ร่างมนุษย์ (Actor 11) = FootStep.png (รอยรองเท้า) เหมือนเดิม
 *   Note ตัวละคร  Footstep Sprite: ชื่อไฟล์  มาก่อนเสมอ (อ่านใหม่ทุกครั้ง ใช้กับเซฟเก่าได้)
 */
(() => {
    "use strict";
    const WALLS = [11];
    // ตัวติดตามเควส (ด้านข้าง): แถบบรรทัดเดียว บอกสิ่งที่ต้องทำตอนนี้ (รายละเอียดดูในเมนูเควส)
    // กรอบ img/system/QuestBar.png (ยืดแนวนอน หัว-ท้ายไม่ยืด)
    const QB_CAP = 26;   // ความกว้างหัว-ท้ายในภาพต้นฉบับ (สูง 44)
    // ชิดขวา เว้นขอบ QB_MARGIN px
    const QB_MARGIN = 12;
    // v1.3 สไตล์แถบ: เควสหลัก / เควสเสริม
    const QB_STYLE = {
        main: { file: "QuestBar",      w: 260, h: 44, font: 17, text: "#4a2a12", outline: "rgba(255,244,225,0.6)", mark: "◎ " },
        side: { file: "QuestBar_Side", w: 216, h: 34, font: 14, text: "#1d4a40", outline: "rgba(236,250,244,0.6)", mark: "◇ " }
    };
    let QCAT = null;   // คีย์เควส → ลำดับหมวด (0 = เควสหลัก)
    const questCat = key => {
        if (!QCAT) {
            QCAT = {};
            try {
                const P = PluginManager.parameters("VisuMZ_2_QuestSystem");
                JSON.parse(P["Categories:arraystruct"] || "[]").forEach((c, i) => {
                    JSON.parse(JSON.parse(c)["Quests:arraystruct"] || "[]").forEach(q => { QCAT[JSON.parse(q)["Key:str"]] = i; });
                });
            } catch (e) { /* อ่านไม่ได้ = ถือเป็นเควสหลัก */ }
        }
        return QCAT[key] || 0;
    };
    const qbStyle = () => { const q = $gameSystem && $gameSystem.trackedQuest && $gameSystem.trackedQuest(); return q && q.Key && questCat(q.Key) > 0 ? QB_STYLE.side : QB_STYLE.main; };
    const qbX = () => Graphics.width - qbStyle().w - QB_MARGIN;
    if (window.Window_QuestTracker) {
        const qbVars = s => String(s || "").replace(/\\V\[(\d+)\]/gi, (m, n) => $gameVariables ? $gameVariables.value(Number(n)) : 0);   // v1.2
        const currentObjective = () => {
            const q = $gameSystem.trackedQuest && $gameSystem.trackedQuest();
            if (!q || !q.Key) return "";
            const vis = $gameSystem.questObjectives(q.Key) || [];
            const done = $gameSystem.questObjectivesCompleted(q.Key) || [];
            const id = vis.find(i => !done.includes(i));
            // v1.2 จำเป้าหมายที่เพิ่งสำเร็จ → โชว์ "✓" สักพัก
            const st = $gameTemp._lrQbDone || ($gameTemp._lrQbDone = { key: "", id: 0, t: 0, prev: "" });
            if (st.key === q.Key && st.id && st.id !== id && done.includes(st.id)) { st.t = 150; st.prev = qbVars(q.Objectives[st.id] || ""); }
            st.key = q.Key; st.id = id || 0;
            if (st.t > 0) return "✓ " + st.prev;
            return id ? qbVars(q.Objectives[id] || "") : "";
        };
        Window_QuestTracker.prototype.updatePadding = function() { this.padding = 0; };
        Window_QuestTracker.prototype.contentsWidth = function() { return qbStyle().w; };
        Window_QuestTracker.prototype.contentsHeight = function() { return qbStyle().h; };
        Window_QuestTracker.prototype.refresh = function() {
            const S = qbStyle(); this._lrStyle = S;
            if (this.width !== S.w || this.height !== S.h) this.move(qbX(), this.y, S.w, S.h);
            if (!this.contents || this.contents.height !== S.h || this.contents.width !== S.w) this.createContents();
            this.contents.clear();
            const text = currentObjective();
            this._lrText = text;
            this._lrHasText = !!text;
            if (!text) return;
            this.contents.fontFace = $gameSystem.mainFontFace();
            this.contents.fontSize = S.font;
            this.contents.textColor = S.text;
            this.contents.outlineColor = S.outline;
            this.contents.outlineWidth = 2;
            const cap = Math.round(QB_CAP * S.h / 44);
            this.contents.drawText((/^✓ /.test(text) ? "" : S.mark) + text.replace(/\\[A-Za-z]+\[\d+\]/g, ""), cap - 4, 0, S.w - cap * 2 + 8, S.h, "left");
        };
        const _upd = Window_QuestTracker.prototype.update;
        Window_QuestTracker.prototype.update = function() {
            _upd.call(this);
            const st = $gameTemp._lrQbDone; if (st && st.t > 0 && !$gameMessage.isBusy()) st.t--;   // v1.2 นับเวลาแถบ ✓ (ไม่นับระหว่างข้อความ)
            this.scale.set(1, 1);
            const S = qbStyle();
            this.x = qbX();
            if (this.height !== S.h) this.height = S.h;
            if (this.width !== S.w) this.width = S.w;
            if (currentObjective() !== this._lrText || S !== this._lrStyle || !this.contents || this.contents.height !== S.h) this.refresh();
            this.lrUpdateFrame();
            if (this._lrFrame) this._lrFrame.visible = !!this._lrHasText;
            // ซ่อนเหมือน Minimap: ตอนคุย/คัตซีน/ข้อความ และในแผนที่ <NoMinimap>
            const busy = $gameMap.isEventRunning() || $gameMessage.isBusy() || ($dataMap && $dataMap.meta && $dataMap.meta.NoMinimap) || (window.LR_HudHidden && window.LR_HudHidden());
            this._lrFade = Math.max(0, Math.min(255, (this._lrFade === undefined ? 255 : this._lrFade) + (busy ? -32 : 24)));
            this.opacity = this._lrFade; this.contentsOpacity = this._lrFade;
            if (this._lrFrame) this._lrFrame.opacity = this._lrFade;
        };
        Window_QuestTracker.prototype.lrUpdateFrame = function() {
            if (!this._lrFrame) {
                this._lrFrame = new Sprite();
                this.addChildToBack(this._lrFrame);
                this._lrFrameKey = "";
            }
            this.frameVisible = false;
            this.backOpacity = 0;
            const S = qbStyle(), src = ImageManager.loadSystem(S.file);
            const key = S.file + ":" + this.width + "x" + this.height;
            if (!src.isReady() || key === this._lrFrameKey) return;
            this._lrFrameKey = key;
            const w = this.width, h = this.height, c = QB_CAP, sw = src.width, sh = src.height, dc = Math.round(c * h / sh);
            const bmp = new Bitmap(w, h);
            bmp.blt(src, 0, 0, c, sh, 0, 0, dc, h);
            bmp.blt(src, c, 0, sw - 2 * c, sh, dc, 0, w - 2 * dc, h);
            bmp.blt(src, sw - c, 0, c, sh, w - dc, 0, dc, h);
            this._lrFrame.bitmap = bmp;
        };
    }
    // Terrain Tag สำหรับแผนที่ภาพวาด: Note <LR Terrain: 1>
    const _tt = Game_Map.prototype.terrainTag;
    Game_Map.prototype.terrainTag = function(x, y) {
        const t = _tt.call(this, x, y);
        if (t === 0 && $dataMap && $dataMap.meta && $dataMap.meta["LR Terrain"] && this.isValid(x, y)) {
            if (!WALLS.includes(this.regionId(x, y))) return Number($dataMap.meta["LR Terrain"]) || 0;
        }
        return t;
    };
    const _cs = Scene_Map.prototype.createSpriteset;
    Scene_Map.prototype.createSpriteset = function() {
        _cs.call(this);
        const ss = this._spriteset;
        const f = ss && ss._indicatorsField;
        if (f && f.parent) {
            f.parent.removeChild(f);
            this.addChild(f);
            this._lrIndField = f;
        }
    };
    const _upd = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _upd.call(this);
        const f = this._lrIndField, ss = this._spriteset;
        if (f && ss && ss._baseSprite) {
            const zx = ss.scale ? ss.scale.x : 1, zy = ss.scale ? ss.scale.y : 1;   // รองรับซูมกล้อง
            f.scale.set(zx, zy);
            f.x = ss.x + ss._baseSprite.x * zx; f.y = ss.y + ss._baseSprite.y * zy;
            // ซ่อนไอคอนเหนือหัวระหว่างคุย/คัตซีน/ตัวเลือก
            const busy = $gameMap.isEventRunning() || $gameMessage.isBusy() || (window.LR_HudHidden && window.LR_HudHidden());
            f.opacity = Math.max(0, Math.min(255, f.opacity + (busy ? -40 : 20)));
            f.visible = f.opacity > 0;
        }
    };
    // ---- v1.4 ไอคอนทับตัวผู้เล่น → ยกขึ้นเหนือหัวผู้เล่น ----
    if (typeof EventIndicators !== "undefined" && EventIndicators.prototype.updateMainSprite) {
        const LIFT_GAP = 2;   // ระยะเหนือหัวผู้เล่น (px)
        let pSpr = null, pSet = null;
        const playerSprite = () => {
            const sc = SceneManager._scene, ss = sc && sc._spriteset;
            if (!ss || !ss._characterSprites) return null;
            if (pSet !== ss || !pSpr || pSpr._character !== $gamePlayer) {
                pSet = ss; pSpr = ss._characterSprites.find(sp => sp._character === $gamePlayer) || null;
            }
            return pSpr;
        };
        const _ums = EventIndicators.prototype.updateMainSprite;
        EventIndicators.prototype.updateMainSprite = function() {
            _ums.call(this);
            let target = 0;
            try {
                const ps = playerSprite(), ind = this._indicator;
                if (ps && ind && ps !== this._spriteChar && ps.visible && ps.opacity > 0 && !$gamePlayer.isTransparent()) {
                    const ih = (ind.height || 40) * Math.abs(this.scale.y || 1), iw = (ind.width || 40) * Math.abs(this.scale.x || 1);
                    const bottom = this.y + ih * (1 - ind.anchor.y), top = bottom - ih;
                    const ph = (ps.patternHeight ? ps.patternHeight() : 48) * Math.abs(ps.scale.y || 1);
                    const pw = (ps.patternWidth ? ps.patternWidth() : 48) * Math.abs(ps.scale.x || 1);
                    const pTop = ps.y - ph + 4, pFeet = ps.y;
                    if (Math.abs(this.x - ps.x) < pw * 0.35 + iw * 0.4 && bottom > pTop + 6 && top < pFeet - 6) {
                        target = bottom - (pTop - LIFT_GAP);
                    }
                }
            } catch (e) { target = 0; }
            const cur = this._lrLift || 0;
            this._lrLift = target > cur ? cur + (target - cur) * 0.35 : cur + (target - cur) * 0.2;
            if (Math.abs(this._lrLift - target) < 0.5) this._lrLift = target;
            this.y -= this._lrLift;
        };
    }
    // ---- ฝุ่นตอนวิ่ง (MOG_CharDustTrail) เฉพาะแมพที่มี <Dust Trail> ในโน้ตแมพ ----
    if (Game_CharacterBase.prototype.isDustTerrain) {
        const _isDust = Game_CharacterBase.prototype.isDustTerrain;
        Game_CharacterBase.prototype.isDustTerrain = function() {
            if (!($dataMap && $dataMap.meta && $dataMap.meta["Dust Trail"])) return false;
            return _isDust.call(this);
        };
    }
    // ---- รอยเท้าแมลง: Event ที่ใช้รูป $Termite_ (ยกเว้น King) ใช้ FootStepBug (จุดกลมเล็ก) ย่อตามขนาดตัว ----
    if (Game_CharacterBase.prototype.prepareFootSteps) {
        const BUG = /^\$Termite_(?!King)/;
        // v1.1 รอยเท้าตามตัวละคร
        const ACTOR_PRINTS = { 1: "FootStepFrog" };
        const noteCache = {};
        const printOf = actor => {
            if (!actor || !actor.actorId) return null;
            const id = actor.actorId();
            if (!(id in noteCache)) {
                const m = /Footstep Sprite:\s*([^\s:]+)/i.exec(($dataActors[id] && $dataActors[id].note) || "");
                noteCache[id] = m ? m[1] : null;
            }
            return noteCache[id] || ACTOR_PRINTS[id] || null;
        };
        const _prep = Game_CharacterBase.prototype.prepareFootSteps;
        Game_CharacterBase.prototype.prepareFootSteps = function() {
            _prep.call(this);
            if (this._footSteps) {
                let actor = null;
                if (this instanceof Game_Player) actor = $gameParty.leader();
                else if (window.Game_Follower && this instanceof Game_Follower) actor = this.actor();
                const nm = printOf(actor);
                if (nm) this._footSteps[3] = nm;
            }
            if (this instanceof Game_Event && this._footSteps && BUG.test(this.characterName())) {
                this._footSteps[3] = "FootStepBug";
                if (this._footSteps[6] === 0) {
                    const sc = this._scaleBaseX !== undefined ? this._scaleBaseX : 1;
                    this._footSteps[9] = Math.min(1, Math.max(0.35, sc * 2));
                }
            }
        };
    }
    // ---- เงาวงรี (VisuMZ EventsMoveCore): ปลวก $Termite_ ไม่มีเงา ยกเว้น King ----
    if (Game_CharacterBase.prototype.isShadowVisible) {
        const NOSH = /^\$Termite_(?!King)/;
        const _shv = Game_CharacterBase.prototype.isShadowVisible;
        Game_CharacterBase.prototype.isShadowVisible = function() {
            if (NOSH.test(this.characterName ? this.characterName() : "")) return false;
            return _shv.call(this);
        };
    }
})();
