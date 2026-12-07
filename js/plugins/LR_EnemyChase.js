//=============================================================================
// LR_EnemyChase.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.2 ศัตรูบนแมพไล่ล่า (<Chase>) + ศัตรูในรังกลับมาเมื่อพัก + หนีแล้วศัตรูไม่หายถาวร
 * @author LR
 * @orderAfter VisuMZ_1_EventsMoveCore
 *
 * @param SpotBalloon
 * @text บับเบิลตอนเห็นผู้เล่น
 * @desc 1 = ! ตกใจ (0 = ไม่แสดง)
 * @type number
 * @default 1
 *
 * @param LostBalloon
 * @text บับเบิลตอนคลาดสายตา
 * @desc 2 = ? สงสัย (0 = ไม่แสดง)
 * @type number
 * @default 2
 *
 * @param SpotSe
 * @text เสียงตอนเห็นผู้เล่น (audio/se)
 * @type file
 * @dir audio/se
 * @default Battle1
 *
 * @param SpotSeVolume
 * @text ความดังเสียง
 * @type number
 * @default 45
 *
 * @param SpeedUp
 * @text ความเร็วที่เพิ่มตอนไล่
 * @type number
 * @decimals 1
 * @default 1
 *
 * @param GraceFrames
 * @text พักหลังจบการต่อสู้/คัตซีน (เฟรม)
 * @desc หลังอีเวนต์จบ ศัตรูจะยังไม่ไล่ทันที ให้ผู้เล่นตั้งตัว
 * @type number
 * @default 60
 *
 * @param RestMaps
 * @text แมพห้องพัก (v1.1)
 * @desc ใช้คำสั่ง "ฟื้นฟูทั้งหมด" (Recover All) ในแมพเหล่านี้ = ศัตรูในรายการ Respawn กลับมา ; คั่นด้วย ,
 * @default 8
 *
 * @param Respawn
 * @text ศัตรูที่กลับมาเมื่อพัก (v1.1)
 * @desc แมพ:อีเวนต์,อีเวนต์ ; คั่นแมพด้วย ;  (ล้าง Self Switch A ของอีเวนต์เหล่านี้)
 * @default 3:12,13,14,15; 6:6,7,8,9,14,15; 40:1,2,22,25,26; 41:8,9
 *
 * @param EscapeTemp
 * @text หนีการต่อสู้ = ศัตรูหายชั่วคราว (v1.2)
 * @desc อีเวนต์ที่ทำ "เริ่มการต่อสู้" แล้วตามด้วย "Self Switch A = ON" ทันที ถ้าผู้เล่นหนี
 *       จะไม่เปิด Self Switch (ไม่หายถาวร) แต่ลบอีเวนต์ชั่วคราวแทน (กลับมาเมื่อออกแล้วเข้าแมพใหม่)
 * @type boolean
 * @default true
 *
 * @help
 * ใส่ Comment ในหน้าอีเวนต์ศัตรู (Trigger: Event Touch):
 *   <Chase>            เห็นในระยะ 5 ช่อง เลิกไล่เมื่อห่างเกิน 8 ช่อง
 *   <Chase: 5, 8>      กำหนดระยะเห็น / ระยะเลิกไล่ เอง
 *
 * - เข้าใกล้ในระยะ → บับเบิล ! + เสียง แล้ววิ่งเร็วขึ้นเข้าหาผู้เล่น (หาทางเดินอ้อมสิ่งกีดขวางได้)
 * - ผู้เล่นหนีไกลเกินระยะเลิก → บับเบิล ? แล้วกลับไปเคลื่อนไหวแบบเดิมของหน้านั้น
 * - ระหว่างคัตซีน/ข้อความ/การต่อสู้ ศัตรูหยุดไล่
 * - ข้อจำกัดของ VisuMZ (เช่น <Move Only Region: 30> ของวิญญาณ) ยังมีผล
 *
 * v1.1 ศัตรูกลับมาเมื่อพัก: ใช้ "ฟื้นฟูทั้งหมด" ในแมพห้องพัก (ค่าเริ่ม Map008 กองไฟ/ที่นอน)
 *   → ล้าง Self Switch A ของศัตรูในรายการ Respawn (ปลวก/วิญญาณในรัง) ให้กลับมาสู้เก็บเลเวลได้
 *   ศัตรูเควส (มดแดงหน้า Self Switch B) ไม่อยู่ในรายการ จึงไม่กลับมา
 *   สคริปต์: LR_EnemyChase.respawn()
 *
 * v1.2 หนีการต่อสู้: เดิมหนีแล้วศัตรูหายถาวรเหมือนชนะ → ตอนนี้หายชั่วคราว (Erase Event)
 *   กลับมาเมื่อออกจากแมพแล้วเข้าใหม่ ; ชนะ = หายถาวรเหมือนเดิม (กลับมาเมื่อพัก)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_EnemyChase");
    const num = (v, d) => (v === undefined || v === "" ? d : Number(v));
    const SPOT_B = num(P.SpotBalloon, 1), LOST_B = num(P.LostBalloon, 2);
    const SPOT_SE = P.SpotSe === undefined ? "Battle1" : String(P.SpotSe || "");
    const SE_VOL = num(P.SpotSeVolume, 45), SPEED_UP = num(P.SpeedUp, 1), GRACE = num(P.GraceFrames, 60);

    const readChase = ev => {
        const page = ev.page();
        if (!page) return null;
        for (const c of page.list) {
            if (c.code !== 108 && c.code !== 408) continue;
            const m = String(c.parameters[0]).match(/<Chase(?::\s*(\d+)\s*(?:,\s*(\d+)\s*)?)?>/i);
            if (m) { const see = m[1] ? Number(m[1]) : 5; return { see, give: m[2] ? Number(m[2]) : Math.max(see + 3, 8) }; }
        }
        return null;
    };

    let graceUntil = 0;
    // v1.1 ศัตรูกลับมาเมื่อพัก
    const REST_MAPS = String(P.RestMaps === undefined ? "8" : P.RestMaps).split(",").map(n => Number(n)).filter(n => n > 0);
    const RESPAWN = String(P.Respawn === undefined ? "3:12,13,14,15; 6:6,7,8,9,14,15; 40:1,2,22,25,26; 41:8,9" : P.Respawn)
        .split(";").map(x => x.trim()).filter(Boolean).map(x => { const [m, l] = x.split(":"); return [Number(m), String(l || "").split(",").map(n => Number(n)).filter(n => n > 0)]; });
    const respawn = () => {
        let n = 0;
        for (const [m, list] of RESPAWN) for (const e of list) {
            const key = [m, e, "A"];
            if ($gameSelfSwitches.value(key)) { $gameSelfSwitches.setValue(key, false); n++; }
        }
        return n;
    };
    window.LR_EnemyChase = { respawn };
    const _c314 = Game_Interpreter.prototype.command314;
    Game_Interpreter.prototype.command314 = function(params) {
        const r = _c314.call(this, params);
        if (REST_MAPS.includes($gameMap.mapId())) respawn();
        return r;
    };

    // v1.2 หนีแล้วไม่หายถาวร
    const ESC_TEMP = String(P.EscapeTemp === undefined ? "true" : P.EscapeTemp) !== "false";
    const _c123 = Game_Interpreter.prototype.command123;
    Game_Interpreter.prototype.command123 = function(params) {
        const prev = this._list && this._list[this._index - 1];
        if (ESC_TEMP && prev && prev.code === 301 && prev.indent === this._indent && this._branch[this._indent] === 1 &&
            params[1] === 0 && this._eventId > 0 && this._mapId === $gameMap.mapId()) {
            const ev = $gameMap.event(this._eventId);
            if (ev) ev.erase();
            return true;
        }
        return _c123.call(this, params);
    };

    const busy = () => $gameMap.isEventRunning() || $gameMessage.isBusy() || $gamePlayer.isTransferring();

    const _setupPage = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        _setupPage.call(this);
        this._lrChase = readChase(this);
        this._lrChasing = false;
        this._lrBaseSpeed = this._moveSpeed; this._lrBaseFreq = this._moveFrequency;
    };
    const _clearPage = Game_Event.prototype.clearPageSettings;
    Game_Event.prototype.clearPageSettings = function() {
        _clearPage.call(this);
        this._lrChase = null; this._lrChasing = false;
    };

    Game_Event.prototype.lrSetChasing = function(on) {
        if (this._lrChasing === on) return;
        this._lrChasing = on;
        if (on) {
            this.setMoveSpeed(Math.min(6, this._lrBaseSpeed + SPEED_UP)); this.setMoveFrequency(5);
            if (SPOT_B > 0) $gameTemp.requestBalloon(this, SPOT_B);
            if (SPOT_SE) AudioManager.playSe({ name: SPOT_SE, volume: SE_VOL, pitch: 110, pan: 0 });
        } else {
            this.setMoveSpeed(this._lrBaseSpeed); this.setMoveFrequency(this._lrBaseFreq);
            if (LOST_B > 0) $gameTemp.requestBalloon(this, LOST_B);
        }
    };

    const _update = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _update.call(this);
        const c = this._lrChase;
        if (!c || this._erased) return;
        if (busy()) { graceUntil = Graphics.frameCount + GRACE; return; }
        if (Graphics.frameCount < graceUntil || $gamePlayer.isTransparent()) return;
        const d = $gameMap.distance(this.x, this.y, $gamePlayer.x, $gamePlayer.y);
        if (!this._lrChasing && d <= c.see) this.lrSetChasing(true);
        else if (this._lrChasing && d > c.give) this.lrSetChasing(false);
    };

    const _selfMove = Game_Event.prototype.updateSelfMovement;
    Game_Event.prototype.updateSelfMovement = function() {
        if (this._lrChasing) {
            if (busy()) return;   // หยุดนิ่งระหว่างคัตซีน/ข้อความ
            if (!this._locked && this.checkStop(this.stopCountThreshold())) {
                const dir = this.findDirectionTo($gamePlayer.x, $gamePlayer.y);
                if (dir > 0) this.moveStraight(dir); else this.moveTowardPlayer();
            }
            return;
        }
        _selfMove.call(this);
    };
})();
