/*:
 * @target MZ
 * @plugindesc v1.0 เปลี่ยนหน้าตัวละครในฉากต่อสู้ตามอารมณ์ (โดนตี / HP น้อย / หลับ / ติดพิษ / โจมตี)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 *
 * @param Sheets
 * @text คู่หน้าเดิม -> ชีตอารมณ์
 * @desc รูปแบบ ไฟล์หน้า:ลำดับ=ชีตอารมณ์ คั่นด้วย , (ชีตอยู่ใน img/faces)
 * @default PhayaKhankhak_Main:0=Emo_Frog,PhayaKhankhak_Main:1=Emo_Human,PhayaKhankhak_Main:2=Emo_Queen,Villagers:1=Emo_Kampang,Villagers:2=Emo_Boonma
 *
 * @param HurtFrames
 * @text เวลาหน้าเจ็บ (เฟรม)
 * @type number
 * @default 60
 *
 * @param LowHp
 * @text HP ต่ำกว่า (%) = หน้าอ่อนแรง
 * @type number
 * @default 25
 *
 * @param SleepStates
 * @text State หน้าหลับ
 * @default 10,12,13
 *
 * @param SickStates
 * @text State หน้าติดพิษ/มึน
 * @default 4,8,9
 *
 * @help
 * ชีตอารมณ์ 576x288 (4x2 ช่อง ช่องละ 144) ลำดับช่อง:
 *   0 ปกติ  1 โดนโจมตี  2 อ่อนแรง (HP น้อย / ล้ม)  3 หลับ
 *   4 ติดพิษ / สับสน  5 กำลังโจมตี / ร่ายเวท
 * ใช้เฉพาะในฉากต่อสู้ นอกฉากต่อสู้ใช้หน้าเดิมตาม Database
 * ตัวละครที่ไม่มีชีตในรายการ จะใช้หน้าเดิมตลอด
 * ใส่ <Battle Faces: ชื่อไฟล์> ใน Note ของ Actor เพื่อกำหนดชีตเองได้
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_BattleFaces");
    const HURT = Number(P.HurtFrames || 60);
    const LOW = Number(P.LowHp || 25) / 100;
    const ids = s => String(s || "").split(",").map(Number).filter(n => n > 0);
    const SLEEP = ids(P.SleepStates || "10,12,13"), SICK = ids(P.SickStates || "4,8,9");
    const MAP = {};
    String(P.Sheets || "").split(",").forEach(s => {
        const m = s.trim().match(/^(.+):(\d+)=(.+)$/);
        if (m) MAP[m[1].trim() + ":" + m[2]] = m[3].trim();
    });

    const _fn = Game_Actor.prototype.faceName, _fi = Game_Actor.prototype.faceIndex;
    Game_Actor.prototype.lrEmoSheet = function() {
        const a = this.actor();
        if (a && a.note && /<Battle Faces:\s*(.+?)>/i.test(a.note)) return RegExp.$1.trim();
        return MAP[_fn.call(this) + ":" + _fi.call(this)] || "";
    };
    Game_Actor.prototype.lrEmoIndex = function() {
        if (this.isDead()) return 2;
        if (this._lrHurt > 0) return 1;
        if (BattleManager._subject === this && BattleManager._phase === "action") return 5;
        if (SLEEP.some(id => this.isStateAffected(id))) return 3;
        if (SICK.some(id => this.isStateAffected(id))) return 4;
        if (this.hpRate() <= LOW) return 2;
        return 0;
    };
    const inBattle = () => $gameParty.inBattle() || SceneManager._scene instanceof Scene_Battle;
    const useEmo = a => inBattle() && !!a.lrEmoSheet();
    Game_Actor.prototype.faceName = function() {
        return useEmo(this) ? this.lrEmoSheet() : _fn.call(this);
    };
    Game_Actor.prototype.faceIndex = function() {
        return useEmo(this) ? this.lrEmoIndex() : _fi.call(this);
    };

    const _perfDmg = Game_Actor.prototype.performDamage;
    Game_Actor.prototype.performDamage = function() {
        _perfDmg.call(this);
        this._lrHurt = HURT;
    };

    // preload sheets when battle starts
    const _setup = BattleManager.setup;
    BattleManager.setup = function() {
        _setup.apply(this, arguments);
        for (const a of $gameParty.members()) {
            a._lrHurt = 0;
            const s = a.lrEmoSheet && a.lrEmoSheet();
            if (s) ImageManager.loadFace(s);
        }
    };

    const _upd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _upd.call(this);
        let changed = false;
        for (const a of $gameParty.battleMembers()) {
            if (a._lrHurt > 0) a._lrHurt--;
            if (!a.lrEmoSheet()) continue;
            const k = a.lrEmoIndex();
            if (a._lrEmoLast !== k) { a._lrEmoLast = k; changed = true; }
        }
        if (changed && this._statusWindow) this._statusWindow.refresh();
    };
})();
