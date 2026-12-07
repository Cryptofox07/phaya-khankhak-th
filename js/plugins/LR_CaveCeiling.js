//=============================================================================
// LR_CaveCeiling.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.1 หินย้อยเพดานถ้ำเบื้องหน้า (ใกล้กล้อง) ติดขอบบนจอ + ไหวตามกล้องให้ดูมีมิติ + จางเมื่อผู้เล่นเดินเข้าใต้
 * @author LR
 * @orderAfter LR_ParallaxLayers
 *
 * @param Folder
 * @text โฟลเดอร์ภาพ (ใต้ img/)
 * @default parallaxMaps
 *
 * @param Shared
 * @text v1.1 ภาพเดียวใช้ทุกแมพ (วนซ้าย-ขวา)
 * @desc ถ้าใส่ชื่อ: ทุกแมพที่มี <LR Ceiling> ใช้ภาพนี้ วนต่อกันซ้าย-ขวา เลื่อนช้า ๆ ตามกล้อง (ว่าง = แบบเดิม ภาพของแต่ละแมพ)
 * @default Cave_Ceiling_Loop
 *
 * @param Parallax
 * @text v1.1 ความเร็วเลื่อน (เทียบพื้น)
 * @desc 0.35 = เลื่อน 35% ของระยะที่กล้องเลื่อน (น้อย = ช้า ดูไกล)
 * @default 0.35
 *
 * @param Dark
 * @text v1.1 ความมืดขอบบน (0–1)
 * @desc ไล่มืดจากขอบบนจอลงมา ทับทั้งหินย้อยและแมพ
 * @default 0.8
 *
 * @param DarkHeight
 * @text v1.1 ความสูงแถบมืด (px)
 * @default 150
 *
 * @help
 * Note แผนที่:
 *   <LR Ceiling: ชื่อภาพ>
 *   <LR Ceiling: ชื่อภาพ, y=-120, sway=40, swayY=14, fade=110, z=7>
 *
 *   ชื่อภาพ  ภาพโปร่งใสใน img/parallaxMaps/ กว้างกว่าจอเล็กน้อย (1184 = จอ 1104 + ไหว 40px ต่อข้าง) วางกึ่งกลาง
 *           หินย้อยห้อยจากขอบบน (ไม่มีผนังเพดาน)
 *   y       เลื่อนภาพขึ้น/ลง (px) ติดลบ = ซ่อนส่วนบนไว้เหนือจอ (ค่าเริ่ม 0)
 *   sway    ไหวซ้าย-ขวาสูงสุด (px) ตอนกล้องเลื่อน แล้วค่อย ๆ กลับที่เดิม (ค่าเริ่ม 36)
 *   swayY   ไหวขึ้นสูงสุด (px) ตอนกล้องเลื่อนลง (ค่าเริ่ม 12 ; ไม่ไหวลงเพื่อไม่ให้เห็นช่องว่างขอบบน)
 *   fade    ความทึบเมื่อผู้เล่นเดินเข้าใต้หินย้อย (ค่าเริ่ม 110 ; 255 = ไม่จาง)
 *   z       ลำดับชั้นในแผนที่ (ค่าเริ่ม 7 = เหนือตัวละคร หมอก และแสง)
 *
 * - ภาพติดจอ ไม่เลื่อนไปกับแผนที่ (เหมือนกล้องอยู่ใต้เพดาน) แต่เยื้องสวนทางกล้องเล็กน้อยตอนเดิน
 * - อยู่ในชั้นแผนที่ → ฟิลเตอร์ของแมพ (FilmicFilter ฯลฯ) มีผลด้วย ; หน้าต่าง/ภาพ Picture อยู่เหนือเสมอ
 * - Script: $gameSystem._lrCeilingOff = true  ปิดชั่วคราว (เช่น คัตซีน) / false เปิดคืน
 * v1.1 (ผู้ใช้: "ใช้อันเดียวกันทั้งหมด ทำเป็น loop ซ้ายขวา เวลาเดินมันจะหมุนแบบช้าๆ" · "มืดไล่ลงจากขอบบน" · "ต้องไม่ใหญ่มาก")
 *   พารามิเตอร์ Shared ไม่ว่าง → ใช้ภาพเดียวทุกแมพ วนต่อกัน เลื่อนตามกล้องแบบช้า (Parallax) + แถบมืดขอบบน
 *   ใน Note ยังใช้ y / fade / z ได้ ; ใส่ own=1 = ใช้ภาพของแมพนั้นแบบเดิม
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_CaveCeiling");
    const FOLDER = String(P.Folder || "parallaxMaps").replace(/\/?$/, "/");
    const SHARED = P.Shared === undefined ? "Cave_Ceiling_Loop" : String(P.Shared).trim();
    const PAR = Number(P.Parallax === undefined || P.Parallax === "" ? 0.35 : P.Parallax);
    const DARK = Number(P.Dark === undefined || P.Dark === "" ? 0.8 : P.Dark);
    const DARK_H = Math.max(1, Number(P.DarkHeight === undefined || P.DarkHeight === "" ? 150 : P.DarkHeight));

    const parse = () => {
        const m = /<LR Ceiling:\s*([^>]+)>/i.exec(($dataMap && $dataMap.note) || "");
        if (!m) return null;
        const parts = m[1].split(",").map(s => s.trim());
        const o = { file: parts[0], y: 0, sway: 36, swayY: 12, fade: 110, z: 7, own: 0 };
        for (const p of parts.slice(1)) {
            const kv = /^(\w+)\s*=\s*(-?[\d.]+)$/.exec(p);
            if (kv && kv[1] in o) o[kv[1]] = Number(kv[2]);
        }
        if (o.file && SHARED && !o.own) o.loop = true, o.file = SHARED;
        return o.file ? o : null;
    };

    // v1.1 แบบวน: ภาพเดียววนซ้าย-ขวา เลื่อนช้าตามกล้อง + แถบมืดขอบบน
    class Sprite_LRCeilingLoop extends Sprite {
        constructor(cfg) {
            super();
            this._cfg = cfg; this.z = cfg.z; this._fadeK = 0;
            this._tile = new TilingSprite(ImageManager.loadBitmap("img/" + FOLDER, cfg.file));
            this._tile.move(0, 0, Graphics.width, 1);
            this.addChild(this._tile);
            const g = new Bitmap(Graphics.width, DARK_H), ctx = g.context, gr = ctx.createLinearGradient(0, 0, 0, DARK_H);
            gr.addColorStop(0, "rgba(0,0,0," + DARK + ")"); gr.addColorStop(0.45, "rgba(0,0,0," + (DARK * 0.45) + ")"); gr.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = gr; ctx.fillRect(0, 0, Graphics.width, DARK_H); g._baseTexture.update();
            this._dark = new Sprite(g); this.addChild(this._dark);
        }
        update() {
            super.update();
            const c = this._cfg, b = this._tile.bitmap;
            this.visible = !$gameSystem._lrCeilingOff && b && b.isReady();
            if (!this.visible) return;
            if (this._tile.height !== b.height) this._tile.move(0, c.y, Graphics.width, b.height);
            const ox = $gameMap.displayX() * $gameMap.tileWidth() * PAR;
            this._tile.origin.x = ((ox % b.width) + b.width) % b.width;
            this._tile.origin.y = 0;
            // ผู้เล่นอยู่ใต้หินย้อย → หินย้อยจาง (แถบมืดคงเดิม)
            let under = false;
            if (c.fade < 255) {
                const p = $gamePlayer, px = p.screenX(), py = p.screenY();
                for (const oy of [-12, -36, -60]) {
                    const ix = Math.floor(((px + this._tile.origin.x) % b.width + b.width) % b.width), iy = Math.floor(py + oy - c.y);
                    if (iy >= 0 && iy < b.height && b.getAlphaPixel(ix, iy) > 90) { under = true; break; }
                }
            }
            this._fadeK += ((under ? 1 : 0) - this._fadeK) * 0.12;
            this._tile.opacity = Math.round(255 - (255 - c.fade) * this._fadeK);
        }
    }

    class Sprite_LRCeiling extends Sprite {
        constructor(cfg) {
            super(ImageManager.loadBitmap("img/" + FOLDER, cfg.file));
            this._cfg = cfg; this.z = cfg.z;
            this._sx = 0; this._sy = 0; this._fadeK = 0;
            this._lx = $gameMap.displayX(); this._ly = $gameMap.displayY();
        }
        update() {
            super.update();
            const c = this._cfg, b = this.bitmap;
            this.visible = !$gameSystem._lrCeilingOff && b && b.isReady();
            if (!this.visible) return;
            // กล้องเลื่อน → เยื้องสวนทาง แล้วค่อย ๆ กลับ (ดูใกล้กล้องกว่าพื้น)
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            let dx = ($gameMap.displayX() - this._lx) * tw, dy = ($gameMap.displayY() - this._ly) * th;
            this._lx = $gameMap.displayX(); this._ly = $gameMap.displayY();
            if (Math.abs(dx) > 96 || Math.abs(dy) > 96) dx = dy = 0;   // ย้ายแมพ/กล้องกระโดด
            this._sx = Math.max(-c.sway, Math.min(c.sway, (this._sx - dx * 0.5) * 0.94));
            this._sy = Math.max(-c.swayY, Math.min(0, (this._sy - dy * 0.35) * 0.94));   // ขึ้นได้อย่างเดียว (ไม่ให้เห็นช่องว่างขอบบน)
            this.x = Math.round((Graphics.width - b.width) / 2 + this._sx);
            this.y = Math.round(c.y + this._sy);
            // ผู้เล่นอยู่ใต้หินย้อย → จาง
            const p = $gamePlayer;
            let under = false;
            if (c.fade < 255) {
                const px = p.screenX(), py = p.screenY();
                for (const oy of [-12, -36, -60]) {
                    const ix = Math.floor(px - this.x), iy = Math.floor(py + oy - this.y);
                    if (ix >= 0 && iy >= 0 && ix < b.width && iy < b.height && b.getAlphaPixel(ix, iy) > 90) { under = true; break; }
                }
            }
            this._fadeK += ((under ? 1 : 0) - this._fadeK) * 0.12;
            this.opacity = Math.round(255 - (255 - c.fade) * this._fadeK);
        }
    }

    const _createCharacters = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _createCharacters.call(this);
        const cfg = parse();
        if (cfg) { this._lrCeiling = cfg.loop ? new Sprite_LRCeilingLoop(cfg) : new Sprite_LRCeiling(cfg); this._tilemap.addChild(this._lrCeiling); }
    };
})();
