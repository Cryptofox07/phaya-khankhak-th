//=============================================================================
// LR_GabCompact.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.2.0] Gab Window (VisuMZ_4_GabWindow) เตี้ยลง + แสดงรูปหน้าแค่ช่วงสายตา + บอสพูดยั่วก่อนใช้ท่า
 * @author Project6
 * @base VisuMZ_4_GabWindow
 * @orderAfter VisuMZ_4_GabWindow
 *
 * @param LineHeight
 * @text ความสูงต่อบรรทัด
 * @desc ความสูงแถบ Gab = บรรทัดนี้ x 2 (ค่าเดิมของ VisuMZ = 36 → แถบสูง 72)
 * @type number
 * @min 16
 * @default 26
 *
 * @param FaceMode
 * @text แบบรูปหน้า
 * @type select
 * @option สายตา (ตัดแถบช่วงตา)
 * @value eyes
 * @option ทั้งหน้า (ย่อ)
 * @value full
 * @default eyes
 *
 * @param EyeTop
 * @text แถบตา: เริ่มที่ y (px)
 * @desc ตำแหน่งบนของแถบตาในรูปหน้า 144x144 (ค่าเริ่มต้นใช้กับทุกหน้า)
 * @type number
 * @default 30
 *
 * @param EyeLeft
 * @text แถบตา: เริ่มที่ x (px)
 * @type number
 * @default 16
 *
 * @param EyeWidth
 * @text แถบตา: กว้าง (px)
 * @desc ความกว้างแถบตาที่ตัดจากรูปหน้า (แสดงขนาดจริง ไม่ย่อ)
 * @type number
 * @min 32
 * @max 144
 * @default 112
 *
 * @param EyeOverrides
 * @text ตั้งแถบตาเฉพาะหน้า
 * @desc รูปแบบ ไฟล์:index:y:x คั่นด้วย , เช่น anim_Khankhak_Frog:0:42:16
 * @default anim_Khankhak_Frog:0:40:16
 *
 * @param BossTaunts
 * @text บอสพูดยั่ว (Gab)
 * @desc ศัตรู:ทุกกี่เทิร์น:เศษ:ชื่อผู้พูด:ประโยค1|ประโยค2|... คั่นหลายตัวด้วย ;  พูดหลังบอสทำท่าเสร็จ ในเทิร์นที่ (เทิร์น % ทุก = เศษ)
 * @default 6:4:1:พญาปลวก:ฮึ่ม... เตรียมตัวไว้! ครั้งหน้าแกโจมตีข้ามาเลย!|เอาสิ! ครั้งหน้าฟาดข้าให้เต็มแรงเลย!|ฮ่า ๆ ครั้งหน้า... ลองแตะลูกโป่งข้าดูสิ!
 *
 * @param BossTauntMinHp
 * @text บอสพูดยั่ว: หยุดเมื่อ HP ต่ำกว่า (%)
 * @desc ช่วงสเต็จ 2 (HP ต่ำ) บอสไม่ใช้ลูกโป่งเรืองแล้ว จึงไม่ต้องพูดยั่ว
 * @type number
 * @default 30
 *
 * @param BossTauntColor
 * @text สีชื่อบอส
 * @type number
 * @default 2
 *
 * @param FaceWidth
 * @text (แบบทั้งหน้า) ความกว้างรูปหน้า
 * @type number
 * @min 32
 * @default 72
 *
 * @param FaceCropTop
 * @text (แบบทั้งหน้า) ตัดขอบบน (px)
 * @type number
 * @default 12
 *
 * @help
 * ใช้คู่กับ VisuMZ_4_GabWindow (วางไว้ใต้ปลั๊กอินนั้น)
 * - แถบ Gab เตี้ยลงจาก 72 เป็น 52 px (ปรับได้ที่ LineHeight)
 * - FaceMode = eyes: ตัดเฉพาะแถบช่วงตาจากรูปหน้า (ขนาดจริง ไม่ย่อ) พอรู้ว่าใครพูด
 *   ขอบซ้าย-ขวาของแถบจะจางลงเล็กน้อย
 * - FaceMode = full: ย่อทั้งหน้าให้พอดีแถบ (แบบ v1.0)
 * - ข้อความขยับมาชิดรูปหน้า
 * ขนาดตัวอักษรตั้งที่ VisuMZ_4_GabWindow > General > Font Size
 *
 * บอสพูดยั่ว (v1.2): ในฉากต่อสู้ หลังศัตรูที่กำหนดทำท่าเสร็จในเทิร์นของมันเอง
 * ที่ (เทิร์น % ทุก === เศษ) จะขึ้น Gab "ชื่อ: ประโยค" (วนประโยคตามลำดับ)
 * ค่าเริ่มต้น: พญาปลวก (Enemy 6) พูดเทิร์น 1, 5, 9 ... ก่อนใช้ลูกโป่ง (เทิร์น 2+4X)
 * ไม่ยกเลิกคำสั่งที่ผู้เล่นกดไว้ ถ้าเผลอตีถือเป็นบทเรียน
 */
