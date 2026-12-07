/*:
 * @target MZ
 * @plugindesc v1.3 บอสใกล้ตาย = เพลงต่อสู้เร่ง Pitch + เพลงต่อสู้ประจำแมพ + เพลงจากหน้า Troop ตั้งแต่เริ่ม
 * @author LR
 *
 * @param HpRate
 * @text HP บอสต่ำกว่า (%)
 * @type number
 * @default 30
 *
 * @param Pitch
 * @text Pitch ที่เร่งไป (100 = ปกติ)
 * @type number
 * @default 112
 *
 * @param RampFrames
 * @text เวลาเร่ง (เฟรม)
 * @type number
 * @default 90
 *
 * @help
 * ใส่ Note ศัตรู:  <Boss Pitch>            ใช้ค่าตั้งต้น
 *                  <Boss Pitch: 30, 115>   HP ต่ำกว่า 30% เร่งเป็น 115
 * เมื่อ HP ศัตรูที่มี Note นี้ลดลงต่ำกว่าเกณฑ์ เพลงต่อสู้จะค่อยๆ เร็วขึ้น/สูงขึ้น
 * เพลงเล่นต่อจากจุดเดิม ไม่ขึ้นต้นใหม่  จบการต่อสู้แล้วกลับเป็นปกติ
 *
 * Note แผนที่: <Battle BGM: ชื่อไฟล์>  = เพลงต่อสู้เฉพาะแมพนี้
 *   (ถ้า Event ใช้ Change Battle BGM เช่นบอส จะใช้ของ Event แทน)
 * v1.2: ใช้ของ Event แทน "เฉพาะเมื่อสั่งเปลี่ยนบนแมพนี้ ระหว่างอยู่ในแมพนี้" เท่านั้น
 *   (เดิม: Change Battle BGM ครั้งเดียวที่แมพอื่น เช่น EV ตั้งค่าตอนเปิดเกม ทำให้ Note แมพไม่ทำงานตลอดเกม)
 * v1.3: หน้า Troop ที่ทำงานตอนเริ่มสู้ (Turn 0 หรือเงื่อนไขสวิตช์อย่างเดียว) และสั่ง Play BGM
 *   ก่อนคำสั่งอื่น → เข้าฉากต่อสู้ด้วยเพลงนั้นเลย (เดิมเพลงต่อสู้ปกติขึ้นก่อนแล้วค่อยเปลี่ยน = เพลงซ้อน)
 *   เช่น Troop 11/12 วิญญาณอาฆาตตอนเควสกลางคืน (Switch 14) = Vengeance_of_the_Bronze_Shrine
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BossPitch");
    const DEF_RATE = Number(P.HpRate || 30), DEF_PITCH = Number(P.Pitch || 112), RAMP = Number(P.RampFrames || 90);

    const bossSetting = enemy => {
        const n = enemy.enemy().note || "";
        const m = n.match(/<Boss Pitch(?::\s*(\d+)\s*,\s*(\d+))?>/i);
        if (!m) return null;
        return { rate: m[1] ? Number(m[1]) : DEF_RATE, pitch: m[2] ? Number(m[2]) : DEF_PITCH };
    };

    // เปลี่ยนความเร็วเพลงที่กำลังเล่นโดยไม่ restart
    const setLivePitch = (buffer, pitch) => {
        if (!buffer || !buffer._sourceNodes || !WebAudio._context) return;
        const pos = buffer.seek();
        buffer._pitch = pitch;
        buffer._startTime = WebAudio._currentTime() - pos / pitch;
        for (const node of buffer._sourceNodes) {
            if (node && node.playbackRate) node.playbackRate.setValueAtTime(pitch, WebAudio._context.currentTime);
        }
    };

    const _start = BattleManager.startBattle;
    BattleManager.startBattle = function() {
        _start.call(this);
        this._lrPitch = null;
    };
    const _upd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _upd.call(this);
        const bm = BattleManager, buf = AudioManager._bgmBuffer;
        if (!buf || !AudioManager._currentBgm) return;
        if (!bm._lrPitch) {
            for (const e of $gameTroop.members()) {
                const s = bossSetting(e);
                if (s && e.isAlive() && e.hpRate() * 100 <= s.rate) {
                    const from = (AudioManager._currentBgm.pitch || 100) / 100;
                    bm._lrPitch = { from, to: s.pitch / 100, t: 0 };
                    break;
                }
            }
        }
        const p = bm._lrPitch;
        if (p && p.t < RAMP) {
            p.t++;
            const k = p.t / RAMP, e = k * k * (3 - 2 * k);
            setLivePitch(buf, p.from + (p.to - p.from) * e);
        }
    };
    // กลับปกติเมื่อจบการต่อสู้ (เพลงแมพ replay ด้วย pitch เดิมอยู่แล้ว)
    const _end = BattleManager.endBattle;
    BattleManager.endBattle = function(result) {
        if (this._lrPitch && AudioManager._bgmBuffer) setLivePitch(AudioManager._bgmBuffer, this._lrPitch.from);
        this._lrPitch = null;
        _end.call(this, result);
    };

    // v1.2 จำว่า Change Battle BGM ถูกสั่งตอนอยู่แมพไหน รอบที่เข้าแมพครั้งไหน
    const _gmSetup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _gmSetup.apply(this, arguments);
        if ($gameSystem) $gameSystem._lrVisit = ($gameSystem._lrVisit || 0) + 1;
    };
    const _setBb = Game_System.prototype.setBattleBgm;
    Game_System.prototype.setBattleBgm = function(value) {
        _setBb.apply(this, arguments);
        if (SceneManager._scene instanceof Scene_Map) this._lrBbgmVisit = this._lrVisit || 0;
    };
    const eventOverride = () => $gameSystem._battleBgm && $gameSystem._lrBbgmVisit !== undefined && $gameSystem._lrBbgmVisit === ($gameSystem._lrVisit || 0);
    // v1.3 เพลงจากหน้า Troop ที่เล่นตอนเริ่มสู้
    const TPASS = [108, 408, 357, 657, 121, 122, 123, 355, 655, 250, 132, 133, 139, 246];
    const troopStartBgm = () => {
        const t = $gameTroop && $gameTroop.troop ? $gameTroop.troop() : null;
        if (!t || !Array.isArray(t.pages)) return null;
        let bgm = null;
        for (const pg of t.pages) {
            const c = pg.conditions || {};
            if (c.turnEnding || c.enemyValid || c.actorValid) continue;
            if (!c.turnValid && !c.switchValid) continue;   // หน้าไม่มีเงื่อนไข = ไม่ทำงานเอง
            if (c.turnValid && !(Number(c.turnA) === 0 && Number(c.turnB) === 0)) continue;
            if (c.switchValid && !$gameSwitches.value(c.switchId)) continue;
            for (const cmd of pg.list || []) {
                if (cmd.code === 241) { if (cmd.parameters[0] && cmd.parameters[0].name) bgm = cmd.parameters[0]; break; }
                if (!TPASS.includes(cmd.code)) break;
            }
        }
        return bgm;
    };
    const _pbb = BattleManager.playBattleBgm;
    BattleManager.playBattleBgm = function() {
        let tb = null;
        try { tb = troopStartBgm(); } catch (e) { tb = null; }
        if (tb) {
            AudioManager.playBgm(tb);
            AudioManager.stopBgs();
            return;
        }
        const m = $dataMap && $dataMap.meta && $dataMap.meta["Battle BGM"];
        if (m && !eventOverride()) {
            AudioManager.playBgm({ name: String(m).trim(), volume: 90, pitch: 100, pan: 0 });
            AudioManager.stopBgs();
            return;
        }
        _pbb.call(this);
    };
})();
