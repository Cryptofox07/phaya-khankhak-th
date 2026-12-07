/*:
 * @target MZ
 * @plugindesc v1.0 คัทอินศัตรู/บอสตอนใช้ท่า (เลื่อนเข้าจากฝั่งขวา) ใช้แถบดำ+ลำแสงชุดเดียวกับ FesStyleCutin
 * @author LR
 * @orderAfter FesStyleCutin
 *
 * @param Cutins
 * @text รายการคัทอิน
 * @desc enemyId=ภาพใน img/pictures:skillId,skillId,...  คั่นหลายตัวด้วย ;  (ไม่ใส่ skill = ทุกท่ายกเว้นโจมตีปกติ)
 * @default 6=Cutin_TermiteKing_Skill:5
 *
 * @param GapActions
 * @text เว้นระยะ (จำนวนท่า)
 * @desc หลังขึ้นคัทอินแล้ว ศัตรูตัวนั้นต้องใช้ท่าอื่นไปอีกกี่ครั้งถึงจะขึ้นคัทอินได้อีก (0 = ขึ้นทุกครั้ง) ; ท่าที่ใช้ครั้งแรกในการต่อสู้ขึ้นเสมอ
 * @type number
 * @default 0
 *
 * @param OffsetY
 * @text ตำแหน่ง Y ของภาพ
 * @desc ค่าเริ่ม = ใช้ offsetY ของ FesStyleCutin
 * @default
 *
 * @help
 * ต้องเปิด FesStyleCutin และวางปลั๊กอินนี้ไว้ใต้ FesStyleCutin
 * ภาพคัทอินควรสูง ~470px พื้นโปร่งใส ตัวละครหันมาทางซ้าย (เข้าหาฝั่งผู้เล่น)
 * ค่าเริ่ม: พญาปลวก (Enemy 6) ขึ้นตอนสวนด้วย Skill 5 สายฟ้าทองคำ (ลูกโป่งเรืองแสงแล้วมีคนตี)
 * Note ศัตรูแทนพารามิเตอร์ได้:  <LR Cutin: Cutin_TermiteKing_Skill>  <LR Cutin Skills: 8, 49, 55, 59>
 * Note สกิล  <LR No Cutin>  = ท่านี้ไม่ขึ้นคัทอินศัตรู
 */
