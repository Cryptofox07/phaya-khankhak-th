/*:
 * @target MZ
 * @plugindesc v1.2 ฟันดาบบนแมพ (ปุ่ม E / ปุ่มดาบบนจอมือถือ): ฟันโดนศัตรู = เริ่มสู้ได้เปรียบก่อน + ตีเปิด 1 ครั้ง + ศัตรูเสียหลัก 1 เทิร์น (บอสได้แค่เริ่มก่อน)
 * @author LR
 * @orderAfter mz3d
 * @orderAfter MOG_CharacterPoses
 * @orderAfter LR_PoseCompat
 * @orderAfter LR_BalloonWarp
 * @orderAfter LR_EnemyChase
 * @orderAfter LR_TouchPad
 *
 * @param Key
 * @text ปุ่มคีย์บอร์ด (keyCode)
 * @desc 69 = E (ในแมพ 3D ปุ่ม E เดิมใช้หมุนกล้องขวา → ย้ายมาฟันดาบ ; Q ยังหมุนกล้องได้) ; 0 = ปิดคีย์บอร์ด
 * @type number
 * @default 69
 *
 * @param SlashSheets
 * @text ภาพท่าฟัน (ภาพเดิน=ภาพฟัน ; คั่น ;)
 * @desc ชีต 3 ช่อง × 4 ทิศ: ช่อง 1 ง้าง / 2 ฟัน / 3 ฟันผ่าน ; ตัวนำที่ไม่มีในรายการ = ฟันแบบเอฟเฟกต์อย่างเดียว
 * @default $Khankhak_FrogKing=$Khankhak_FrogKing_Slash
 *
 * @param PoseFrames
 * @text เฟรมต่อท่า (ง้าง,ฟัน,ฟันผ่าน)
 * @desc ตรวจโดนตอนเริ่มท่า "ฟัน"
 * @default 5,6,10
 *
 * @param Cooldown
 * @text พักก่อนฟันครั้งถัดไป (เฟรม)
 * @type number
 * @default 12
 *
 * @param HitDelay
 * @text ค้างหลังฟันโดนก่อนเข้าฉากสู้ (เฟรม)
 * @type number
 * @default 16
 *
 * @param StaggerState
 * @text สถานะใส่ศัตรูตอนเริ่มสู้
 * @desc 13 = เสียหลัก (ขยับไม่ได้) ; 0 = ไม่ใส่ (ได้แค่เริ่มก่อน)
 * @type state
 * @default 13
 *
 * @param StaggerTurns
 * @text จำนวนเทิร์นของสถานะ
 * @type number
 * @min 1
 * @default 1
 *
 * @param HpCut
 * @text ดาเมจตอนเริ่มสู้
 * @desc attack = ตัวนำตีธรรมดา 1 ครั้งใส่ศัตรูตัวแรก (แบบ DQ11, แรงตามอาวุธ) ; 20% = ลด 1/5 ของ HP ทุกตัว ; 20 = ลด 20 ทุกตัว ; 0 = ไม่มี (ไม่ทำให้ตาย ; บอสไม่โดน)
 * @default attack
 *
 * @param OpenAnim
 * @text แอนิเมชันตีเปิด (ฉากสู้)
 * @desc แบบ DQ: ค้างจอ → ฟันใหญ่ใส่ศัตรูตัวแรก → ตัวเลขดาเมจ ; 23 = Slash Special 1 ; 0 = ใช้แอนิเมชันอาวุธของตัวนำ
 * @type animation
 * @default 23
 *
 * @param BossRule
 * @text ถือว่าเป็นบอสเมื่อ
 * @desc tag = ศัตรูในกองมีโน้ต <Boss…> หรือ <No Stagger> ; noEscape = การต่อสู้หนีไม่ได้ ; both = อย่างใดอย่างหนึ่ง
 * @type select
 * @option both
 * @option tag
 * @option noEscape
 * @default both
 *
 * @param SwingSe
 * @text เสียงฟันลม
 * @type file
 * @dir audio/se
 * @default Wind7
 *
 * @param HitSe
 * @text เสียงฟันโดน
 * @type file
 * @dir audio/se
 * @default Sword4
 *
 * @param Arc
 * @text วาดแนวดาบ (แมพ 2D)
 * @type boolean
 * @default true
 *
 * @param ArcColor
 * @text สีแนวดาบ (R,G,B)
 * @default 255,236,170
 *
 * @param ShowButton
 * @text ปุ่มดาบบนจอ (เมื่อ LR_TouchPad แสดงปุ่ม)
 * @type boolean
 * @default true
 *
 * @param DisableSwitch
 * @text สวิตช์ปิดการฟัน
 * @desc ON = ฟันไม่ได้ (เช่น ในเมือง/คัตซีน) ; 0 = ไม่ใช้
 * @type switch
 * @default 0
 *
 * @help
 * ============================================================================
 *  LR_FieldStrike v1.2 — ฟันดาบบนแมพ
 * ============================================================================
 * กด E (หรือปุ่มดาบบนจอมือถือ) → ตัวนำง้าง-ฟัน-ฟันผ่าน
 * ฟันโดนศัตรูบนแมพ (ช่องหน้า + เฉียงหน้า ระยะ ~1.7 ช่อง):
 *   - ศัตรูวาบขาว จอสั่นเบา ๆ ค้างครู่หนึ่ง แล้วเข้าฉากสู้ (อีเวนต์ศัตรูทำงานตามหน้าเดิมทุกอย่าง)
 *   - ฝ่ายเราได้เปรียบก่อน (Preemptive: เกจ ATB เต็มทันที)
 *   - ตีเปิด: ตัวนำตีธรรมดา 1 ครั้งใส่ศัตรูตัวแรก (สูตรสกิลโจมตี แรงตามอาวุธ, ไม่ทำให้ตาย) — แบบ DQ11
 *   - ศัตรูทุกตัวติดสถานะ "เสียหลัก" (State 13) 1 เทิร์น — ยกเว้นบอส (บอสได้แค่เริ่มก่อน)
 * ศัตรูชนจากด้านหลัง = เข้าสู้ปกติ (ไม่ได้เปรียบ/ไม่เสียเปรียบ)
 *
 * อีเวนต์ที่ฟันได้ = หน้าปัจจุบันเป็น Player Touch / Event Touch และมี Battle Processing
 *   คอมเมนต์ในหน้าอีเวนต์:  <No Strike>     ฟันไม่ได้
 *                         <Strike Target>  ฟันได้แม้ไม่ใช่ศัตรูแบบชน
 * บอส: โน้ตศัตรู <Boss…> (เช่น <Boss Pitch>) หรือ <No Stagger> หรือการต่อสู้ที่หนีไม่ได้ (ตั้งค่า BossRule)
 *
 * ใช้ไม่ได้ระหว่าง: อีเวนต์ทำงาน / ข้อความ / ขี่พาหนะ / กระโดด / สวิตช์ปิดการฟัน ON
 * Script: LR_FieldStrike.strike()  สั่งฟันเอง ; LR_FieldStrike.busy()
 *
 * ภาพท่าฟัน: ชีต $ (3×4) ช่องกว้างกว่าภาพเดินได้ — จุดยึดคือกึ่งกลางล่างเหมือนภาพเดิน
 */