(() => {
    "use strict";
    if (typeof Window_Gab === "undefined") return;
    const P = PluginManager.parameters("LR_GabCompact");
    const LH = Number(P.LineHeight || 26);
    const MODE = String(P.FaceMode || "eyes").trim();
    const EYE_TOP = Number(P.EyeTop === undefined ? 30 : P.EyeTop);
    const EYE_LEFT = Number(P.EyeLeft === undefined ? 16 : P.EyeLeft);
    const EYE_W = Number(P.EyeWidth || 112);
    const FW = Number(P.FaceWidth || 72);
    const CROP = Number(P.FaceCropTop || 12);
    const OVR = {};
    String(P.EyeOverrides === undefined ? "anim_Khankhak_Frog:0:40:16" : P.EyeOverrides)
        .split(",").map(t => t.trim()).filter(Boolean).forEach(t => {
            const [name, idx, y, x] = t.split(":").map(s => s.trim());
            OVR[name + ":" + Number(idx || 0)] = [Number(y), x === undefined ? undefined : Number(x)];
        });

    const faceAreaWidth = () => (MODE === "eyes" ? EYE_W : FW);

    Window_Gab.prototype.lineHeight = function() { return LH; };

    const isFace = w => String(w._graphicType || "").toLowerCase().trim() === "face";

    const drawEyes = function(win, bitmap, index) {
        const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
        const o = OVR[win._graphicName + ":" + index] || [];
        const top = o[0] !== undefined && !isNaN(o[0]) ? o[0] : EYE_TOP;
        const left = o[1] !== undefined && !isNaN(o[1]) ? o[1] : EYE_LEFT;
        const dh = win.innerHeight;
        const sw = Math.min(EYE_W, pw - left);
        const sh = Math.min(dh, ph - top);
        const sx = (index % 4) * pw + left;
        const sy = Math.floor(index / 4) * ph + top;
        // วาดลงบิตแมปชั่วคราว แล้วทำขอบซ้าย-ขวาให้จาง
        const tmp = new Bitmap(sw, sh);
        tmp.blt(bitmap, sx, sy, sw, sh, 0, 0);
        const ctx = tmp.context;
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        const fade = Math.min(14, Math.floor(sw / 6));
        let g = ctx.createLinearGradient(0, 0, fade, 0);
        g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, fade, sh);
        g = ctx.createLinearGradient(sw - fade, 0, sw, 0);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
        ctx.fillStyle = g; ctx.fillRect(sw - fade, 0, fade, sh);
        ctx.restore();
        tmp.baseTexture.update();
        win.contents.blt(tmp, 0, 0, sw, sh, 0, Math.floor((dh - sh) / 2));
        tmp.destroy();
    };

    Window_Gab.prototype.drawGabFace = function() {
        const bitmap = ImageManager.loadFace(this._graphicName);
        const index = Number(this._graphicIndex || 0);
        if (MODE === "eyes") return drawEyes(this, bitmap, index);
        const pw = ImageManager.faceWidth, ph = ImageManager.faceHeight;
        const dh = this.innerHeight;
        const dw = FW;
        const sw = pw;
        const sh = Math.min(ph - CROP, Math.round(sw * dh / dw));
        const sx = (index % 4) * pw;
        const sy = Math.floor(index / 4) * ph + Math.min(CROP, ph - sh);
        this.contents.blt(bitmap, sx, sy, sw, sh, 0, 0, dw, dh);
    };

    const _drawText = Window_Gab.prototype.drawGabText;
    Window_Gab.prototype.drawGabText = function() {
        if (!isFace(this)) return _drawText.call(this);
        const x = faceAreaWidth() + this.itemPadding() * 2;
        const y = Math.max(0, Math.floor((this.innerHeight - this.lineHeight()) / 2));
        this.drawTextEx(this._text, x, y);
    };

    // ---- v1.2 บอสพูดยั่วก่อนใช้ท่า ----
    const TAUNT = {};
    String(P.BossTaunts === undefined ? "6:4:1:พญาปลวก:ฮึ่ม... เตรียมตัวไว้! ครั้งหน้าแกโจมตีข้ามาเลย!|เอาสิ! ครั้งหน้าฟาดข้าให้เต็มแรงเลย!|ฮ่า ๆ ครั้งหน้า... ลองแตะลูกโป่งข้าดูสิ!" : P.BossTaunts)
        .split(";").map(t => t.trim()).filter(Boolean).forEach(t => {
            const a = t.split(":");
            if (a.length < 5) return;
            const lines = a.slice(4).join(":").split("|").map(x => x.trim()).filter(Boolean);
            TAUNT[Number(a[0])] = { every: Math.max(1, Number(a[1]) || 1), rem: Number(a[2]) || 0, name: a[3].trim(), lines };
        });
    const TMIN = Number(P.BossTauntMinHp === undefined ? 30 : P.BossTauntMinHp) / 100;
    const TCOL = Number(P.BossTauntColor === undefined ? 2 : P.BossTauntColor);
    const tauntOf = b => b && b.isEnemy && b.isEnemy() && TAUNT[b.enemyId()];
    const showTaunt = (enemy, cfg) => {
        if (!cfg.lines.length || typeof PluginManager.callCommand !== "function") return;
        const i = enemy._lrTauntIdx || 0;
        enemy._lrTauntIdx = i + 1;
        const text = "\\C[" + TCOL + "]" + cfg.name + ":\\C[0] " + cfg.lines[i % cfg.lines.length];
        try {
            PluginManager.callCommand($gameTroop._interpreter || $gameMap._interpreter, "VisuMZ_4_GabWindow", "GabTextOnly",
                { "Text:json": JSON.stringify(text), "ForceGab:eval": "true", "Override:struct": "" });
        } catch (e) { console.warn("LR_GabCompact taunt", e); }
    };
    const _endAction = BattleManager.endAction;
    BattleManager.endAction = function() {
        const subj = this._subject;
        _endAction.apply(this, arguments);
        const cfg = tauntOf(subj);
        if (!cfg || !subj.isAlive() || !$gameParty.inBattle() || subj.hpRate() <= TMIN) return;
        const n = subj.turnCount();
        if (n % cfg.every !== cfg.rem || subj._lrTauntTurn === n) return;
        subj._lrTauntTurn = n;
        showTaunt(subj, cfg);
    };

    const _adjustWidth = Window_Gab.prototype.adjustWidth;
    Window_Gab.prototype.adjustWidth = function(w) {
        const r = _adjustWidth.call(this, w);
        // ตอนผูกกับตัวละคร (แถบสั้น) ลดความกว้างส่วนรูปหน้าให้ตรงกับขนาดใหม่
        if (this._lockedToTarget && isFace(this)) return r - ImageManager.faceWidth + faceAreaWidth();
        return r;
    };
})();
