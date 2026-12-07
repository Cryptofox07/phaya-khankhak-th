//=============================================================================
// LR_CardSlots.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc v1.0 ช่องการ์ดในอุปกรณ์ (แบบ Ragnarok): ใส่การ์ดเลเวล ๓ ในรองเท้า/อุปกรณ์ที่มีช่อง → ได้สกิล/ค่าสถานะ + สกิลลูกโป่งทองพาลอยออกจากดันเจี้ยน
 * @author LR
 * @base LR_TripleTriad
 * @orderAfter LR_TripleTriad
 * @orderAfter LR_BalloonWarp
 * @orderAfter VisuMZ_1_ItemsEquipsCore
 *
 * @param CardEffects
 * @text ผลของการ์ดเมื่อใส่อุปกรณ์
 * @desc การ์ด@ช่อง=ผล คั่นด้วย ; (ช่อง = เลข Equipment Type, ไม่ใส่ @ = ช่องไหนก็ได้) ผล: skill:id mhp/mmp/atk/def/mat/mdf/agi/luk:+n
 * @default 10@7=skill:315 agi:+3
 *
 * @param MinLevel
 * @text เลเวลการ์ดขั้นต่ำ
 * @type number
 * @min 1
 * @max 3
 * @default 3
 *
 * @param MarkIcon
 * @text ไอคอนการ์ดในหน้าอุปกรณ์
 * @type number
 * @default 188
 *
 * @param Exits
 * @text ทางออกลูกโป่ง (แมพในดันเจี้ยน > ปลายทาง)
 * @desc แมพ,แมพ>แมพปลายทาง,x,y,ทิศ  คั่นกลุ่มด้วย ;   (Note แมพ <Balloon Exit: map, x, y, dir> ใช้แทนได้)
 * @default 3,6,8,40,41,42>2,13,5,2
 *
 * @param DisableSwitch
 * @text Switch ห้ามใช้ลูกโป่ง
 * @desc Switch นี้ ON = ใช้สกิลลูกโป่งไม่ได้ (เช่น ตอนถูกไล่ล่า/ฉากสำคัญ)  0 = ไม่ใช้
 * @type switch
 * @default 0
 *
 * @command BalloonEscape
 * @text ลูกโป่งทองพาลอยออกจากดันเจี้ยน
 * @desc ใส่ใน Common Event ของสกิล: ลอยไปหน้าทางเข้าดันเจี้ยนของแมพนี้ (อีเวนต์รอจนจบ)
 *
 * @command GiveCard
 * @text ให้การ์ด (กำหนดเลเวล)
 * @arg id
 * @text การ์ด (ID)
 * @type number
 * @default 10
 * @arg level
 * @text เลเวล
 * @type number
 * @min 1
 * @max 3
 * @default 3
 *
 * @help
 * ============================================================================
 *  ช่องการ์ด
 * ============================================================================
 * Note ของอาวุธ/เกราะ:   <Card Slots: 1>     อุปกรณ์ชิ้นนี้มีช่องการ์ด 1 ช่อง
 *
 * ใส่การ์ด: เมนู → สมุดการ์ด → เลือกการ์ดเลเวล ๓ ที่มีผลใส่อุปกรณ์ → Z/Enter
 *   → เลือกตัวละคร (ต้องสวมอุปกรณ์ที่มีช่องในช่องที่การ์ดกำหนด เช่น รองเท้า)
 *   - การ์ด 1 ชนิดใส่ได้ทีละ 1 คน (เลือกคนใหม่ = ย้ายการ์ด) ; "ถอดการ์ด" = เอาออก
 *   - การ์ดยังอยู่ในสมุด ใช้เล่นเกมการ์ดได้ตามเดิม
 *   - ถอด/เปลี่ยนอุปกรณ์เป็นชิ้นที่ไม่มีช่อง = การ์ดหยุดทำงาน (ไม่หาย) ใส่ชิ้นที่มีช่องกลับ = ทำงานต่อ
 *   - หน้าอุปกรณ์แสดงไอคอนการ์ด (MarkIcon) ท้ายชื่ออุปกรณ์ที่มีการ์ดทำงานอยู่
 * ผลการ์ด (พารามิเตอร์ CardEffects): skill:id = ได้สกิล (ได้ประเภทสกิลนั้นด้วย เมนูสกิลจึงเห็นเสมอ)
 *   mhp/mmp/atk/def/mat/mdf/agi/luk:+n = ค่าสถานะเพิ่ม
 *
 * ============================================================================
 *  สกิลลูกโป่งทองพาลอย
 * ============================================================================
 * Note ของสกิล  <Balloon Escape>  = ใช้ได้เฉพาะแมพที่มีทางออก (Exits / Note แมพ) นอกนั้นเป็นสีจาง
 * Effect ของสกิล = Common Event ที่มีคำสั่ง "ลูกโป่งทองพาลอยออกจากดันเจี้ยน"
 * Note แมพ:  <Balloon Exit: 2, 13, 5, 2>  = ทางออกของแมพนี้ (แทนค่าใน Exits)
 *            <No Balloon>                 = แมพนี้ห้ามใช้ (เช่น ห้องบอส)
 * ใช้ LR_BalloonWarp (ท่าจับลูกโป่ง + ม่านปาด) ต้องเปิดปลั๊กอินนั้นด้วย
 *
 * Script:  LR_CardSlots.give(10, 3)       ให้การ์ด 10 หนึ่งใบ + ตั้งเลเวล ๓
 *          LR_CardSlots.cardOf(actorId)   การ์ดที่ตัวละครใส่อยู่ (ทำงาน) [ids]
 *          LR_CardSlots.canEscape()       แมพนี้ใช้ลูกโป่งได้ไหม
 *
 * เซฟเก่า: ช่องอุปกรณ์ที่เพิ่มใหม่ (เช่น รองเท้า) จะว่างให้เองตอนโหลด
 */
