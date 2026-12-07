//=============================================================================
// LR_RegionBaseFix.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.0.0] แก้ RegionBase error เมื่อปลั๊กอินอื่น (เช่น ProximityCompass) เช็กทางเดินโดยไม่มีตัวละคร
 * @author Project6
 * @base RegionBase
 * @orderAfter RegionBase
 *
 * @help
 * RegionBase ต้องรู้ว่า "ใคร" กำลังเดิน (ผู้เล่นหรืออีเวนต์)
 * แต่บางปลั๊กอินเรียก $gameMap.isPassable() ตรง ๆ (เช่น วาดมินิแมพ)
 * ทำให้เกิด error "findCollisionData" — ปลั๊กอินนี้ให้กรณีนั้นถือว่าไม่มี
 * การชนจาก Region (ใช้ทางผ่านของ Tile ตามปกติ)
 */
(() => {
    "use strict";
    if (!Game_Map.prototype.isCollidedByRegion) return;
    const _isCollided = Game_Map.prototype.isCollidedByRegion;
    Game_Map.prototype.isCollidedByRegion = function(x, y, d) {
        if (!this._passableSubject) return false;
        return _isCollided.apply(this, arguments);
    };
})();
