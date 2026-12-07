/*:
 * @target MZ
 * @plugindesc [LR] เพลงชนะ (Victory Aftermath BGM) + เฟดออกตอนกลับแผนที่
 * @author LR
 * @base VisuMZ_3_VictoryAftermath
 * @orderAfter VisuMZ_3_VictoryAftermath
 *
 * @param VictoryBgm
 * @text เพลงชนะ (audio/bgm)
 * @type file
 * @dir audio/bgm/
 * @default Glory in the courtyard
 *
 * @param Volume
 * @text ความดัง
 * @type number
 * @max 100
 * @default 90
 *
 * @param FadeOut
 * @text เวลาเฟดออก (วินาที)
 * @type number
 * @decimals 1
 * @min 0.1
 * @default 2.0
 *
 * @param FadeIn
 * @text เวลาเฟดเข้าเพลงแผนที่ (วินาที)
 * @type number
 * @decimals 1
 * @default 1.0
 *
 * @param BossBgm
 * @text เพลงชนะบอส (audio/bgm)
 * @type file
 * @dir audio/bgm/
 * @default Sovereign_Gilded_Fanfare
 *
 * @param BossVolume
 * @text ความดังเพลงชนะบอส
 * @type number
 * @max 100
 * @default 90
 *
 * @param OldNames
 * @text ชื่อเพลงเก่าที่ให้แทนในเซฟเดิม
 * @type string[]
 * @default ["Ship3"]
 *
 * @help
 * - ตั้งเพลงที่ VictoryAftermath เล่นหลังชนะเป็น "Glory in the courtyard"
 *   (เซฟเก่าที่ยังจำเพลงเดิม เช่น Ship3 จะถูกเปลี่ยนให้อัตโนมัติ)
 * - ตอนจบหน้าสรุปรางวัลแล้วกลับแผนที่: เพลงชนะค่อยๆ เฟดออก
 *   แล้วเพลงแผนที่ค่อยๆ เฟดเข้า แทนการตัดเพลงทันที
 * - ชนะบอส: ถ้าศัตรูตัวใดในกลุ่มมี Note ที่ขึ้นต้นด้วย <Boss (เช่น <Boss Pitch: ...>
 *   หรือ <Boss>) หรือชื่อ Troop มี <Boss> จะใช้เพลง "เพลงชนะบอส" แทน
 * - Note ศัตรู <Victory BGM: ชื่อไฟล์> = ใช้เพลงนั้นเฉพาะตอนชนะกลุ่มที่มีศัตรูตัวนี้
 */
(() => {
  'use strict';
  const P = PluginManager.parameters('LR_VictoryBgm');
  const NAME = String(P.VictoryBgm || 'Glory in the courtyard');
  const VOL = Number(P.Volume || 90);
  const FADE_OUT = Math.max(0.1, Number(P.FadeOut || 2));
  const FADE_IN = Math.max(0, Number(P.FadeIn || 1));
  const BOSS = String(P.BossBgm || 'Sovereign_Gilded_Fanfare');
  const BOSS_VOL = Number(P.BossVolume || 90);
  let OLD = [];
  try { OLD = JSON.parse(P.OldNames || '["Ship3"]'); } catch (e) { OLD = ['Ship3']; }

  // ---- 1) Victory BGM name (new games + old saves) ----
  if (window.VisuMZ && VisuMZ.VictoryAftermath && VisuMZ.VictoryAftermath.Settings) {
    const g = VisuMZ.VictoryAftermath.Settings.General;
    if (g) { g.Bgm = NAME; g.volume = VOL; }
  }
  const specialNames = new Set([NAME, BOSS]);
  function troopVictoryBgm() {
    if (!$gameTroop) return null;
    const enemies = $gameTroop.members().map(m => m.enemy()).filter(Boolean);
    for (const e of enemies) {
      const m = (e.note || '').match(/<Victory BGM:\s*([^>]+)>/i);
      if (m) { const n = m[1].trim(); specialNames.add(n); return { name: n }; }
    }
    const troop = $gameTroop.troop ? $gameTroop.troop() : null;
    const boss = (troop && /<Boss>/i.test(troop.name)) || enemies.some(e => /<Boss/i.test(e.note || ''));
    return boss ? { name: BOSS, volume: BOSS_VOL } : null;
  }
  if (Game_System.prototype.getVictoryBgm) {
    const _get = Game_System.prototype.getVictoryBgm;
    Game_System.prototype.getVictoryBgm = function() {
      const bgm = _get.call(this);
      if (bgm && (!bgm.name || OLD.includes(bgm.name))) {
        bgm.name = NAME; bgm.volume = VOL;
      }
      const sp = $gameParty && $gameParty.inBattle() ? troopVictoryBgm() : null;
      if (sp) return Object.assign({}, bgm, sp);
      return bgm;
    };
  }

  // ---- 2) Fade the victory BGM out instead of cutting it ----
  let pending = null; // {fn, args, timer}
  const isVictoryPlaying = () => {
    const cur = AudioManager._currentBgm;
    const vname = ($gameSystem && $gameSystem.getVictoryBgm) ? $gameSystem.getVictoryBgm().name : NAME;
    return !!(cur && cur.name && (cur.name === vname || specialNames.has(cur.name)) && AudioManager._bgmBuffer);
  };
  const cancelPending = () => { if (pending) { clearTimeout(pending.timer); pending = null; } };

  const defer = (orig, self, bgm, extra) => {
    cancelPending();
    AudioManager.fadeOutBgm(FADE_OUT); // sets _currentBgm = null
    const copy = Object.assign({}, bgm);
    pending = {
      bgm: copy,
      timer: setTimeout(() => {
        pending = null;
        orig.call(self, copy, extra);
        if (AudioManager._bgmBuffer && FADE_IN > 0) AudioManager._bgmBuffer.fadeIn(FADE_IN);
      }, FADE_OUT * 1000)
    };
  };

  const _playBgm = AudioManager.playBgm;
  AudioManager.playBgm = function(bgm, pos) {
    if (bgm && bgm.name && isVictoryPlaying() && bgm.name !== this._currentBgm.name) {
      return defer(_playBgm, this, bgm, pos);
    }
    cancelPending();
    return _playBgm.call(this, bgm, pos);
  };

  const _replayBgm = AudioManager.replayBgm;
  AudioManager.replayBgm = function(bgm) {
    if (bgm && bgm.name && isVictoryPlaying() && bgm.name !== this._currentBgm.name) {
      return defer(_replayBgm, this, bgm);
    }
    cancelPending();
    return _replayBgm.call(this, bgm);
  };

  // Saving during the fade: remember the map BGM that is about to play
  const _saveBgm = AudioManager.saveBgm;
  AudioManager.saveBgm = function() {
    if (pending && pending.bgm) return Object.assign({}, pending.bgm);
    return _saveBgm.call(this);
  };
})();
