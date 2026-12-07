/*:
 * @target MZ
 * @plugindesc v1.0 หน้า Disclaimer ตอนเปิดเกม (แบบ Persona) ก่อนเข้าหน้า Title
 * @author LR
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @param Lines
 * @text ข้อความ (แต่ละบรรทัด)
 * @type note
 * @default "เกมนี้เป็นงานสร้างสรรค์ที่ดัดแปลงจากตำนานพื้นบ้านอีสาน \"พญาคันคาก\"\nตัวละคร สถานที่ และเหตุการณ์บางส่วนถูกแต่งเติมขึ้นเพื่อความบันเทิง\n\nมิได้มีเจตนาลบหลู่ความเชื่อ ศาสนา หรือวัฒนธรรมใด\nด้วยความเคารพต่อภูมิปัญญาบรรพชน และผู้เล่าขานตำนานทุกท่าน"
 *
 * @param Duration
 * @text เวลาแสดง (เฟรม)
 * @type number
 * @default 330
 *
 * @param SkipAfter
 * @text กดข้ามได้หลัง (เฟรม)
 * @type number
 * @default 60
 *
 * @help
 * แสดงครั้งเดียวตอนเปิดเกม: จอดำ เส้นทองบาง ตัวหนังสือค่อยๆ เฟดขึ้นทีละบรรทัด
 * แล้วจางหายเข้าหน้า Title  กด OK / คลิก เพื่อข้ามได้หลัง SkipAfter
 * ไม่แสดงตอน Battle Test / Event Test
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_Disclaimer");
    let LINES = [];
    try { LINES = String(JSON.parse(P.Lines || '""')).split("\n"); } catch (e) { LINES = String(P.Lines || "").split("\n"); }
    const DUR = Number(P.Duration || 330), SKIP = Number(P.SkipAfter || 60);
    let shown = false;

    class Scene_LRDisclaimer extends Scene_Base {
        create() {
            super.create();
            const W = Graphics.width, H = Graphics.height;
            const bg = new Sprite(new Bitmap(W, H)); bg.bitmap.fillAll("black"); this.addChild(bg);
            const lh = 40, top = H / 2 - (LINES.length * lh) / 2;
            this._rows = LINES.map((t, i) => {
                const b = new Bitmap(W, lh);
                b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 22; b.textColor = "#f2ecdf";
                b.outlineWidth = 0; b.drawText(t, 0, 0, W, lh, "center");
                const s = new Sprite(b); s.y = top + i * lh; s.opacity = 0; s._delay = 20 + i * 14;
                this.addChild(s); return s;
            });
            const line = (y) => {
                const b = new Bitmap(W, 2), ctx = b.context, g = ctx.createLinearGradient(W * 0.3, 0, W * 0.7, 0);
                g.addColorStop(0, "rgba(232,194,90,0)"); g.addColorStop(0.5, "rgba(232,194,90,0.85)"); g.addColorStop(1, "rgba(232,194,90,0)");
                ctx.fillStyle = g; ctx.fillRect(W * 0.3, 0, W * 0.4, 2); b.baseTexture.update();
                const s = new Sprite(b); s.y = y; s.opacity = 0; this.addChild(s); return s;
            };
            this._l1 = line(top - 22); this._l2 = line(top + LINES.length * lh + 20);
            this._t = 0;
        }
        start() { super.start(); }
        update() {
            super.update();
            const t = ++this._t;
            if (this._out) {
                for (const c of [...this._rows, this._l1, this._l2]) c.opacity -= 10;
                if (this._l1.opacity <= 0) SceneManager.goto(Scene_Title);
                return;
            }
            for (const s of this._rows) {
                const k = Math.max(0, t - s._delay);
                s.opacity = Math.min(255, k * 6);
            }
            this._l1.opacity = this._l2.opacity = Math.min(255, t * 4);
            if (t >= DUR || (t > SKIP && (Input.isTriggered("ok") || TouchInput.isTriggered()))) this._out = true;
        }
    }
    window.Scene_LRDisclaimer = Scene_LRDisclaimer;

    const _goto = SceneManager.goto;
    SceneManager.goto = function(sceneClass) {
        if (!shown && sceneClass === Scene_Title && (this._scene instanceof Scene_Boot || /Splash/i.test(this._scene && this._scene.constructor.name)) &&
            !DataManager.isBattleTest() && !DataManager.isEventTest()) {
            shown = true;
            return _goto.call(this, Scene_LRDisclaimer);
        }
        if (sceneClass === Scene_Title) shown = true;
        return _goto.call(this, sceneClass);
    };
})();
