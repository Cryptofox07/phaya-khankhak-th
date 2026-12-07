/*:
 * @target MZ
 * @plugindesc v1.2 เงาวงรีใต้ศัตรูตอนต่อสู้ (ใช้ได้กับ Dragonbones / รูปธรรมดา)
 * @author LR
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter VisuMZ_2_DragonbonesUnion
 *
 * @param Width
 * @text ความกว้างเงาเริ่มต้น (px)
 * @type number
 * @default 170
 *
 * @param HeightRate
 * @text ความสูงเงา (เท่าของความกว้าง)
 * @default 0.26
 *
 * @param Opacity
 * @text ความเข้มเงา (0-255)
 * @type number
 * @max 255
 * @default 150
 *
 * @help
 * เงาอยู่ที่เท้าศัตรู (ตำแหน่ง x,y ใน Troops) วาดไว้ "หลัง" ตัวศัตรูทุกตัว
 * ศัตรูตาย/ซ่อนอยู่ เงาจางหายตามตัว
 *
 * Note ศัตรู (ไม่ใส่ก็ใช้ค่าเริ่มต้น):
 *   <Shadow Width: 220>        ความกว้างเงา
 *   <Shadow Offset Y: 70>      เลื่อนเงาลง (ใช้กับตัวที่ลอยอยู่ เช่น บอส)
 *   <Shadow Offset X: 0>
 *   <Shadow Opacity: 120>
 *   <Shadow Float: 6>          ตัวลอย: เงาหดเข้า-ออกเบา ๆ ตามจังหวะลอย (ค่า = % ที่หด)
 *   <No Shadow>
 *   <Shadow Death Fade: 150, 40>  ตายแล้วเงาค่อย ๆ จางหาย (เฟรมที่ใช้จาง, รอก่อนกี่เฟรม)
 *                              ใช้กับศัตรู Dragonbones ที่ตั้ง Collapse = ไม่หาย แล้วสลายเองในท่า dead
 *
 * v1.1 ศัตรูที่ลอยด้วย <LR Sway> ของ LR_BattlerTint: เงาอยู่กับพื้นและย่อตามความสูงจริง
 *   ยิ่งลอยสูงเงายิ่งเล็กและจางลง (ใช้ค่า <Shadow Float: %> เป็นขนาดที่หดตอนสูงสุด ไม่ใส่ = 35%)
 *
 * v1.2 <Shadow Death Fade: เฟรม, รอ> — ศัตรูที่ไม่หายตอนตาย (Trait การหายไป = ไม่หาย) แต่ท่า dead
 *   ของ Dragonbones สลายร่างไปเอง: เงาจะจางตามหลังตาย ; ฟื้นแล้วเงากลับมาทันที
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_EnemyShadow");
    const W = Number(P.Width || 170);
    const HR = Number(P.HeightRate || 0.26);
    const OP = Number(P.Opacity || 150);

    let _bmp = null;
    const shadowBitmap = () => {
        if (_bmp) return _bmp;
        const w = 256, h = 256;
        _bmp = new Bitmap(w, h);
        const ctx = _bmp.context;
        const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.55, "rgba(0,0,0,0.75)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        _bmp.baseTexture.update();
        return _bmp;
    };
    const meta = (e, k) => e && e.meta ? e.meta[k] : undefined;

    class Sprite_LREnemyShadow extends Sprite {
        constructor(enemySprite) {
            super(shadowBitmap());
            this._target = enemySprite;
            this.anchor.x = this.anchor.y = 0.5;
            this._t = 0;
            this.update();
        }
        update() {
            super.update();
            const sp = this._target, b = sp && sp._battler;
            const d = b && b.enemy && b.enemy();
            if (!d || meta(d, "No Shadow")) { this.visible = false; return; }
            const w = Number(meta(d, "Shadow Width") || W);
            const ox = Number(meta(d, "Shadow Offset X") || 0);
            const oy = Number(meta(d, "Shadow Offset Y") || 0);
            const op = Number(meta(d, "Shadow Opacity") || OP);
            const fl = Number(meta(d, "Shadow Float") || 0) / 100;
            this._t++;
            let k = fl ? 1 - fl * (0.5 + 0.5 * Math.sin(this._t / 40)) : 1;
            // v1.1 ลอยด้วย LR Sway: ย่อเงาตามความสูงจริงของตัว (ยิ่งสูงยิ่งเล็ก)
            const swayFl = sp._lrSwayAmp > 0;
            if (swayFl) {
                // lift = ความสูงตอนนี้ (บวก = ขึ้น) ; h 0 = จุดต่ำสุด → 1 = จุดสูงสุดของจังหวะลอย
                const lift = -(sp._lrSwayDy || 0), lo = (sp._lrSwayHover || 0) - sp._lrSwayAmp;
                const h = Math.max(0, Math.min(1, (lift - lo) / (2 * sp._lrSwayAmp)));
                k = 1 - (fl || 0.35) * h;
            }
            this.scale.x = (w * k) / 256;
            this.scale.y = (w * HR * k) / 256;
            this.x = (sp._homeX || 0) + (sp._offsetX || 0) + ox;
            this.y = (sp._homeY || 0) + (sp._offsetY || 0) + oy;
            this.visible = sp.visible && !b.isHidden();
            // v1.2 จางตามหลังตาย
            let dk = 1;
            const dfm = meta(d, "Shadow Death Fade");
            if (dfm) {
                const [dur, wait] = String(dfm).split(",").map(v => Number(v) || 0);
                if (b.isDead()) {
                    this._deathT = (this._deathT || 0) + 1;
                    dk = Math.max(0, Math.min(1, 1 - (this._deathT - wait) / Math.max(1, dur)));
                } else {
                    this._deathT = 0;
                }
            }
            this.opacity = op * (sp.opacity / 255) * (fl || swayFl ? (0.75 + 0.25 * k) : 1) * dk;
        }
    }
    window.Sprite_LREnemyShadow = Sprite_LREnemyShadow;

    const _create = Spriteset_Battle.prototype.createEnemies;
    Spriteset_Battle.prototype.createEnemies = function() {
        _create.call(this);
        const sprites = this._enemySprites || [];
        if (!sprites.length) return;
        const layer = new Sprite();
        layer._lrShadowLayer = true;
        for (const sp of sprites) layer.addChild(new Sprite_LREnemyShadow(sp));
        const parent = sprites[0].parent;
        let i = parent.children.length;
        for (const sp of sprites) if (sp.parent === parent) i = Math.min(i, parent.getChildIndex(sp));
        parent.addChildAt(layer, i);
        this._lrShadowLayer = layer;
    };
})();