(() => {
    "use strict";
    const NAME = "LR_CardSlots";
    const P = PluginManager.parameters(NAME);
    const str = (v, d) => (v === undefined || v === "" ? d : String(v));
    const MIN_LV = Number(str(P.MinLevel, 3));
    const MARK = Number(str(P.MarkIcon, 188));
    const DIS_SW = Number(str(P.DisableSwitch, 0));
    const PARAM_KEYS = ["mhp", "mmp", "atk", "def", "mat", "mdf", "agi", "luk"];

    // ---- ผลของการ์ด ----
    const EFFECTS = {};
    str(P.CardEffects, "10@7=skill:315 agi:+3").split(";").forEach(t => {
        const m = t.trim().match(/^(\d+)\s*(?:@\s*(\d+))?\s*=\s*(.+)$/);
        if (!m) return;
        const e = { id: Number(m[1]), etype: m[2] ? Number(m[2]) : 0, skills: [], params: [0, 0, 0, 0, 0, 0, 0, 0] };
        m[3].split(/[\s,]+/).forEach(x => {
            const k = x.match(/^(\w+)\s*:\s*([+-]?\d+)$/);
            if (!k) return;
            const key = k[1].toLowerCase(), v = Number(k[2]);
            if (key === "skill") e.skills.push(v);
            else if (PARAM_KEYS.includes(key)) e.params[PARAM_KEYS.indexOf(key)] += v;
        });
        EFFECTS[e.id] = e;
    });
    const effectText = e => {
        if (!e) return "";
        const out = e.skills.map(s => ($dataSkills[s] ? "สกิล " + $dataSkills[s].name : ""));
        e.params.forEach((v, i) => { if (v) out.push(TextManager.param(i) + (v > 0 ? "+" : "") + v); });
        return out.filter(Boolean).join(", ");
    };
    const etypeName = id => (id && $dataSystem.equipTypes[id]) || "อุปกรณ์";

    // ---- ช่องการ์ดของอุปกรณ์ ----
    const capOf = item => {
        if (!item || !item.meta) return 0;
        const v = item.meta["Card Slots"];
        return v === undefined ? 0 : Math.max(0, Number(String(v).trim()) || (v === true ? 1 : 0));
    };
    const tt = () => window.LR_TT || null;
    const cardOk = id => { const T = tt(); return !!(T && T.card(id) && T.count(id) > 0 && T.level(id) >= MIN_LV); };

    // ช่องของตัวละคร: key = "etype:ลำดับ" (ไม่เพี้ยนเมื่อจำนวนช่องเปลี่ยน)
    const slotList = actor => {
        const seen = {}, out = [];
        actor.equipSlots().forEach((et, index) => { const n = (seen[et] = (seen[et] || 0) + 1); out.push({ index, etype: et, key: et + ":" + n }); });
        return out;
    };
    const sockets = actor => (actor._lrCards = actor._lrCards || {});
    // ช่องที่การ์ดนี้ใส่ได้ (อุปกรณ์ที่สวมอยู่มีช่อง + ตรงประเภท)
    const fitSlot = (actor, cardId) => {
        const e = EFFECTS[cardId]; if (!e) return null;
        const eq = actor.equips();
        return slotList(actor).find(s => (!e.etype || s.etype === e.etype) && capOf(eq[s.index]) > 0) || null;
    };
    const activeCards = actor => {
        const so = actor._lrCards; if (!so) return [];
        const eq = actor.equips(), out = [];
        for (const s of slotList(actor)) {
            const c = so[s.key];
            if (c && EFFECTS[c] && capOf(eq[s.index]) > 0 && cardOk(c)) out.push({ card: c, slot: s });
        }
        return out;
    };
    const holderOf = cardId => {
        for (const a of $gameActors._data) {
            if (!a || !a._lrCards) continue;
            for (const k in a._lrCards) if (a._lrCards[k] === cardId) return { actor: a, key: k };
        }
        return null;
    };
    const unsocket = cardId => { const h = holderOf(cardId); if (h) { delete h.actor._lrCards[h.key]; h.actor.refresh(); } };
    const socket = (actor, cardId) => {
        const s = fitSlot(actor, cardId); if (!s) return false;
        unsocket(cardId);
        sockets(actor)[s.key] = cardId;
        actor.refresh();
        return true;
    };

    // ---- ผลต่อตัวละคร ----
    const _traitObjects = Game_Actor.prototype.traitObjects;
    Game_Actor.prototype.traitObjects = function() {
        const objs = _traitObjects.call(this);
        if (!this._lrCards) return objs;
        const traits = [];
        for (const a of activeCards(this)) {
            for (const sid of EFFECTS[a.card].skills) {
                const sk = $dataSkills[sid]; if (!sk) continue;
                traits.push({ code: Game_BattlerBase.TRAIT_SKILL_ADD, dataId: sid, value: 1 });
                if (sk.stypeId) traits.push({ code: Game_BattlerBase.TRAIT_STYPE_ADD, dataId: sk.stypeId, value: 1 });
            }
        }
        // ปลั๊กอิน VisuMZ อ่าน note/meta ของทุก trait object → ใส่ให้ครบ
        return traits.length ? objs.concat([{ id: 0, name: "", note: "", meta: {}, iconIndex: 0, params: [0, 0, 0, 0, 0, 0, 0, 0], traits }]) : objs;
    };
    const _paramPlus = Game_Actor.prototype.paramPlus;
    Game_Actor.prototype.paramPlus = function(paramId) {
        let v = _paramPlus.call(this, paramId);
        if (this._lrCards) for (const a of activeCards(this)) v += EFFECTS[a.card].params[paramId] || 0;
        return v;
    };

    // ---- เซฟเก่า: ช่องอุปกรณ์ใหม่ ----
    const fixEquips = a => {
        if (!a || !Array.isArray(a._equips)) return;
        const n = a.equipSlots().length;
        while (a._equips.length < n) a._equips.push(new Game_Item());
    };
    const _equips = Game_Actor.prototype.equips;
    Game_Actor.prototype.equips = function() { fixEquips(this); return _equips.call(this); };
    const _extract = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _extract.call(this, contents);
        try { for (const a of $gameActors._data) if (a) { fixEquips(a); a.refresh(); } } catch (e) { console.warn(NAME, e); }
    };

    // ---- หน้าอุปกรณ์: ไอคอนการ์ดท้ายชื่อ ----
    const _slotDraw = Window_EquipSlot.prototype.drawItem;
    Window_EquipSlot.prototype.drawItem = function(index) {
        _slotDraw.call(this, index);
        const a = this._actor; if (!a || !MARK) return;
        // แถวของหน้าต่างอาจไม่ตรงลำดับช่อง (VisuMZ Weapon Swap เพิ่มแถวอาวุธ) → เทียบจากอุปกรณ์ที่แถวนั้นแสดง
        const item = this.itemAt(index);
        if (!item || !capOf(item)) return;
        const hit = activeCards(a).find(c => c.slot.etype === item.etypeId && a.equips()[c.slot.index] === item);
        if (!hit) return;
        const r = this.itemLineRect(index);
        this.drawIcon(MARK, r.x + r.width - ImageManager.iconWidth, r.y + Math.floor((r.height - ImageManager.iconHeight) / 2));
    };

    // ---- สมุดการ์ด: ใส่/ถอดการ์ด ----
    class Window_LRCardSocket extends Window_Command {
        setup(cardId) { this._card = cardId; this.refresh(); this.select(0); this.open(); this.activate(); }
        makeCommandList() {
            const id = this._card; if (!id) return;
            const h = holderOf(id), e = EFFECTS[id];
            for (const a of $gameParty.allMembers()) {
                const s = fitSlot(a, id), eq = s ? a.equips()[s.index] : null;
                const mine = h && h.actor === a;
                this.addCommand((mine ? "✓ " : "") + a.name() + "  —  " + (eq ? eq.name : "ไม่มี" + etypeName(e && e.etype) + "ที่มีช่องการ์ด"), "actor", !!s, a.actorId());
            }
            if (h) this.addCommand("ถอดการ์ดออก", "remove", true, 0);
            this.addCommand("ปิด", "cancel", true, 0);
        }
        itemHeight() { return 40; }
    }
    const SA = window.Scene_LRTriadAlbum;
    if (SA) {
        const _create = SA.prototype.create;
        SA.prototype.create = function() {
            _create.call(this);
            const w = 560, h = 40 * 6 + 24;
            const win = new Window_LRCardSocket(new Rectangle((Graphics.boxWidth - w) / 2, (Graphics.boxHeight - h) / 2 - 40, w, h));
            win.openness = 0; win.deactivate();
            win.setHandler("actor", () => {
                const a = $gameActors.actor(win.currentExt());
                if (a && socket(a, win._card)) AudioManager.playSe({ name: "Equip2", volume: 85, pitch: 100, pan: 0 });
                win.close(); win.deactivate(); this.refreshInfo();
            });
            win.setHandler("remove", () => { unsocket(win._card); SoundManager.playEquip(); win.close(); win.deactivate(); this.refreshInfo(); });
            win.setHandler("cancel", () => { win.close(); win.deactivate(); });
            // วางบนสุด (การ์ดในสมุดเป็นสไปรต์ที่อยู่เหนือชั้นหน้าต่าง) + พื้นมืดรอง
            const top = new Sprite(), dim = new Sprite(new Bitmap(Graphics.width, Graphics.height));
            dim.bitmap.fillAll("rgba(0,0,0,0.55)"); dim.visible = false;
            top.addChild(dim); top.addChild(win); this.addChild(top);
            this._lrSock = win; this._lrSockDim = dim;
        };
        const _update = SA.prototype.update;
        SA.prototype.update = function() {
            const w = this._lrSock;
            const busy = !!(w && (w.active || w.isOpening() || w.isClosing()));
            if (this._lrSockDim) this._lrSockDim.visible = busy || (w && w.openness > 0);
            if (busy) { Scene_MenuBase.prototype.update.call(this); return; }
            _update.call(this);
        };
        const _tryMerge = SA.prototype.tryMerge;
        SA.prototype.tryMerge = function() {
            const T = tt(), id = T && T.ids()[this._sel];
            if (id && EFFECTS[id] && cardOk(id) && !T.canMerge(id) && this._lrSock) {
                SoundManager.playOk(); this._lrSock.setup(id); return;
            }
            _tryMerge.call(this);
        };
        const _info = SA.prototype.refreshInfo;
        SA.prototype.refreshInfo = function() {
            _info.call(this);
            const T = tt(), id = T && T.ids()[this._sel], e = id && EFFECTS[id];
            if (!e || (T.count(id) <= 0 && !this._peek)) return;
            const w = this._info, h = holderOf(id);
            w.contents.fontSize = 16;
            let t = "ใส่" + etypeName(e.etype) + ": " + effectText(e);
            if (!cardOk(id)) t += "  (ต้องเลเวล " + "๑๒๓"[MIN_LV - 1] + ")";
            else t = (h ? "ใส่อยู่กับ " + h.actor.name() + " · " : "Z = ใส่การ์ด · ") + t;
            w.changeTextColor(ColorManager.textColor(cardOk(id) ? 17 : 8));
            w.drawText(t, w.innerWidth - 560, 56, 560, "right");
            w.resetTextColor(); w.resetFontSettings();
        };
    }

    // ---- ลูกโป่งทองพาลอย ----
    const EXITS = {};
    str(P.Exits, "3,6,8,40,41,42>2,13,5,2").split(";").forEach(g => {
        const m = g.split(">"); if (m.length !== 2) return;
        const d = m[1].split(",").map(Number); if (d.length < 3 || d.some(n => !Number.isFinite(n))) return;
        m[0].split(",").map(Number).forEach(id => { if (id) EXITS[id] = { mapId: d[0], x: d[1], y: d[2], dir: d[3] || 2 }; });
    });
    const exitHere = () => {
        if (!$dataMap) return null;
        const meta = $dataMap.meta || {};
        if (meta["No Balloon"]) return null;
        const m = /<Balloon Exit:\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+))?\s*>/i.exec($dataMap.note || "");
        if (m) return { mapId: Number(m[1]), x: Number(m[2]), y: Number(m[3]), dir: Number(m[4] || 2) };
        return EXITS[$gameMap.mapId()] || null;
    };
    const canEscape = () => !!(window.LR_BalloonWarp && !$gameParty.inBattle() && !(DIS_SW && $gameSwitches.value(DIS_SW)) && exitHere());
    const isBalloon = sk => !!(sk && sk.meta && sk.meta["Balloon Escape"]);
    const _msc = Game_BattlerBase.prototype.meetsSkillConditions;
    Game_BattlerBase.prototype.meetsSkillConditions = function(skill) {
        return _msc.call(this, skill) && (!isBalloon(skill) || canEscape());
    };
    PluginManager.registerCommand(NAME, "BalloonEscape", function() {
        const ex = canEscape() ? exitHere() : null;
        if (!ex) { $gameMessage.add("ลมตรงนี้ไม่พอพาลอยออกไปได้..."); this.setWaitMode("message"); return; }
        LR_BalloonWarp.go(ex.mapId, ex.x, ex.y, ex.dir, "right");
        this.setWaitMode("lrBalloonWarp");
    });
    const give = (id, lv) => {
        const T = tt(); if (!T || !T.card(id)) return;
        if (T.count(id) <= 0) T.gain(id, 1);
        if (!$gameSystem._ttLevels) $gameSystem._ttLevels = {};
        $gameSystem._ttLevels[id] = Math.max(T.level(id), Math.min(3, Number(lv) || 1));
    };
    PluginManager.registerCommand(NAME, "GiveCard", a => give(Number(a.id), Number(a.level)));

    window.LR_CardSlots = {
        give, canEscape, exitHere, socket: (actorId, cardId) => socket($gameActors.actor(actorId), cardId), unsocket,
        cardOf: actorId => activeCards($gameActors.actor(actorId)).map(c => c.card), holderOf, capOf
    };
})();
