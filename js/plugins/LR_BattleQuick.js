//=============================================================================
// LR_BattleQuick.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.0] ต่อสู้ทันสมัยขึ้น — แตะ/คลิกศัตรู = โจมตีทันที, ข้ามหน้าต่างเลือกเป้าเมื่อมีเป้าเดียว, คำสั่ง "ทำซ้ำ" ท่าล่าสุด
 * @author LightRukGame
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_BattleSystemATB
 * @orderAfter LR_Parry
 *
 * @param QuickAttack
 * @text แตะ/คลิกศัตรู = โจมตีทันที
 * @type boolean
 * @desc ตอนถึงตาตัวละคร (หน้าต่างคำสั่งเปิดอยู่) แตะหรือคลิกสไปรต์ศัตรูตัวไหน = ใช้ "โจมตี" ใส่ตัวนั้นเลย ไม่ต้องกดโจมตีแล้วเลือกเป้า
 * @default true
 *
 * @param WideHitArea
 * @text ใช้ขอบเขตภาพจริงของศัตรูเป็นพื้นที่แตะ
 * @type boolean
 * @desc ศัตรู Dragonbones/ภาพใหญ่ MZ นับพื้นที่แตะแค่กล่อง 64×64 ที่เท้า → ใช้ขอบเขตภาพจริง (+ขอบ 8px) แทน ทั้งตอนโจมตีด่วนและตอนเลือกเป้า
 * @default true
 *
 * @param AttackHelp
 * @text ข้อความช่วยเหลือของคำสั่งโจมตี (ว่าง = ของเดิม)
 * @desc บอกผู้เล่นว่าแตะตัวศัตรูได้เลย แสดงในหน้าต่าง Help ตอนเคอร์เซอร์อยู่ที่ "โจมตี"
 * @default แตะ/คลิกตัวศัตรูเพื่อโจมตีได้ทันที
 *
 * @param AutoSingleEnemy
 * @text ข้ามเลือกเป้าเมื่อศัตรูเหลือตัวเดียว
 * @type boolean
 * @desc โจมตี/สกิล/ไอเทมที่เล็งศัตรูตัวเดียว ถ้าศัตรูที่ยังอยู่มีตัวเดียว จะเลือกให้ทันที
 * @default true
 *
 * @param AutoSingleAlly
 * @text ข้ามเลือกเป้าเมื่อพวกพ้องเหลือคนเดียว
 * @type boolean
 * @desc สกิล/ไอเทมที่เล็งพวกพ้องคนเดียว ถ้าพวกพ้องที่ยังอยู่มีคนเดียว จะเลือกให้ทันที (ไอเทมชุบชีวิตไม่ข้าม)
 * @default true
 *
 * @param RepeatCommand
 * @text คำสั่ง "ทำซ้ำ" (ท่าล่าสุดของตัวละครนั้น)
 * @type boolean
 * @default true
 *
 * @param RepeatName
 * @text ชื่อคำสั่งทำซ้ำ
 * @default ทำซ้ำ
 *
 * @param RepeatIcon
 * @text ไอคอนคำสั่งทำซ้ำ
 * @type icon
 * @default 75
 *
 * @param RepeatPosition
 * @text ตำแหน่งคำสั่งทำซ้ำในเมนู (0 = บนสุด, 1 = ใต้โจมตี)
 * @type number
 * @min 0
 * @max 9
 * @default 1
 *
 * @param RepeatHelp
 * @text คำอธิบายในหน้าต่าง Help
 * @default ใช้ท่าล่าสุดกับเป้าเดิมอีกครั้ง
 *
 * @help
 * ============================================================================
 *  LR_BattleQuick — ลดจำนวนครั้งที่ต้องกดในฉากต่อสู้
 * ============================================================================
 * 1. แตะ/คลิกศัตรู = โจมตี: ระหว่างหน้าต่างคำสั่งของตัวละครเปิดอยู่ (ยังไม่ได้กดโจมตี)
 *    แตะสไปรต์ศัตรูตัวไหนก็โจมตีตัวนั้นทันที ใช้ได้ทั้งเมาส์และจอสัมผัส
 *    (ใช้ระบบ touch ของ MZ เอง: Sprite_Battler.onClick → $gameTemp.touchTarget)
 * 2. ข้ามหน้าต่างเลือกเป้า เมื่อเป้าที่เป็นไปได้มีตัวเดียว (ศัตรูเหลือตัวเดียว / พวกพ้องคนเดียว)
 * 3. คำสั่ง "ทำซ้ำ": ใช้สกิล/ไอเทม/โจมตี ล่าสุดของตัวละครนั้นกับเป้าเดิม (เป้าตายแล้วจะเล็งตัวถัดไป)
 *    ใช้ไม่ได้ (เป็นสีเทา) ถ้ายังไม่เคยทำท่าใดในการต่อสู้นี้ หรือ MP/ไอเทมไม่พอ
 *
 * v1.0.0 (2026-10-06)
 */
