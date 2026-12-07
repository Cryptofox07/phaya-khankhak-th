/*:
 * @target MZ
 * @plugindesc v1.1 หญ้าสูง/นาข้าว: ตัวละครจมหญ้า (ครึ่งล่างโปร่ง) + เศษใบไม้ปลิวตอนเดิน + พุ่มไม้ใบเขียว
 * @author LR
 *
 * @param Depth
 * @text ความลึกที่จมหญ้า (px)
 * @type number
 * @default 30
 *
 * @param Leaves
 * @text จำนวนเศษใบไม้ต่อก้าว
 * @type number
 * @default 5
 *
 * @param Colors
 * @text สีใบไม้
 * @default #e8c25a,#d9a83a,#f0d780,#b98a2e
 *
 * @help
 * Note แผนที่:  <Tall Grass Region: 13>   (ใส่หลายเลขได้ 13,14)
 * ทาสี Region นั้นบนช่องหญ้าสูง/นาข้าว (เดินได้)
 * Note อีเวนต์ <No Grass Leaves> = ไม่ปล่อยใบไม้
 * v1.1 Note แผนที่:  <Bush Leaf Region: 19>  = พุ่มไม้: เดินผ่านแล้วเศษใบไม้สีเขียวปลิว
 *      (ไม่จมเหมือนหญ้าสูง ; ใส่หลายเลขได้ 19,20)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TallGrass");
    const DEPTH = Number(P.Depth || 30);
    const NUM = Number(P.Leaves || 5);
    const COLS = String(P.Colors || "#e8c25a,#d9a83a,#f0d780,#b98a2e").split(",").map(s => s.trim());
    const regions = () => {
        const m = $dataMap && $dataMap.meta && $dataMap.meta["Tall Grass Region"];
        return m ? String(m).split(",").map(Number) : [];
    };
    const isTall = (x, y) => { const r = regions(); return r.length > 0 && r.includes($gameMap.regionId(x, y)); };
    const bushRegions = () => {
        const m = $dataMap && $dataMap.meta && $dataMap.meta["Bush Leaf Region"];
        return m ? String(m).split(",").map(Number) : [];
    };
    const isBush = (x, y) => { const r = bushRegions(); return r.length > 0 && r.includes($gameMap.regionId(x, y)); };
    const queue = [];

    const _rbd = Game_CharacterBase.prototype.refreshBushDepth;
    Game_CharacterBase.prototype.refreshBushDepth = function() {
        _rbd.call(this);
        if (this.isNormalPriority() && !this.isObjectCharacter() && !this.isJumping() && isTall(this._x, this._y)) {
            this._bushDepth = Math.max(this._bushDepth, DEPTH);
        }
    };
    const _steps = Game_CharacterBase.prototype.increaseSteps;
    Game_CharacterBase.prototype.increaseSteps = function() {
        _steps.call(this);
        const tall = isTall(this._x, this._y), bush = !tall && isBush(this._x, this._y);
        if ((!tall && !bush) || !this.characterName() || this.isTransparent()) return;
        if (this instanceof Game_Event && /<No Grass Leaves>/i.test(this.event().note || "")) return;
        queue.push({ x: this._x, y: this._y, d: this.direction(), green: bush });
    };

    const mkLeaves = cols => cols.map(c => {
        const b = new Bitmap(12, 7);
        const ctx = b.context;
        ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(6, 3.5, 5.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(90,60,10,0.6)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(1, 3.5); ctx.lineTo(11, 3.5); ctx.stroke();
        b.baseTexture.update();
        return b;
    });
    const leafBmps = mkLeaves(COLS);
    const greenBmps = mkLeaves(["#6fae3a", "#4f8f2a", "#8cc451", "#3d7a24"]);

    class Sprite_LRLeaves extends Sprite {
        constructor() { super(); this.z = 4; this._list = []; }
        spawn(q) {
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            for (let i = 0; i < NUM; i++) {
                const set = q.green ? greenBmps : leafBmps;
                const s = new Sprite(set[Math.randomInt(set.length)]);
                s.anchor.set(0.5, 0.5);
                s._mx = (q.x + 0.5) * tw + (Math.random() - 0.5) * 24;
                s._my = (q.y + 0.85) * th + (Math.random() - 0.5) * 8;
                s._vx = (Math.random() - 0.5) * 2.4; s._vy = -1.6 - Math.random() * 1.8;
                s._vr = (Math.random() - 0.5) * 0.35; s.rotation = Math.random() * Math.PI;
                s._life = 34 + Math.randomInt(20); s._age = 0;
                s.scale.set(0.7 + Math.random() * 0.6);
                this.addChild(s); this._list.push(s);
            }
        }
        update() {
            super.update();
            while (queue.length) this.spawn(queue.shift());
            const ox = $gameMap.displayX() * $gameMap.tileWidth(), oy = $gameMap.displayY() * $gameMap.tileHeight();
            for (const s of this._list.slice()) {
                s._age++;
                s._vy += 0.09; s._vx *= 0.97; s._mx += s._vx + Math.sin(s._age / 6) * 0.4; s._my += s._vy;
                s.rotation += s._vr;
                s.x = Math.round(s._mx - ox); s.y = Math.round(s._my - oy);
                s.opacity = 255 * Math.min(1, (s._life - s._age) / 12);
                if (s._age >= s._life) { this.removeChild(s); this._list.splice(this._list.indexOf(s), 1); s.destroy(); }
            }
        }
    }

    const _createChars = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _createChars.call(this);
        queue.length = 0;
        this._lrLeaves = new Sprite_LRLeaves();
        this._tilemap.addChild(this._lrLeaves);
    };
})();
