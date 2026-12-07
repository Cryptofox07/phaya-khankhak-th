/*:
 * @target MZ
 * @plugindesc v3.0.3 น้ำกระเพื่อม + แสงวิบวับ + เงาสะท้อน + โหมดน้ำ RA3 (หักเหแสง/ประกายแดด/ฟองริมฝั่ง/วงฝน) สำหรับแมพภาพวาด
 * @author LR
 * @orderAfter LR_ParallaxLayers
 *
 * @param Strength
 * @text แรงกระเพื่อม (px)
 * @type number
 * @default 5
 *
 * @param Speed
 * @text ความเร็วกระเพื่อม
 * @default 0.35
 *
 * @param CausticOpacity
 * @text ความสว่างแสงใต้น้ำ (0-255)
 * @type number
 * @default 200
 *
 * @param Reflect
 * @text เงาสะท้อนในน้ำ
 * @type boolean
 * @default true
 *
 * @param ReflectOpacity
 * @text ความเข้มเงาสะท้อน (0-255)
 * @type number
 * @default 210
 *
 * @param ReflectRange
 * @text ระยะห่างจากน้ำที่ยังเห็นเงา (px)
 * @type number
 * @default 128
 *
 * @help
 * Note แผนที่:  <Water FX: Map007>
 *   ใช้ภาพใน img/parallaxMaps:
 *     Map007_Water.png    = ภาพพื้นเฉพาะส่วนน้ำ (นอกน้ำโปร่งใส)
 *     Map007_Caustic.png  = แสงวิบวับเฉพาะส่วนน้ำ
 *   ต้องมี img/system/WaterNoise.png
 * ชั้นน้ำอยู่เหนือพื้น ใต้ตัวละครและสะพาน
 * v1.3 ประกายระยิบ: Note <Water Sparkle> + ภาพ MapXXX_Caustic2.png (ชุดประกายอีกชุด)
 *   สองชุดสลับกันจางเข้า-ออก ทำให้ประกายวิบวับเปลี่ยนจุดไปมา
 *   แรงกระเพื่อมเฉพาะแมพ: <Water Strength: 6>
 * v1.4 ฟองผุดในบ่อโคลน/บึง: <Water Bubbles: x,y,r | x,y,r ...>
 *   x,y = กลางบ่อ (หน่วยช่อง ทศนิยมได้), r = รัศมี (ช่อง) ; ฟองจะโตแล้วแตกเป็นวงคลื่น
 *   เกิดเฉพาะจุดที่เป็นน้ำในภาพ _Water ; สีฟอง <Water Bubble Tint: mud> (โคลน) หรือ clear หรือ honey (น้ำผึ้ง v2.4)
 * v1.5 เงาสะท้อนบนโคลน (น้ำสีเข้ม) หม่น/เบลอ/จางกว่าน้ำใสอัตโนมัติ
 * v1.7 น้ำไหล + ฟองกระทบหิน:
 *   <Water Flow: x1,y1,x2,y2,องศา,ความเร็ว | ...>  สี่เหลี่ยม (หน่วยช่อง) ที่น้ำไหล ; องศา 0=ขวา 90=ลง 180=ซ้าย 270=ขึ้น
 *     มีเส้นคลื่นสีขาววิ่งตามทิศ (เฉพาะจุดที่เป็นน้ำ)
 *   <Water Foam: x,y,แรง | ...>  จุดน้ำกระทบโขดหิน มีฟองขาวกระเซ็นต่อเนื่อง (แรง 1-3)
 * v1.8 <Water Foam Surge: 120>  คลื่นซัดเป็นจังหวะ (เฟรมต่อลูก) — ฟองพุ่งแรงตอนคลื่นเข้า แล้วซาลง แต่ละจุดจังหวะไม่ตรงกัน
 * v2.3 ของลอยน้ำ + ปลา + วงน้ำ:
 *   <Water Float: MapXXX>  ใช้ MapXXX_Float.png (atlas) + MapXXX_Float.json [[ax,ay,w,h,mapX,mapY,ชนิด,เฟส]...]
 *     ชนิด 0 = ใบบัว/ดอกบัว โยกลอยเบา ๆ แยกกันทีละใบ ; ชนิด 1 = เรือ โคลงขึ้นลง
 *     แรงโยก <Water Float Amp: 1.2> (px)
 *     อีเวนต์ที่ยืนบนเรือ ใส่ Note <Float Ride> จะโคลงไปพร้อมเรือ
 *   <Water Fish: x1,y1,x2,y2,จำนวน,ชนิด | ...>  ปลาว่ายใต้น้ำ (หน่วยช่อง) ชนิด 0 = เงาปลาสีเข้ม, 1 = ปลาคาร์ปหลากสี
 *     ว่ายเฉพาะจุดที่เป็นน้ำ หลบขอบ ซ่อนใต้ใบบัว บางทีโผล่มาฮุบน้ำเป็นวง
 *   <Water Rings: x1,y1,x2,y2,ช่วงเฟรม | ...>  วงน้ำเล็ก ๆ เกิดสุ่ม (แมลงแตะน้ำ/ปลาฮุบ)
 * v2.2 เงานกบินผ่าน (ใช้ได้ทุกแมพ ไม่ต้องมี Water FX):
 *   <Bird Shadows: ช่วงเวลา(เฟรม), จำนวนสูงสุดต่อฝูง>  เช่น <Bird Shadows: 420, 5>
 *   ฝูงเงานกกระพือปีกบินผ่านพื้นเป็นระยะ (ใต้ตัวละคร) ; <Bird Shadow Opacity: 70>
 * v2.1 ละอองน้ำ: ตอนคลื่นซัดแรง (Water Foam) จะมีละอองเม็ดเล็กสะท้อนแสงพุ่งขึ้น โค้งตกแล้วจางหาย
 *   ปิดรายแมพ <Water Spray: Off> ; ปรับจำนวน <Water Spray: 1.5>
 * v2.0 คลื่นซัดฝั่ง (shader): <Water Shore: ความเร็ว, จำนวนคลื่น, ความเข้ม>  เช่น <Water Shore: 0.1, 7, 0.8>
 *   ต้องมีภาพ MapXXX_Shore.png (R = ระยะห่างจากฝั่ง 0..255, A = น้ำ) ; เส้นฟองวิ่งเข้าหาฝั่ง + ขอบฝั่งฟองซัดเป็นจังหวะ
 *   คลื่นลูกใหญ่ (น้ำโยก): <Water Swell: แรง>  เช่น <Water Swell: 6> = ซ้อนการกระเพื่อมลายใหญ่ช้า ๆ อีกชั้น
 * v3.0.2 แก้น้ำ RA3/คลื่นริมฝั่งตอนกล้องซูม (คุยซูม/ซูมแมพ): เดิมคิดตำแหน่งจากพิกเซลจอ → ซูมแล้วฟองขาวเป็นปื้น
 *        ตอนนี้แปลงพิกเซลจอกลับเป็นพิกัดแมพด้วยสเกลจริงของชั้นน้ำทุกเฟรม (รวมจอสั่น)
 * v3.0.1 แก้น้ำสั่นตอนวิ่ง: ตำแหน่งอ้างอิงของ shader (RA3/คลื่นริมฝั่ง) ช้ากว่าภาพน้ำ 1 เฟรม → เลื่อนกล้องแล้วลายน้ำ/เงาริมฝั่ง/เงาสะท้อนขยับตามความเร็ว
 *        ตอนนี้ตั้งค่าใหม่ทุกเฟรมหลังวางตำแหน่งภาพน้ำแล้ว
 * v3.0 น้ำแบบ RA3 (shader เดียวแทนการกระเพื่อมเดิม): <Water RA3>  หรือ <Water RA3: หักเห, ประกาย, ฟอง>
 *   หักเห = แรงบิดภาพใต้น้ำ (px, ค่าเริ่ม 5) ; ประกาย = ความแรงแสงแดดสะท้อน (ค่าเริ่ม 1, กลางคืน 0.3)
 *   ฟอง = ฟองขาวเลียบขอบฝั่ง (ค่าเริ่ม 0.8, 0 = ปิด)
 *   คำนวณความลึกจากขอบน้ำอัตโนมัติ (กลางน้ำเข้ม/ใสริมฝั่ง) + แสงลายใต้น้ำตรงที่ตื้น + สะท้อนฟ้า
 *   วงฝน: ขึ้นเองเมื่อฝนตก (สภาพอากาศ MZ หรือ VisuMZ ชนิด rain/storm) แรงตามความแรงฝน
 *     บังคับเอง: Script  $gameScreen._lrWaterRain = 0.8   (0–1, ใส่ null = กลับไปอ่านจากสภาพอากาศ)
 *   สีฟ้าที่สะท้อน: <Water RA3 Sky: 158, 200, 220>
 *   ค่าที่ 4 = เงาสะท้อนกำแพง/ต้นไม้/บ้านริมน้ำในน้ำ (ค่าเริ่ม 1, 0 = ปิด) — ใช้ภาพพื้นของแมพ (Parallax) กลับหัวจากแนวฝั่งด้านบน
 *   ค่าที่ 5 = เงามืดใต้ฝั่ง/กำแพง (ค่าเริ่ม 1, 0 = ปิด)  เช่น <Water RA3: 5, 1, 0.8, 1, 1>
 * v1.6 เงาสะท้อนค่อย ๆ จางเข้า-ออก ; แอ่งเล็ก/แคบกว่าตัวละครไม่สะท้อน (กันแวบ)
 *   ความสูงเงาขั้นต่ำ (px): <Water Reflect Min: 30> (ค่าเริ่ม 60% ของตัวละคร)
 *   ปรับความมืดที่นับเป็นโคลน: <Mud Reflect Dark: 70> (0-255) — ใส่เฉพาะแมพที่มีโคลน ไม่ใส่ = ปิด
 * เงาสะท้อน: ตัวละครที่ยืนห่างจากขอบน้ำไม่เกิน ReflectRange จะมีเงากลับหัว
 *   ในน้ำ (กระเพื่อมตามคลื่น) ปิดเฉพาะแมพ: Note <Water Reflect: Off>
 *   ปิดเฉพาะอีเวนต์: Note อีเวนต์ <No Reflect>
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_WaterFx");
    const STR = Number(P.Strength || 5);
    const SPD = Number(P.Speed || 0.35);
    const COP = Number(P.CausticOpacity || 200);
    const REFLECT = P.Reflect !== "false";
    const ROP = Number(P.ReflectOpacity || 210);
    const RANGE = Number(P.ReflectRange || 128);
    const CELL = 4;
    const load = n => Bitmap.load("img/parallaxMaps/" + encodeURIComponent(n) + ".png");

    const SHORE_FRAG = `
precision highp float;
varying vec2 vTextureCoord;
uniform sampler2D uSampler;
uniform vec4 inputSize;
uniform vec4 outputFrame;
uniform float uTime;
uniform vec2 uOrigin;
uniform vec2 uScale;
uniform float uSpeed;
uniform float uBands;
uniform float uOpacity;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main(void){
    vec4 c = texture2D(uSampler, vTextureCoord);
    if (c.a < 0.02) { gl_FragColor = vec4(0.0); return; }
    float d = c.r / c.a;
    vec2 p = (vTextureCoord * inputSize.xy + outputFrame.xy + uOrigin) / uScale;
    float n = vnoise(p * 0.02 + vec2(uTime * 0.04, 0.0)) * 0.6 + vnoise(p * 0.07 - vec2(0.0, uTime * 0.06)) * 0.4;
    float t = uTime * uSpeed;
    float w = fract(d * uBands + t + n * 0.6);
    float band = smoothstep(0.0, 0.035, w) * (1.0 - smoothstep(0.035, 0.13, w));
    float fade = 1.0 - smoothstep(0.05, 0.6, d);
    float brk = smoothstep(0.38, 0.62, vnoise(p * 0.045 + vec2(uTime * 0.02, -uTime * 0.03)));
    float surge = 0.5 + 0.5 * sin(t * 6.2831 + n * 5.0);
    float eb = smoothstep(0.25, 0.6, vnoise(p * 0.09 + vec2(-uTime * 0.05, uTime * 0.02)));
    float edge = (1.0 - smoothstep(0.0, 0.03 + 0.035 * surge, d + (n - 0.5) * 0.025)) * (0.35 + 0.65 * eb);
    float a = (band * fade * fade * brk * 0.85 + edge * (0.45 + 0.55 * surge)) * uOpacity * c.a;
    gl_FragColor = vec4(a, a, a, a);
}`;

    // ---------------- v3.0 RA3 water ----------------
    const RA3_FRAG = `
precision highp float;
varying vec2 vTextureCoord;
uniform sampler2D uSampler;
uniform sampler2D uDepth;
uniform sampler2D uGround;
uniform vec2 uGroundInv;
uniform float uRefl;
uniform float uShade;
uniform vec4 inputSize;
uniform vec4 inputClamp;
uniform vec4 outputFrame;
uniform float uTime;
uniform vec2 uOrigin;
uniform vec2 uScale;
uniform vec2 uDepthInv;
uniform float uRefract;
uniform float uSpec;
uniform float uFoam;
uniform float uRain;
uniform vec3 uSky;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float vnoise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float height(vec2 p, float t){
    float h = vnoise(p * 0.022 + vec2(t * 0.11, t * 0.05)) * 0.55;
    h += vnoise(p * 0.047 + vec2(-t * 0.07, t * 0.13)) * 0.30;
    h += vnoise(p * 0.11 + vec2(t * 0.21, -t * 0.09)) * 0.15;
    h += 0.10 * sin(dot(p, vec2(0.031, 0.022)) + t * 1.1) + 0.06 * sin(dot(p, vec2(-0.017, 0.043)) - t * 0.8);
    return h;
}
vec3 ripples(vec2 p, float t){
    vec3 g = vec3(0.0);
    float S = 40.0;
    vec2 cell = floor(p / S);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        vec2 c = cell + vec2(float(i), float(j));
        vec2 r = hash2(c);
        if (r.x > uRain) continue;
        float per = 1.1 + r.y * 0.7;
        float ph = fract(t / per + r.x * 7.13 + r.y * 3.1);
        vec2 ctr = (c + 0.15 + 0.7 * hash2(c + 17.0)) * S;
        vec2 d = p - ctr; d.y *= 1.6;
        float dist = length(d);
        float rad = ph * 26.0;
        float x = dist - rad;
        float w = exp(-x * x * 0.18) * (1.0 - ph) * (1.0 - ph);
        g.xy += (d / max(dist, 0.001)) * sin(x * 1.3) * w;
        g.z += max(0.0, cos(x * 1.3)) * w;
    }
    return g;
}
void main(void){
    vec4 base = texture2D(uSampler, vTextureCoord);
    if (base.a < 0.004) { gl_FragColor = base; return; }
    vec2 wp = (vTextureCoord * inputSize.xy + outputFrame.xy + uOrigin) / uScale;
    vec4 dt = texture2D(uDepth, wp * uDepthInv);
    float depth = dt.r;
    float dN = dt.g * 1020.0;
    float t = uTime;
    float e = 1.5;
    float h0 = height(wp, t);
    vec2 n = vec2(height(wp + vec2(e, 0.0), t) - h0, height(wp + vec2(0.0, e), t) - h0) / e * 11.0;
    vec3 rp = vec3(0.0);
    if (uRain > 0.001) { rp = ripples(wp, t); n += rp.xy * (0.9 + 0.6 * uRain); }
    float deep = smoothstep(0.0, 1.0, depth);
    vec2 off = n * uRefract * (0.35 + 0.65 * deep);
    vec2 uv2 = clamp(vTextureCoord + off * inputSize.zw, inputClamp.xy, inputClamp.zw);
    vec4 refr = texture2D(uSampler, uv2);
    if (refr.a < base.a * 0.7) refr = base;
    vec3 col = refr.rgb / max(refr.a, 0.001);
    float lum = dot(col, vec3(0.3, 0.55, 0.15));
    col = mix(col, col * vec3(0.62, 0.80, 0.86), deep * 0.55);
    vec3 N = normalize(vec3(-n * 0.55, 1.0));
    vec3 V = normalize(vec3(0.0, 0.55, 0.83));
    vec3 L = normalize(vec3(-0.45, -0.55, 0.70));
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float glit = smoothstep(0.80, 0.97, vnoise(wp * 0.21 + vec2(t * 0.9, -t * 0.6)) * vnoise(wp * 0.13 - vec2(t * 0.5, t * 0.7)) * 1.6);
    float dots = smoothstep(0.55, 0.9, vnoise(wp * 0.6 + vec2(t * 1.7, t * 1.1)));
    float spec = pow(ndh, 260.0) * 2.0 * (0.35 + 0.65 * dots) + pow(ndh, 40.0) * 0.10 + glit * dots * pow(ndh, 16.0) * 1.2;
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    col = mix(col, uSky, clamp(0.10 + fres * 1.6, 0.0, 0.55) * (0.4 + 0.6 * deep) * (1.0 - lum * 0.5));
    if (uRefl > 0.001 && dN > 1.0) {
        vec2 rp = vec2(wp.x + n.x * uRefract * 1.6, wp.y - 2.0 * dN + 3.0 + n.y * uRefract * 2.4);
        vec3 rc = texture2D(uGround, clamp(rp * uGroundInv, vec2(0.001), vec2(0.999))).rgb;
        float fall = exp(-dN / 150.0);
        float rw = clamp(uRefl * fall * (0.55 + fres * 0.8), 0.0, 0.75);
        col = mix(col, rc * vec3(0.70, 0.82, 0.90), rw);
    }
    if (uShade > 0.001) col *= 1.0 - uShade * 0.42 * exp(-dN / 34.0) * smoothstep(0.0, 3.0, dN);
    vec2 cp = wp * 0.045;
    float c1 = abs(vnoise(cp + vec2(t * 0.17, t * 0.08)) - 0.5);
    float c2 = abs(vnoise(cp * 1.37 - vec2(t * 0.11, -t * 0.14)) - 0.5);
    float caus = pow(1.0 - min(c1, c2) * 2.0, 10.0) * (1.0 - deep) * 0.16;
    col += caus * vec3(0.85, 0.95, 0.8);
    col += spec * uSpec * vec3(1.0, 0.96, 0.82);
    col += rp.z * 0.32 * vec3(0.85, 0.92, 1.0);
    if (uFoam > 0.001) {
        float sh = 1.0 - smoothstep(0.0, 0.16, depth + (vnoise(wp * 0.07 + t * 0.15) - 0.5) * 0.08);
        float br = smoothstep(0.42, 0.7, vnoise(wp * 0.05 + vec2(t * 0.06, -t * 0.04)) * 0.7 + 0.3 * sin(t * 1.6 + depth * 30.0));
        float band = smoothstep(0.08, 0.0, abs(fract(depth * 4.0 - t * 0.22) - 0.5) - 0.42) * (1.0 - smoothstep(0.1, 0.3, depth));
        col = mix(col, vec3(0.97, 0.99, 1.0), clamp(sh * (0.35 + 0.65 * br) + band * br * 0.6, 0.0, 1.0) * uFoam * 0.75);
    }
    gl_FragColor = vec4(clamp(col, 0.0, 1.0) * base.a, base.a);
}`;

    class Sprite_LRWater extends Sprite {
        constructor(base) {
            super();
            this.z = -0.5;
            this._t = 0;
            this._base = base;
            this._water = new Sprite(load(base + "_Water"));
            this._caus = new Sprite(load(base + "_Caustic"));
            this._caus.blendMode = 1;
            this._caus.opacity = COP;
            this.addChild(this._water);
            this.setupLife();
            const meta0 = ($dataMap && $dataMap.meta) || {};
            if (meta0["Water Shore"]) {
                const v = String(meta0["Water Shore"]).split(",").map(Number);
                this._shoreCfg = { speed: v[0] > 0 ? v[0] : 0.1, bands: v[1] > 0 ? v[1] : 7, op: v[2] > 0 ? v[2] : 0.8 };
                this._shore = new Sprite(load(base + "_Shore"));
                this.addChild(this._shore);
            }
            this._swell = Number(meta0["Water Swell"]) || 0;
            if (meta0["Water RA3"]) {
                const v = (meta0["Water RA3"] === true ? "" : String(meta0["Water RA3"])).split(",");
                const pick = (s, d) => { s = String(s === undefined ? "" : s).trim(); const n = Number(s); return s === "" || isNaN(n) ? d : n; };
                const sky = String(meta0["Water RA3 Sky"] || "").split(",");
                this._ra3 = { refr: pick(v[0], STR), spec: pick(v[1], 1), foam: pick(v[2], 0.8), refl: pick(v[3], 1), shade: pick(v[4], 1),
                    sky: [0, 1, 2].map(i => pick(sky[i], [158, 200, 220][i]) / 255) };
            }
            this._refl = new Sprite();
            this.addChild(this._refl);
            this._reflMap = new Map();
            this.addChild(this._caus);
            const meta = ($dataMap && $dataMap.meta) || {};
            if (meta["Water Sparkle"]) {
                this._caus2 = new Sprite(load(base + "_Caustic2"));
                this._caus2.blendMode = 1;
                this.addChild(this._caus2);
            }
            this._pools = [];
            if (meta["Water Bubbles"]) {
                for (const seg of String(meta["Water Bubbles"]).split("|")) {
                    const v = seg.split(",").map(Number);
                    if (v.length >= 3 && v.every(n => !isNaN(n))) this._pools.push({ x: v[0] * 48, y: v[1] * 48, r: v[2] * 48, n: 0, cd: Math.randomInt(40) });
                }
                const _bt = String(meta["Water Bubble Tint"] || "mud");
                this._mudTint = /honey/i.test(_bt) ? "honey" : !/clear/i.test(_bt);
                this._bubLayer = new Sprite();
                this.addChild(this._bubLayer);
                this._bubBmp = this.makeBubble(this._mudTint);
                this._ringBmp = this.makeRing();
            }
            this._flows = []; this._foams = [];
            const nums = seg => seg.split(",").map(Number);
            if (meta["Water Flow"]) for (const seg of String(meta["Water Flow"]).split("|")) {
                const v = nums(seg);
                if (v.length >= 6 && v.every(n => !isNaN(n))) {
                    const a = v[4] * Math.PI / 180;
                    const f = { x1: v[0] * 48, y1: v[1] * 48, x2: v[2] * 48, y2: v[3] * 48, dx: Math.cos(a), dy: Math.sin(a), sp: v[5], cd: 0 };
                    f.max = Math.min(70, Math.max(6, Math.round((f.x2 - f.x1) * (f.y2 - f.y1) / 2304 * 0.9)));
                    f.n = 0; this._flows.push(f);
                }
            }
            if (meta["Water Foam"]) for (const seg of String(meta["Water Foam"]).split("|")) {
                const v = nums(seg);
                if (v.length >= 2 && !isNaN(v[0]) && !isNaN(v[1])) this._foams.push({ x: v[0] * 48, y: v[1] * 48, p: isNaN(v[2]) ? 2 : v[2], cd: 0, ph: Math.random() * Math.PI * 2 });
            }
            this._surge = Number(meta["Water Foam Surge"]) || 0;
            if (this._flows.length || this._foams.length) {
                this._flowLayer = new Sprite(); this.addChild(this._flowLayer);
                this._streakBmp = this.makeStreak(); this._foamBmp = this.makeFoam(); this._dropBmp = this.makeDrop();
                const sv = String(meta["Water Spray"] || "");
                this._spray = /off/i.test(sv) ? 0 : (Number(sv) > 0 ? Number(sv) : 1);
            }
            const ms = Number(meta["Water Strength"]);
            this._str = ms > 0 ? ms : STR;
            const nb = ImageManager.loadSystem("WaterNoise");
            this._noiseBmp = nb;
        }
        makeBubble(mud) {
            const b = new Bitmap(32, 32), c = b.context;
            const g = c.createRadialGradient(13, 12, 2, 16, 16, 14);
            const honey = mud === "honey";
            g.addColorStop(0, honey ? "rgba(255,214,120,0.22)" : mud ? "rgba(120,95,70,0.25)" : "rgba(200,230,255,0.15)");
            g.addColorStop(0.8, honey ? "rgba(190,110,20,0.42)" : mud ? "rgba(60,42,28,0.45)" : "rgba(120,170,210,0.25)");
            g.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = g; c.beginPath(); c.arc(16, 16, 13, 0, Math.PI * 2); c.fill();
            c.strokeStyle = honey ? "rgba(255,236,170,0.8)" : mud ? "rgba(235,220,200,0.75)" : "rgba(255,255,255,0.8)"; c.lineWidth = 1.5;
            c.beginPath(); c.arc(16, 16, 12, 0, Math.PI * 2); c.stroke();
            c.fillStyle = "rgba(255,255,255,0.95)"; c.beginPath(); c.ellipse(11, 10, 3.2, 2, -0.6, 0, Math.PI * 2); c.fill();
            c.fillStyle = "rgba(255,255,255,0.5)"; c.beginPath(); c.arc(20, 21, 1.4, 0, Math.PI * 2); c.fill();
            b.baseTexture.update();
            return b;
        }
        makeStreak() {
            const b = new Bitmap(64, 6), c = b.context;
            const g = c.createLinearGradient(0, 0, 64, 0);
            g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.35, "rgba(255,255,255,0.75)");
            g.addColorStop(0.8, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
            c.strokeStyle = g; c.lineWidth = 2; c.lineCap = "round";
            c.beginPath(); c.moveTo(2, 4); c.quadraticCurveTo(32, 1, 62, 3); c.stroke();
            b.baseTexture.update(); return b;
        }
        makeDrop() {
            const b = new Bitmap(8, 8), c = b.context;
            const g = c.createRadialGradient(4, 4, 0, 4, 4, 4);
            g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(225,245,255,0.9)"); g.addColorStop(1, "rgba(200,235,255,0)");
            c.fillStyle = g; c.beginPath(); c.arc(4, 4, 4, 0, Math.PI * 2); c.fill();
            b.baseTexture.update(); return b;
        }
        makeFoam() {
            const b = new Bitmap(16, 16), c = b.context;
            const g = c.createRadialGradient(8, 8, 0, 8, 8, 8);
            g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(245,250,255,0.85)"); g.addColorStop(1, "rgba(255,255,255,0)");
            c.fillStyle = g; c.beginPath(); c.arc(8, 8, 8, 0, Math.PI * 2); c.fill();
            b.baseTexture.update(); return b;
        }
        updateFlow() {
            if (this._grid === undefined) this.buildGrid();
            const L = this._flowLayer;
            for (const f of this._flows) {
                if (f.n < f.max && --f.cd <= 0) {
                    f.cd = 2 + Math.randomInt(4);
                    for (let k = 0; k < 4; k++) {
                        const x = f.x1 + Math.random() * (f.x2 - f.x1), y = f.y1 + Math.random() * (f.y2 - f.y1);
                        if (this._grid && !this.isWater(x, y)) continue;
                        const s = new Sprite(this._streakBmp);
                        s.anchor.set(0.5, 0.5); s.x = x; s.y = y; s.rotation = Math.atan2(f.dy, f.dx);
                        s._f = f; s._k = 0; s._life = 50 + Math.randomInt(70); s._v = f.sp * (0.7 + Math.random() * 0.6);
                        s._ph = Math.random() * 6.28; s._a = 0.35 + Math.random() * 0.45;
                        const sc = 0.4 + Math.random() * 0.8; s.scale.set(sc, 0.7 + Math.random() * 0.5);
                        s.opacity = 0; f.n++; L.addChild(s); break;
                    }
                }
            }
            for (const fo of this._foams) {
                if (--fo.cd > 0) continue;
                fo.cd = Math.max(1, 6 - Math.round(fo.p * 1.5)) + Math.randomInt(3);
                let pulse = 1;
                if (this._surge > 0) {
                    const sn = Math.sin(this._t * Math.PI * 2 / this._surge + fo.ph);
                    pulse = sn > 0 ? 0.25 + 1.5 * sn * sn : 0.12;
                    if (Math.random() > Math.min(1, pulse)) continue;
                }
                if (this._spray > 0 && pulse > 0.85 && Math.random() < 0.55 * this._spray * fo.p / 2) {
                    const nd = 2 + Math.randomInt(Math.round(3 * fo.p));
                    for (let k = 0; k < nd; k++) {
                        const d = new Sprite(this._dropBmp);
                        d.anchor.set(0.5, 0.5); d.blendMode = 1;
                        d.x = fo.x + (Math.random() - 0.5) * 22; d.y = fo.y + (Math.random() - 0.5) * 8;
                        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, v = 1.2 + Math.random() * 1.6 * (0.6 + 0.2 * fo.p);
                        d._vx = Math.cos(a) * v; d._vy = Math.sin(a) * v; d._drop = true; d._k = 0;
                        d._life = 34 + Math.randomInt(26); d._tw = Math.random() * 6.28;
                        const sc = 0.35 + Math.random() * 0.55; d.scale.set(sc, sc); d._sc = sc;
                        L.addChild(d);
                    }
                }
                const n = 1 + Math.randomInt(Math.max(1, Math.round(fo.p * Math.max(1, pulse))));
                for (let k = 0; k < n; k++) {
                    const s = new Sprite(this._foamBmp);
                    s.anchor.set(0.5, 0.5);
                    s.x = fo.x + (Math.random() - 0.5) * 18; s.y = fo.y + (Math.random() - 0.5) * 14;
                    const a = Math.random() * Math.PI * 2, v = (0.3 + Math.random() * 0.9 * fo.p * 0.6) * (this._surge > 0 ? 0.6 + 0.5 * pulse : 1);
                    s._vx = Math.cos(a) * v; s._vy = Math.sin(a) * v * 0.6 - 0.15;
                    s._foam = true; s._k = 0; s._life = 18 + Math.randomInt(22);
                    s._sc = (0.28 + Math.random() * 0.45) * (0.7 + fo.p * 0.15); s.scale.set(s._sc * 0.4, s._sc * 0.4);
                    s.opacity = 60; L.addChild(s);
                }
            }
            for (const s of L.children.slice()) {
                s._k++;
                const t = s._k / s._life;
                if (s._drop) {
                    s._vy += 0.09; s._vx *= 0.985; s.x += s._vx; s.y += s._vy;
                    const tw = 0.6 + 0.4 * Math.sin(s._k * 0.7 + s._tw);
                    s.opacity = 255 * tw * Math.min(1, (1 - t) * 2.5);
                    const ss = s._sc * (1 - t * 0.5); s.scale.set(ss, ss);
                    if (t >= 1) L.removeChild(s);
                    continue;
                }
                if (s._foam) {
                    s.x += s._vx; s.y += s._vy; s._vx *= 0.94; s._vy *= 0.94;
                    const g = 0.4 + 0.9 * Math.min(1, t * 2); s.scale.set(s._sc * g, s._sc * g * 0.8);
                    s.opacity = 175 * (1 - t) * Math.min(1, t * 6 + 0.3);
                    if (t >= 1) L.removeChild(s);
                    continue;
                }
                const f = s._f;
                s.x += f.dx * s._v; s.y += f.dy * s._v + Math.sin(s._k / 9 + s._ph) * 0.12;
                const fade = Math.min(1, t * 5, (1 - t) * 4);
                s.opacity = 255 * s._a * Math.max(0, fade);
                const out = s.x < f.x1 - 24 || s.x > f.x2 + 24 || s.y < f.y1 - 24 || s.y > f.y2 + 24;
                if (t >= 1 || out || (this._grid && !this.isWater(s.x, s.y))) { f.n--; L.removeChild(s); }
            }
        }

        // ---------------- v2.3 ปลา + วงน้ำ ----------------
        setupLife() {
            const meta = ($dataMap && $dataMap.meta) || {};
            const nums = seg => seg.split(",").map(Number);
            this._fishCfg = []; this._rings = [];
            if (meta["Water Fish"]) for (const seg of String(meta["Water Fish"]).split("|")) {
                const v = nums(seg);
                if (v.length >= 5 && v.slice(0, 5).every(n => !isNaN(n))) this._fishCfg.push({ x1: v[0] * 48, y1: v[1] * 48, x2: v[2] * 48, y2: v[3] * 48, n: v[4], type: v[5] || 0 });
            }
            if (meta["Water Rings"]) for (const seg of String(meta["Water Rings"]).split("|")) {
                const v = nums(seg);
                if (v.length >= 4 && v.slice(0, 4).every(n => !isNaN(n))) this._rings.push({ x1: v[0] * 48, y1: v[1] * 48, x2: v[2] * 48, y2: v[3] * 48, iv: v[4] > 0 ? v[4] : 90, cd: 30 + Math.randomInt(60) });
            }
            if (this._fishCfg.length) { this._fishLayer = new Sprite(); this.addChild(this._fishLayer); this._fishSpawned = false; }
            if (this._rings.length || this._fishCfg.some(f => f.type === 1)) {
                this._ringLayer = new Sprite(); this.addChild(this._ringLayer);
                this._lifeRing = this.makeRing();
            }
        }
        makeFish(type, seed) {
            const b = new Bitmap(56, 24), c = b.context;
            c.save(); c.filter = "blur(0.7px)";
            const body = (col) => {
                c.fillStyle = col; c.beginPath();
                c.moveTo(50, 12); c.bezierCurveTo(46, 4.5, 30, 3.5, 18, 8); c.lineTo(9, 11);
                c.lineTo(2, 5.5); c.quadraticCurveTo(5, 12, 2, 18.5); c.lineTo(9, 13);
                c.lineTo(18, 16); c.bezierCurveTo(30, 20.5, 46, 19.5, 50, 12); c.fill();
                c.beginPath(); c.ellipse(32, 5.5, 5, 2, -0.3, 0, Math.PI * 2); c.ellipse(32, 18.5, 5, 2, 0.3, 0, Math.PI * 2); c.fill();
            };
            if (type === 1) {
                const pal = [["#f4f1ea", "#e8622c"], ["#f08a2a", "#f7f3ea"], ["#f6f3ec", "#d63a2a"], ["#f2b33d", "#fff6dc"], ["#f6f3ec", "#222"]][seed % 5];
                body(pal[0]);
                c.globalCompositeOperation = "source-atop"; c.fillStyle = pal[1];
                for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(14 + ((seed * 7 + k * 11) % 30), 8 + ((seed * 3 + k * 5) % 9), 4 + (k % 3) * 2, 3, 0.4 * k, 0, Math.PI * 2); c.fill(); }
                c.globalCompositeOperation = "source-over";
            } else body("rgba(12,28,34,0.9)");
            c.restore();
            b.baseTexture.update(); return b;
        }
        spawnFish(cfg, i) {
            for (let k = 0; k < 60; k++) {
                const x = cfg.x1 + Math.random() * (cfg.x2 - cfg.x1), y = cfg.y1 + Math.random() * (cfg.y2 - cfg.y1);
                if (!this.isWater(x, y)) continue;
                const s = new Sprite(this.makeFish(cfg.type, i + Math.randomInt(5)));
                s.anchor.set(0.6, 0.5); s.x = x; s.y = y; s._cfg = cfg;
                const sc = cfg.type === 1 ? 0.55 + Math.random() * 0.4 : 0.6 + Math.random() * 0.5;
                s._sc = sc; s.scale.set(sc, sc);
                s._h = Math.random() * Math.PI * 2; s._turn = 0; s._v = 0.3; s._tv = 0.3 + Math.random() * 0.3; s._k = Math.random() * 100;
                s.opacity = cfg.type === 1 ? 185 : 105;
                if (cfg.type === 1) s.setBlendColor([40, 90, 120, 70]);
                this._fishLayer.addChild(s); return;
            }
        }
        spawnRing(x, y, big) {
            const r = new Sprite(this._lifeRing); r.anchor.set(0.5, 0.5); r.x = x; r.y = y;
            r._k = 0; r._life = 70 + Math.randomInt(30); r._max = (big ? 0.7 : 0.35) + Math.random() * 0.35; r.scale.set(0.05, 0.05); r.opacity = 0;
            this._ringLayer.addChild(r);
            if (Math.random() < 0.6) { const r2 = new Sprite(this._lifeRing); r2.anchor.set(0.5, 0.5); r2.x = x; r2.y = y; r2._k = -14; r2._life = r._life; r2._max = r._max * 0.7; r2.scale.set(0.05, 0.05); r2.opacity = 0; this._ringLayer.addChild(r2); }
        }
        updateLife() {
            if (this._grid === undefined) this.buildGrid();
            if (!this._grid) return;
            if (this._fishLayer && !this._fishSpawned) {
                this._fishSpawned = true;
                this._fishCfg.forEach(cfg => { for (let i = 0; i < cfg.n; i++) this.spawnFish(cfg, i); });
            }
            if (this._fishLayer) for (const s of this._fishLayer.children) {
                const cfg = s._cfg; s._k++;
                if (Math.random() < 0.004) s._tv = Math.random() < 0.12 ? 1.3 : 0.12 + Math.random() * 0.5;
                s._v += (s._tv - s._v) * 0.02;
                s._turn += (Math.random() - 0.5) * 0.012; s._turn *= 0.97; s._h += s._turn;
                const look = 16 + s._v * 14;
                const ax = s.x + Math.cos(s._h) * look, ay = s.y + Math.sin(s._h) * look;
                const inside = ax > cfg.x1 && ax < cfg.x2 && ay > cfg.y1 && ay < cfg.y2;
                const wet = this.isWater(ax, ay) || this.isWater(s.x + Math.cos(s._h) * look * 2, s.y + Math.sin(s._h) * look * 2) || this.isWater(s.x + Math.cos(s._h) * look * 3, s.y + Math.sin(s._h) * look * 3);
                if (!inside || !wet) { s._h += (s._turn >= 0 ? 0.09 : -0.09); s._v *= 0.95; }
                else { s.x += Math.cos(s._h) * s._v; s.y += Math.sin(s._h) * s._v * 0.8; }
                s.rotation = s._h;
                const w = Math.sin(s._k * (0.12 + s._v * 0.25));
                s.scale.set(s._sc * (1 - Math.abs(w) * 0.04), s._sc * (1 + w * 0.07));
                if (cfg.type === 1 && this._ringLayer && Math.random() < 0.0012) this.spawnRing(s.x + Math.cos(s._h) * 12 * s._sc, s.y + Math.sin(s._h) * 12 * s._sc, false);
            }
            if (this._ringLayer) {
                for (const r of this._rings) {
                    if (--r.cd > 0) continue;
                    r.cd = Math.round(r.iv * (0.5 + Math.random()));
                    for (let k = 0; k < 8; k++) {
                        const x = r.x1 + Math.random() * (r.x2 - r.x1), y = r.y1 + Math.random() * (r.y2 - r.y1);
                        if (this.isWater(x, y)) { this.spawnRing(x, y, Math.random() < 0.3); break; }
                    }
                }
                for (const s of this._ringLayer.children.slice()) {
                    s._k++;
                    if (s._k < 0) continue;
                    const t = s._k / s._life, e = 1 - Math.pow(1 - t, 2);
                    s.scale.set(s._max * (0.1 + e), s._max * (0.1 + e));
                    s.opacity = 200 * Math.min(1, t * 8) * (1 - t);
                    if (t >= 1) this._ringLayer.removeChild(s);
                }
            }
        }
        makeRing() {
            const b = new Bitmap(64, 32), c = b.context;
            c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 1.5;
            c.beginPath(); c.ellipse(32, 16, 28, 13, 0, 0, Math.PI * 2); c.stroke();
            b.baseTexture.update();
            return b;
        }
        updateBubbles() {
            if (!this._pools.length) return;
            if (this._grid === undefined) this.buildGrid();
            for (const p of this._pools) {
                if (--p.cd > 0 || p.n >= 5) continue;
                p.cd = 18 + Math.randomInt(40);
                for (let k = 0; k < 6; k++) {
                    const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * p.r;
                    const x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d * 0.75;
                    if (this._grid && !this.isWater(x, y)) continue;
                    const s = new Sprite(this._bubBmp);
                    s.anchor.set(0.5, 0.5); s.x = x; s.y = y; s._pool = p; p.n++;
                    s._max = 0.35 + Math.random() * 0.75; s._life = 50 + Math.randomInt(70); s._age = 0;
                    s.scale.set(0.05, 0.05);
                    this._bubLayer.addChild(s);
                    break;
                }
            }
            for (const s of this._bubLayer.children.slice()) {
                s._age++;
                if (s._ring) {
                    const t = s._age / 28; s.scale.set(s._max * (0.4 + t * 1.4), s._max * (0.4 + t * 1.4)); s.opacity = 220 * (1 - t);
                    if (t >= 1) this._bubLayer.removeChild(s);
                    continue;
                }
                const t = s._age / s._life;
                if (t < 1) {
                    const e = 1 - Math.pow(1 - t, 3);
                    const w = 1 + Math.sin(s._age / 4) * 0.04;
                    s.scale.set(s._max * e * w, s._max * e / w);
                    s.y -= 0.03;
                } else {
                    const k = (s._age - s._life) / 6;
                    s.scale.set(s._max * (1 + k * 0.4), s._max * (1 + k * 0.4)); s.opacity = 255 * (1 - k);
                    if (k >= 1) {
                        s._pool.n--;
                        const r = new Sprite(this._ringBmp); r.anchor.set(0.5, 0.5); r.x = s.x; r.y = s.y + 2;
                        r._ring = true; r._age = 0; r._max = s._max * 0.9; this._bubLayer.addChild(r);
                        this._bubLayer.removeChild(s);
                    }
                }
            }
        }
        buildDepth() {
            const b = this._water.bitmap;
            if (!b || !b.isReady() || b.isError() || !b._image) return null;
            const C = 4, gw = Math.ceil(b.width / C), gh = Math.ceil(b.height / C);
            const cv = document.createElement("canvas"); cv.width = gw; cv.height = gh;
            const ctx = cv.getContext("2d");
            ctx.drawImage(b._image, 0, 0, gw, gh);
            const img = ctx.getImageData(0, 0, gw, gh), d = img.data;
            const INF = 1e6, D = new Float32Array(gw * gh);
            for (let i = 0; i < D.length; i++) D[i] = d[i * 4 + 3] > 96 ? INF : 0;
            const at = (x, y) => (x < 0 || y < 0 || x >= gw || y >= gh ? INF : D[y * gw + x]);
            for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
                const i = y * gw + x; if (!D[i]) continue;
                D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414);
            }
            for (let y = gh - 1; y >= 0; y--) for (let x = gw - 1; x >= 0; x--) {
                const i = y * gw + x; if (!D[i]) continue;
                D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414);
            }
            const FULL = 22; // cells (= 88 px) ถึงความลึกเต็ม
            const up = new Uint16Array(gw * gh); // v3.0 ระยะถึงฝั่งด้านบน (ช่อง) ใช้ทำเงาสะท้อน/เงาฝั่ง
            for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
                const i = y * gw + x;
                up[i] = D[i] > 0 ? Math.min(255, (y > 0 ? up[i - gw] : 0) + 1) : 0;
            }
            for (let i = 0; i < D.length; i++) {
                const v = Math.min(1, (D[i] >= INF ? FULL : D[i]) / FULL);
                const s = Math.round(Math.sqrt(v) * 255);
                d[i * 4] = s; d[i * 4 + 1] = up[i]; d[i * 4 + 2] = 0; d[i * 4 + 3] = 255;
            }
            ctx.putImageData(img, 0, 0);
            this._depthSize = [gw * C, gh * C];
            return PIXI.Texture.from(cv);
        }
        tryRA3() {
            if (this._filter) return;
            if (this._ra3.refl > 0 && !this._groundBmp) {
                const meta = ($dataMap && $dataMap.meta) || {};
                const lg = /File:\s*(\S+)/i.exec(String(meta["LR Ground"] || ""));
                const pn = $dataMap && $dataMap.parallaxName;
                this._groundBmp = pn ? ImageManager.loadParallax(pn) : load(lg ? lg[1] : this._base + "_Ground");
            }
            if (this._groundBmp && !this._groundBmp.isReady() && !this._groundBmp.isError()) return;
            const depth = this.buildDepth();
            if (!depth) return;
            try {
                const r = this._ra3;
                const gb = this._groundBmp;
                const refl = gb && gb.isReady() && !gb.isError() && gb.width > 1 ? r.refl : 0;
                this._filter = new PIXI.Filter(null, RA3_FRAG, {
                    uDepth: depth, uTime: 0, uOrigin: [0, 0], uScale: [1, 1], uDepthInv: [1 / this._depthSize[0], 1 / this._depthSize[1]],
                    uRefract: r.refr, uSpec: r.spec, uFoam: r.foam, uRain: 0, uSky: r.sky,
                    uGround: refl > 0 ? new PIXI.Texture(gb.baseTexture) : PIXI.Texture.WHITE,
                    uGroundInv: refl > 0 ? [1 / gb.width, 1 / gb.height] : [1, 1], uRefl: refl, uShade: r.shade
                });
                this._filter.padding = Math.ceil(r.refr * 3);
                this.filters = [this._filter];
                this.filterArea = new PIXI.Rectangle(0, 0, Graphics.width, Graphics.height);
                this._ra3On = true;
            } catch (e) { this._ra3 = null; console.warn("LR_WaterFx RA3:", e); }
        }
        rainLevel() {
            const s = $gameScreen;
            if (!s) return 0;
            if (s._lrWaterRain !== undefined && s._lrWaterRain !== null) return Math.max(0, Math.min(1, Number(s._lrWaterRain) || 0));
            let lv = 0;
            const ty = s.weatherType && s.weatherType();
            if (ty === "rain" || ty === "storm") lv = Math.max(lv, (s.weatherPower() || 5) / 9 * (ty === "storm" ? 1.2 : 1));
            if (s.getWeatherLayerData) {
                for (const lower of [false, true]) for (let i = 1; i <= 10; i++) {
                    try {
                        const w = s.getWeatherLayerData(i, lower);
                        if (w && /rain|storm|thunder/i.test(String(w.type || "")) && w.power > 0) lv = Math.max(lv, Math.min(1, w.power / 9 + 0.15));
                    } catch (e) { i = 11; }
                }
            }
            return Math.min(1, lv);
        }
        tryFilter() {
            if (this._ra3) return this.tryRA3();
            if (this._filter || !this._noiseBmp.isReady() || this._noiseBmp.isError()) return;
            const tex = new PIXI.Texture(this._noiseBmp.baseTexture);
            tex.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT;
            this._disp = new PIXI.Sprite(tex);
            this._disp.scale.set(3, 3);
            this._disp.renderable = false;
            this.addChild(this._disp);
            this._filter = new PIXI.filters.DisplacementFilter(this._disp, this._str);
            this._filter.padding = this._str * 2;
            this.filters = [this._filter];
            if (this._swell > 0) {
                this._disp2 = new PIXI.Sprite(tex);
                this._disp2.scale.set(9, 7);
                this._disp2.renderable = false;
                this.addChild(this._disp2);
                this._filter2 = new PIXI.filters.DisplacementFilter(this._disp2, this._swell);
                this._filter2.padding = this._swell * 2;
                this.filters = [this._filter, this._filter2];
            }
            this.filterArea = new PIXI.Rectangle(0, 0, Graphics.width, Graphics.height);
        }
        tryShore() {
            if (!this._shore || this._shoreFilter) return;
            const b = this._shore.bitmap;
            if (!b || !b.isReady() || b.isError()) return;
            try {
                this._shoreFilter = new PIXI.Filter(null, SHORE_FRAG, {
                    uTime: 0, uOrigin: [0, 0], uScale: [1, 1], uSpeed: this._shoreCfg.speed, uBands: this._shoreCfg.bands, uOpacity: this._shoreCfg.op
                });
                this._shore.filters = [this._shoreFilter];
            } catch (e) { this._shore.visible = false; this._shoreFilter = true; }
        }
        buildGrid() {
            const b = this._water.bitmap;
            if (this._grid !== undefined || !b || !b.isReady() || b.isError() || !b._image) return;
            try {
                const gw = Math.ceil(b.width / CELL), gh = Math.ceil(b.height / CELL);
                const c = document.createElement("canvas"); c.width = gw; c.height = gh;
                const ctx = c.getContext("2d");
                ctx.drawImage(b._image, 0, 0, gw, gh);
                const d = ctx.getImageData(0, 0, gw, gh).data;
                const g = new Uint8Array(gw * gh), lum = new Uint8Array(gw * gh);
                for (let i = 0; i < g.length; i++) {
                    g[i] = d[i * 4 + 3] > 96 ? 1 : 0;
                    lum[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.55 + d[i * 4 + 2] * 0.15) | 0;
                }
                this._grid = g; this._lum = lum; this._gw = gw; this._gh = gh;
            } catch (e) { this._grid = null; }
        }
        isMud(x, y) {
            if (!this._lum) return false;
            const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
            if (gx < 0 || gy < 0 || gx >= this._gw || gy >= this._gh) return false;
            if (this._mudDark === undefined) {
                const v = Number(($dataMap && $dataMap.meta && $dataMap.meta["Mud Reflect Dark"]) || 0);
                this._mudDark = isNaN(v) ? 0 : v;
            }
            let sum = 0, n = 0;
            for (let dy = 0; dy <= 6; dy += 2) for (let dx = -2; dx <= 2; dx += 2) {
                const i = (gy + dy) * this._gw + gx + dx;
                if (i >= 0 && i < this._lum.length && this._grid[i]) { sum += this._lum[i]; n++; }
            }
            return n > 0 && sum / n < this._mudDark;
        }
        isWater(x, y) {
            const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
            if (gx < 0 || gy < 0 || gx >= this._gw || gy >= this._gh) return false;
            return this._grid[gy * this._gw + gx] === 1;
        }
        updateReflections(chars, ox, oy) {
            if (!this._grid) { this._refl.visible = false; return; }
            this._refl.visible = true;
            const alive = new Set(chars);
            for (const [sp, r] of this._reflMap) {
                if (!alive.has(sp)) { this._refl.removeChild(r); this._reflMap.delete(sp); }
            }
            for (const sp of chars) {
                let r = this._reflMap.get(sp);
                if (!r) {
                    r = new Sprite(); r.anchor.set(0.5, 1); r.scale.y = -0.92;
                    r.setBlendColor([20, 60, 100, 40]);
                    this._reflMap.set(sp, r); this._refl.addChild(r);
                }
                this.placeReflection(sp, r, ox, oy);
            }
        }
        placeReflection(sp, r, ox, oy) {
            const t = this.calcReflection(sp, r, ox, oy);
            r._cur = (r._cur || 0) + (t - (r._cur || 0)) * (t > (r._cur || 0) ? 0.12 : 0.2);
            if (r._cur < 3) { r._cur = Math.max(0, r._cur); r.visible = false; return; }
            r.opacity = r._cur;
            r.visible = !!r._placed;
        }
        calcReflection(sp, r, ox, oy) {
            const ch = sp._character;
            if (!ch || !sp.visible || !sp.bitmap || !sp.bitmap.isReady() || sp.opacity <= 0) return 0;
            if (ch._tileId > 0 || !ch._characterName) return 0;
            if (ch.event && ch.event() && /<No Reflect>/i.test(ch.event().note || "")) return 0;
            const fx = sp.x + ox, fy = sp.y + oy;   // ตำแหน่งเท้าในพิกัดแผนที่
            if (this.isWater(fx, fy - 4)) return 0;    // ยืนอยู่บนน้ำ/สะพาน ไม่ต้องสะท้อน
            let wy = -1;
            for (let d = 0; d <= RANGE; d += CELL) {
                if (this.isWater(fx, fy + d)) { wy = fy + d; break; }
            }
            if (wy < 0) return 0;
            const gap = wy - fy;
            const f = sp._frame;
            const ry = wy + gap * 0.15 + 2;
            // v1.6 แอ่งเล็ก/แคบ ไม่สะท้อน (กันเงาแวบ ๆ) — ต้องกว้างพอทั้งซ้าย-ขวา
            const half = f.width * 0.35;
            if (!this.isWater(fx - half, ry + 6) || !this.isWater(fx + half, ry + 6)) return 0;
            // ตัดเงาไม่ให้ล้นออกนอกน้ำ (เช็ก 3 แนว: ซ้าย กลาง ขวา)
            let end = ry + f.height;
            for (const dx of [-f.width * 0.3, 0, f.width * 0.3]) {
                let y = ry;
                while (y < end && (this.isWater(fx + dx, y) || this.isWater(fx + dx, y + 8) || this.isWater(fx + dx, y + 16))) y += CELL;
                end = Math.min(end, y);
            }
            const hc = Math.floor((end - ry) / 0.92);
            if (this._minH === undefined) {
                const v = Number(($dataMap && $dataMap.meta && $dataMap.meta["Water Reflect Min"]) || 0);
                this._minH = v > 0 ? v : Math.round(f.height * 0.6);
            }
            if (hc < Math.max(8, this._minH)) return 0;
            const h = Math.min(f.height, hc);
            if (r.bitmap !== sp.bitmap) r.bitmap = sp.bitmap;
            r.setFrame(f.x, f.y + f.height - h, f.width, h);
            r.x = fx;
            r.y = ry;
            r._placed = true;
            let op = ROP * (1 - 0.25 * gap / RANGE) * (sp.opacity / 255);
            const mud = this.isMud(fx, wy + 4);
            if (mud !== r._mud) {
                r._mud = mud;
                if (mud) {
                    r.setBlendColor([55, 38, 24, 150]);
                    r.setColorTone([-40, -45, -50, 120]);
                    if (PIXI.filters && PIXI.filters.BlurFilter) { const bf = new PIXI.filters.BlurFilter(2.2, 2); r.filters = [bf]; }
                } else {
                    r.setBlendColor([20, 60, 100, 40]);
                    r.setColorTone([0, 0, 0, 0]);
                    r.filters = null;
                }
            }
            if (mud) op *= 0.38;
            return op;
        }
        update() {
            super.update();
            this.tryFilter();
            if (REFLECT && this._grid === undefined) this.buildGrid();
            const t = ++this._t;
            if (this._ra3On && this._filter && this._filter.uniforms) {
                const u = this._filter.uniforms;
                if (t % 30 === 1 || this._rainT === undefined) this._rainT = this.rainLevel();
                this._rainV = (this._rainV || 0) + (this._rainT - (this._rainV || 0)) * 0.02;
                u.uTime = (t / 60) * (SPD / 0.35);
                u.uOrigin = [-this.x, -this.y];
                u.uRain = this._rainV < 0.01 ? 0 : this._rainV;
            }
            if (this._shore) {
                this.tryShore();
                const f = this._shoreFilter;
                if (f && f.uniforms) { f.uniforms.uTime = t / 60; f.uniforms.uOrigin = [-this.x, -this.y]; }
            }
            if (this._disp2) {
                this._disp2.x = -((t * SPD * 0.35) % 1536);
                this._disp2.y = ((t * SPD * 0.22) % 1536);
            }
            if (this._pools && this._pools.length) this.updateBubbles();
            if (this._flowLayer) this.updateFlow();
            if (this._fishLayer || this._ringLayer) this.updateLife();
            if (this._disp) {
                // เคลื่อน noise ตามพิกัดโลก ให้คลื่นไม่วิ่งตามกล้อง
                this._disp.x = ((t * SPD) % 768);
                this._disp.y = ((t * SPD * 0.6) % 768);
            }
            if (this._caus2 && this._caus2.bitmap && this._caus2.bitmap.isError()) { this.removeChild(this._caus2); this._caus2 = null; }   // v3.0.3 ไม่มีภาพ _Caustic2 → ไม่สลับประกาย (เดิมแสงหรี่เหลือ 20% เป็นจังหวะ)
            if (this._caus2) {
                const a = 0.5 + 0.5 * Math.sin(t / 19);
                this._caus.opacity = COP * (0.2 + 0.8 * a);
                this._caus2.opacity = COP * (0.2 + 0.8 * (1 - a));
                this._caus2.x = Math.sin(t / 70) * 2;
                this._caus.y = Math.sin(t / 85) * 1.5;
            } else {
                this._caus.opacity = COP * (0.75 + 0.25 * Math.sin(t / 45));
            }
        }
    }

    const _createLower = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _createLower.call(this);
        const meta = $dataMap && $dataMap.meta;
        if (!meta || !meta["Water FX"]) return;
        const base = String(meta["Water FX"]).trim().replace(/_WaterMask$/i, "");
        this._lrWater = new Sprite_LRWater(base);
        this._tilemap.addChild(this._lrWater);
    };
    // v3.0.2 world transform ของเฟรมนี้ (คำนวณจาก local ของทุกชั้นแม่ ไม่รอ render)
    const _lrM = new PIXI.Matrix();
    const lrWorldOf = obj => {
        const chain = [];
        for (let o = obj; o; o = o.parent) chain.push(o);
        _lrM.identity();
        for (let i = chain.length - 1; i >= 0; i--) {
            const t = chain[i].transform;
            if (!t) continue;
            t.updateLocalTransform();
            _lrM.append(t.localTransform);
        }
        return _lrM;
    };
    const _update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _update.call(this);
        const w = this._lrWater;
        if (w) {
            const ox = Math.ceil(this._tilemap.origin.x), oy = Math.ceil(this._tilemap.origin.y);
            w.x = -ox;
            w.y = -oy;
            // v3.0.1 ให้ shader ใช้ตำแหน่งเฟรมนี้ (เดิมตั้งใน update ของภาพน้ำ ซึ่งทำงานก่อนบรรทัดบน → ช้า 1 เฟรม)
            // v3.0.2 สเกล/ตำแหน่งจริงของชั้นน้ำบนจอ (ซูม + จอสั่น) → แปลงพิกเซลจอเป็นพิกัดแมพ
            const wm = lrWorldOf(w);
            const sx = Math.abs(wm.a) > 1e-6 ? wm.a : 1, sy = Math.abs(wm.d) > 1e-6 ? wm.d : 1;
            const org = [-wm.tx, -wm.ty], scl = [sx, sy];
            if (w._ra3On && w._filter && w._filter.uniforms) { w._filter.uniforms.uOrigin = org; w._filter.uniforms.uScale = scl; }
            if (w._shoreFilter && w._shoreFilter.uniforms && w._shoreFilter.uniforms.uScale) { w._shoreFilter.uniforms.uOrigin = org; w._shoreFilter.uniforms.uScale = scl; }
            const off = $dataMap && $dataMap.meta && /^\s*off\s*$/i.test(String($dataMap.meta["Water Reflect"] || ""));
            if (REFLECT && !off) w.updateReflections(this._characterSprites || [], ox, oy);
            else w._refl.visible = false;
        }
    };

    // ---------------- v2.3 ของลอยน้ำ (บัว/เรือ) ----------------
    class Sprite_LRFloat extends Sprite {
        constructor(base, amp) {
            super(); this.z = -0.45; this._amp = amp; this._t = 0; this._data = null; this._built = false; this._boatDy = 0;
            this._bmp = load(base + "_Float");
            const xhr = new XMLHttpRequest();
            xhr.open("GET", "img/parallaxMaps/" + encodeURIComponent(base + "_Float") + ".json");
            xhr.overrideMimeType("application/json");
            xhr.onload = () => { try { if (xhr.status < 400) this._data = JSON.parse(xhr.responseText); } catch (e) { this._data = []; } };
            xhr.onerror = () => { this._data = []; };
            xhr.send();
        }
        build() {
            this._built = true;
            for (const p of this._data) {
                const [ax, ay, w, h, mx, my, kind, ph] = p;
                const s = new Sprite(this._bmp); s.setFrame(ax, ay, w, h);
                s._kind = kind || 0; s._ph = ph || Math.random() * 6.28;
                if (s._kind === 1) { s.anchor.set(0.5, 1); s._bx = mx + w / 2; s._by = my + h; }
                else { s.anchor.set(0.5, 0.5); s._bx = mx + w / 2; s._by = my + h / 2; }
                s._w = 0.016 + Math.random() * 0.01;
                s.x = s._bx; s.y = s._by; this.addChild(s);
            }
        }
        update() {
            super.update();
            if (!this._built && this._data && this._bmp.isReady()) this.build();
            if (!this._built) return;
            const t = ++this._t, A = this._amp;
            for (const s of this.children) {
                if (s._kind === 1) {
                    const dy = Math.sin(t * 0.026 + s._ph) * 1.5 * A;
                    s.x = s._bx; s.y = s._by + dy; s.rotation = Math.sin(t * 0.017 + s._ph * 1.7) * 0.007;
                    this._boatDy = dy;
                } else {
                    s.x = s._bx + Math.sin(t * s._w * 0.7 + s._ph * 1.3) * 0.6 * A;
                    s.y = s._by + Math.sin(t * s._w + s._ph) * 0.8 * A;
                    s.rotation = Math.sin(t * s._w * 0.8 + s._ph * 2.1) * 0.012;
                }
            }
        }
    }
    const _cl23 = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _cl23.call(this);
        const meta = $dataMap && $dataMap.meta;
        if (meta && meta["Water Float"]) {
            const amp = Number(meta["Water Float Amp"]) || 1.2;
            this._lrFloat = new Sprite_LRFloat(String(meta["Water Float"]).trim(), amp);
            this._tilemap.addChild(this._lrFloat);
        }
    };
    const _up23 = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _up23.call(this);
        const f = this._lrFloat;
        if (f) {
            f.x = -Math.ceil(this._tilemap.origin.x); f.y = -Math.ceil(this._tilemap.origin.y);
            if (f._boatDy && this._characterSprites) for (const sp of this._characterSprites) {
                const ch = sp._character;
                if (ch && ch.event && ch._eventId && /<Float Ride>/i.test((ch.event().note) || "")) sp.y += f._boatDy;
            }
        }
    };
    // ---------------- v2.2 เงานกบินผ่าน ----------------
    const birdBmp = (() => {
        let cache = null;
        return () => {
            if (cache) return cache;
            const mk = up => {
                const b = new Bitmap(40, 20), c = b.context;
                c.fillStyle = "#000"; c.beginPath();
                const wy = up ? 3 : 15;
                c.moveTo(20, 11); c.quadraticCurveTo(12, wy, 1, up ? 6 : 13); c.quadraticCurveTo(11, up ? 8 : 12, 19, 13);
                c.lineTo(21, 13); c.quadraticCurveTo(29, up ? 8 : 12, 39, up ? 6 : 13); c.quadraticCurveTo(28, wy, 20, 11); c.fill();
                c.beginPath(); c.ellipse(20, 12, 2.2, 4.5, 0, 0, Math.PI * 2); c.fill();
                b.baseTexture.update(); return b;
            };
            cache = [mk(true), mk(false)]; return cache;
        };
    })();
    class Sprite_LRBirds extends Sprite {
        constructor(interval, maxN, op) {
            super(); this.z = 0.95; this._iv = interval; this._max = maxN; this._op = op; this._cd = 90 + Math.randomInt(120); this._birds = [];
        }
        spawn() {
            const n = 1 + Math.randomInt(this._max), bm = birdBmp();
            const a = (Math.random() < 0.5 ? 0 : Math.PI) + (Math.random() - 0.5) * 0.9;
            const vx = Math.cos(a), vy = Math.sin(a);
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            const cx = ($gameMap.displayX() + $gameMap.screenTileX() / 2) * tw, cy = ($gameMap.displayY() + $gameMap.screenTileY() / 2) * th;
            const R = Math.max(Graphics.width, Graphics.height) * 0.75;
            const sx = cx - vx * R + (Math.random() - 0.5) * Graphics.width * 0.6, sy = cy - vy * R + (Math.random() - 0.5) * Graphics.height * 0.6;
            const sp = 1.6 + Math.random() * 1.1, sc = 0.7 + Math.random() * 0.5;
            for (let i = 0; i < n; i++) {
                const s = new Sprite(bm[0]); s.anchor.set(0.5, 0.5);
                const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
                s._mx = sx - vx * row * 34 + (-vy) * side * row * 26 + (Math.random() - 0.5) * 8;
                s._my = sy - vy * row * 34 + vx * side * row * 26 + (Math.random() - 0.5) * 8;
                s._vx = vx * sp; s._vy = vy * sp; s._ph = Math.random() * 6.28; s._fl = 0.18 + Math.random() * 0.06; s._life = Math.ceil(R * 2.4 / sp);
                s._k = 0; s._sc = sc * (0.85 + Math.random() * 0.3); s._glide = 0;
                s.rotation = Math.atan2(vy, vx) + Math.PI / 2; s.opacity = 0;
                this._birds.push(s); this.addChild(s);
            }
        }
        update() {
            super.update();
            if (--this._cd <= 0) { this.spawn(); this._cd = Math.round(this._iv * (0.6 + Math.random() * 0.8)); }
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight(), bm = birdBmp();
            for (let i = this._birds.length - 1; i >= 0; i--) {
                const s = this._birds[i]; s._k++;
                s._mx += s._vx + Math.sin(s._k * 0.03 + s._ph) * 0.25; s._my += s._vy + Math.cos(s._k * 0.025 + s._ph) * 0.2;
                if (s._glide > 0) s._glide--; else if (Math.random() < 0.006) s._glide = 40 + Math.randomInt(60);
                const f = s._glide > 0 ? 0.55 : Math.sin(s._k * s._fl + s._ph);
                s.bitmap = f > 0 ? bm[0] : bm[1];
                s.scale.set(s._sc * (0.75 + 0.25 * Math.abs(f)), s._sc);
                s.x = s._mx - $gameMap.displayX() * tw; s.y = s._my - $gameMap.displayY() * th;
                const t = s._k / s._life;
                s.opacity = this._op * Math.min(1, t * 8, (1 - t) * 8);
                if (t >= 1) { this.removeChild(s); this._birds.splice(i, 1); }
            }
        }
    }
    const _ssCL = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _ssCL.call(this);
        const meta = $dataMap && $dataMap.meta;
        if (meta && meta["Bird Shadows"]) {
            const v = String(meta["Bird Shadows"]).split(",").map(Number);
            const op = Number(meta["Bird Shadow Opacity"]) || 70;
            this._lrBirds = new Sprite_LRBirds(v[0] > 0 ? v[0] : 420, v[1] > 0 ? v[1] : 5, op);
            this._tilemap.addChild(this._lrBirds);
        }
    };
})();
