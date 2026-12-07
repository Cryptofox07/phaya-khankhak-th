/*:
 * @target MZ
 * @plugindesc v1.7 เสียงพากย์ตามกล่องข้อความ: ขึ้นกล่อง = เล่นเสียงของบทนั้นเอง / กดไปกล่องใหม่ = หยุดเสียงเดิม (ไม่ต้องแก้อีเวนต์)
 * @author LR
 * @orderAfter VisuMZ_1_MessageCore
 * @orderAfter LR_Cinematic
 * @orderAfter VisuMZ_3_MsgLetterSounds
 *
 * @param MapFile
 * @text ไฟล์รายการเสียง
 * @desc ไฟล์ JSON ที่บอกว่าบทไหนใช้ไฟล์เสียงอะไร (ไม่มีไฟล์ = ปลั๊กอินไม่ทำอะไร)
 * @default data/LR_VoiceMap.json
 *
 * @param Folder
 * @text โฟลเดอร์เสียง (ใน audio/)
 * @default se
 *
 * @param Volume
 * @text ความดัง (% ของเสียงเอฟเฟกต์ในตั้งค่า)
 * @type number
 * @min 0
 * @max 200
 * @default 100
 *
 * @param StopOnNext
 * @text กดไปกล่องต่อไป = หยุดเสียงเดิม
 * @type boolean
 * @default true
 *
 * @param StopOnClose
 * @text ปิดกล่องข้อความ = หยุดเสียง
 * @type boolean
 * @default true
 *
 * @param DuckBgm
 * @text ลดเพลงตอนพากย์ (%)
 * @desc 0 = ไม่ลด ; 30 = เพลงเบาลง 30% ระหว่างมีเสียงพากย์
 * @type number
 * @min 0
 * @max 90
 * @default 45
 *
 * @param MuteLetters
 * @text ปิดเสียงตัวอักษรในกล่องที่มีพากย์
 * @desc กล่องที่มีเสียงพากย์ จะไม่เล่นเสียงติ๊ก ๆ ตอนตัวอักษรขึ้น (VisuMZ_3_MsgLetterSounds) ; กล่องไม่มีพากย์ยังมีเสียงติ๊กเหมือนเดิม
 * @type boolean
 * @default true
 *
 * @help
 * ── ทำงานยังไง ──
 * ทุกครั้งที่กล่องข้อความขึ้น ปลั๊กอินเอาข้อความในกล่อง (ตัดโค้ดสี \C[n] ฯลฯ และช่องว่างออก)
 * ไปหาในไฟล์รายการเสียง ถ้าเจอก็เล่นไฟล์เสียงนั้น ; ถ้าไม่เจอก็เงียบเหมือนเดิม
 * → ไม่ต้องใส่คำสั่ง Play SE ในอีเวนต์ ไม่ต้องแก้ Map*.json / CommonEvents.json
 * → แก้ข้อความบทเมื่อไร เสียงของบทนั้นจะไม่เล่น (เพราะเสียงเดิมไม่ตรงบทใหม่แล้ว) จนกว่าจะอัดใหม่
 *
 * ── ไฟล์รายการเสียง (data/LR_VoiceMap.json) ──
 * {
 *   "lines": { "<ข้อความบทแบบตัดโค้ดและช่องว่าง>": "VO_KK_M005E001_036", ... },
 *   "files": [ "VO_KK_M005E001_036", "VO_KK_Attack1", ... ]
 * }
 * - lines = บท → ชื่อไฟล์ (ไม่ใส่นามสกุล) ใน audio/se
 * - files = รายชื่อไฟล์เสียงพากย์ทั้งหมดที่มีจริง (LR_Warcry ใช้ร่วม) — ปลั๊กอินเล่นเฉพาะไฟล์ในรายการนี้
 *   ไฟล์ไม่ครบจึงไม่ทำให้เกมขึ้น Error
 * - Claude สร้างไฟล์นี้ให้อัตโนมัติจากบทในเกมตอนได้ไฟล์เสียงจากนักพากย์
 *
 * ── อื่น ๆ ──
 * - ตอนกดข้ามคัทซีน (LR_Cinematic) ไม่เล่นเสียง
 * - ความดังผูกกับ "เสียงเอฟเฟกต์" ในหน้าตั้งค่า × พารามิเตอร์ Volume
 * - Script: LR_Voice.keyOf("ข้อความ") ดูคีย์ของบท ; LR_Voice.play("ชื่อไฟล์") ; LR_Voice.stop()
 *
 * @param Barks
 * @text เสียงสั้นตอนคุย (bark)
 * @desc ชื่อผู้พูด=คำนำหน้าไฟล์:รายชื่อ ; คั่นตัวละครด้วย | ; ไฟล์ต้องมีจริงใน audio/se (ogg + m4a)
 * @default คำแพง=VO_KP_Bark_:Ok1,Ok2,Hype1,Hype2,Joy1,Joy2,Shock1,Shock2,Q1,Pout1,Hesit1,Hesit2,Soft1|นายมั่น=VO_YM_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Joy1|ทหารยาม=VO_YM_Bark_:Ok1,Hype1,Joy1|บุญมา=VO_BM_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Hype3,Hype4,Joy1,Joy2,Joy3,Joy4,Shock1,Shock2,Shock3,Shock4,Q1,Q2,Pout1,Pout2,Hesit1,Hesit2,Hesit3,Hesit4,Soft1,Soft2|คันคาก=VO_KK_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Hype3,Hype4,Joy1,Joy2,Joy3,Joy4,Shock1,Shock2,Shock3,Shock4,Q1,Q2,Pout1,Pout2,Hesit1,Hesit2,Hesit3,Hesit4,Soft1,Soft2
 *
 * @param BarkVolume
 * @text ความดังเสียงสั้น (%)
 * @type number
 * @default 90
 *
 * @param BarkGap
 * @text เว้นระยะเสียงสั้น (วินาที)
 * @desc ผู้พูดคนเดิมพูดต่อหลายกล่อง จะเล่นเสียงสั้นอีกครั้งเมื่อห่างจากครั้งก่อนเกินเท่านี้ (เปลี่ยนผู้พูด = เล่นทันที)
 * @type number
 * @decimals 1
 * @default 4
 */
