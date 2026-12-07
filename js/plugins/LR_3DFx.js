/*:
 * @target MZ
 * @plugindesc v1.0 เอฟเฟกต์อนุภาคในโหมด 3D (ไฟ คบไฟ ประกายคริสตัล ถ่านลอย หมอก) + ไฟกะพริบ
 * @author LR
 * @orderAfter mz3d
 * @orderAfter LR_3DMode
 *
 * @help
 * ทำงานเฉพาะแมพที่เป็น 3D (MZ3D) เท่านั้น — โหมด 2D ไม่มีผลอะไร
 *
 * ใส่ Comment ในหน้าอีเวนต์ (หน้าที่ทำงานอยู่):
 *   <lr3d: fx(ชนิด)>                 ชนิด = flame | fire | sparkle | embers | mist
 *   <lr3d: fx(ชนิด, สูง, ขนาด)>      สูง = ความสูงจุดปล่อย (ช่อง) , ขนาด = ตัวคูณ (1 = ปกติ)
 *   <lr3d: flicker>                  แสง lamp ของอีเวนต์นี้กะพริบแบบเปลวไฟ
 *   ตัวอย่าง คบไฟขาตั้ง:  <mz3d: model(lr_brazier.obj) lamp(#ff9a40,2,6) lampheight(1.2)>
 *                         <lr3d: fx(flame, 0.9)> <lr3d: flicker>
 *   ตัวอย่าง คริสตัล:     <mz3d: model(lr_crystal.obj) glow(#ffc870,0.8)>
 *                         <lr3d: fx(sparkle, 0.5)>
 *
 * โน้ตแมพ <Map Mist: x, y, r, opacity> (ของ LR_MapMist) จะกลายเป็นหมอก 3D ให้เองในโหมด 3D
 */
