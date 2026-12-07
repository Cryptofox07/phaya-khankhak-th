//=============================================================================
// LR_CampParty.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.1 สมาชิกทีมยืนรอในห้องพัก/แคมป์ ตามลำดับในทีม (<Camp Member: n>) + จำว่าใครเคยเข้าทีม
 * @author LR
 * @orderAfter VisuMZ_1_EventsMoveCore
 * @orderAfter LR_PoseCompat
 *
 * @help
 * ใส่ Comment ในหน้าอีเวนต์:
 *   <Camp Member: 2>    อีเวนต์นี้แสดงเป็นสมาชิกทีมลำดับที่ 2 (ภาพเดินของตัวละครนั้น)
 *                       ถ้าทีมไม่มีลำดับนั้น = อีเวนต์ซ่อน กดคุยไม่ได้ เดินทะลุได้
 *
 * - ภาพเปลี่ยนตามทีมจริงทันที (เข้า/ออกทีม สลับลำดับ)
 * - ทิศของอีเวนต์ใช้ทิศที่ตั้งในหน้าอีเวนต์ (หันหน้าเข้ากองไฟ ฯลฯ)
 * - ท่าพิเศษตอนยืนนาน (มองซ้ายขวา/สวดมนต์/หลับ) มาจาก LR_PoseCompat v1.2
 *
 * ใช้ในเงื่อนไข (Conditional Branch → Script):
 *   LR_CampParty.actorId(this._eventId) === 3      ← สมาชิกที่ยืนจุดนี้คือคำแพง
 *   LR_CampParty.met(17)                           ← v1.1 แสนปลวกเคยเข้าทีมแล้ว (ใช้กับสมาคม CE4)
 */
(() => {
    "use strict";
    const readSlot = ev => {
        for (const c of ev.list() || []) {
            if (c.code !== 108 && c.code !== 408) continue;
            const m = String(c.parameters[0]).match(/<Camp Member:\s*(\d+)\s*>/i);
            if (m) return Number(m[1]);
        }
        return 0;
    };
    const memberAt = n => (n > 0 ? $gameParty.members()[n - 1] || null : null);

    Game_Event.prototype.lrCampApply = function() {
        const n = this._lrCampSlot;
        if (!n) return;
        const a = memberAt(n);
        const key = a ? a.actorId() + ":" + a.characterName() + ":" + a.characterIndex() : "";
        if (key === this._lrCampKey) return;
        this._lrCampKey = key;
        if (a) {
            this.setImage(a.characterName(), a.characterIndex());
            this._lrCampHidden = false;
            this.setThrough(this.event().pages[this._pageIndex].through);
        } else {
            this.setImage("", 0);
            this._lrCampHidden = true;
            this.setThrough(true);
        }
    };

    const _setupPage = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        _setupPage.call(this);
        this._lrCampSlot = readSlot(this);
        this._lrCampKey = null;
        if (this._lrCampSlot) { this._lrIdleFx = true; this.lrCampApply(); }
        else this._lrCampHidden = false;
    };
    const _clearPage = Game_Event.prototype.clearPageSettings;
    Game_Event.prototype.clearPageSettings = function() {
        _clearPage.call(this);
        this._lrCampSlot = 0; this._lrCampHidden = false;
    };
    const _refresh = Game_Event.prototype.refresh;
    Game_Event.prototype.refresh = function() {
        _refresh.call(this);
        if (this._lrCampSlot) this.lrCampApply();
    };
    const _start = Game_Event.prototype.start;
    Game_Event.prototype.start = function() {
        if (this._lrCampHidden) return;
        _start.call(this);
    };

    // v1.1 จำว่าใครเคยเข้าทีม (เก็บใน $gameSystem → อยู่ในเซฟ)
    const metTable = () => ($gameSystem._lrMet = $gameSystem._lrMet || {});
    const _add = Game_Party.prototype.addActor;
    Game_Party.prototype.addActor = function(actorId) {
        _add.call(this, actorId);
        if (this._actors.includes(actorId)) metTable()[actorId] = true;
    };
    window.LR_CampParty = {
        met(actorId) {
            if ($gameParty._actors.includes(actorId)) metTable()[actorId] = true;
            return !!metTable()[actorId];
        },
        actorId(eventId) {
            const ev = $gameMap.event(eventId);
            const a = ev && memberAt(ev._lrCampSlot);
            return a ? a.actorId() : 0;
        }
    };
})();