(() => {
    "use strict";
    const FES = $plugins.find(p => p.name === "FesStyleCutin" && p.status);
    if (!FES) return;
    const P = PluginManager.parameters("LR_EnemyCutin");
    const FP = FES.parameters;
    const SET = (() => { try { return JSON.parse(FP.portraitSettings || "{}"); } catch (e) { return {}; } })();
    const OX = Number(SET.offsetX || -48), OY = P.OffsetY !== "" && P.OffsetY !== undefined ? Number(P.OffsetY) : Number(SET.offsetY || 174);
    const SLIDE = Number(SET.slideDuration || 8), DUR = Number(FP.cutinDuration || 48);
    const PIC = Number(FP.pictureId || 1), ANIM = Number(FP.animationId || 0);
    const SE = (() => { try { const o = JSON.parse(FP.se || "null"); if (o) { o.volume = +o.volume; o.pitch = +o.pitch; o.pan = +o.pan; } return o; } catch (e) { return null; } })();
    const GAP = Number(P.GapActions || 0);
    const CFG = {};
    String(P.Cutins || "").split(/[;\n]/).forEach(t => {
        const m = t.match(/^\s*(\d+)\s*=\s*([^:]+?)\s*(?::\s*([\d,\s]*))?\s*$/);
        if (m) CFG[Number(m[1])] = { pic: m[2], skills: (m[3] || "").split(",").map(Number).filter(n => n > 0) };
    });
    const cfgOf = enemy => {
        const d = enemy.enemy(); if (!d) return null;
        const mp = d.note.match(/<LR Cutin:\s*([^>]+)>/i);
        if (mp) {
            const ms = d.note.match(/<LR Cutin Skills:\s*([\d,\s]+)>/i);
            return { pic: mp[1].trim(), skills: ms ? ms[1].split(",").map(Number).filter(n => n > 0) : [] };
        }
        return CFG[enemy.enemyId()] || null;
    };
    const wants = (subject, action) => {
        if (!subject || !subject.isEnemy() || !action || !action.isSkill()) return null;
        const item = action.item(); if (!item || /<LR No Cutin>/i.test(item.note)) return null;
        const c = cfgOf(subject); if (!c) return null;
        if (c.skills.length ? !c.skills.includes(item.id) : item.id === subject.attackSkillId()) return null;
        subject._lrCutinUsed = subject._lrCutinUsed || {};
        subject._lrCutinCount = (subject._lrCutinCount || 0) + 1;
        const first = !subject._lrCutinUsed[item.id];
        if (!first && GAP > 0 && subject._lrCutinLast && subject._lrCutinCount - subject._lrCutinLast <= GAP) return null;
        subject._lrCutinUsed[item.id] = true; subject._lrCutinLast = subject._lrCutinCount;
        return c.pic;
    };

    const _start = Window_BattleLog.prototype.startAction;
    Window_BattleLog.prototype.startAction = function(subject, action, targets) {
        const pic = wants(subject, action);
        if (pic) {
            const bmp = ImageManager.loadPicture(pic);
            if (!bmp.isReady()) this.push("lrEnemyCutinLoad", pic);
            this.push("lrEnemyCutinStart", subject, pic);
            this.push("lrEnemyCutinEnd");
            this.push("lrEnemyCutinErase");
        }
        _start.apply(this, arguments);
    };
    Window_BattleLog.prototype.lrEnemyCutinLoad = function(pic) {
        this._lrCutinWaitPic = pic; this.setWaitMode("lrCutinLoad");
    };
    const _wait = Window_BattleLog.prototype.updateWaitMode;
    Window_BattleLog.prototype.updateWaitMode = function() {
        if (this._waitMode === "lrCutinLoad") {
            if (!ImageManager.loadPicture(this._lrCutinWaitPic).isReady()) return true;
            this._waitMode = "";
        }
        return _wait.call(this);
    };
    Window_BattleLog.prototype.lrEnemyCutinStart = function(subject, pic) {
        if (SE) AudioManager.playSe(SE);
        if (this._spriteset._fesLetterbox) this._spriteset._fesLetterbox.box();
        const w = ImageManager.loadPicture(pic).width || 800;
        const x = Graphics.width - w - OX;
        $gameScreen.showPicture(PIC, pic, 0, Graphics.width, OY, 100, 100, 255, 0);
        $gameScreen.movePicture(PIC, 0, x, OY, 100, 100, 255, 0, SLIDE, 2);
        this._lrCutinPic = { w, y: OY };
        const anim = $dataAnimations[ANIM];
        if (anim && subject) this._spriteset.createAnimationSprite([subject], anim, true, 0);
        this._waitCount = Math.max(DUR - SLIDE - 1, 0);
    };
    Window_BattleLog.prototype.lrEnemyCutinEnd = function() {
        if (this._spriteset._fesLetterbox) this._spriteset._fesLetterbox.unbox();
        const p = this._lrCutinPic;
        if (p) $gameScreen.movePicture(PIC, 0, Graphics.width, p.y, 100, 100, 255, 0, SLIDE, 2);
        this._waitCount = Math.max(SLIDE - 2, 0);
    };
    Window_BattleLog.prototype.lrEnemyCutinErase = function() {
        $gameScreen.erasePicture(PIC);
        this._lrCutinPic = null;
        const sp = (this._spriteset._animationSprites || []).find(s => s._animation && s._animation.id === ANIM);
        if (sp) this._spriteset.removeAnimation(sp);
    };
    // ล้างตัวนับทุกการต่อสู้
    const _setup = Game_Enemy.prototype.setup;
    Game_Enemy.prototype.setup = function(enemyId, x, y) {
        _setup.call(this, enemyId, x, y);
        this._lrCutinUsed = {}; this._lrCutinCount = 0; this._lrCutinLast = 0;
    };
    // โหลดภาพไว้ก่อนเริ่มต่อสู้
    const _sbCreate = Scene_Battle.prototype.create;
    Scene_Battle.prototype.create = function() {
        _sbCreate.call(this);
        $gameTroop.members().forEach(e => { const c = cfgOf(e); if (c) ImageManager.loadPicture(c.pic); });
    };
})();
