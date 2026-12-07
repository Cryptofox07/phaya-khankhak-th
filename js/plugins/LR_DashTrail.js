/*:
 * @target MZ
 * @plugindesc v1.1 ภาพติดตาสีทองตอนวิ่ง (กด Shift) บนแมพ 2D — ค่าเริ่มต้นปิด เปิดเฉพาะฉากพิเศษ
 * @author LR
 * @orderAfter MOG_CharacterPoses
 *
 * @param Interval
 * @text ระยะห่างระหว่างภาพ (เฟรม)
 * @type number
 * @min 1
 * @default 4
 *
 * @param Life
 * @text อายุภาพติดตา (เฟรม)
 * @type number
 * @min 4
 * @default 18
 *
 * @param Opacity
 * @text ความทึบเริ่มต้น (0-255)
 * @type number
 * @min 1
 * @max 255
 * @default 150
 *
 * @param Color
 * @text สีภาพติดตา (R,G,B)
 * @default 255,196,72
 *
 * @param Followers
 * @text ใส่ให้ผู้ติดตามด้วย
 * @type boolean
 * @default false
 *
 * @param DisabledMaps
 * @text ปิดในแมพ ID (คั่นด้วย ,)
 * @default 9
 *
 * @param OffSwitch
 * @text สวิตช์ปิดชั่วคราว (0 = ไม่ใช้)
 * @type switch
 * @default 0
 *
 * @param OnlyTagged
 * @text ใช้เฉพาะฉากพิเศษ
 * @desc true = ฉากปกติไม่มีภาพติดตา จะขึ้นเฉพาะแมพที่ Note มี <Dash Trail> หรือตอนสวิตช์ OnSwitch เปิด
 * @type boolean
 * @default true
 *
 * @param OnSwitch
 * @text สวิตช์เปิดภาพติดตา (0 = ไม่ใช้)
 * @desc ใช้คู่กับ OnlyTagged = true เปิดสวิตช์นี้เพื่อให้มีภาพติดตาทุกแมพชั่วคราว (เช่น ฉากไล่ล่า)
 * @type switch
 * @default 0
 *
 * @help
 * เมื่อตัวละครนำทีมวิ่ง (กด Shift หรือเปิดวิ่งตลอด) จะทิ้งภาพติดตาสีทอง
 * ที่จางหายไปเรื่อยๆ ใช้ภาพเฟรมเดียวกับตัวละครตอนนั้น (รองรับท่าวิ่งของ MOG_CharacterPoses)
 *
 * v1.1: ค่าเริ่มต้นไม่แสดงในฉากปกติ (OnlyTagged = true)
 *   เปิดใช้เฉพาะแมพที่ Note มี <Dash Trail> หรือเปิดสวิตช์ OnSwitch
 *   ถ้าอยากให้ขึ้นทุกแมพเหมือน v1.0 ให้ตั้ง OnlyTagged = false
 *
 * ไม่ทำงาน:
 * - แมพที่อยู่ในพารามิเตอร์ DisabledMaps (ค่าเริ่มต้น 9 = แมพ mz3d)
 * - แมพที่ Note มี <mz3d> ... enable(true)
 * - แมพที่ Note มี <No Dash Trail>
 * - ตอนสวิตช์ OffSwitch เปิด
 */
(() => {
    'use strict';
    const P = PluginManager.parameters('LR_DashTrail');
    const INTERVAL = Math.max(1, Number(P.Interval || 4));
    const LIFE = Math.max(4, Number(P.Life || 18));
    const OPACITY = Number(P.Opacity || 150);
    const COLOR = String(P.Color || '255,196,72').split(',').map(n => Number(n) || 0);
    const FOLLOWERS = P.Followers === 'true';
    const OFF_MAPS = String(P.DisabledMaps || '').split(',').map(s => Number(s.trim())).filter(n => n > 0);
    const OFF_SWITCH = Number(P.OffSwitch || 0);
    const ONLY_TAGGED = P.OnlyTagged !== 'false';
    const ON_SWITCH = Number(P.OnSwitch || 0);

    const trailEnabled = () => {
        if (!$dataMap || !$gameMap) return false;
        if (OFF_MAPS.includes($gameMap.mapId())) return false;
        if (OFF_SWITCH > 0 && $gameSwitches.value(OFF_SWITCH)) return false;
        const note = $dataMap.note || '';
        if (/<No Dash Trail>/i.test(note)) return false;
        if (/<mz3d>[\s\S]*?enable\(\s*true\s*\)/i.test(note)) return false;
        if (ONLY_TAGGED) {
            if (/<Dash Trail>/i.test(note)) return true;
            return ON_SWITCH > 0 && $gameSwitches.value(ON_SWITCH);
        }
        return true;
    };

    class Sprite_LRDashGhost extends Sprite {
        constructor(src) {
            super(src.bitmap);
            const f = src._frame;
            this.setFrame(f.x, f.y, f.width, f.height);
            this.anchor.set(src.anchor.x, src.anchor.y);
            this.scale.set(src.scale.x, src.scale.y);
            this.rotation = src.rotation;
            this.x = src.x; this.y = src.y; this.z = src.z - 0.1; // อยู่หลังตัวละครเสมอ
            this.spriteId = -1;
            this._dx0 = $gameMap.displayX(); this._dy0 = $gameMap.displayY();
            this._x0 = src.x; this._y0 = src.y;
            this._life = LIFE;
            this.blendMode = PIXI.BLEND_MODES.ADD;
            this.setBlendColor([COLOR[0], COLOR[1], COLOR[2], 170]);
            this.opacity = OPACITY;
        }
        update() {
            super.update();
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            this.x = Math.round(this._x0 - ($gameMap.displayX() - this._dx0) * tw);
            this.y = Math.round(this._y0 - ($gameMap.displayY() - this._dy0) * th);
            this._life--;
            this.opacity = OPACITY * Math.max(0, this._life) / LIFE;
            if (this._life <= 0 && this.parent) {
                this.parent.removeChild(this);
                this.destroy({ children: true, texture: false, baseTexture: false });
            }
        }
    }
    window.Sprite_LRDashGhost = Sprite_LRDashGhost;

    const _update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _update.call(this);
        this.updateLRDashTrail();
    };

    Spriteset_Map.prototype.updateLRDashTrail = function() {
        if (!this._tilemap || !this._characterSprites) return;
        this._lrTrailCount = (this._lrTrailCount || 0) + 1;
        if (this._lrTrailCount % INTERVAL !== 0) return;
        if (!trailEnabled()) return;
        const chars = [$gamePlayer];
        if (FOLLOWERS && $gamePlayer.followers().isVisible()) {
            for (const f of $gamePlayer.followers().visibleFollowers()) chars.push(f);
        }
        const dashing = $gamePlayer.isDashing() && $gamePlayer.isMoving() && !$gamePlayer.isInVehicle();
        if (!dashing) return;
        for (const ch of chars) {
            if (ch.isTransparent() || !ch.isMoving()) continue;
            const sp = this._characterSprites.find(s => s._character === ch);
            if (!sp || !sp.visible || !sp.bitmap || !sp.bitmap.isReady() || sp.opacity <= 0) continue;
            if (!sp._frame || sp._frame.width <= 0) continue;
            this._tilemap.addChild(new Sprite_LRDashGhost(sp));
        }
    };
})();