(() => {
    "use strict";
    const NAME = "LR_Voice";
    const P = PluginManager.parameters(NAME);
    const MAP_FILE = String(P.MapFile || "data/LR_VoiceMap.json");
    const FOLDER = String(P.Folder || "se").replace(/^\/+|\/+$/g, "") + "/";   // AudioManager.createBuffer ต้องการ "se/"
    const VOL = Number(P.Volume === undefined || P.Volume === "" ? 100 : P.Volume);
    const STOP_NEXT = String(P.StopOnNext) !== "false";
    const STOP_CLOSE = String(P.StopOnClose) !== "false";
    const MUTE_LETTERS = String(P.MuteLetters) !== "false";
    const DUCK = Math.max(0, Math.min(90, Number(P.DuckBgm === undefined || P.DuckBgm === "" ? 45 : P.DuckBgm))) / 100;

    const data = { lines: {}, files: new Set(), loaded: false };
    // คีย์ของบท: ตัดโค้ดข้อความ (\C[2] \N[1] \V[3] \I[5] \{ \} \. \| \! \> \< \^ \$ และโค้ด VisuMZ แบบ <...>) และช่องว่างทั้งหมด
    const keyOf = text => String(text || "")
        .replace(/\\[A-Za-z]+\[[^\]]*\]/g, "")
        .replace(/\\[A-Za-z]+<[^>]*>/g, "")
        .replace(/<[^<>]{1,40}>/g, "")
        .replace(/\\[{}.|!><^$]/g, "")
        .replace(/[\s​]+/g, "");

    const load = () => {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", MAP_FILE);
        xhr.overrideMimeType("application/json");
        xhr.onload = () => {
            if (xhr.status >= 400) return;
            try {
                const j = JSON.parse(xhr.responseText);
                data.files = new Set((j.files || []).map(String));
                if (typeof BARKS !== "undefined") BARKS.forEach(b => b.names.forEach(n => data.files.add(n)));
                data.lines = {};
                for (const [k, v] of Object.entries(j.lines || {})) data.lines[keyOf(k)] = String(v);
                data.loaded = true;
            } catch (e) { console.warn(NAME + ": อ่าน " + MAP_FILE + " ไม่ได้", e); }
        };
        xhr.onerror = () => {};
        xhr.send();
    };
    load();

    let cur = null, ducked = false, voicedBox = false;
    const has = name => data.files.has(String(name));
    // v1.6 (ผู้ใช้: "ระดับเสียงของบุญมาเบาไป") หรี่เพลงมากขึ้น (ค่าเริ่มต้น 45%) และไล่ระดับ ไม่ตัดฉับ:
    //      หรี่ลง 0.12 วิ ; คืนเพลง 0.45 วิ หลังเสียงพูดจบ 0.35 วิ (เสียงสั้นต่อกันหลายคำ เพลงไม่เด้งขึ้นลง)
    let duckTimer = null;
    const ramp = (b, v, sec) => {
        b._volume = v;
        const g = b._gainNode, ctx = WebAudio._context;
        if (g && ctx) { try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + sec); } catch (e) { b.volume = v; } }
    };
    const bgmFull = () => AudioManager._currentBgm.volume / 100 * AudioManager.bgmVolume / 100;
    const unduck = () => {
        if (!ducked) return;
        if (duckTimer) clearTimeout(duckTimer);
        duckTimer = setTimeout(() => {
            duckTimer = null;
            if (cur && cur.isPlaying && cur.isPlaying()) return;
            ducked = false;
            const b = AudioManager._bgmBuffer; if (b && AudioManager._currentBgm) ramp(b, bgmFull(), 0.45);
        }, 350);
    };
    const stop = () => { if (cur) { try { cur.stop(); } catch (e) {} cur = null; } unduck(); };
    const play = (name, opt = {}) => {
        if (!name || !has(name)) return null;
        stop();
        const buf = AudioManager.createBuffer(FOLDER, name);
        // v1.2: ใช้ระดับ "เสียงพากย์" (ConfigManager.voiceVolume ของ VisuMZ OptionsCore) ถ้ามี ไม่งั้นใช้ระดับ SE ; เพดาน 1.0 กันเสียงแตก
        const ch = typeof ConfigManager.voiceVolume === "number" ? ConfigManager.voiceVolume : AudioManager.seVolume;
        buf.volume = Math.min(1, (ch / 100) * (VOL / 100) * ((opt.volume === undefined ? 100 : opt.volume) / 100));
        buf.pitch = 1; buf.pan = 0;
        buf.addStopListener && buf.addStopListener(() => { if (cur === buf) { cur = null; unduck(); } });
        buf.play(false, 0);
        cur = buf;
        if (duckTimer) { clearTimeout(duckTimer); duckTimer = null; }
        if (DUCK > 0 && AudioManager._bgmBuffer && AudioManager._currentBgm) {
            ramp(AudioManager._bgmBuffer, bgmFull() * (1 - DUCK), 0.12);
            ducked = true;
        }
        return buf;
    };
    const skipping = () => !!(window.LR_Cinematic && LR_Cinematic.isSkipping && LR_Cinematic.isSkipping());

    // v1.3 เสียงสั้นตอนคุย (bark) แบบเกมญี่ปุ่น: กล่องที่ไม่มีพากย์เต็มบท → เล่นเสียงสั้นของผู้พูดตามอารมณ์ของข้อความ (ไม่ต้องแก้อีเวนต์)
    // v1.4 เพิ่มเสียงชายหนุ่ม (VO_YM_Bark_: Ok1 อืม! · Hype1/Ok2 ได้เลย! · Hype2/Ok3 ไปกันเลย! · Joy1/Ok4 ฮ่า ๆ — Ok2–4 = สำเนา เพื่อให้บทธรรมดาของนายมั่นสุ่มได้ครบ 4 เสียง) ให้ นายมั่น (Map007 EV015) และ ทหารยาม (Map007 EV042/043, Map019 EV006)
    // v1.5 เสียงสั้นบุญมา (นักพากย์ส่ง 13 คำ × 2 เทค → เทค 2 ใช้เลขถัดไปในหมวดเดียวกัน เช่น Ok1 อืม / Ok3 อืม เทค 2 · Ok2 ได้ / Ok4 ได้ เทค 2) สุ่มได้หลากขึ้น
    // v1.7 เสียงสั้นคันคาก (ผู้ใช้ส่งไฟล์ 13 คำ หลายเทค → เทค 1 ใช้ชื่อเดิม เทค 2 ใช้เลขถัดไปในหมวดเดียวกัน แบบบุญมา) ผู้พูด "คันคาก" / "พญาคันคาก"
    const BARK_DEF = "คำแพง=VO_KP_Bark_:Ok1,Ok2,Hype1,Hype2,Joy1,Joy2,Shock1,Shock2,Q1,Pout1,Hesit1,Hesit2,Soft1|นายมั่น=VO_YM_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Joy1|ทหารยาม=VO_YM_Bark_:Ok1,Hype1,Joy1|บุญมา=VO_BM_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Hype3,Hype4,Joy1,Joy2,Joy3,Joy4,Shock1,Shock2,Shock3,Shock4,Q1,Q2,Pout1,Pout2,Hesit1,Hesit2,Hesit3,Hesit4,Soft1,Soft2|คันคาก=VO_KK_Bark_:Ok1,Ok2,Ok3,Ok4,Hype1,Hype2,Hype3,Hype4,Joy1,Joy2,Joy3,Joy4,Shock1,Shock2,Shock3,Shock4,Q1,Q2,Pout1,Pout2,Hesit1,Hesit2,Hesit3,Hesit4,Soft1,Soft2";
    const BARKS = [];
    String(P.Barks === undefined || P.Barks === "" ? BARK_DEF : P.Barks).split("|").forEach(t => {
        const m = /^\s*([^=]+?)\s*=\s*([^:]+):(.+)$/.exec(t); if (!m) return;
        BARKS.push({ who: keyOf(m[1]), names: m[3].split(",").map(x => m[2].trim() + x.trim()).filter(Boolean) });
    });
    BARKS.forEach(b => b.names.forEach(n => data.files.add(n)));
    const BARK_VOL = Number(P.BarkVolume === undefined || P.BarkVolume === "" ? 90 : P.BarkVolume);
    const BARK_GAP = 1000 * Number(P.BarkGap === undefined || P.BarkGap === "" ? 4 : P.BarkGap);
    const barkLast = { who: null, t: 0, name: null };
    const barkCat = raw => {
        const t = keyOf(raw);
        if (/[!！][?？]|[?？][!！]/.test(t)) return "Shock";
        if (/เชอะ/.test(t)) return "Pout";
        if (/ขอบใจ|ขอบคุณ/.test(t)) return "Soft";
        if (/[?？]["”’)]*$/.test(t)) return "Q";
        if (/\.{3}|…/.test(t)) return "Hesit";
        if (/[!！]/.test(t)) return /เย้|ดีใจ|สนุก|ฮ่า|ฮิ|555|ยินดี|เจอกัน|เยี่ยม/.test(t) ? "Joy" : "Hype";
        return "Ok";
    };
    const bark = () => {
        if (!BARKS.length) return null;
        const who = keyOf(($gameMessage.speakerName && $gameMessage.speakerName()) || "");
        if (!who) return null;
        const b = BARKS.find(x => who.includes(x.who)); if (!b) return null;
        const now = performance.now();
        if (barkLast.who === b.who && now - barkLast.t < BARK_GAP) return null;
        const cat = barkCat($gameMessage.allText());
        let pool = b.names.filter(n => n.slice(n.lastIndexOf("_") + 1).replace(/\d+$/, "") === cat);
        if (!pool.length) pool = b.names.filter(n => /_Ok\d*$/.test(n));
        if (pool.length > 1) pool = pool.filter(n => n !== barkLast.name);
        const name = pool[Math.floor(Math.random() * pool.length)]; if (!name) return null;
        const buf = play(name, { volume: BARK_VOL });
        if (buf) { barkLast.who = b.who; barkLast.t = now; barkLast.name = name; }
        return buf;
    };

    window.LR_Voice = { keyOf, play, stop, has, data, bark, barkCat, isPlaying: () => !!(cur && cur.isPlaying()), isVoicedBox: () => voicedBox };

    // กล่องใหม่เริ่มแสดง → หยุดเสียงเดิม แล้วเล่นเสียงของบทนี้ (ถ้ามี)
    const _start = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        if (this.isClosed && this.isClosed()) barkLast.who = null;   // v1.3 เริ่มบทสนทนาใหม่ (หน้าต่างปิดอยู่) → เล่นเสียงสั้นได้ทันที
        if (STOP_NEXT) stop();
        voicedBox = false;
        _start.call(this);
        if (!data.loaded || skipping()) return;
        const name = data.lines[keyOf($gameMessage.allText())];
        if (name && play(name)) { voicedBox = true; return; }
        bark();   // v1.3 ไม่มีพากย์เต็มบท → เสียงสั้นตามอารมณ์
    };
    // กล่องที่มีพากย์ → ไม่เล่นเสียงติ๊กตัวอักษร (VisuMZ_3_MsgLetterSounds)
    if (MUTE_LETTERS && Window_Message.prototype.playMessageSound) {
        const _pms = Window_Message.prototype.playMessageSound;
        Window_Message.prototype.playMessageSound = function() {
            if (voicedBox) return;
            return _pms.apply(this, arguments);
        };
    }
    // ปิดกล่อง (ไม่มีกล่องต่อ) → หยุด
    const _term = Window_Message.prototype.terminateMessage;
    Window_Message.prototype.terminateMessage = function() {
        _term.call(this);
        voicedBox = false;
        if (STOP_CLOSE) stop();
    };
    // ออกจากฉาก/กดข้ามคัทซีน → หยุด
    const _smStop = Scene_Base.prototype.stop;
    Scene_Base.prototype.stop = function() { stop(); _smStop.call(this); };
    const _upd = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() { _upd.call(this); if (cur && skipping()) stop(); };
})();
