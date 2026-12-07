/*:
 * @target MZ
 * @plugindesc v1.0 ร้านค้าขายของจำนวนจำกัด (เช่น อัญมณี อุปกรณ์หายาก) + เติมของใหม่
 * @author LR
 * @orderAfter VisuMZ_1_ItemsEquipsCore
 *
 * @command SetStock
 * @text ตั้งของจำกัด (ใส่ก่อน Shop Processing)
 * @desc ตั้งจำนวนครั้งแรกครั้งเดียว ครั้งต่อไปใช้จำนวนที่เหลือ
 * @arg key
 * @text ชื่อร้าน
 * @default shop1
 * @arg list
 * @text รายการ (บรรทัดละ 1)
 * @type multiline_string
 * @desc item:31=3  /  weapon:4=1  /  armor:5=1
 * @default item:31=3
 *
 * @command Restock
 * @text เติมของ
 * @desc ตั้งจำนวนใหม่ทับของเดิม (ใช้หลังผ่านเนื้อเรื่อง เช่น ปราบบอส)
 * @arg key
 * @text ชื่อร้าน
 * @default shop1
 * @arg list
 * @text รายการ (บรรทัดละ 1)
 * @type multiline_string
 * @default item:31=3
 *
 * @help
 * วิธีใช้ใน Event ร้านค้า:
 *   1) Plugin Command > LR_ShopStock > ตั้งของจำกัด   ชื่อร้าน + รายการ
 *   2) Shop Processing  (ใส่ของในรายการขายตามปกติ)
 * ของที่ไม่ได้อยู่ในรายการ = ขายไม่จำกัด
 * ของที่จำกัดจะแสดง "เหลือ n" ข้างราคา ขายหมดขึ้น "หมด" และซื้อไม่ได้
 */
(() => {
    "use strict";
    const store = () => ($gameSystem._lrStock = $gameSystem._lrStock || {});
    const keyOf = item => DataManager.isItem(item) ? "item:" + item.id : DataManager.isWeapon(item) ? "weapon:" + item.id : DataManager.isArmor(item) ? "armor:" + item.id : "";
    const parse = text => {
        const out = {};
        if (/^".*"$/s.test(String(text))) { try { text = JSON.parse(text); } catch (e) {} }
        for (const line of String(text || "").split(/[\n,]/)) {
            const m = line.trim().match(/^(item|weapon|armor|i|w|a)\s*:\s*(\d+)\s*=\s*(\d+)/i);
            if (!m) continue;
            const k = { i: "item", w: "weapon", a: "armor" }[m[1][0].toLowerCase()];
            out[k + ":" + Number(m[2])] = Number(m[3]);
        }
        return out;
    };
    PluginManager.registerCommand("LR_ShopStock", "SetStock", a => {
        const s = store(), list = parse(a.list);
        s[a.key] = s[a.key] || {};
        for (const k in list) if (s[a.key][k] === undefined) s[a.key][k] = list[k];
        $gameTemp._lrShopKey = a.key;
    });
    PluginManager.registerCommand("LR_ShopStock", "Restock", a => {
        const s = store(), list = parse(a.list);
        s[a.key] = s[a.key] || {};
        for (const k in list) s[a.key][k] = list[k];
    });

    const shopKey = () => { const sc = SceneManager._scene; return sc && sc._lrShopKey; };
    const stockOf = item => {
        const key = shopKey(); if (!key || !item) return -1;
        const s = store()[key]; const k = keyOf(item);
        return s && s[k] !== undefined ? s[k] : -1;
    };
    window.LR_ShopStock = { stockOf };

    const _create = Scene_Shop.prototype.create;
    Scene_Shop.prototype.create = function() {
        this._lrShopKey = $gameTemp._lrShopKey || null;
        $gameTemp._lrShopKey = null;
        _create.call(this);
    };
    const _maxBuy = Scene_Shop.prototype.maxBuy;
    Scene_Shop.prototype.maxBuy = function() {
        const n = _maxBuy.call(this), s = stockOf(this._item);
        return s >= 0 ? Math.min(n, s) : n;
    };
    const _doBuy = Scene_Shop.prototype.doBuy;
    Scene_Shop.prototype.doBuy = function(number) {
        _doBuy.call(this, number);
        const s = stockOf(this._item);
        if (s >= 0) {
            store()[this._lrShopKey][keyOf(this._item)] = Math.max(0, s - number);
            if (this._buyWindow) this._buyWindow.refresh();
        }
    };
    const _isEnabled = Window_ShopBuy.prototype.isEnabled;
    Window_ShopBuy.prototype.isEnabled = function(item) {
        return _isEnabled.call(this, item) && stockOf(item) !== 0;
    };
    const _drawItem = Window_ShopBuy.prototype.drawItem;
    Window_ShopBuy.prototype.drawItem = function(index) {
        _drawItem.call(this, index);
        const item = this.itemAt(index), s = stockOf(item);
        if (s < 0) return;
        const r = this.itemLineRect(index);
        const pw = this.priceWidth ? this.priceWidth() : 96;
        const fs = this.contents.fontSize;
        this.contents.fontSize = 16;
        this.changePaintOpacity(true);
        this.changeTextColor(s > 0 ? ColorManager.systemColor() : ColorManager.deathColor());
        this.drawText(s > 0 ? "เหลือ " + s : "หมด", r.x, r.y, r.width - pw - 12, "right");
        this.resetTextColor(); this.contents.fontSize = fs;
    };
})();
