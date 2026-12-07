/*:
 * @target MZ
 * @plugindesc v1.0 ฉากสู้บนหลังคารถม้าที่กำลังวิ่ง — ฉากหลังเลื่อนหลายชั้น + รถโยก + ฝุ่น/ใบไม้ปลิว
 * @author LR
 * @orderAfter LR_BattlebackDepth
 *
 * @help
 * ใส่ Comment ในหน้า 1 ของ Troop (บรรทัดเดียว):
 *   <Ride Battle: far=Ride_Forest_Far, near=Ride_Forest_Near, roof=Ride_Carriage_Roof, speed=6>
 *   far  = img/battlebacks1  ภาพป่าไกล ต่อซ้าย-ขวาได้ไร้รอยต่อ (เลื่อนช้า)
 *   near = img/battlebacks2  ต้นไม้/พุ่มไม้ใกล้ พื้นโปร่งใส ต่อซ้าย-ขวาได้ (เลื่อนเร็ว) — ใส่ none ถ้าไม่มี
 *   roof = img/battlebacks2  หลังคารถม้าด้านล่างจอ พื้นโปร่งใส (โยกขึ้นลง)
 *   speed = ความเร็วชั้นใกล้ (px/เฟรม) ; ชั้นไกล = 25%
 *   ทิศ: ฉากไหลจากขวาไปซ้าย (รถวิ่งไปทางขวา) ; ใส่ dir=-1 เพื่อกลับทิศ
 * ใส่ <No Battleback Drift> ด้วย เพื่อปิด LR_BattlebackDepth ใน Troop นี้
 * Script ในฉากสู้: $gameTemp._lrRideSpeed = 0 (หยุดรถ) / 1 (ปกติ) / 1.6 (เร่ง)
 */
(() => {
    "use strict";
    const cfgOf = () => {
        const t = $gameTroop && $gameTroop.troop && $gameTroop.troop();
        if (!t || !t.pages[0]) return null;
        for (const c of t.pages[0].list) {
            if ((c.code === 108 || c.code === 408)) {
                const m = String(c.parameters[0]).match(/<Ride Battle:\s*([^>]*)>/i);
                if (m) {
                    const o = { far: "", near: "", roof: "", speed: 6, dir: 1 };
                    for (const kv of m[1].split(",")) { const [k, v] = kv.split("=").map(s => s && s.trim()); if (k) o[k] = isNaN(Number(v)) ? v : Number(v); }
                    return o;
                }
            }
        }
        return null;
    };
    const tile = (bmp) => {
        const s = new TilingSprite(bmp); s.move(0, 0, Graphics.width, Graphics.height);
        bmp.addLoadListener(() => { const k = Graphics.height / bmp.height; s.tileScale.set(k, k); });
        return s;
    };
    const _cb = Spriteset_Battle.prototype.createBattleback;
    Spriteset_Battle.prototype.createBattleback = function() {
        const cfg = this._lrRide = cfgOf();
        _cb.call(this);
        if (!cfg) return;
        if (this._back1Sprite) this._back1Sprite.visible = false;
        if (this._back2Sprite) this._back2Sprite.visible = false;
        $gameTemp._lrRideSpeed = 1;
        this._lrRideT = 0;
        const L = this._lrRideLayer = new Sprite();
        this._baseSprite.addChild(L);
        if (cfg.far) { this._lrFar = tile(ImageManager.loadBattleback1(cfg.far)); L.addChild(this._lrFar); }
        if (cfg.near && cfg.near !== "none") { this._lrNear = tile(ImageManager.loadBattleback2(cfg.near)); L.addChild(this._lrNear); }
        this._lrStreaks = new Sprite(); L.addChild(this._lrStreaks);
        this._lrStreakBmp = (() => { const b = new Bitmap(90, 4), c = b.context, g = c.createLinearGradient(0, 0, 90, 0); g.addColorStop(0, "rgba(255,250,235,0)"); g.addColorStop(0.5, "rgba(255,250,235,0.55)"); g.addColorStop(1, "rgba(255,250,235,0)"); c.fillStyle = g; c.fillRect(0, 1, 90, 2); b.baseTexture.update(); return b; })();
        this._lrLeafBmp = (() => { const b = new Bitmap(12, 7), c = b.context; c.fillStyle = "#6f8f3a"; c.beginPath(); c.ellipse(6, 3.5, 5.5, 2.6, 0, 0, Math.PI * 2); c.fill(); b.baseTexture.update(); return b; })();
    };
    const _cl = Spriteset_Battle.prototype.createLowerLayer;
    Spriteset_Battle.prototype.createLowerLayer = function() {
        _cl.call(this);
        const cfg = this._lrRide;
        if (cfg && cfg.roof) {
            // หลังคารถอยู่หน้าฉากหลัง แต่หลังตัวละคร
            this._lrRoof = new Sprite(ImageManager.loadBattleback2(cfg.roof));
            this._lrRoof.anchor.set(0.5, 1);
            this._lrRoof.bitmap.addLoadListener(b => { const k = Graphics.width / b.width; this._lrRoof.scale.set(k, k); });
            this._lrRoof.x = Graphics.width / 2; this._lrRoof.y = Graphics.height + 6;
            const parent = this._baseSprite, i = parent.children.indexOf(this._lrRideLayer);
            parent.addChildAt(this._lrRoof, i >= 0 ? i + 1 : parent.children.length);
        }
    };
    const _up = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _up.call(this);
        if (!this._lrRide) return;
        const cfg = this._lrRide, t = ++this._lrRideT;
        const sp = (this._lrSp = (this._lrSp || 0) + (($gameTemp._lrRideSpeed ?? 1) - (this._lrSp || 0)) * 0.03);
        const v = cfg.speed * sp * (cfg.dir || 1);
        if (this._lrFar) { this._lrFar.origin.x += v * 0.25; this._lrFar.origin.y = Math.sin(t * 0.21) * 0.6 * sp; }
        if (this._lrNear) { this._lrNear.origin.x += v; this._lrNear.origin.y = Math.sin(t * 0.21 + 0.5) * 1.2 * sp; }
        if (this._lrRoof) {
            const bump = Math.sin(t * 0.21) * 2.2 + Math.max(0, Math.sin(t * 0.047)) * Math.sin(t * 0.9) * 1.6;
            this._lrRoof.y = Graphics.height + 6 + bump * sp;
            this._lrRoof.rotation = Math.sin(t * 0.06) * 0.006 * sp;
        }
        // ฝุ่นเส้นความเร็ว + ใบไม้ปลิว
        const S = this._lrStreaks;
        if (sp > 0.2 && Math.random() < 0.35 * sp) {
            const leaf = Math.random() < 0.3, s = new Sprite(leaf ? this._lrLeafBmp : this._lrStreakBmp);
            s.anchor.set(0.5, 0.5); s.x = (cfg.dir || 1) > 0 ? Graphics.width + 60 : -60; s.y = Math.random() * Graphics.height * (leaf ? 0.9 : 0.75);
            s._vx = -(cfg.dir || 1) * (leaf ? 6 + Math.random() * 6 : 14 + Math.random() * 10) * sp; s._vy = leaf ? (Math.random() - 0.3) * 1.5 : 0;
            s._leaf = leaf; s.opacity = leaf ? 230 : 120 + Math.randomInt(80); S.addChild(s);
        }
        for (const s of S.children.slice()) {
            s.x += s._vx; s.y += s._vy; if (s._leaf) s.rotation += 0.2;
            if (s.x < -120 || s.x > Graphics.width + 120) S.removeChild(s);
        }
    };
})();