var LR_3DFx = LR_3DFx || {};
(() => {
    "use strict";
    const B = () => window.BABYLON;
    const active = () => !!(window.mz3d && mz3d.scene && !mz3d.isDisabled() && $gameMap && $gameMap.mapId() > 0);
    const TAG = /<lr3d:\s*fx\(\s*(\w+)\s*(?:,\s*([-\d.]+))?\s*(?:,\s*([-\d.]+))?\s*\)\s*>/i;
    const FLICK = /<lr3d:\s*flicker\s*>/i;

    // ------------------------------------------------------------ textures
    const texCache = {};
    const tex = (kind) => {
        const scene = mz3d.scene;
        const key = kind + ":" + scene.uid;
        if (texCache[key] && !texCache[key].isDisposed) return texCache[key].t;
        const S = 64;
        const t = new (B().DynamicTexture)("lrfx_" + kind, { width: S, height: S }, scene, false);
        const c = t.getContext();
        c.clearRect(0, 0, S, S);
        if (kind === "spark") {
            const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
            g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.15, "rgba(255,255,255,0.9)");
            g.addColorStop(0.4, "rgba(255,255,255,0.25)"); g.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = g; c.fillRect(0, 0, S, S);
            c.fillStyle = "rgba(255,255,255,0.8)"; c.fillRect(31, 4, 2, 56); c.fillRect(4, 31, 56, 2);
        } else {
            const soft = kind === "mist";
            const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
            g.addColorStop(0, soft ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,1)");
            g.addColorStop(soft ? 0.5 : 0.35, soft ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.6)");
            g.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = g; c.fillRect(0, 0, S, S);
        }
        t.hasAlpha = true; t.update();
        texCache[key] = { t, isDisposed: false };
        t.onDisposeObservable.add(() => { texCache[key].isDisposed = true; });
        return t;
    };

    // ------------------------------------------------------------ presets
    const V3 = (x, y, z) => new (B().Vector3)(x, y, z);
    const C4 = (r, g, b, a) => new (B().Color4)(r, g, b, a);
    const PRESET = {
        flame(ps, s) {
            ps.particleTexture = tex("soft");
            ps.minEmitBox = V3(-0.06 * s, 0, -0.06 * s); ps.maxEmitBox = V3(0.06 * s, 0, 0.06 * s);
            ps.color1 = C4(1.0, 0.75, 0.30, 1); ps.color2 = C4(1.0, 0.45, 0.10, 1); ps.colorDead = C4(0.4, 0.05, 0.0, 0);
            ps.minSize = 0.10 * s; ps.maxSize = 0.26 * s; ps.minLifeTime = 0.25; ps.maxLifeTime = 0.6;
            ps.emitRate = 60 * s; ps.gravity = V3(0, 1.2, 0);
            ps.direction1 = V3(-0.15, 1, -0.15); ps.direction2 = V3(0.15, 1, 0.15);
            ps.minEmitPower = 0.25; ps.maxEmitPower = 0.6;
            ps.addSizeGradient && (ps.addSizeGradient(0, 1.0), ps.addSizeGradient(1, 0.2));
            ps.blendMode = B().ParticleSystem.BLENDMODE_ADD;
            return 120;
        },
        fire(ps, s) { const n = PRESET.flame(ps, s * 1.8); ps.emitRate = 110 * s; return n * 2; },
        embers(ps, s) {
            ps.particleTexture = tex("spark");
            ps.minEmitBox = V3(-0.2 * s, 0, -0.2 * s); ps.maxEmitBox = V3(0.2 * s, 0.1, 0.2 * s);
            ps.color1 = C4(1, 0.65, 0.2, 1); ps.color2 = C4(1, 0.4, 0.1, 1); ps.colorDead = C4(0.3, 0.05, 0, 0);
            ps.minSize = 0.03; ps.maxSize = 0.07; ps.minLifeTime = 1.0; ps.maxLifeTime = 2.4;
            ps.emitRate = 8 * s; ps.gravity = V3(0, 0.35, 0);
            ps.direction1 = V3(-0.3, 1, -0.3); ps.direction2 = V3(0.3, 1, 0.3); ps.minEmitPower = 0.1; ps.maxEmitPower = 0.35;
            ps.blendMode = B().ParticleSystem.BLENDMODE_ADD;
            return 40;
        },
        sparkle(ps, s) {
            ps.particleTexture = tex("spark");
            ps.minEmitBox = V3(-0.35 * s, -0.2, -0.35 * s); ps.maxEmitBox = V3(0.35 * s, 0.5 * s, 0.35 * s);
            ps.color1 = C4(1, 0.95, 0.7, 1); ps.color2 = C4(1, 0.8, 0.4, 1); ps.colorDead = C4(1, 0.7, 0.3, 0);
            ps.minSize = 0.04; ps.maxSize = 0.11; ps.minLifeTime = 1.2; ps.maxLifeTime = 2.8;
            ps.emitRate = 14 * s; ps.gravity = V3(0, 0.12, 0);
            ps.direction1 = V3(-0.1, 0.3, -0.1); ps.direction2 = V3(0.1, 0.6, 0.1); ps.minEmitPower = 0.05; ps.maxEmitPower = 0.2;
            ps.minAngularSpeed = -1; ps.maxAngularSpeed = 1;
            ps.blendMode = B().ParticleSystem.BLENDMODE_ADD;
            return 60;
        },
        mist(ps, s, o) {
            ps.particleTexture = tex("mist");
            ps.minEmitBox = V3(-s, 0, -s * 0.7); ps.maxEmitBox = V3(s, 0.6, s * 0.7);
            const a = Math.min(1, (o === undefined ? 160 : o) / 255);
            ps.color1 = C4(0.78, 0.70, 0.60, a * 0.42); ps.color2 = C4(0.66, 0.58, 0.48, a * 0.32); ps.colorDead = C4(0.6, 0.55, 0.5, 0);
            ps.minSize = 2.0; ps.maxSize = 4.2; ps.minLifeTime = 7; ps.maxLifeTime = 12;
            ps.emitRate = Math.max(3, s * 2.4); ps.gravity = V3(0, 0.01, 0);
            ps.direction1 = V3(-0.12, 0.02, -0.06); ps.direction2 = V3(0.12, 0.06, 0.06); ps.minEmitPower = 0.1; ps.maxEmitPower = 0.25;
            ps.minAngularSpeed = -0.1; ps.maxAngularSpeed = 0.1;
            ps.blendMode = B().ParticleSystem.BLENDMODE_STANDARD;
            ps.preWarmCycles = 160; ps.preWarmStepOffset = 5;
            return Math.ceil(ps.emitRate * ps.maxLifeTime) + 6;
        }
    };

    const create = (kind, s, o) => {
        const fn = PRESET[kind]; if (!fn) return null;
        const probe = { addSizeGradient: null };
        const cap = fn(probe, s, o) || 100;
        const ps = new (B().ParticleSystem)("lrfx_" + kind, cap, mz3d.scene);
        fn(ps, s, o);
        ps.renderingGroupId = (mz3d.enumRenderGroups && mz3d.enumRenderGroups.MAIN) || 1;   // กลุ่มเดียวกับฉาก 3D (ไม่ถูกฉากทับ)
        ps.emitter = V3(0, 0, 0);
        ps.start();
        return ps;
    };

    // ------------------------------------------------------------ world position of a map tile
    const worldOf = (x, y, h) => V3(x, h, -y);   // MZ3D: babylon x = map x, z = -(map y), y = ความสูง

    // ------------------------------------------------------------ manager
    const S = LR_3DFx;
    S._ev = {}; S._mist = []; S._mapKey = "";
    S.clear = () => {
        for (const k in S._ev) { const r = S._ev[k]; if (r.ps) r.ps.dispose(); }
        for (const r of S._mist) r.dispose();
        S._ev = {}; S._mist = []; S._mapKey = "";
    };
    const pageTags = ev => {
        const pg = ev.page && ev.page(); if (!pg) return "";
        return pg.list.filter(c => c.code === 108 || c.code === 408).map(c => String(c.parameters[0] || "")).join(" ");
    };
    const posOf = (ev, h) => {
        const sp = ev.mv3d_sprite;
        const z = sp && typeof sp.z === "number" && isFinite(sp.z) ? sp.z : 0;
        return worldOf(ev._realX, ev._realY, z + h);
    };
    S.update = () => {
        if (!active()) { if (S._mapKey) S.clear(); return; }
        const key = $gameMap.mapId() + ":" + mz3d.scene.uid;
        if (S._mapKey !== key) {
            S.clear(); S._mapKey = key;
            const note = ($dataMap && $dataMap.note) || "";
            const re = /<Map Mist:\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*(\d+)\s*>/gi; let m;
            while ((m = re.exec(note))) {
                const ps = create("mist", +m[3], +m[4]);
                if (ps) { ps.emitter = worldOf(+m[1], +m[2], 0.15); S._mist.push(ps); }
            }
        }
        const swm = /<Map Mist Off Switch:\s*(\d+)\s*>/i.exec(($dataMap && $dataMap.note) || "");
        if (swm && S._mist.length) {
            const off = $gameSwitches.value(+swm[1]);
            for (const ps of S._mist) { if (off && ps.isStarted()) ps.stop(); else if (!off && !ps.isStarted()) ps.start(); }
        }
        const t = Graphics.frameCount;
        for (const ev of $gameMap.events()) {
            const tags = pageTags(ev);
            const m = TAG.exec(tags);
            const id = ev.eventId();
            let rec = S._ev[id];
            const want = m ? m[1].toLowerCase() + "|" + (m[2] || "") + "|" + (m[3] || "") : "";
            if (rec && rec.want !== want) { if (rec.ps) rec.ps.dispose(); rec = S._ev[id] = null; }
            if (!rec && want) {
                const ps = create(m[1].toLowerCase(), m[3] ? +m[3] : 1);
                rec = S._ev[id] = { want, ps, h: m[2] !== undefined ? +m[2] : 0.8 };
            }
            if (rec && rec.ps) {
                if (rec.ox === undefined) {
                    const xo = /xoff\(\s*([-\d.]+)\s*\)/i.exec(tags), yo = /yoff\(\s*([-\d.]+)\s*\)/i.exec(tags);
                    rec.ox = xo ? +xo[1] : 0; rec.oy = yo ? +yo[1] : 0;
                }
                const p = posOf(ev, rec.h); p.x += rec.ox; p.z -= rec.oy;
                rec.ps.emitter = p;
            }
            // ไฟกะพริบ
            const sp = ev.mv3d_sprite;
            if (sp && sp.lamp && FLICK.test(tags)) {
                if (sp._lrBaseI === undefined) sp._lrBaseI = sp.lamp.intensity;
                const n = Math.sin(t * 0.21 + id) * 0.5 + Math.sin(t * 0.53 + id * 3) * 0.3 + Math.sin(t * 1.7 + id * 7) * 0.2;
                sp.lamp.intensity = sp._lrBaseI * (0.86 + 0.14 * n);
            }
        }
    };

    const _upd = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _upd.call(this);
        try { S.update(); } catch (e) { if (!S._warned) { S._warned = true; console.warn("LR_3DFx", e); } }
    };
    const _term = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        // ไปหน้าเมนู/ต่อสู้: เก็บไว้ (ฉาก 3D ยังอยู่) ; ย้ายแมพ: MZ3D ล้างฉากเอง → clear เมื่อ key เปลี่ยน
        _term.call(this);
        if (SceneManager.isNextScene(Scene_Title) || SceneManager.isNextScene(Scene_Gameover)) S.clear();
    };
})();
