/*:
 * @target MZ
 * @plugindesc v1.2 เงาตัวละครทอดยาวออกจากคบเพลิง/แสงที่ใกล้ที่สุด (ดันเจี้ยน + ในอาคารตอนกลางคืน)
 * @author LR
 * @orderAfter VisuMZ_1_EventsMoveCore
 *
 * @param Range
 * @text ระยะแสง (ช่อง)
 * @desc ไกลกว่านี้จะไม่มีเงา
 * @type number
 * @default 9
 *
 * @param Opacity
 * @text ความเข้มเงาสูงสุด (0-255)
 * @type number
 * @default 140
 *
 * @param MaxLength
 * @text ความยาวเงาสูงสุด (เท่าของความสูงตัว)
 * @default 1.25
 *
 * @param MinLength
 * @text ความยาวเงาต่ำสุด
 * @default 0.7
 *
 * @param BlockRegions
 * @text Region ที่บังแสง
 * @desc แสงทะลุผ่านไม่ได้ (คั่นด้วย ,) เช่น 11 = ผนังเดินไม่ได้, 12 = บังแสงแต่เดินผ่านได้
 * @default 11,12
 *
 * @param MaxLights
 * @text จำนวนเงาต่อตัว (แสงที่ใกล้ที่สุดกี่ดวง)
 * @type number
 * @min 1
 * @max 3
 * @default 2
 *
 * @help
 * เปิดใช้ในแมพที่มี <Dungeon> หรือ <Torch Shadows> ในโน้ตแมพ
 * ปิดในแมพนั้นด้วย <No Torch Shadows>
 * v1.2 เปิดเฉพาะตอนสวิตช์ ON:  <Torch Shadows Switch: 49>
 *   ใช้กับในอาคารที่ตะเกียงจุดเฉพาะกลางคืน (กลางวันตะเกียงดับ จึงไม่มีเงาจากตะเกียง)
 *
 * แหล่งแสง (เงาจะชี้ออกจากแสง):
 *  - Event ที่ใช้รูปขึ้นต้นด้วย !Flame
 *  - Event ที่มี Comment ใส่ <Torch Shadow> หรือ Radial Light / animeLight
 *  - จุดแสงในโน้ตแมพ (ไม่ต้องมี Event):  <Torch Light: x, y>
 *    ใส่ได้หลายบรรทัด x,y เป็นช่องแมพ (ทศนิยมได้ เช่น 12.5, 3)
 *
 * ตัวที่ไม่มีเงา: Event รูป Tile, รูปขึ้นต้น ! (วัตถุ), แหล่งแสงเอง,
 *  และ Event ที่ใส่ <No Torch Shadow> ใน Note
 *
 * Region 11 (ผนัง) และ Region 12 บังแสง: ถ้ามีกั้นระหว่างไฟกับตัวละคร ไฟดวงนั้นจะไม่สร้างเงา
 *  Region 12 ใช้กับเสา/หินที่ตัวละครเดินอ้อมได้ แต่ไม่อยากให้แสงทะลุ
 * ยิ่งใกล้ไฟ เงาจะเข้มและสั้น ยิ่งห่างเงาจะยาวและจางลง
 * v1.1 สัตว์ตัวแบน (FlatNames หรือ Note อีเวนต์ <Torch Shadow Flat>):
 *  เงาอยู่ใต้ลำตัว เยื้องออกจากแสงไม่เกิน FlatOffset px (ไม่หมุนทอดยาวจนแยกจากตัว)
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_TorchShadow");
    const RANGE = Number(P.Range || 9);
    const OPA = Number(P.Opacity || 140);
    const LMAX = Number(P.MaxLength || 1.25);
    const LMIN = Number(P.MinLength || 0.7);
    const BLOCK = String(P.BlockRegions || "11,12").split(",").map(Number).filter(Boolean);
    const blocked = (x0, y0, x1, y1) => {
        const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2);
        for (let i = 1; i < n; i++) {
            const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t);
            if (x === Math.round(x1) && y === Math.round(y1)) continue;
            if (Math.hypot(x - x0, y - y0) < 1.6) continue;
            if (BLOCK.includes($gameMap.regionId(x, y))) return true;
        }
        return false;
    };
    const MAXL = Math.max(1, Math.min(3, Number(P.MaxLights || 2)));
    const FLAT_NAMES = String(P.FlatNames === undefined ? "Termite" : P.FlatNames).split(",").map(t => t.trim().toLowerCase()).filter(Boolean);
    const FLAT_OFF = Number(P.FlatOffset || 10);
    const isFlat = ch => {
        if (ch instanceof Game_Event && ch.event().note && /<Torch Shadow Flat>/i.test(ch.event().note)) return true;
        const n = String(ch.characterName() || "").toLowerCase();
        return FLAT_NAMES.some(k => n.includes(k));
    };

    const mapEnabled = () => {
        const m = $dataMap && $dataMap.meta;
        if (!m) return false;
        if (m["No Torch Shadows"]) return false;
        if (m["Torch Shadows Switch"]) return $gameSwitches.value(Number(m["Torch Shadows Switch"]) || 0);   // v1.2
        return !!(m.Dungeon || m["Torch Shadows"]);
    };
    const isSourceEvent = ev => {
        if (!ev || ev._erased) return false;
        const name = ev.characterName();
        if (/^!Flame/i.test(name)) return true;
        const page = ev.page();
        if (!page) return false;
        return page.list.some(c => (c.code === 108 || c.code === 408) &&
            /<Torch Shadow>|Radial Light|animeLight/i.test(c.parameters[0]));
    };

    Game_Map.prototype.lrTorchLights = function() {
        if (this._lrTorchFrame === Graphics.frameCount) return this._lrTorchCache;
        const out = [];
        const note = ($dataMap && $dataMap.note) || "";
        const re = /<Torch Light:\s*([\d.]+)\s*,\s*([\d.]+)\s*>/gi;
        let m;
        while ((m = re.exec(note))) out.push({ x: Number(m[1]), y: Number(m[2]), ev: null });
        for (const ev of this.events()) if (isSourceEvent(ev)) out.push({ x: ev._realX, y: ev._realY, ev });
        this._lrTorchCache = out; this._lrTorchFrame = Graphics.frameCount;
        return out;
    };

    const castsShadow = ch => {
        if (!ch || ch.isTransparent() || !ch.characterName() || ch.tileId() > 0) return false;
        if (/^!/.test(ch.characterName())) return false;
        if (ch instanceof Game_Follower && !ch.isVisible()) return false;
        if (ch instanceof Game_Event) {
            if (ch._erased) return false;
            if (ch.event().note && /<No Torch Shadow>/i.test(ch.event().note)) return false;
            if (isSourceEvent(ch)) return false;
        }
        return true;
    };

    class Sprite_LRTorchShadow extends Sprite {
        constructor(charSprite, slot) {
            super();
            this._cs = charSprite; this._slot = slot;
            this.anchor.set(0.5, 1);
            this.setBlendColor([0, 0, 0, 255]);
            this.z = 1.5;
            this.visible = false;
        }
        update() {
            super.update();
            const cs = this._cs, ch = cs._character;
            if (!mapEnabled() || !castsShadow(ch) || !cs.bitmap || !cs.bitmap.isReady() || !cs.visible) { this.visible = false; return; }
            const lights = $gameMap.lrTorchLights()
                .filter(l => l.ev !== ch)
                .map(l => ({ l, d: Math.hypot(ch._realX - l.x, ch._realY - l.y) }))
                .filter(o => o.d <= RANGE && !blocked(o.l.x, o.l.y, ch._realX, ch._realY))
                .sort((a, b) => a.d - b.d);
            const o = lights[this._slot];
            if (!o) { this.visible = false; return; }
            if (this.bitmap !== cs.bitmap) this.bitmap = cs.bitmap;
            const f = cs._frame;
            this.setFrame(f.x, f.y, f.width, f.height);
            const dx = ch._realX - o.l.x, dy = ch._realY - o.l.y;
            if (isFlat(ch)) {
                // สัตว์ตัวแบน: เงาใต้ลำตัว เยื้องออกจากแสงเล็กน้อย
                const t0 = Math.min(1, o.d / RANGE), len = Math.hypot(dx, dy) || 1;
                const off = FLAT_OFF * (0.35 + 0.65 * t0);
                const sx0 = cs.scale ? cs.scale.x : 1, sy0 = cs.scale ? cs.scale.y : 1;
                this.rotation = 0;
                this.anchor.set(0.5, 0.5);
                this.scale.set(sx0, sy0 * 0.92);
                this.x = cs.x + dx / len * off;
                this.y = cs.y - f.height * sy0 * 0.5 + dy / len * off * 0.7 + 3;
                this.opacity = OPA * 0.8 * Math.pow(1 - t0, 0.6) * (this._slot === 0 ? 1 : 0.5) * (cs.opacity / 255);
                this.visible = this.opacity > 2;
                return;
            }
            if (this.anchor.y !== 1) this.anchor.set(0.5, 1);
            const ang = Math.atan2(dy, dx || 0.0001);
            this.rotation = ang + Math.PI / 2;
            const t = Math.min(1, o.d / RANGE);
            const sx = cs.scale ? cs.scale.x : 1, sy = cs.scale ? cs.scale.y : 1;
            this.scale.set(sx * (1 - 0.15 * t), sy * (LMIN + (LMAX - LMIN) * t));
            const fade = Math.pow(1 - t, 0.8);
            this.opacity = OPA * fade * (this._slot === 0 ? 1 : 0.6) * (cs.opacity / 255);
            this.x = cs.x; this.y = cs.y - 2;
            this.visible = this.opacity > 2;
        }
    }

    const _createCharacters = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _createCharacters.call(this);
        this._lrTorchShadows = [];
        for (const cs of this._characterSprites) {
            for (let i = 0; i < MAXL; i++) {
                const s = new Sprite_LRTorchShadow(cs, i);
                this._lrTorchShadows.push(s);
                this._tilemap.addChild(s);
            }
        }
    };
})();