(() => {
    "use strict";
    const NAME = "LR_FieldStrike";
    const P = PluginManager.parameters(NAME);
    const num = (v, d) => (v === undefined || v === "" ? d : Number(v));
    const KEY = num(P.Key, 69);
    const SHEETS = {};
    String(P.SlashSheets === undefined ? "$Khankhak_FrogKing=$Khankhak_FrogKing_Slash" : P.SlashSheets).split(";").forEach(t => {
        const m = t.split("="); if (m.length === 2 && m[0].trim() && m[1].trim()) SHEETS[m[0].trim()] = m[1].trim();
    });
    const PF = String(P.PoseFrames || "5,6,10").split(",").map(n => Math.max(1, Number(n) || 1));
    while (PF.length < 3) PF.push(6);
    const TOTAL = PF[0] + PF[1] + PF[2], IMPACT = PF[0];
    const COOL = num(P.Cooldown, 12), HIT_DELAY = num(P.HitDelay, 16);
    const ST = num(P.StaggerState, 13), ST_TURNS = Math.max(1, num(P.StaggerTurns, 1));
    const BOSS_RULE = String(P.BossRule || "both");
    const HP_CUT = String(P.HpCut === undefined ? "attack" : P.HpCut).trim();
    const ATTACK_MODE = /^attack$/i.test(HP_CUT);
    const OPEN_ANIM = num(P.OpenAnim, 23);
    const hpCutOf = e => {
        const m = HP_CUT.match(/^(\d+(?:\.\d+)?)\s*(%?)$/);
        if (!m) return 0;
        const v = Number(m[1]);
        return m[2] ? Math.round(e.mhp * v / 100) : Math.round(v);
    };
    const SWING_SE = P.SwingSe === undefined ? "Wind7" : String(P.SwingSe || "");
    const HIT_SE = P.HitSe === undefined ? "Sword4" : String(P.HitSe || "");
    const ARC = String(P.Arc ?? "true") !== "false";
    const ARC_RGB = String(P.ArcColor || "255,236,170").split(",").map(n => Number(n) || 255);
    const SHOW_BTN = String(P.ShowButton ?? "true") !== "false";
    const OFF_SW = num(P.DisableSwitch, 0);

    const se = (name, vol, pitch) => { if (name) AudioManager.playSe({ name, volume: vol, pitch, pan: 0 }); };
    const is3D = () => !!(window.mz3d && mz3d.scene && typeof mz3d.isDisabled === "function" && !mz3d.isDisabled());
    const leaderBase = () => { const a = $gameParty.leader(); return a ? a.characterName() : ""; };

    //-------------------------------------------------------------------------
    // ปุ่ม E: แทน keyMapper ของ mz3d (E = rotright ในแมพ / pagedown ในเมนู) — ในแมพเป็นฟันดาบ ในเมนูยังเป็น pagedown
    //-------------------------------------------------------------------------
    // อ่านปุ่มจาก keydown โดยตรง (ไม่พึ่ง keyMapper ที่ mz3d ตั้ง E = rotright) ; ในแมพปิดการหมุนกล้องด้วย E ; ในเมนู E ยังเป็น pagedown
    let assigned;
    const bindKey = () => {
        if (!KEY) return;
        Object.defineProperty(Input.keyMapper, KEY, {
            configurable: true, enumerable: true,
            get() { return assigned !== undefined ? assigned : (SceneManager._scene instanceof Scene_Map ? undefined : "pagedown"); },
            set(v) { assigned = v; }
        });
    };
    const _bootStart = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() { _bootStart.call(this); bindKey(); };
    let queuedAt = -999;   // กดแล้วรอ (เดินอยู่ = ฟันทันทีที่ถึงช่อง) ภายใน BUFFER เฟรม
    const BUFFER = 10;
    document.addEventListener("keydown", e => {
        if (KEY && e.keyCode === KEY && !e.repeat && !e.ctrlKey && !e.altKey && SceneManager._scene instanceof Scene_Map) queuedAt = Graphics.frameCount;
    });

    //-------------------------------------------------------------------------
    // สถานะการฟัน (เก็บใน $gameTemp — ไม่เข้าเซฟ)
    //-------------------------------------------------------------------------
    const S = () => $gameTemp._lrStrikeAnim || null;

    const canStrike = () => {
        const sc = SceneManager._scene;
        if (!(sc instanceof Scene_Map) || !sc.isActive() || sc.isBusy()) return false;
        if (S() || ($gameTemp._lrStrikeCool || 0) > Graphics.frameCount) return false;
        if (OFF_SW > 0 && $gameSwitches.value(OFF_SW)) return false;
        if ($gameMap.isEventRunning() || $gameMessage.isBusy() || $gamePlayer.isTransferring()) return false;
        if ($gamePlayer.isInVehicle() || $gamePlayer.isJumping() || $gamePlayer.isMoving() || !$gamePlayer.canMove()) return false;
        if (window.LR_BalloonWarp && LR_BalloonWarp.busy && LR_BalloonWarp.busy()) return false;
        return !!$gameParty.leader();
    };

    const strike = () => {
        if (!canStrike()) return false;
        const sheet = SHEETS[leaderBase()] || "";
        if (sheet) ImageManager.loadCharacter(sheet);
        $gameTemp._lrStrikeAnim = { t: 0, sheet, dir: $gamePlayer.direction(), hit: 0 };
        $gameTemp._lrStrikeCool = Graphics.frameCount + TOTAL + COOL;
        return true;
    };

    // ท่า: ใช้ภาพฟันระหว่างฟัน (characterName/pattern ของผู้เล่น) — ใช้ได้ทั้ง 2D และ mz3d
    const _pcn = Game_Player.prototype.characterName;
    Game_Player.prototype.characterName = function() { const s = S(); return s && s.sheet ? s.sheet : _pcn.call(this); };
    const _pci = Game_Player.prototype.characterIndex;
    Game_Player.prototype.characterIndex = function() { const s = S(); return s && s.sheet ? 0 : _pci.call(this); };
    const _ppat = Game_Player.prototype.pattern;
    Game_Player.prototype.pattern = function() {
        const s = S();
        if (!s || !s.sheet) return _ppat.call(this);
        return s.t < PF[0] ? 0 : s.t < PF[0] + PF[1] ? 1 : 2;
    };
    const _pdir = Game_Player.prototype.direction;
    Game_Player.prototype.direction = function() { const s = S(); return s ? s.dir : _pdir.call(this); };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() { return !S() && !$gameTemp._lrStrikeHit && _canMove.call(this); };
    const _smUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _smUpdate.call(this);
        if (Graphics.frameCount - queuedAt <= BUFFER && strike()) queuedAt = -999;
        updateStrike();
        updateHit();
    };

    //-------------------------------------------------------------------------
    // ตรวจเป้า
    //-------------------------------------------------------------------------
    const readTag = ev => {
        const page = ev.page();
        if (!page) return false;
        let force = false, no = false, battle = false;
        for (const c of page.list) {
            if (c.code === 108 || c.code === 408) {
                const t = String(c.parameters[0]);
                if (/<No Strike>/i.test(t)) no = true;
                if (/<Strike Target>/i.test(t)) force = true;
            } else if (c.code === 301) battle = true;
        }
        if (no) return false;
        return force || (battle && (page.trigger === 1 || page.trigger === 2));
    };
    const _setupPage = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() { _setupPage.call(this); this._lrStrikeable = readTag(this); };
    const _clearPage = Game_Event.prototype.clearPageSettings;
    Game_Event.prototype.clearPageSettings = function() { _clearPage.call(this); this._lrStrikeable = false; };

    const DV = { 2: [0, 1], 4: [-1, 0], 6: [1, 0], 8: [0, -1] };
    const findTarget = dir => {
        const [dx, dy] = DV[dir] || DV[2];
        const px = $gamePlayer._realX, py = $gamePlayer._realY;
        let best = null, bestD = 1e9;
        for (const ev of $gameMap.events()) {
            if (!ev || ev._erased || !ev._lrStrikeable || ev._lrStruck) continue;
            if (!ev.characterName() && !ev.tileId()) continue;
            const vx = $gameMap.deltaX(ev._realX, px), vy = $gameMap.deltaY(ev._realY, py);
            const f = vx * dx + vy * dy, l = Math.abs(vx * dy - vy * dx);
            const ok = (f >= 0.25 && f <= 1.75 && l <= 0.9) || (Math.abs(f) < 0.25 && l < 0.5);
            if (!ok) continue;
            const d = f + l * 0.6;
            if (d < bestD) { bestD = d; best = ev; }
        }
        return best;
    };

    const isBossTroop = canEscape => {
        const tag = $gameTroop.members().some(e => /<Boss\b|<No Stagger>/i.test((e.enemy() && e.enemy().note) || ""));
        if (BOSS_RULE === "tag") return tag;
        if (BOSS_RULE === "noEscape") return !canEscape;
        return tag || !canEscape;
    };

    //-------------------------------------------------------------------------
    // อัปเดตท่าฟัน / ฟันโดน
    //-------------------------------------------------------------------------
    const updateStrike = () => {
        const s = S();
        if (!s) return;
        if (s.t === 0) se(SWING_SE, 70, 135);
        if (s.t === IMPACT) {
            se(SWING_SE, 85, 165);
            spawnArc(s.dir);
            const ev = findTarget(s.dir);
            if (ev) onHit(ev);
        }
        s.t++;
        if (s.t >= TOTAL) { $gameTemp._lrStrikeAnim = null; $gamePlayer._stopCount = 0; }
    };

    const onHit = ev => {
        se(HIT_SE, 90, 100);
        $gameScreen.startShake(4, 9, 10);
        $gameScreen.startFlash([255, 255, 255, 70], 8);
        ev._lrStruck = HIT_DELAY + 30;
        ev._lrFlash = 14;
        $gameTemp._lrStrikeHit = { mapId: $gameMap.mapId(), eventId: ev.eventId(), t: HIT_DELAY };
        $gameTemp._lrStrikePending = { mapId: $gameMap.mapId(), eventId: ev.eventId(), until: Graphics.frameCount + 900 };
    };

    const updateHit = () => {
        const h = $gameTemp._lrStrikeHit;
        if (!h) return;
        if (h.mapId !== $gameMap.mapId()) { $gameTemp._lrStrikeHit = null; return; }
        if (--h.t > 0) return;
        $gameTemp._lrStrikeHit = null;
        const ev = $gameMap.event(h.eventId);
        const p = $gameTemp._lrStrikePending;
        if (!ev || ev._erased || !p || p.eventId !== h.eventId) return;
        if ($gameMap.isEventRunning() || ev.isStarting()) return;   // ศัตรูชนเราเองไปก่อนแล้ว — ยังได้เปรียบตาม pending
        ev.start();
    };

    // ศัตรูที่โดนฟัน: หยุดเดินจนเข้าฉากสู้ ; วาบขาว (2D)
    const _evUpdate = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _evUpdate.call(this);
        if (this._lrStruck > 0) this._lrStruck--;
        if (this._lrFlash > 0) this._lrFlash--;
    };
    const _evSelfMove = Game_Event.prototype.updateSelfMovement;
    Game_Event.prototype.updateSelfMovement = function() { if (this._lrStruck > 0) return; _evSelfMove.call(this); };
    const _scUpdate = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _scUpdate.call(this);
        const c = this._character;
        if (c && c._lrFlash !== undefined) {
            const f = c._lrFlash > 0 ? Math.round(220 * c._lrFlash / 14) : 0;
            if (f !== this._lrFlashLast) { this._lrFlashLast = f; this.setBlendColor([255, 255, 255, f]); }
        }
    };

    //-------------------------------------------------------------------------
    // ผลในฉากสู้: ได้เปรียบก่อน + เสียหลัก
    //-------------------------------------------------------------------------
    const _c301 = Game_Interpreter.prototype.command301;
    Game_Interpreter.prototype.command301 = function(params) {
        const r = _c301.call(this, params);
        const p = $gameTemp._lrStrikePending;
        if (p && p.mapId === this._mapId && p.eventId === this._eventId && SceneManager.isNextScene(Scene_Battle)) {
            $gameTemp._lrStrikePending = null;
            BattleManager._preemptive = true;
            BattleManager._surprise = false;
            BattleManager._lrStagger = !isBossTroop(BattleManager._canEscape);
        }
        return r;
    };
    const _startBattle = BattleManager.startBattle;
    BattleManager.startBattle = function() {
        _startBattle.call(this);
        if (!this._lrStagger) return;
        this._lrStagger = false;
        const popup = (e, dmg) => {
            const r = e.result(); r.clear(); r.used = true; r.hpAffected = true; r.hpDamage = dmg;
            e.startDamagePopup();
        };
        const enemies = $gameTroop.aliveMembers();
        // v1.2 ตีเปิดแบบ DQ11: ตัวนำตีธรรมดา 1 ครั้งใส่ตัวแรก (สูตรสกิลโจมตี + อาวุธ + ธาตุ + การป้องกัน) — ไม่ทำให้ตาย
        //      เล่นเป็นฉากหลังข้อความ "ได้เปรียบก่อน" จบ: ค้าง → ฟันใหญ่ → ศัตรูวาบ+จอสั่น+ตัวเลขดาเมจ (ระหว่างนี้ ATB หยุด)
        if (ATTACK_MODE && enemies.length) {
            const a = $gameParty.leader(), t = enemies[0];
            let dmg = 0;
            try { const act = new Game_Action(a); act.setAttack(); dmg = act.makeDamageValue(t, false); }
            catch (err) { dmg = Math.max(1, a.atk * 4 - t.def * 2); }
            dmg = Math.min(Math.max(1, Math.round(dmg)), t.hp - 1);
            if (dmg > 0) this._lrOpening = { a, t, dmg, step: 0, w: 0 };
        }
        for (const e of enemies) {
            // v1.1 เลือดลดแบบเปอร์เซ็นต์/คงที่ (ถ้าตั้ง HpCut ไม่ใช่ attack)
            const cut = ATTACK_MODE ? 0 : Math.min(hpCutOf(e), e.hp - 1);
            if (cut > 0) { e.setHp(e.hp - cut); popup(e, cut); }
            if (ST > 0 && e.isStateAddable(ST)) {
                e.addState(ST);
                if (e.isStateAffected(ST)) e._stateTurns[ST] = ST_TURNS;
            }
        }
    };
    const OPEN_HIT_AT = 14;   // เฟรมหลังเริ่มแอนิเมชันที่ดาเมจขึ้น (จังหวะใบดาบผ่าน)
    const updateOpening = () => {
        const o = BattleManager._lrOpening;
        if (!o) return;
        if (!o.t.isAlive() || !$gameParty.inBattle()) { BattleManager._lrOpening = null; return; }
        o.w++;
        if (o.step === 0) {                       // รอข้อความเปิดฉาก/ฉากเฟดเข้า แล้วค้างจังหวะหนึ่ง
            if ($gameMessage.isBusy() || (SceneManager._scene && SceneManager._scene._fadeDuration > 0)) { o.w = 0; return; }
            if (o.w < 18) return;
            const anim = OPEN_ANIM > 0 ? OPEN_ANIM : (o.a.attackAnimationId1 ? o.a.attackAnimationId1() : 0);
            if (anim > 0) $gameTemp.requestAnimation([o.t], anim);
            se(SWING_SE, 90, 150);
            o.step = 1; o.w = 0;
        } else if (o.step === 1) {
            if (o.w < OPEN_HIT_AT) return;
            o.t.setHp(Math.max(1, o.t.hp - o.dmg));
            const r = o.t.result(); r.clear(); r.used = true; r.hpAffected = true; r.hpDamage = o.dmg;
            o.t.startDamagePopup();
            o.t.performDamage();                  // กะพริบ + เสียงโดน
            se(HIT_SE, 90, 90);
            $gameScreen.startShake(6, 9, 14);
            $gameScreen.startFlash([255, 255, 255, 110], 10);
            o.step = 2; o.w = 0;
        } else if (o.w >= 36) {
            BattleManager._lrOpening = null;      // ปล่อย ATB ต่อ
        }
    };
    const _bmBusy = BattleManager.isBusy;
    BattleManager.isBusy = function() { return !!this._lrOpening || _bmBusy.call(this); };
    if (BattleManager.updateTpbInput) {
        const _tpbIn = BattleManager.updateTpbInput;
        BattleManager.updateTpbInput = function() { if (this._lrOpening) return; _tpbIn.call(this); };
    }
    const _sbtUpdate = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() { _sbtUpdate.call(this); updateOpening(); };
    const _bmSetup = BattleManager.setup;
    BattleManager.setup = function() { this._lrOpening = null; _bmSetup.apply(this, arguments); };

    // pending หมดอายุ / ย้ายแมพ
    const _ptReserve = Game_Player.prototype.reserveTransfer;
    Game_Player.prototype.reserveTransfer = function() {
        $gameTemp._lrStrikePending = null; $gameTemp._lrStrikeHit = null; $gameTemp._lrStrikeAnim = null;
        _ptReserve.apply(this, arguments);
    };
    const _gtInit = Game_Temp.prototype.initialize;
    Game_Temp.prototype.initialize = function() { _gtInit.call(this); this._lrStrikePending = null; };
    const _mapUpd = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _mapUpd.call(this, sceneActive);
        const p = $gameTemp._lrStrikePending;
        if (p && Graphics.frameCount > p.until && !this.isEventRunning()) $gameTemp._lrStrikePending = null;
    };

    //-------------------------------------------------------------------------
    // แนวดาบ (แมพ 2D)
    //-------------------------------------------------------------------------
    let arcBmp = null;
    const arcBitmap = () => {
        if (arcBmp) return arcBmp;
        const W = 112, H = 112, b = new Bitmap(W, H), ctx = b.context;
        const [r, g, bl] = ARC_RGB;
        const cx = W / 2, cy = H / 2;
        // พระจันทร์เสี้ยว: วงนอก - วงในที่เลื่อน → ขอบคมด้านหน้า (ชี้ลง = ทิศ 2)
        for (let i = 0; i < 3; i++) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, 48 - i * 4, Math.PI * 0.08, Math.PI * 0.92, false);
            ctx.arc(cx, cy - 14 + i * 3, 42 - i * 4, Math.PI * 0.86, Math.PI * 0.14, true);
            ctx.closePath();
            ctx.fillStyle = `rgba(${r},${g},${bl},${[0.25, 0.45, 0.9][i]})`;
            if (i === 0) { ctx.shadowColor = `rgba(${r},${g},${bl},0.9)`; ctx.shadowBlur = 8; }
            ctx.fill();
            ctx.restore();
        }
        b._baseTexture.update();
        arcBmp = b;
        return b;
    };
    class Sprite_LRSlashArc extends Sprite {
        constructor(dir) {
            super(arcBitmap());
            this.anchor.set(0.5, 0.5);
            this.z = 9;
            this._dir = dir; this._t = 0; this._life = 10;
            this.rotation = { 2: 0, 4: Math.PI / 2, 6: -Math.PI / 2, 8: Math.PI }[dir] || 0;
            this.blendMode = 1;
            this.updatePos();
        }
        updatePos() {
            const [dx, dy] = DV[this._dir] || DV[2];
            this.x = $gamePlayer.screenX() + dx * 22;
            this.y = $gamePlayer.screenY() - 26 + dy * 18;
        }
        update() {
            super.update();
            this._t++;
            const u = this._t / this._life;
            this.updatePos();
            this.scale.x = this.scale.y = 0.8 + 0.35 * Math.min(1, u * 2);
            this.opacity = 255 * (1 - u * u);
            if (this._t >= this._life && this.parent) this.parent.removeChild(this);
        }
    }
    const spawnArc = dir => {
        if (!ARC || is3D()) return;
        const sc = SceneManager._scene, ss = sc && sc._spriteset;
        if (!ss || !ss._tilemap) return;
        ss._tilemap.addChild(new Sprite_LRSlashArc(dir));
    };

    //-------------------------------------------------------------------------
    // ปุ่มดาบบนจอ (มือถือ) — แสดงพร้อม LR_TouchPad บนแมพที่เดินได้
    //-------------------------------------------------------------------------
    const TP = PluginManager.parameters("LR_TouchPad");
    const TP_SCALE = Math.min(200, Math.max(50, Number(TP.Scale ?? 100))) / 100;
    const TP_MARGIN = Math.max(0, Number(TP.Margin ?? 18));
    const TP_OPA = Math.min(100, Math.max(0, Number(TP.Opacity ?? 55))) / 100;
    let btn = null, btnSig = "", btnShown = false;
    const SWORD_SVG = '<svg viewBox="0 0 24 24" width="62%" height="62%" style="pointer-events:none">' +
        '<path d="M19.5 2.5 L21.5 4.5 L10 16 L8 14 Z" fill="#f4f1e6" stroke="#333" stroke-width="0.8"/>' +
        '<path d="M6.2 13.2 L10.8 17.8 L9.6 19 L5 14.4 Z" fill="#d9a520" stroke="#333" stroke-width="0.8"/>' +
        '<path d="M7.4 16.6 L4.2 19.8 L5.2 20.8 L8.4 17.6 Z" fill="#7a4b1e" stroke="#333" stroke-width="0.8"/>' +
        '<circle cx="3.9" cy="21.1" r="1.2" fill="#d9a520" stroke="#333" stroke-width="0.6"/></svg>';
    const buildBtn = () => {
        btn = document.createElement("div");
        btn.id = "lrStrikeBtn";
        btn.style.cssText = "position:absolute;border-radius:50%;display:none;align-items:center;justify-content:center;" +
            "touch-action:none;pointer-events:auto;user-select:none;-webkit-user-select:none;z-index:6;" +
            "background:rgba(255,255,255,0.85);box-shadow:0 0 0 3px rgba(0,0,0,0.35) inset, 0 2px 8px rgba(0,0,0,0.35);opacity:" + TP_OPA + ";";
        btn.innerHTML = SWORD_SVG;
        const press = ev => { ev.preventDefault(); ev.stopPropagation(); btn.style.filter = "brightness(1.25)"; btn.style.transform = "scale(0.94)"; queuedAt = Graphics.frameCount; };
        const release = ev => { ev.preventDefault(); ev.stopPropagation(); btn.style.filter = ""; btn.style.transform = ""; };
        btn.addEventListener("touchstart", press, { passive: false });
        btn.addEventListener("touchend", release, { passive: false });
        btn.addEventListener("touchcancel", release, { passive: false });
        btn.addEventListener("mousedown", press);
        btn.addEventListener("mouseup", release);
        btn.addEventListener("mouseleave", release);
        document.body.appendChild(btn);
    };
    const layoutBtn = () => {
        const cv = Graphics._canvas;
        if (!cv) return;
        const r = cv.getBoundingClientRect();
        const sig = [r.left, r.top, r.width, r.height, window.scrollX, window.scrollY].join(",");
        if (sig === btnSig) return;
        btnSig = sig;
        // ตำแหน่งตามผัง LR_TouchPad (แมพ): A ขวาสุด, B ซ้ายล่างของ A → ปุ่มดาบอยู่เหนือ B ซ้ายของ A
        const k = (r.width / Graphics.width) * TP_SCALE;
        const m = TP_MARGIN * k;
        const b = Math.min(r.width * 0.115, 84 * k), bs = b * 0.82, sw = bs * 0.95;
        const right = m + b * 1.05 + (bs - sw) / 2, bottom = m + bs * 1.25;
        btn.style.width = btn.style.height = sw + "px";
        btn.style.left = (r.left + window.scrollX + r.width - right - sw) + "px";
        btn.style.top = (r.top + window.scrollY + r.height - bottom - sw) + "px";
    };
    window.addEventListener("resize", () => { btnSig = ""; });
    const wantBtn = () => {
        if (!SHOW_BTN || !window.LR_TouchPad || !LR_TouchPad.isVisible()) return false;
        const sc = SceneManager._scene;
        if (!(sc instanceof Scene_Map) || !$gamePlayer || !$gameMap) return false;
        if (OFF_SW > 0 && $gameSwitches.value(OFF_SW)) return false;
        if ($gameMessage.isBusy() || $gameMap.isEventRunning()) return false;
        if ($gamePlayer.isInVehicle()) return false;
        return true;
    };
    // อัปเดตทุกเฟรมผ่าน SceneManager (บางปลั๊กอินเรียก Scene_Base.update ตัวเก่าที่จับไว้ จึงไม่ฮุกที่ Scene_Base)
    const updateBtn = () => {
        const v = wantBtn();
        if (v && !btn) buildBtn();
        if (!btn) return;
        if (v !== btnShown) { btnShown = v; btn.style.display = v ? "flex" : "none"; if (v) btnSig = ""; }
        if (v) layoutBtn();
    };
    const _smUpdateScene = SceneManager.updateScene;
    SceneManager.updateScene = function() { _smUpdateScene.call(this); try { updateBtn(); } catch (e) { /* ไม่ให้ปุ่มทำเกมค้าง */ } };

    window.LR_FieldStrike = { strike, busy: () => !!S() || !!$gameTemp._lrStrikeHit };
})();