(() => {
    "use strict";

    const PLUGIN = "LR_BattleQuick";
    const P = PluginManager.parameters(PLUGIN);
    const bool = (v, d) => (v === undefined ? d : String(v) === "true");
    const QUICK = bool(P.QuickAttack, true);
    const WIDE_HIT = bool(P.WideHitArea, true);
    const ATTACK_HELP = P.AttackHelp === undefined ? "แตะ/คลิกตัวศัตรูเพื่อโจมตีได้ทันที" : String(P.AttackHelp);
    const AUTO_ENEMY = bool(P.AutoSingleEnemy, true);
    const AUTO_ALLY = bool(P.AutoSingleAlly, true);
    const REPEAT = bool(P.RepeatCommand, true);
    const REPEAT_NAME = P.RepeatName === undefined ? "ทำซ้ำ" : String(P.RepeatName);
    const REPEAT_ICON = Number(P.RepeatIcon === undefined ? 75 : P.RepeatIcon) || 0;
    const REPEAT_POS = Math.max(0, Number(P.RepeatPosition === undefined ? 1 : P.RepeatPosition) || 0);
    const REPEAT_HELP = P.RepeatHelp === undefined ? "ใช้ท่าล่าสุดกับเป้าเดิมอีกครั้ง" : String(P.RepeatHelp);

    //-------------------------------------------------------------------------
    // 0) พื้นที่แตะของศัตรู = ขอบเขตภาพจริง (รวมลูก ๆ เช่น Dragonbones)
    //-------------------------------------------------------------------------
    if (WIDE_HIT) {
        const PAD = 8;
        Sprite_Enemy.prototype.isBeingTouched = function() {
            if (!this._battler || !this.worldVisible) return false;
            if (!(TouchInput.isTriggered() || TouchInput.isPressed() || TouchInput.isReleased() || TouchInput.isHovered())) return !!this._lrTouching;
            if (this._lrBoundsFrame !== Graphics.frameCount) { this._lrBoundsFrame = Graphics.frameCount; this._lrBounds = this.getBounds(); }
            const b = this._lrBounds;
            const x = TouchInput.x, y = TouchInput.y;
            this._lrTouching = b.width > 0 && x >= b.x - PAD && x <= b.x + b.width + PAD && y >= b.y - PAD && y <= b.y + b.height + PAD;
            return this._lrTouching;
        };
    }

    //-------------------------------------------------------------------------
    // 1) แตะ/คลิกศัตรู = โจมตีทันที
    //-------------------------------------------------------------------------
    const _Scene_Battle_update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _Scene_Battle_update.call(this);
        if (QUICK) this.lrUpdateQuickAttack();
    };

    Scene_Battle.prototype.lrQuickAttackReady = function() {
        const w = this._actorCommandWindow;
        if (!w || !w.isOpenAndActive()) return false;
        if (!BattleManager.isInputting()) return false;
        if (this._skillWindow && this._skillWindow.active) return false;
        if (this._itemWindow && this._itemWindow.active) return false;
        if (this._enemyWindow && this._enemyWindow.active) return false;
        if (this._actorWindow && this._actorWindow.active) return false;
        return true;
    };

    Scene_Battle.prototype.lrUpdateQuickAttack = function() {
        const target = $gameTemp.touchTarget();
        if (!target) return;
        if (!this.lrQuickAttackReady()) {
            // คลิกค้างจากช่วงที่ยังไม่ใช่ตาเรา (ศัตรูกำลังทำท่า/เปิดหน้าต่างสกิล) ต้องทิ้ง ไม่งั้นจะกลายเป็นโจมตีทันทีที่ถึงตา
            const targetWin = (this._enemyWindow && this._enemyWindow.active) || (this._actorWindow && this._actorWindow.active);
            if (!targetWin) $gameTemp.clearTouchState(); // หน้าต่างเลือกเป้าใช้สถานะนี้เอง ไม่แย่ง
            return;
        }
        if ($gameTemp.touchState() !== "click") return;
        $gameTemp.clearTouchState();
        if (!target.isEnemy || !target.isEnemy() || !target.isAlive()) return;
        const actor = BattleManager.actor();
        const action = BattleManager.inputtingAction();
        if (!actor || !action) return;
        const skill = $dataSkills[actor.attackSkillId()];
        if (!skill || !actor.canAttack()) { SoundManager.playBuzzer(); return; } // canAttack รวม <Attack Seal> ของ VisuMZ
        action.setAttack();
        action.setTarget(target.index());
        SoundManager.playOk();
        this._actorCommandWindow.deactivate();
        this.hideSubInputWindows();
        this.selectNextCommand();
    };

    //-------------------------------------------------------------------------
    // 2) ข้ามหน้าต่างเลือกเป้าเมื่อมีเป้าเดียว
    //-------------------------------------------------------------------------
    const _startEnemySelection = Scene_Battle.prototype.startEnemySelection;
    Scene_Battle.prototype.startEnemySelection = function() {
        const action = BattleManager.inputtingAction();
        const alive = $gameTroop.aliveMembers();
        const anyone = action && action.isForAnyone && action.isForAnyone(); // VisuMZ <Target: Ally or Enemy>
        if (AUTO_ENEMY && action && !anyone && action.isForOpponent() && action.isForOne() && alive.length === 1) {
            this._enemyWindow.refresh();
            this._enemyWindow.select(0);
            this.onEnemyOk();
            return;
        }
        _startEnemySelection.call(this);
    };

    const _startActorSelection = Scene_Battle.prototype.startActorSelection;
    Scene_Battle.prototype.startActorSelection = function() {
        const action = BattleManager.inputtingAction();
        const alive = $gameParty.aliveMembers();
        const anyone = action && action.isForAnyone && action.isForAnyone();
        if (AUTO_ALLY && action && !anyone && action.isForFriend() && action.isForOne() && !action.isForDeadFriend() && alive.length === 1) {
            this._actorWindow.refresh();
            this._actorWindow.select(alive[0].index());
            this.onActorOk();
            return;
        }
        _startActorSelection.call(this);
    };

    //-------------------------------------------------------------------------
    // Help: คำสั่งโจมตีบอกว่าแตะศัตรูได้ / คำสั่งทำซ้ำบอกชื่อท่าล่าสุด
    //-------------------------------------------------------------------------
    let lastItemRef = null; // ตั้งค่าในส่วน "ทำซ้ำ"
    const _Window_ActorCommand_updateHelp = Window_ActorCommand.prototype.updateHelp;
    Window_ActorCommand.prototype.updateHelp = function() {
        if (this._helpWindow) {
            const sym = this.currentSymbol();
            if (QUICK && ATTACK_HELP && sym === "attack") { this._helpWindow.setText(ATTACK_HELP); return; }
            if (sym === "lrRepeat") {
                const item = lastItemRef ? lastItemRef(this._actor) : null;
                this._helpWindow.setText(REPEAT_HELP + (item ? "  (" + item.name + ")" : ""));
                return;
            }
        }
        _Window_ActorCommand_updateHelp.call(this);
    };

    //-------------------------------------------------------------------------
    // 3) คำสั่ง "ทำซ้ำ"
    //-------------------------------------------------------------------------
    if (REPEAT) {
        // จำท่าล่าสุดตอนเริ่มทำจริง (ผ่านการเลือกเป้า/ค่าใช้จ่ายแล้ว)
        const _BattleManager_startAction = BattleManager.startAction;
        BattleManager.startAction = function() {
            const subject = this._subject;
            const action = subject && subject.currentAction();
            if (subject && subject.isActor() && action && action.item() && !action.isGuard() && !action._forcing) {
                subject._lrLastAction = { isItem: action.isItem(), isAttack: action.isAttack(), id: action.item().id, target: action._targetIndex };
            }
            _BattleManager_startAction.call(this);
        };
        const _Game_Battler_onBattleStart = Game_Battler.prototype.onBattleStart;
        Game_Battler.prototype.onBattleStart = function(advantageous) {
            _Game_Battler_onBattleStart.call(this, advantageous);
            this._lrLastAction = null;
        };
        const lastItem = actor => {
            const l = actor && actor._lrLastAction;
            if (!l) return null;
            const item = l.isItem ? $dataItems[l.id] : $dataSkills[l.id];
            return item || null;
        };
        const canRepeat = actor => {
            const l = actor && actor._lrLastAction;
            const item = lastItem(actor);
            if (!l || !item) return false;
            if (!actor.canUse(item)) return false;
            if (l.isItem && !$gameParty.hasItem(item)) return false;
            if (l.isAttack && !actor.canAttack()) return false;
            if (!l.isItem && !l.isAttack && !actor.hasSkill(item.id)) return false; // ท่าจาก Force Action/ติดอุปกรณ์ที่ถอดแล้ว
            if ((item.scope === 9 || item.scope === 10) && $gameParty.deadMembers().length === 0) return false; // ชุบชีวิตตอนไม่มีใครตาย
            return true;
        };

        const _Window_ActorCommand_makeCommandList = Window_ActorCommand.prototype.makeCommandList;
        Window_ActorCommand.prototype.makeCommandList = function() {
            _Window_ActorCommand_makeCommandList.call(this);
            if (!this._actor) return;
            // ชื่อสั้นเสมอ (VisuMZ สไตล์ auto จะเหลือแค่ไอคอนถ้าข้อความยาวเกินกว้างหน้าต่าง) ชื่อท่าไปแสดงใน Help แทน
            const cmd = { name: REPEAT_NAME, symbol: "lrRepeat", enabled: canRepeat(this._actor), ext: null };
            this._list.splice(Math.min(REPEAT_POS, this._list.length), 0, cmd);
        };
        lastItemRef = lastItem;
        const _Window_ActorCommand_drawItem = Window_ActorCommand.prototype.drawItem;
        Window_ActorCommand.prototype.drawItem = function(index) {
            const cmd = this._list[index];
            const style = this.commandStyle ? this.commandStyle() : "auto";
            if (cmd && cmd.symbol === "lrRepeat" && REPEAT_ICON > 0 && !cmd._lrIconed && style !== "text") {
                cmd._lrIconed = true;
                cmd.name = "\\I[" + REPEAT_ICON + "]" + cmd.name;
            }
            _Window_ActorCommand_drawItem.call(this, index);
        };

        const _Scene_Battle_createActorCommandWindow = Scene_Battle.prototype.createActorCommandWindow;
        Scene_Battle.prototype.createActorCommandWindow = function() {
            _Scene_Battle_createActorCommandWindow.call(this);
            this._actorCommandWindow.setHandler("lrRepeat", this.lrCommandRepeat.bind(this));
        };
        Scene_Battle.prototype.lrCommandRepeat = function() {
            const actor = BattleManager.actor();
            const action = BattleManager.inputtingAction();
            const l = actor && actor._lrLastAction;
            const item = lastItem(actor);
            if (!action || !l || !item || !canRepeat(actor)) { SoundManager.playBuzzer(); this._actorCommandWindow.activate(); return; }
            // โจมตีต้องผ่าน setAttack() (VisuMZ wrap ไว้ ถ้าใช้ setSkill ตรง ๆ action sequence จะค้างรอแอนิเมชัน)
            if (l.isItem) action.setItem(item.id);
            else if (l.isAttack || item.id === actor.attackSkillId()) action.setAttack();
            else action.setSkill(item.id);
            if (action.needsSelection()) {
                let idx = l.target;
                if (action.isForOpponent()) {
                    const e = $gameTroop.members()[idx];
                    if (!e || !e.isAlive()) { const a = $gameTroop.aliveMembers()[0]; idx = a ? a.index() : 0; }
                } else if (action.isForFriend()) {
                    const m = $gameParty.battleMembers()[idx];
                    const ok = m && (action.isForDeadFriend() ? m.isDead() : m.isAlive());
                    if (!ok) { const list = action.isForDeadFriend() ? $gameParty.deadMembers() : $gameParty.aliveMembers(); idx = list[0] ? list[0].index() : 0; }
                }
                action.setTarget(idx);
            }
            this._actorCommandWindow.deactivate();
            this.hideSubInputWindows();
            this.selectNextCommand();
        };
    }
})();
