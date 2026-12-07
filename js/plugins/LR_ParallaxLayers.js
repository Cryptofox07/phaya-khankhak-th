//=============================================================================
// LR_ParallaxLayers.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.7.1] Parallax Mapping 5 ชั้น + วัตถุบังตัวละครแบบเรียงตามแนวลึก (atlas หรือภาพเต็มแมพ) + หมอกไม่จำกัด + เงาสะท้อนตัวละคร (ไม่ต้องพึ่ง MZPlus)
 * @author Project6
 * @orderAfter VisuMZ_0_CoreEngine
 * @orderAfter VisuMZ_1_EventsMoveCore
 * @orderAfter VisuMZ_4_VisualParallaxes
 * @orderAfter VisuMZ_4_VisualFogs
 *
 * @help
 * ============================================================================
 *  LR_ParallaxLayers  —  คู่มือภาษาไทย
 * ============================================================================
 *
 * ปลั๊กอินสำหรับ "Parallax Mapping" คือวาดภาพทั้งแผนที่แล้ววางซ้อนเป็นชั้น
 * แทนการปู Tile ใช้แทน MZPlusPrimeParallax ได้โดยไม่ต้องมี MZPlus
 *
 * ----------------------------------------------------------------------------
 *  ชั้นภาพ 5 ชั้น (ลำดับจากล่างขึ้นบน)
 * ----------------------------------------------------------------------------
 *   Reflection  z -3   ภาพใต้สุด เช่น ผิวน้ำ/ท้องฟ้าที่สะท้อน
 *   (เงาสะท้อน) z -2   เงาตัวละครกลับหัว (ถ้าเปิด)
 *   Ground      z -1   ภาพพื้นหลัก เจาะโปร่งใสตรงที่เป็นน้ำ → จะเห็นเงาสะท้อน
 *   --- Tile ชั้นล่าง (z 0) / ตัวละคร (z 1–5) / Tile ชั้นบน (z 4) ---
 *   Parallax    z 5.1  ภาพที่อยู่ "เหนือ" ตัวละคร เช่น หลังคา ยอดไม้
 *   Shadow      z 5.2  เงา (Blend: Multiply)
 *   Light       z 5.6  แสง (Blend: Add)
 *   Fog         z 5.8  หมอก (ค่าเริ่มต้น เปลี่ยนได้)
 *
 * สำคัญ: ชั้น Ground อยู่ "ใต้" Tile ถ้าปู Tile ทึบ (เช่นหญ้า A2) เต็มแผนที่
 * จะมองไม่เห็นภาพ ในแผนที่แบบ Parallax Mapping ให้เว้น Tile ชั้นล่างว่าง
 * แล้วใช้ Region หรือ Tile โปร่งใสใน B–E กำหนดทางเดินแทน
 *
 * ----------------------------------------------------------------------------
 *  โหลดภาพอัตโนมัติตามแผนที่
 * ----------------------------------------------------------------------------
 * วางไฟล์ไว้ที่  img/parallaxMaps/  (เปลี่ยนชื่อโฟลเดอร์ได้ในพารามิเตอร์)
 * ตั้งชื่อไฟล์แบบ  Map<เลขแผนที่ 3 หลัก>_<ชั้น>.png  เช่น
 *
 *   Map001_Ground.png     Map001_Parallax.png    Map001_Shadow.png
 *   Map001_Light.png      Map001_Reflection.png
 *
 * ไฟล์ไหนไม่มีก็ข้ามไป ไม่ error  ภาพควรมีขนาด = กว้างแผนที่×48, สูง×48 px
 * (เช่น แผนที่ 17×13 → 816×624)
 *
 * ----------------------------------------------------------------------------
 *  Notetag ในช่อง Note ของแผนที่ (Map Properties)
 * ----------------------------------------------------------------------------
 * กำหนด/ปรับแต่งชั้นเอง (ชื่อชั้น: Ground, Parallax, Shadow, Light, Reflection)
 *
 *   <LR Ground>
 *   File: MyForest_Ground
 *   Opacity: 255
 *   </LR Ground>
 *
 *   <LR Light>
 *   Opacity: v[10]          ← ความทึบตามตัวแปร #10 (เปลี่ยนสดทุกเฟรม)
 *   Switch: 5               ← แสดงเฉพาะตอน Switch #5 = ON
 *   Hue Shift: 1            ← หมุนเฉดสีต่อเนื่อง
 *   </LR Light>
 *
 * หมอก (ใส่ได้ไม่จำกัด ID ละชั้น):
 *
 *   <LR Fog 1>
 *   File: Clouds            ← ภาพใน img/parallaxMaps/ (หรือ parallaxes/ ดูด้านล่าง)
 *   Opacity: 90
 *   Scroll: 0.6, 0.2        ← ความเร็วเลื่อน x, y (พิกเซล/เฟรม)
 *   Blend: Screen
 *   Z: 5.8
 *   </LR Fog 1>
 *
 * คุณสมบัติที่ใช้ได้ทั้งชั้นและหมอก:
 *   File: ชื่อไฟล์            (ไม่ต้องใส่ .png ใส่ "parallaxes/Clouds" เพื่ออ่าน
 *                              จากโฟลเดอร์ img/parallaxes ได้)
 *   Opacity: 0–255 หรือ v[x]
 *   Blend: Normal | Add | Multiply | Screen
 *   Z: ตัวเลข (ทศนิยมได้)
 *   Switch: เลข Switch         (แสดงเฉพาะเมื่อ ON)
 *   Switch: !เลข               (v1.5.5 แสดงเฉพาะเมื่อ OFF เช่น ภาพกลางวันซ่อนตอนกลางคืน)
 *   Alt File: ชื่อไฟล์ + Alt Switch: เลข   (v1.5.6 เฉพาะชั้น: Switch ON = ใช้ภาพนี้แทน เช่น ภาพกลางคืน)
 *                              ใช้แทนการซ้อนด้วยหมอก (หมอกแบบ Multiply บางเครื่องดำทั้งจอ)
 *   Hue: 0–360   Hue Shift: ความเร็ว
 *   Tone: r, g, b, gray        (-255..255, gray 0..255)
 *   Offset: x, y               (เลื่อนภาพเป็นพิกเซล)
 *   Hidden                     (เริ่มต้นแบบซ่อน)
 * เฉพาะหมอก:
 *   Scroll: x, y
 *   Screen                     (ติดหน้าจอ ไม่เลื่อนตามแผนที่)
 *
 * คำสั่งเดี่ยว:
 *   <LR No Auto>               ปิดการโหลดภาพอัตโนมัติในแผนที่นี้
 *   <LR Reflections: On>       เปิด/ปิดเงาสะท้อน (On / Off)
 *   <LR Reflect Opacity: 110>
 *   <LR Reflect Regions: 3, 4> สะท้อนเฉพาะตัวละครที่ยืนบน Region 3 หรือ 4
 *
 * Notetag ในช่อง Note ของ "อีเวนต์":
 *   <LR No Reflect>            อีเวนต์นี้ไม่มีเงาสะท้อน
 *
 * ----------------------------------------------------------------------------
 *  เงาสะท้อน
 * ----------------------------------------------------------------------------
 * เงาสะท้อนวาดอยู่ใต้ชั้น Ground จึงเห็นเฉพาะตรงที่ภาพ Ground โปร่งใส
 * (เช่น เจาะช่องน้ำไว้) ถ้าแผนที่ไม่มีชั้น Ground เงาจะถูก Tile บังเอง
 *
 * ----------------------------------------------------------------------------
 *  วัตถุบังตัวละคร (Upper แบบเรียงตามแนวลึก)  v1.1
 * ----------------------------------------------------------------------------
 * ถ้ามีไฟล์  data/Map<เลข 3 หลัก>_Upper.json  +  img/parallaxMaps/<ชื่อในไฟล์>.png
 * ปลั๊กอินจะวาดวัตถุ (ต้นไม้ ผ้าใบ ประตูเมือง เสา) ซ้อนตามแนวลึกกับตัวละคร:
 *   ยืนหลังวัตถุ (เหนือฐานวัตถุ) = ถูกบัง   ยืนหน้าวัตถุ = ไม่ถูกบัง
 * ต่างจากชั้น Parallax ที่บังทุกอย่างเสมอ
 * ปิดเฉพาะแมพ: Note แผนที่  <LR Upper: Off>
 *
 * v1.2 ภาพเต็มแมพแผ่นเดียว (แก้รูปเองง่าย):  ใน Map<เลข>_Upper.json ใส่  "full": true
 *   แล้ว "image" เป็นภาพขนาดเท่าแมพ (กว้าง x สูง ช่อง x 48)
 *   - ส่วนที่อยู่ในกรอบ pieces = บังตามแนวลึก (เหมือนเดิม)
 *   - ส่วนที่วาดเพิ่มนอกกรอบ = บังตัวละครเสมอ (แบบชั้น Parallax)
 *   แก้รูป/เพิ่มของได้เลย ไม่ต้องแก้ไฟล์ json
 *
 * v1.3 ซ่อนตัวละครที่อยู่หลังวัตถุ (HideBehind): ตัวละครที่ยืนหลังกำแพง/หอ/หลังคา/ต้นไม้
 *   ถูกบังเกินสัดส่วนที่ตั้ง (ค่าเริ่ม 35%) จะจางหายทั้งตัว ไม่ให้หัวโผล่เหนือวัตถุ
 *   (ใช้กับภาพเต็มแมพ "full": true ; ตัดสินจากภาพ Upper จริงทีละจุด + ลำดับแนวลึกของชิ้น)
 * v1.4 ผู้เล่น/ผู้ติดตามที่ถูกซ่อน แสดงเป็นเงาร่างสีน้ำเงินจางทับวัตถุ (พารามิเตอร์ Ghost)
 *   NPC/อีเวนต์ยังซ่อนตามเดิม
 * v1.4 ภาพ Parallax ของ RPG Maker (ช่อง Parallax ในหน้า Map Properties) ที่ไม่ได้ติ๊ก Loop
 *   จะไม่ปูซ้ำอีกต่อไป
 * v1.4.1 ถ้าช่อง Parallax เป็นภาพชื่อเดียวกับชั้น Ground (ใส่ไว้ดูตอนแก้แมพ) จะไม่วาดในเกม
 *   (แก้ Map008 ห้องพักกลางรังปลวก เห็นเศษภาพโผล่ทางซ้ายของแมพ)
 *
 * v1.5 X-Ray: ผู้เล่น/ผู้ติดตามที่อยู่หลังวัตถุ Upper (ยอดไม้ หลังคา กำแพง) ไม่จางหายแล้ว
 *   แต่ภาพที่บังรอบตัวจะโปร่งเป็นวงกลมนุ่ม ๆ แทน (พารามิเตอร์ XRay) ; NPC ยังซ่อนแบบเดิม
 *   ปิด X-Ray = กลับไปใช้แบบซ่อนตัว + เงาร่าง (v1.3/1.4)
 * v1.5.1 X-Ray เฉพาะ "ใบไม้" (ส่วนที่บังเป็นสีเขียว เช่น ยอดไม้ ต้นตาล) ;
 *   กำแพง/หลังคา/หอ (สีอื่น) ใช้เงาร่างสีฟ้าเหมือนเดิม
 * v1.5.2 Note แมพ: <LR XRay: Off> = ทั้งแมพใช้เงาร่างสีฟ้า ;
 *   <LR Ghost Regions: 24> = ยืนบนช่อง Region 24 → เงาร่างสีฟ้าแทน X-Ray (คั่นหลายเลขด้วย ,)
 * v1.5.3 อ่าน Note ข้างบนจากแมพโดยตรง เซฟเก่าที่โหลดมาก็ทำงานทันที
 * v1.7.1 ghostMask ใช้กับ pieces (บังตามแนวลึก) ได้ด้วย: เงาร่างฟ้าขึ้นเฉพาะตอนตัวละครอยู่ "หลัง" วัตถุ
 *   (ยืนหน้าประตู/กำแพงไม่เป็นสีฟ้า) — เช่น ประตูเมือง/กำแพง Map016
 * v1.7.0 Map<เลข>_Upper.json ใส่  "ghostMask": true  = เงาร่างสีฟ้า "เฉพาะส่วนที่ถูกบัง" (ใช้กับส่วนบังเสมอของภาพเต็มแมพ)
 *   ผู้เล่น/ผู้ติดตามไม่จางหาย: ส่วนที่โผล่เห็นปกติ ส่วนที่อยู่หลังวัตถุเห็นเป็นสีฟ้าหลายระดับความเข้ม (ยังเห็นลายตัวละคร)
 *   เช่น เดินผ่านหลังเศียรนาคตีนบันได (Map076) ; ปรับ "ghostOpacity": 0–255 (ค่าเริ่ม 200)
 *   สีใช้ <LR Ghost Color: r,g,b,a> ของแมพเหมือนเดิม ; NPC ยังซ่อนแบบเดิม
 * v1.6.1 Map<เลข>_Upper.json ใส่  "feetHide": false  = ปิดกฎ "เท้าจม" (ซ่อนตัว/เงาร่างเมื่อเท้าอยู่หลังวัตถุ)
 *   ใช้กับราวระเบียง/รั้วเตี้ย: ราวบังเท้า-ขาตัวละครได้ตามจริง แต่ไม่ซ่อนตัวผู้เล่น (ยังซ่อนตามสัดส่วนที่บังปกติ)
 * v1.6.0 Map<เลข>_Upper.json ใส่  "altImage": "ชื่อภาพ", "altSwitch": เลข  = Switch ON ใช้ภาพ Upper อีกชุด
 *   (คู่กับ Alt File ของชั้น Ground เช่นโรงเตี๊ยมกลางคืน) สลับทันทีเมื่อ Switch เปลี่ยน
 * v1.5.9 NPC/อีเวนต์ซ่อนเฉพาะเมื่อถูกบังเกิน NpcHideBehind (ค่าเริ่ม 70%) และไม่ใช้กฎ "เท้าจม"
 *   → NPC ยืนหลังพุ่มไม้/สันหลังคาต่ำ เห็นหัว-ตัวโผล่ตามจริง (เดิมหายทั้งตัว เช่น Map007 EV065 นางรำ, EV068 ยายขายดอกไม้)
 *   คอมเมนต์ในหน้าอีเวนต์ <LR NoHide> = ไม่ซ่อนเลย
 * v1.5.8 ภาพในช่อง Parallax (Map Properties) ที่ชื่อเดียวกับชั้น Ground จะไม่ถูกโหลดเลย (เดิมโหลดแล้วซ่อน เปลืองหน่วยความจำ)
 * v1.5.7 Note แมพ: <LR Ghost Color: 128,128,128,170> = สีเงาร่าง (ค่าเริ่ม 70,110,200,170 สีฟ้า)
 * v1.5.4 ยืนชิดหลังสันหลังคา/กำแพง (บังแค่เท้า) → ซ่อนตัว + เงาร่างสีฟ้า (พารามิเตอร์ FeetGhost)
 *
 * ----------------------------------------------------------------------------
 *  ข้อจำกัด
 * ----------------------------------------------------------------------------
 * - แผนที่แบบวนลูป (Loop) ชั้นภาพจะไม่วนตาม (หมอกวนได้ปกติ)
 * - ถ้าจะใช้ร่วมกับ VisuMZ_4_VisualParallaxes / VisualFogs ได้ แต่ไม่ควร
 *   ใช้ทั้งสองระบบในแผนที่เดียวกัน
 *
 * @param Folder
 * @text โฟลเดอร์ภาพ
 * @desc โฟลเดอร์ใต้ img/ สำหรับภาพชั้น
 * @default parallaxMaps
 *
 * @param AutoLayers
 * @text โหลดภาพอัตโนมัติ
 * @desc โหลด Map001_Ground.png ฯลฯ ตามเลขแผนที่อัตโนมัติ
 * @type boolean
 * @default true
 *
 * @param WaitForLoad
 * @text รอภาพโหลดเสร็จ
 * @desc รอให้ภาพชั้นโหลดเสร็จก่อนแสดงแผนที่ (กันภาพกระพริบ)
 * @type boolean
 * @default true
 *
 * @param ReflectDefault
 * @text เงาสะท้อน (ค่าเริ่มต้น)
 * @type boolean
 * @on เปิด
 * @off ปิด
 * @default true
 *
 * @param ReflectOpacity
 * @text ความทึบเงาสะท้อน
 * @type number
 * @max 255
 * @default 110
 *
 * @param ReflectOffsetY
 * @text เลื่อนเงาสะท้อน Y
 * @type number
 * @min -999
 * @default 0
 *
 * @param HideBehind
 * @text ซ่อนตัวละครที่อยู่หลังวัตถุ (สัดส่วนที่ถูกบัง)
 * @desc v1.3 ถ้าวัตถุ Upper (ภาพเต็มแมพ) บังตัวละครเกินสัดส่วนนี้ ซ่อนทั้งตัว (ไม่ให้หัวโผล่)  0 = ปิด
 * @default 0.35
 *
 * @param NpcHideBehind
 * @text ซ่อน NPC เมื่อถูกบังเกิน (v1.5.9)
 * @desc NPC/อีเวนต์ซ่อนทั้งตัวเมื่อถูกบังเกินสัดส่วนนี้ (ผู้เล่นใช้ HideBehind) ; คอมเมนต์ <LR NoHide> = ไม่ซ่อน
 * @default 0.7
 *
 * @param HideFade
 * @text ความเร็วจาง (เฟรม)
 * @type number
 * @min 1
 * @default 8
 *
 * @param Ghost
 * @text เงาร่างผู้เล่นเมื่ออยู่หลังวัตถุ
 * @desc v1.4 ผู้เล่น/ผู้ติดตามที่ถูกซ่อนหลังวัตถุ จะเห็นเป็นเงาร่างจางๆ ทับวัตถุ (ไม่หลงตัวเอง)
 * @type boolean
 * @default true
 *
 * @param FeetGhost
 * @text เงาร่างเมื่อเท้าจมหลังหลังคา
 * @desc v1.5.4 ผู้เล่นยืนแนบหลังสันหลังคา/กำแพง (บังแค่เท้า) ก็แสดงเงาร่างสีฟ้า
 * @type boolean
 * @default true
 *
 * @param GhostOpacity
 * @text ความทึบเงาร่าง
 * @type number
 * @min 0
 * @max 255
 * @default 150
 *
 * @param XRay
 * @text X-Ray วัตถุรอบผู้เล่น (v1.5)
 * @desc ผู้เล่นอยู่หลังวัตถุ Upper → วัตถุโปร่งเป็นวงกลมรอบตัว แทนการซ่อนตัว+เงาร่าง
 * @type boolean
 * @default true
 *
 * @param XRayRadius
 * @text รัศมีวง X-Ray (px)
 * @type number
 * @default 62
 *
 * @param XRaySoft
 * @text ขอบนุ่ม (px)
 * @type number
 * @default 26
 *
 * @param XRayAlpha
 * @text ความโปร่งกลางวง (0-1)
 * @desc 1 = ใสหมด, 0.8 = เห็นวัตถุจาง ๆ
 * @default 0.82
 *
 * @command LayerChange
 * @text ชั้นภาพ: เปลี่ยนภาพ/ความทึบ
 * @desc เปลี่ยนไฟล์ ความทึบ หรือแสดง/ซ่อนชั้นภาพในแผนที่ปัจจุบัน
 *
 * @arg Layer
 * @text ชั้น
 * @type select
 * @option Ground
 * @option Parallax
 * @option Shadow
 * @option Light
 * @option Reflection
 * @default Parallax
 *
 * @arg File
 * @text ไฟล์
 * @desc ว่าง = ไม่เปลี่ยน, auto = ตามชื่ออัตโนมัติ, none = ไม่มีภาพ
 * @default
 *
 * @arg Visible
 * @text แสดง
 * @type select
 * @option ไม่เปลี่ยน
 * @value keep
 * @option แสดง
 * @value show
 * @option ซ่อน
 * @value hide
 * @default keep
 *
 * @arg Opacity
 * @text ความทึบ
 * @desc 0–255 หรือ v[x] ว่าง = ไม่เปลี่ยน
 * @default
 *
 * @arg Duration
 * @text เวลาเฟด (เฟรม)
 * @type number
 * @default 0
 *
 * @command FogSet
 * @text หมอก: เพิ่ม/เปลี่ยน
 * @desc เพิ่มหรือเปลี่ยนหมอกตาม ID (ช่องที่ว่าง = ไม่เปลี่ยน)
 *
 * @arg Id
 * @text ID
 * @type number
 * @min 1
 * @default 1
 *
 * @arg File
 * @text ไฟล์
 * @default
 *
 * @arg Opacity
 * @text ความทึบ
 * @default
 *
 * @arg ScrollX
 * @text เลื่อน X
 * @default
 *
 * @arg ScrollY
 * @text เลื่อน Y
 * @default
 *
 * @arg Blend
 * @text Blend
 * @type select
 * @option ไม่เปลี่ยน
 * @value
 * @option Normal
 * @option Add
 * @option Multiply
 * @option Screen
 * @default
 *
 * @arg Z
 * @text Z
 * @default
 *
 * @arg Screen
 * @text ติดหน้าจอ
 * @type select
 * @option ไม่เปลี่ยน
 * @value
 * @option ใช่ (ไม่เลื่อนตามแผนที่)
 * @value true
 * @option ไม่ (เลื่อนตามแผนที่)
 * @value false
 * @default
 *
 * @arg Duration
 * @text เวลาเฟดความทึบ (เฟรม)
 * @type number
 * @default 0
 *
 * @command FogRemove
 * @text หมอก: ลบ
 *
 * @arg Id
 * @text ID
 * @type number
 * @min 1
 * @default 1
 *
 * @arg Duration
 * @text เฟดออก (เฟรม)
 * @type number
 * @default 0
 *
 * @command Reflection
 * @text เงาสะท้อน: เปิด/ปิด
 *
 * @arg Enabled
 * @text เปิด
 * @type boolean
 * @default true
 *
 * @arg Opacity
 * @text ความทึบ
 * @desc ว่าง = ไม่เปลี่ยน
 * @default
 */

var Imported = Imported || {};
Imported.LR_ParallaxLayers = "1.0.0";

(() => {
    "use strict";
    const PLUGIN = "LR_ParallaxLayers";
    const P = PluginManager.parameters(PLUGIN);
    const FOLDER = String(P.Folder || "parallaxMaps").replace(/^\/+|\/+$/g, "");
    const AUTO = P.AutoLayers !== "false";
    const WAIT = P.WaitForLoad !== "false";
    const REF_DEFAULT = P.ReflectDefault !== "false";
    const REF_OPACITY = Number(P.ReflectOpacity || 110);
    const REF_OFFSET_Y = Number(P.ReflectOffsetY || 0);
    const HIDE_TH = P.HideBehind === undefined || P.HideBehind === "" ? 0.35 : Number(P.HideBehind);
    const NPC_TH = P.NpcHideBehind === undefined || P.NpcHideBehind === "" ? 0.7 : Number(P.NpcHideBehind);   // v1.5.9
    const lrNoHide = ch => {   // v1.5.9 <LR NoHide> ในคอมเมนต์หน้าอีเวนต์
        if (!(ch instanceof Game_Event)) return false;
        if (ch._lrNoHideKey !== ch._pageIndex) {
            ch._lrNoHideKey = ch._pageIndex;
            const pg = ch.page();
            ch._lrNoHide = !!pg && (pg.list || []).some(c => (c.code === 108 || c.code === 408) && /<LR NoHide>/i.test(String(c.parameters[0])));
        }
        return ch._lrNoHide;
    };
    const HIDE_FADE = Math.max(1, Number(P.HideFade || 8));
    const GHOST = String(P.Ghost || "true") !== "false";
    const FEET_GHOST = String(P.FeetGhost === undefined ? "true" : P.FeetGhost) !== "false";
    const GHOST_OP = P.GhostOpacity === undefined || P.GhostOpacity === "" ? 150 : Number(P.GhostOpacity);
    const OCC_CELL = 4;   // ความละเอียดแผนที่การบัง (px)
    const XRAY = String(P.XRay === undefined ? "true" : P.XRay) !== "false";
    const XR_R = Number(P.XRayRadius || 62), XR_SOFT = Number(P.XRaySoft || 26);
    const XR_A = P.XRayAlpha === undefined || P.XRayAlpha === "" ? 0.82 : Number(P.XRayAlpha);
    // v1.5 ฟิลเตอร์เจาะวงกลมโปร่ง (สูงสุด 4 วง) — พิกัดจอ
    class LRHoleFilter extends PIXI.Filter {
        constructor() {
            super(null, [
                "varying vec2 vTextureCoord;",
                "uniform sampler2D uSampler;",
                "uniform highp vec4 inputSize;",
                "uniform highp vec4 outputFrame;",
                "uniform highp vec4 holes[4];",
                "uniform float soft;",
                "uniform float amount;",
                "void main(void){",
                "  vec4 c = texture2D(uSampler, vTextureCoord);",
                "  highp vec2 p = vTextureCoord * inputSize.xy + outputFrame.xy;",
                "  float k = 0.0;",
                "  for (int i = 0; i < 4; i++) {",
                "    vec4 h = holes[i];",
                "    if (h.w > 0.0) {",
                "      float d = distance(p, h.xy);",
                "      k = max(k, h.w * (1.0 - smoothstep(h.z - soft, h.z, d)));",
                "    }",
                "  }",
                "  gl_FragColor = c * (1.0 - amount * k);",
                "}"].join("\n"));
            this.uniforms.holes = new Float32Array(16);
            this.uniforms.soft = XR_SOFT;
            this.uniforms.amount = XR_A;
        }
    }
    const isPartyChar = ch => ch === $gamePlayer || (typeof Game_Follower !== "undefined" && ch instanceof Game_Follower);

    const BLEND = { normal: 0, add: 1, multiply: 2, screen: 3 };
    const LAYERS = {
        Reflection: { z: -3, blend: 0 },
        Ground: { z: -1, blend: 0 },
        Parallax: { z: 5.1, blend: 0 },
        Shadow: { z: 5.2, blend: 2 },
        Light: { z: 5.6, blend: 1 }
    };
    const LAYER_NAMES = Object.keys(LAYERS);
    const REFLECT_Z = -2;
    const FOG_Z = 5.8;

    //-------------------------------------------------------------------------
    // Helpers
    //-------------------------------------------------------------------------
    const layerKey = s => LAYER_NAMES.find(n => n.toLowerCase() === String(s).trim().toLowerCase());

    const imageUrl = name => {
        const n = String(name);
        const slash = n.lastIndexOf("/");
        const dir = slash >= 0 ? n.slice(0, slash) : FOLDER;
        const file = slash >= 0 ? n.slice(slash + 1) : n;
        return "img/" + dir + "/" + encodeURIComponent(file) + ".png";
    };

    const autoName = (mapId, layer) => "Map" + String(mapId).padStart(3, "0") + "_" + layer;

    // NW.js: check the file exists first so missing auto layers don't spam 404s.
    const existCache = new Map();
    const fileExists = url => {
        if (existCache.has(url)) return existCache.get(url);
        let result = null;
        try {
            if (Utils.isNwjs()) {
                const fs = require("fs");
                const path = require("path");
                const base = path.dirname(process.mainModule.filename);
                const p = path.join(base, decodeURIComponent(url));
                result = fs.existsSync(p) || fs.existsSync(p + "_");
            }
        } catch (e) {
            result = null;
        }
        existCache.set(url, result);
        return result;
    };

    // Bitmaps are loaded outside ImageManager so a missing file never throws.
    const bitmapCache = new Map();
    const loadBitmap = name => {
        if (!name) return null;
        const url = imageUrl(name);
        if (bitmapCache.has(url)) return bitmapCache.get(url);
        if (fileExists(url) === false) {
            bitmapCache.set(url, null);
            return null;
        }
        const bmp = Bitmap.load(url);
        bitmapCache.set(url, bmp);
        return bmp;
    };
    const purgeBitmaps = keepUrls => {
        for (const url of [...bitmapCache.keys()]) {
            if (!keepUrls.has(url)) {
                const b = bitmapCache.get(url);
                if (b && b.destroy) b.destroy();
                bitmapCache.delete(url);
            }
        }
    };

    const numList = s => String(s).split(",").map(v => Number(v.trim())).filter(v => !isNaN(v));

    const resolveOpacity = o => {
        if (typeof o === "number") return o;
        const m = /^v\[(\d+)\]$/i.exec(String(o).trim());
        if (m) return Number($gameVariables.value(Number(m[1]))) || 0;
        const n = Number(o);
        return isNaN(n) ? 255 : n;
    };

    const parseOpacity = s => {
        const t = String(s).trim();
        return /^v\[\d+\]$/i.test(t) ? t : Math.max(0, Math.min(255, Number(t) || 0));
    };

    const parseProps = (text, obj) => {
        for (const rawLine of String(text).split(/[\r\n]+/)) {
            const line = rawLine.trim();
            if (!line) continue;
            const m = /^([A-Za-z ]+?)\s*(?::\s*(.*))?$/.exec(line);
            if (!m) continue;
            const key = m[1].trim().toLowerCase();
            const val = m[2] !== undefined ? m[2].trim() : "";
            switch (key) {
                case "file": case "name": obj.name = val; break;
                case "opacity": obj.opacity = parseOpacity(val); break;
                case "blend": case "blend mode":
                    if (BLEND[val.toLowerCase()] !== undefined) obj.blend = BLEND[val.toLowerCase()];
                    break;
                case "z": obj.z = Number(val) || 0; break;
                case "switch": obj.switchId = /^!/.test(val) ? -(Number(val.slice(1)) || 0) : (Number(val) || 0); break;
                case "switch off": obj.switchId = -(Number(val) || 0); break;
                case "alt file": case "alt name": obj.altName = val; break;
                case "alt switch": obj.altSwitch = Number(val) || 0; break;
                case "hue": obj.hue = Number(val) || 0; break;
                case "hue shift": obj.hueShift = Number(val) || 0; break;
                case "tone": case "color tone": {
                    const t = numList(val);
                    obj.tone = [t[0] || 0, t[1] || 0, t[2] || 0, t[3] || 0];
                    break;
                }
                case "offset": { const o = numList(val); obj.ox = o[0] || 0; obj.oy = o[1] || 0; break; }
                case "scroll": { const s = numList(val); obj.sx = s[0] || 0; obj.sy = s[1] || 0; break; }
                case "scroll x": case "horz scroll": obj.sx = Number(val) || 0; break;
                case "scroll y": case "vert scroll": obj.sy = Number(val) || 0; break;
                case "screen": obj.screen = true; break;
                case "map locked": obj.screen = false; break;
                case "hidden": case "hide": obj.visible = false; break;
            }
        }
        return obj;
    };

    const newLayer = (key, name) => ({
        name: name || "", opacity: 255, blend: LAYERS[key].blend, z: LAYERS[key].z,
        visible: true, switchId: 0, hue: 0, hueShift: 0, hueNow: 0, tone: null,
        ox: 0, oy: 0, fadeTarget: null, fadeDur: 0
    });

    const newFog = () => ({
        name: "", opacity: 255, blend: 0, z: FOG_Z, visible: true, switchId: 0,
        hue: 0, hueShift: 0, hueNow: 0, tone: null, ox: 0, oy: 0,
        sx: 0, sy: 0, px: 0, py: 0, screen: false,
        fadeTarget: null, fadeDur: 0, removeAfterFade: false
    });

    // v1.5.3 ค่าเงาร่าง/X-Ray อ่านจาก $dataMap ทุกครั้งที่เปลี่ยนแมพ (ไม่พึ่งค่าที่อยู่ในเซฟ)
    let _lrGhostCache = null, _lrGhostData = null;
    const lrGhostState = () => {
        if ($dataMap !== _lrGhostData) {
            _lrGhostData = $dataMap;
            const note = ($dataMap && $dataMap.note) || "";
            const m = /<LR Ghost Regions?:\s*([\d,\s]+)>/i.exec(note);
            const gc = /<LR Ghost Colou?r:\s*([\d,\s]+)>/i.exec(note);
            _lrGhostCache = { xrayOff: /<LR XRay:\s*(Off|False)\s*>/i.test(note), ghostRegions: m ? numList(m[1]) : [],
                ghostColor: gc ? numList(gc[1]).concat([170]).slice(0, 4) : [70, 110, 200, 170] };
        }
        return _lrGhostCache;
    };
    const buildMapState = (mapId, note) => {
        note = note || "";
        const st = {
            mapId, layers: {}, fogs: {},
            reflect: REF_DEFAULT, reflectOpacity: REF_OPACITY, reflectRegions: []
        };
        const auto = AUTO && !/<LR No Auto>/i.test(note);
        for (const key of LAYER_NAMES) {
            st.layers[key] = newLayer(key, auto ? autoName(mapId, key) : "");
        }
        const reLayer = /<LR (Ground|Parallax|Shadow|Light|Reflection)>([\s\S]*?)<\/LR \1>/gi;
        let m;
        while ((m = reLayer.exec(note))) {
            const key = layerKey(m[1]);
            parseProps(m[2], st.layers[key]);
        }
        const reFog = /<LR Fog (\d+)>([\s\S]*?)<\/LR Fog \1>/gi;
        while ((m = reFog.exec(note))) {
            st.fogs[m[1]] = parseProps(m[2], newFog());
        }
        if ((m = /<LR Reflections?:\s*(On|Off|True|False)\s*>/i.exec(note))) {
            st.reflect = /^(on|true)$/i.test(m[1]);
        }
        if ((m = /<LR Reflect Opacity:\s*(\d+)\s*>/i.exec(note))) st.reflectOpacity = Number(m[1]);
        if ((m = /<LR Reflect Regions?:\s*([\d,\s]+)>/i.exec(note))) st.reflectRegions = numList(m[1]);
        // v1.5.2 ปิด X-Ray (ใช้เงาร่างสีฟ้าแทน) ทั้งแมพ หรือเฉพาะช่องที่ทา Region
        st.xrayOff = /<LR XRay:\s*(Off|False)\s*>/i.test(note);
        st.ghostRegions = (m = /<LR Ghost Regions?:\s*([\d,\s]+)>/i.exec(note)) ? numList(m[1]) : [];
        return st;
    };

    const stepFade = obj => {
        if (obj.fadeDur > 0 && obj.fadeTarget !== null) {
            const cur = resolveOpacity(obj.opacity);
            obj.opacity = cur + (obj.fadeTarget - cur) / obj.fadeDur;
            obj.fadeDur--;
            if (obj.fadeDur <= 0) {
                obj.opacity = obj.fadeTarget;
                obj.fadeTarget = null;
                return true; // finished
            }
        }
        return false;
    };

    const startFade = (obj, target, duration) => {
        if (duration > 0) {
            obj.opacity = resolveOpacity(obj.opacity);
            obj.fadeTarget = target;
            obj.fadeDur = duration;
        } else {
            obj.opacity = target;
            obj.fadeTarget = null;
            obj.fadeDur = 0;
        }
    };

    //-------------------------------------------------------------------------
    // Game_Map  (state is plain data so it saves/loads with the game)
    //-------------------------------------------------------------------------
    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _Game_Map_setup.call(this, mapId);
        this._lrParallax = buildMapState(mapId, $dataMap ? $dataMap.note : "");
    };

    Game_Map.prototype.lrParallax = function() {
        if (!this._lrParallax || this._lrParallax.mapId !== this.mapId()) {
            this._lrParallax = buildMapState(this.mapId(), $dataMap ? $dataMap.note : "");
        }
        return this._lrParallax;
    };

    const _Game_Map_update = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _Game_Map_update.call(this, sceneActive);
        const st = this.lrParallax();
        for (const key of LAYER_NAMES) {
            const L = st.layers[key];
            stepFade(L);
            if (L.hueShift) L.hueNow = (L.hueNow + L.hueShift) % 360;
        }
        for (const id of Object.keys(st.fogs)) {
            const F = st.fogs[id];
            if (stepFade(F) && F.removeAfterFade) {
                delete st.fogs[id];
                continue;
            }
            F.px += F.sx;
            F.py += F.sy;
            if (F.hueShift) F.hueNow = (F.hueNow + F.hueShift) % 360;
        }
    };

    //-------------------------------------------------------------------------
    // Plugin Commands
    //-------------------------------------------------------------------------
    PluginManager.registerCommand(PLUGIN, "LayerChange", args => {
        const key = layerKey(args.Layer);
        if (!key) return;
        const st = $gameMap.lrParallax();
        const L = st.layers[key];
        const file = String(args.File || "").trim();
        if (file) {
            if (/^auto$/i.test(file)) L.name = autoName($gameMap.mapId(), key);
            else if (/^none$/i.test(file)) L.name = "";
            else L.name = file;
        }
        if (args.Visible === "show") L.visible = true;
        if (args.Visible === "hide") L.visible = false;
        const op = String(args.Opacity || "").trim();
        if (op) {
            const v = parseOpacity(op);
            if (typeof v === "string") L.opacity = v;
            else startFade(L, v, Number(args.Duration || 0));
        }
    });

    PluginManager.registerCommand(PLUGIN, "FogSet", args => {
        const st = $gameMap.lrParallax();
        const id = String(Number(args.Id || 1));
        const isNew = !st.fogs[id];
        const F = st.fogs[id] || newFog();
        const file = String(args.File || "").trim();
        if (file) F.name = file;
        if (String(args.ScrollX || "").trim() !== "") F.sx = Number(args.ScrollX) || 0;
        if (String(args.ScrollY || "").trim() !== "") F.sy = Number(args.ScrollY) || 0;
        const bl = String(args.Blend || "").toLowerCase();
        if (BLEND[bl] !== undefined) F.blend = BLEND[bl];
        if (String(args.Z || "").trim() !== "") F.z = Number(args.Z) || 0;
        if (args.Screen === "true") F.screen = true;
        if (args.Screen === "false") F.screen = false;
        F.removeAfterFade = false;
        const op = String(args.Opacity || "").trim();
        const dur = Number(args.Duration || 0);
        if (op) {
            const v = parseOpacity(op);
            if (typeof v === "string") {
                F.opacity = v;
            } else {
                if (isNew && dur > 0) F.opacity = 0;
                startFade(F, v, dur);
            }
        }
        st.fogs[id] = F;
    });

    PluginManager.registerCommand(PLUGIN, "FogRemove", args => {
        const st = $gameMap.lrParallax();
        const id = String(Number(args.Id || 1));
        const F = st.fogs[id];
        if (!F) return;
        const dur = Number(args.Duration || 0);
        if (dur > 0) {
            startFade(F, 0, dur);
            F.removeAfterFade = true;
        } else {
            delete st.fogs[id];
        }
    });

    PluginManager.registerCommand(PLUGIN, "Reflection", args => {
        const st = $gameMap.lrParallax();
        st.reflect = args.Enabled !== "false";
        const op = String(args.Opacity || "").trim();
        if (op !== "") st.reflectOpacity = Math.max(0, Math.min(255, Number(op) || 0));
    });

    //-------------------------------------------------------------------------
    // Shared visual update for layer/fog sprites
    //-------------------------------------------------------------------------
    const applyVisual = (sprite, data) => {
        const bmp = sprite.bitmap;
        const ok = bmp && bmp.isReady() && !bmp.isError();
        const swOk = !data.switchId || (data.switchId > 0 ? $gameSwitches.value(data.switchId) : !$gameSwitches.value(-data.switchId));   // v1.5.5 !n = แสดงเมื่อ OFF
        sprite.visible = !!(ok && data.visible && swOk);
        sprite.opacity = Math.max(0, Math.min(255, resolveOpacity(data.opacity)));
        sprite.blendMode = data.blend;
        if (sprite.z !== data.z) {
            sprite.z = data.z;
            if (sprite.parent && sprite.parent._sortChildren) sprite.parent._sortChildren();
        }
        const hue = ((data.hue || 0) + (data.hueNow || 0)) % 360;
        const tone = data.tone;
        const needFilter = hue !== 0 || (tone && tone.some(v => v !== 0));
        if (needFilter) {
            if (!sprite._lrColorFilter) {
                sprite._lrColorFilter = new ColorFilter();
                sprite.filters = [sprite._lrColorFilter];
            }
            sprite._lrColorFilter.setHue(hue);
            sprite._lrColorFilter.setColorTone(tone || [0, 0, 0, 0]);
        } else if (sprite._lrColorFilter) {
            sprite.filters = null;
            sprite._lrColorFilter = null;
        }
    };

    //-------------------------------------------------------------------------
    // Sprite_LRLayer
    //-------------------------------------------------------------------------
    class Sprite_LRLayer extends Sprite {
        constructor(key) {
            super();
            this._key = key;
            this._name = null;
            this.z = LAYERS[key].z;
        }
        data() {
            return $gameMap.lrParallax().layers[this._key];
        }
        update() {
            super.update();
            const d = this.data();
            // v1.5.6 Alt File: ใช้ภาพอีกชุดเมื่อ Alt Switch เปิด (เช่น ภาพกลางคืน) — คง Blend/Z ของชั้นเดิม
            const want = (d.altName && d.altSwitch && $gameSwitches.value(d.altSwitch)) ? d.altName : d.name;
            if (this._name !== want) {
                this._name = want;
                this.bitmap = loadBitmap(want);
            }
            applyVisual(this, d);
        }
        updatePosition(ox, oy) {
            const d = this.data();
            this.x = -ox + (d.ox || 0);
            this.y = -oy + (d.oy || 0);
        }
        isLoading() {
            return !!(this.bitmap && !this.bitmap.isReady() && !this.bitmap.isError());
        }
    }

    //-------------------------------------------------------------------------
    // TilingSprite_LRFog
    //-------------------------------------------------------------------------
    class TilingSprite_LRFog extends TilingSprite {
        constructor(id) {
            super();
            this._fogId = id;
            this._name = null;
            this.move(0, 0, Graphics.width, Graphics.height);
            this.z = FOG_Z;
        }
        data() {
            return $gameMap.lrParallax().fogs[this._fogId];
        }
        update() {
            super.update();
            const d = this.data();
            if (!d) return;
            if (this._name !== d.name) {
                this._name = d.name;
                this.bitmap = loadBitmap(d.name);
            }
            applyVisual(this, d);
        }
        updatePosition(ox, oy) {
            const d = this.data();
            if (!d) return;
            const mx = d.screen ? 0 : ox;
            const my = d.screen ? 0 : oy;
            this.origin.x = mx - d.px - (d.ox || 0);
            this.origin.y = my - d.py - (d.oy || 0);
        }
        isLoading() {
            return !!(this.bitmap && !this.bitmap.isReady() && !this.bitmap.isError());
        }
    }

    //-------------------------------------------------------------------------
    // Sprite_LRReflection — mirrors a Sprite_Character upside-down
    //-------------------------------------------------------------------------
    class Sprite_LRReflection extends Sprite {
        constructor(target) {
            super();
            this._target = target;
            this._character = target._character;
            this._excluded = false;
            this.visible = false;
            if (this._character instanceof Game_Event) {
                const ev = this._character.event();
                this._excluded = !!(ev && /<LR No Reflect>/i.test(ev.note || ""));
            }
        }
        // Called from Spriteset_Map.updateTilemap, after character sprites
        // have updated, so the mirror never lags a frame behind.
        refresh() {
            const t = this._target;
            const c = this._character;
            const st = $gameMap.lrParallax();
            let show = st.reflect && !this._excluded && t.visible && t.bitmap && t.opacity > 0;
            if (show && st.reflectRegions.length > 0) {
                show = st.reflectRegions.includes($gameMap.regionId(c.x, c.y));
            }
            if (show && c.isTransparent && c.isTransparent()) show = false;
            this.visible = !!show;
            if (!show) return;
            if (this.bitmap !== t.bitmap) this.bitmap = t.bitmap;
            const up = t._upperBody;
            if (up && up.visible && t._frame.width === 0) {
                const lo = t._lowerBody;
                const f = up._frame;
                this.setFrame(f.x, f.y, f.width, f.height + (lo ? lo._frame.height : 0));
            } else {
                const f = t._frame;
                this.setFrame(f.x, f.y, f.width, f.height);
            }
            this.anchor.x = t.anchor.x;
            this.anchor.y = t.anchor.y;
            this.scale.x = t.scale.x;
            this.scale.y = -t.scale.y;
            const jump = c.jumpHeight ? c.jumpHeight() : 0;
            this.x = t.x;
            this.y = t.y + jump * 2 + REF_OFFSET_Y;
            this.opacity = (t.opacity * st.reflectOpacity) / 255;
            this.blendMode = t.blendMode;
        }
    }


    //-------------------------------------------------------------------------
    // Upper objects sorted with characters (v1.1)
    //-------------------------------------------------------------------------
    const upperMetaCache = new Map();
    const loadUpperMeta = mapId => {
        if (upperMetaCache.has(mapId)) return upperMetaCache.get(mapId);
        const url = "data/Map" + String(mapId).padStart(3, "0") + "_Upper.json";
        let meta = null;
        if (fileExists(url) !== false) {
            try {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", url, false);
                xhr.overrideMimeType("application/json");
                xhr.send();
                if ((xhr.status === 200 || xhr.status === 0) && xhr.responseText) meta = JSON.parse(xhr.responseText);
            } catch (e) {
                meta = null;
            }
        }
        upperMetaCache.set(mapId, meta);
        return meta;
    };

    class Sprite_LRUpperPiece extends Sprite {
        constructor(bitmap, p) {
            super();
            this._p = p;   // [x, y, w, h, atlasX, atlasY, baseY]
            this.z = 3;    // same as characters, sorted by y (= base of the object)
            this._inner = new Sprite(bitmap);
            this._inner.setFrame(p[4], p[5], p[2], p[3]);
            this._inner.y = p[1] - p[6];
            this.addChild(this._inner);
        }
        updatePosition(ox, oy) {
            const p = this._p;
            this.x = p[0] - ox;
            this.y = p[6] - oy;
            const top = p[1] - oy;
            this.visible = this.x + p[2] > -48 && this.x < Graphics.width + 48 &&
                top + p[3] > -48 && top < Graphics.height + 48;
        }
    }

    Spriteset_Map.prototype.lrCreateUpper = function() {
        this._lrUpperPieces = [];
        const meta = $dataMap && $dataMap.meta;
        if (meta && /^\s*off\s*$/i.test(String(meta["LR Upper"] || ""))) return;
        const data = loadUpperMeta($gameMap.mapId());
        if (!data || !Array.isArray(data.pieces)) return;
        const alt = !!(data.altImage && data.altSwitch && $gameSwitches.value(Number(data.altSwitch)));   // v1.6.0
        this._lrUpperData = data; this._lrUpperAlt = alt;
        const name = String(alt ? data.altImage : (data.image || autoName($gameMap.mapId(), "Upper")));
        const url = imageUrl(name);
        if (fileExists(url) === false) return;
        this._lrUpperBitmap = Bitmap.load(url);
        const full = data.full === true, pcs = data.pieces;
        for (const p0 of pcs) {
            const p = full ? [p0[0], p0[1], p0[2], p0[3], 0, 0, p0[6]] : p0;
            const s = new Sprite_LRUpperPiece(full ? null : this._lrUpperBitmap, p);
            this._lrUpperPieces.push(s);
            this._tilemap.addChild(s);
        }
        if (!full) return;
        // v1.2 ภาพเต็มแมพ: ส่วนนอกกรอบ pieces บังเสมอ
        const rest = new Sprite();
        rest.z = LAYERS.Parallax.z;
        this._lrUpperRest = rest;
        this._tilemap.addChild(rest);
        const src = this._lrUpperBitmap, pieces = this._lrUpperPieces;
        src.addLoadListener(() => {
            const b = new Bitmap(src.width, src.height);
            b.blt(src, 0, 0, src.width, src.height, 0, 0);
            for (const p of pcs) b.clearRect(p[0], p[1], p[2], p[3]);
            rest.bitmap = b;
            if (data.ghostMask === true) this.lrCreateGhostMask(src);   // v1.7.0 (v1.7.1 ใช้ทั้งภาพ รวม pieces)
            // v1.3 แผนที่การบัง: alpha ย่อ + ชิ้นที่ครอบแต่ละช่อง
            if (HIDE_TH > 0) {
                try {
                    const gw = Math.ceil(src.width / OCC_CELL), gh = Math.ceil(src.height / OCC_CELL);
                    const cv = document.createElement("canvas"); cv.width = gw; cv.height = gh;
                    const cx = cv.getContext("2d");
                    cx.drawImage(src._canvas || src._image, 0, 0, src.width, src.height, 0, 0, gw, gh);
                    const px = cx.getImageData(0, 0, gw, gh).data;
                    const alpha = new Uint8Array(gw * gh), leaf = new Uint8Array(gw * gh);
                    for (let i = 0; i < gw * gh; i++) {
                        alpha[i] = px[i * 4 + 3];
                        const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
                        leaf[i] = g > r * 0.95 && g > b ? 1 : 0;   // v1.5.1 สีเขียว = ใบไม้
                    }
                    const base = new Float32Array(gw * gh).fill(-1);   // -1 = นอกทุกชิ้น (ชั้นบังเสมอ)
                    for (const p of pcs) {
                        const x0 = Math.max(0, Math.floor(p[0] / OCC_CELL)), y0 = Math.max(0, Math.floor(p[1] / OCC_CELL));
                        const x1 = Math.min(gw, Math.ceil((p[0] + p[2]) / OCC_CELL)), y1 = Math.min(gh, Math.ceil((p[1] + p[3]) / OCC_CELL));
                        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
                            const k = y * gw + x;
                            if (p[6] > base[k]) base[k] = p[6];   // ชิ้นหน้าสุดเป็นคนวาดส่วนที่ทับกัน
                        }
                    }
                    this._lrOcc = { gw, gh, alpha, base, leaf };
                } catch (e) {
                    this._lrOcc = null;
                }
            }
            // แต่ละชิ้นตัดจากภาพเต็ม: ส่วนที่ทับกับชิ้นที่อยู่หน้ากว่า ให้ชิ้นหน้าวาดแทน (ไม่วาดซ้ำ)
            pieces.forEach((spr, i) => {
                const p = pcs[i], pb = new Bitmap(p[2], p[3]);
                pb.blt(src, p[0], p[1], p[2], p[3], 0, 0);
                pcs.forEach((q, j) => {
                    if (j === i || !(q[6] > p[6] || (q[6] === p[6] && j > i))) return;
                    const x0 = Math.max(p[0], q[0]), y0 = Math.max(p[1], q[1]);
                    const x1 = Math.min(p[0] + p[2], q[0] + q[2]), y1 = Math.min(p[1] + p[3], q[1] + q[3]);
                    if (x1 > x0 && y1 > y0) pb.clearRect(x0 - p[0], y0 - p[1], x1 - x0, y1 - y0);
                });
                spr._inner.bitmap = pb;
                spr._inner.setFrame(0, 0, p[2], p[3]);
            });
        });
    };
    //-------------------------------------------------------------------------
    // Spriteset_Map
    //-------------------------------------------------------------------------
    const _Spriteset_Map_createCharacters = Spriteset_Map.prototype.createCharacters;
    Spriteset_Map.prototype.createCharacters = function() {
        _Spriteset_Map_createCharacters.call(this);
        this.lrCreate();
    };

    Spriteset_Map.prototype.lrCreate = function() {
        const tm = this._tilemap;
        this._lrLayerSprites = [];
        for (const key of LAYER_NAMES) {
            const s = new Sprite_LRLayer(key);
            this._lrLayerSprites.push(s);
            tm.addChild(s);
        }
        this._lrReflectContainer = new Sprite();
        this._lrReflectContainer.z = REFLECT_Z;
        tm.addChild(this._lrReflectContainer);
        this._lrReflections = new Map();
        this.lrSyncReflections();
        this._lrFogSprites = {};
        this.lrSyncFogs();
        // Load images now so WaitForLoad can hold the scene until ready.
        for (const s of this._lrLayerSprites) s.update();
        for (const id of Object.keys(this._lrFogSprites)) this._lrFogSprites[id].update();
        this.lrPurgeCache();
        this.lrCreateUpper();
    };

    Spriteset_Map.prototype.lrPurgeCache = function() {
        const keep = new Set();
        const st = $gameMap.lrParallax();
        for (const key of LAYER_NAMES) if (st.layers[key].name) keep.add(imageUrl(st.layers[key].name));
        for (const id of Object.keys(st.fogs)) if (st.fogs[id].name) keep.add(imageUrl(st.fogs[id].name));
        purgeBitmaps(keep);
    };

    Spriteset_Map.prototype.lrSyncReflections = function() {
        const sprites = this._characterSprites || [];
        const alive = new Set(sprites);
        for (const [target, refl] of this._lrReflections) {
            if (!alive.has(target) || !target.parent) {
                this._lrReflectContainer.removeChild(refl);
                this._lrReflections.delete(target);
            }
        }
        for (const target of sprites) {
            if (!this._lrReflections.has(target) && target._character) {
                const r = new Sprite_LRReflection(target);
                this._lrReflections.set(target, r);
                this._lrReflectContainer.addChild(r);
            }
        }
        this._lrCharCount = sprites.length;
    };

    Spriteset_Map.prototype.lrSyncFogs = function() {
        const fogs = $gameMap.lrParallax().fogs;
        const tm = this._tilemap;
        for (const id of Object.keys(this._lrFogSprites)) {
            if (!fogs[id]) {
                tm.removeChild(this._lrFogSprites[id]);
                delete this._lrFogSprites[id];
            }
        }
        for (const id of Object.keys(fogs)) {
            if (!this._lrFogSprites[id]) {
                const s = new TilingSprite_LRFog(id);
                this._lrFogSprites[id] = s;
                tm.addChild(s);
            }
        }
    };

    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        if (this._lrLayerSprites) {
            this.lrSyncFogs();
            if ((this._characterSprites || []).length !== this._lrCharCount) {
                this.lrSyncReflections();
            }
        }
        _Spriteset_Map_update.call(this);
        if (this.lrFixParallax) this.lrFixParallax();
        if (this._lrOcc) this.lrUpdateHideBehind();
    };

    // v1.4.1 Parallax ปกติของ RPG Maker (ช่อง Parallax ใน Map Properties)
    //  - ถ้าเป็นภาพเดียวกับชั้น Ground (ใส่ไว้ดูในโปรแกรมแก้แมพ) → ไม่วาดในเกม (ชั้น Ground วาดแทนแล้ว)
    //    เดิมแมพแคบกว่าจอ (Map008) เห็นภาพ Parallax โผล่ข้างๆ แมพ
    //  - แมพไม่ Loop → วาดภาพเดียว ไม่ปูซ้ำ
    const groundSame = name => {
        if (!name || !$gameMap.lrParallax) return false;
        const st = $gameMap.lrParallax(), g = st && st.layers && st.layers.Ground;
        const gn = g && g.name ? String(g.name).replace(/^.*\//, "") : "";
        return !!gn && gn === String(name).replace(/^.*\//, "");
    };
    Spriteset_Map.prototype.lrFixParallax = function() {
        const pr = this._parallax;
        if (!pr) return;
        if (groundSame(this._parallaxName)) { pr.visible = false; return; }
        pr.visible = true;
        const b = pr.bitmap;
        if (!b || !b.isReady() || !this._parallaxName) return;
        if (!$gameMap.isLoopHorizontal()) { pr.x = -pr.origin.x; pr.origin.x = 0; pr.width = b.width; }
        else if (pr.width !== Graphics.width) { pr.x = 0; pr.width = Graphics.width; }
        if (!$gameMap.isLoopVertical()) { pr.y = -pr.origin.y; pr.origin.y = 0; pr.height = b.height; }
        else if (pr.height !== Graphics.height) { pr.y = 0; pr.height = Graphics.height; }
    };
    const _Spriteset_Map_updateParallax = Spriteset_Map.prototype.updateParallax;
    Spriteset_Map.prototype.updateParallax = function() {
        // v1.5.8 ชื่อเดียวกับชั้น Ground → ไม่โหลดภาพ Parallax ปกติเลย (ชั้น Ground วาดแทนแล้ว)
        const pn = $gameMap.parallaxName();
        if (pn && this._parallax && groundSame(pn)) {
            const b = this._parallax.bitmap;
            if (this._parallaxName !== pn || (b && b._url)) {
                this._parallaxName = pn;
                this._parallax.bitmap = ImageManager.loadParallax("");
            }
            this._parallax.visible = false;
            return;
        }
        _Spriteset_Map_updateParallax.call(this);
        this.lrFixParallax();
    };

    // v1.3 ซ่อนตัวละครที่ถูกวัตถุ Upper บังเกินเกณฑ์ (ไม่ให้หัวโผล่เหนือกำแพง/หอ/หลังคา)
    Spriteset_Map.prototype.lrUpdateHideBehind = function() {
        const occ = this._lrOcc, ox = Math.ceil(this._tilemap.origin.x), oy = Math.ceil(this._tilemap.origin.y);
        const holes = [];
        for (const s of this._characterSprites || []) {
            const ch = s._character;
            if (this._lrGhostLayer && ch && isPartyChar(ch)) {   // v1.7.0
                s._lrHide = 0;
                // v1.7.1 มี pieces: เป็นสีฟ้าเฉพาะตอนมีวัตถุที่อยู่ "หน้า" ตัวละครทับอยู่
                let behind = !(this._lrUpperPieces && this._lrUpperPieces.length);
                if (!behind && s.bitmap && s.visible) {
                    const w = s.patternWidth ? s.patternWidth() : s.width, h = s.patternHeight ? s.patternHeight() : s.height;
                    const fx = s.x + ox, fy = s.y + oy;
                    for (let j = 0; j < 8 && !behind; j++) {
                        const py = fy - h * (0.04 + 0.92 * j / 7);
                        for (let i = 0; i < 5; i++) {
                            const gx = Math.floor((fx + w * (-0.35 + 0.7 * i / 4)) / OCC_CELL), gy = Math.floor(py / OCC_CELL);
                            if (gx < 0 || gy < 0 || gx >= occ.gw || gy >= occ.gh) continue;
                            const k = gy * occ.gw + gx;
                            if (occ.alpha[k] < 60) continue;
                            const bb = occ.base[k];
                            if (bb < 0 || bb > fy) { behind = true; break; }
                        }
                    }
                }
                this.lrUpdateGhostMasked(s, ch, behind);
                continue;
            }
            if (!ch || !s.bitmap || !s.visible) continue;
            if (ch.event && ch.event() && /<LR No Hide>/i.test(ch.event().note || "")) continue;   // v1.4.2 ของใหญ่ (รูปปั้น) ไม่จางหลัง Upper
            const w = s.patternWidth ? s.patternWidth() : s.width, h = s.patternHeight ? s.patternHeight() : s.height;
            if (!(w > 0 && h > 0)) continue;
            const fx = s.x + ox, fy = s.y + oy;   // เท้าตัวละคร (พิกัดแมพ px)
            let hit = 0, tot = 0, leafHit = 0;
            for (let j = 0; j < 6; j++) {
                const py = fy - h * (0.08 + 0.82 * j / 5);
                for (let i = 0; i < 4; i++) {
                    const pxx = fx + w * (-0.28 + 0.56 * i / 3);
                    const gx = Math.floor(pxx / OCC_CELL), gy = Math.floor(py / OCC_CELL);
                    tot++;
                    if (gx < 0 || gy < 0 || gx >= occ.gw || gy >= occ.gh) continue;
                    const k = gy * occ.gw + gx;
                    if (occ.alpha[k] < 110) continue;
                    const b = occ.base[k];
                    if (b < 0 || b > fy) { hit++; if (occ.leaf && occ.leaf[k]) leafHit++; }   // ชั้นบังเสมอ หรือชิ้นที่อยู่หน้าตัวละคร
                }
            }
            // เท้าจมอยู่ในวัตถุใหญ่ (หลังคา/กำแพง) ที่ยาวลงไปใต้เท้าอีก ≥ 1 ช่อง = ยืนหลังวัตถุสูง → ซ่อนทั้งตัวแม้บังไม่ถึงเกณฑ์
            const front = (px0, py0) => {
                const gx = Math.floor(px0 / OCC_CELL), gy = Math.floor(py0 / OCC_CELL);
                if (gx < 0 || gy < 0 || gx >= occ.gw || gy >= occ.gh) return false;
                const k = gy * occ.gw + gx;
                if (occ.alpha[k] < 110) return false;
                const bb = occ.base[k];
                return bb < 0 || bb > fy;
            };
            let deep = false;
            const feetRule = !(this._lrUpperData && this._lrUpperData.feetHide === false);   // v1.6.1 ราวระเบียง: ปิดกฎเท้าจม
            if (feetRule && hit / tot < (lrGhostState().ghostRegions.includes($gameMap.regionId(ch.x, ch.y)) ? HIDE_TH * 0.5 : HIDE_TH)) {
                const feet = (front(fx - w * 0.2, fy - 4) ? 1 : 0) + (front(fx, fy - 4) ? 1 : 0) + (front(fx + w * 0.2, fy - 4) ? 1 : 0);
                if (feet >= 2) {
                    const below = (front(fx, fy + 16) ? 1 : 0) + (front(fx, fy + 32) ? 1 : 0) + (front(fx, fy + 48) ? 1 : 0);
                    deep = below >= 2;
                    // v1.5.4 เท้าจมหลังสันหลังคา/กำแพง (วัตถุทึบไม่ใช่ใบไม้) = อยู่หลังอาคาร → เงาร่างสีฟ้า
                    if (!deep && FEET_GHOST && isPartyChar(ch)) {
                        const solidAt = (px0, py0) => {
                            if (!front(px0, py0)) return false;
                            const gx = Math.floor(px0 / OCC_CELL), gy = Math.floor(py0 / OCC_CELL);
                            return !(occ.leaf && occ.leaf[gy * occ.gw + gx]);
                        };
                        deep = (solidAt(fx - w * 0.2, fy - 4) ? 1 : 0) + (solidAt(fx, fy - 4) ? 1 : 0) + (solidAt(fx + w * 0.2, fy - 4) ? 1 : 0) >= 2;
                        if (deep) s._lrLeafForce = true;
                    }
                }
            }
            // v1.5.5 ยืนบน Ghost Region (เช่น 24) = เกณฑ์บังลดครึ่ง → ถูกบังนิดเดียวก็เป็นเงาร่าง
            const gst = lrGhostState();
            const onGhost = gst.ghostRegions.length && gst.ghostRegions.includes($gameMap.regionId(ch.x, ch.y));
            const th = onGhost ? HIDE_TH * 0.5 : HIDE_TH;
            const party = isPartyChar(ch);   // v1.5.9 NPC: เกณฑ์สูงกว่า + ไม่ใช้กฎเท้าจม
            const want = lrNoHide(ch) ? 0 : (party ? (hit / tot >= th || deep) : hit / tot >= Math.max(th, NPC_TH)) ? 1 : 0;
            s._lrHide = (s._lrHide || 0) + (want - (s._lrHide || 0)) / HIDE_FADE;
            if (s._lrHide < 0.01) s._lrHide = 0;
            // v1.5.1 X-Ray เฉพาะใบไม้ ; กำแพง/หลังคา = เงาร่างแบบเดิม
            if (want) {
                // ใต้เท้ามีวัตถุทึบสีไม่เขียวกว้างเต็มตัว = อยู่หลังกำแพง/อาคาร → ใช้เงาร่าง
                let solid = 0;
                for (const dy of [24, 40]) for (const dx of [-0.3, 0, 0.3]) {
                    const px0 = fx + w * dx, py0 = fy + dy;
                    if (!front(px0, py0)) continue;
                    const gx = Math.floor(px0 / OCC_CELL), gy = Math.floor(py0 / OCC_CELL);
                    if (!(occ.leaf && occ.leaf[gy * occ.gw + gx])) solid++;
                }
                s._lrLeaf = hit > 0 && solid < 4 && leafHit / hit >= 0.4 && !s._lrLeafForce;
                s._lrLeafForce = false;
            }
            const lrSt = lrGhostState();   // อ่านจาก Note ของแมพตอนนี้ (เซฟเก่าก็ใช้ได้)
            const noXr = lrSt.xrayOff || (lrSt.ghostRegions.length && lrSt.ghostRegions.includes($gameMap.regionId(ch.x, ch.y)));
            if (XRAY && isPartyChar(ch) && !ch.isTransparent() && s._lrLeaf && !noXr) {
                // v1.5 ไม่ซ่อนตัว — เจาะวัตถุรอบตัวแทน
                if (s._lrGhost) s._lrGhost.visible = false;
                if (s._lrHide > 0 && holes.length < 4) holes.push({ s, k: s._lrHide, mx: fx, my: fy - h * 0.5, feet: fy, h });
                continue;
            }
            if (s._lrHide > 0) s.opacity = Math.round(s.opacity * (1 - s._lrHide));
            if (GHOST) this.lrUpdateGhost(s, ch);
        }
        if (XRAY) this.lrUpdateXRay(holes);
    };

    // v1.5 ใส่ฟิลเตอร์เจาะวงกลมให้ชั้นบังเสมอ + ชิ้นที่อยู่หน้าผู้เล่นและทับวง
    Spriteset_Map.prototype.lrUpdateXRay = function(holes) {
        let f = this._lrHoleFilter;
        const want = new Set();
        if (holes.length) {
            if (this._lrXRayOff) return;
            if (!f) { try { f = this._lrHoleFilter = new LRHoleFilter(); } catch (e) { console.warn("LRHoleFilter", e); this._lrXRayOff = true; return; } }
            const u = f.uniforms.holes; u.fill(0);
            holes.forEach((o, i) => {
                const wt = o.s.worldTransform, sc = Math.hypot(wt.a, wt.b) || 1;
                const gp = o.s.toGlobal(new PIXI.Point(0, -o.h * 0.5));
                u[i * 4] = gp.x; u[i * 4 + 1] = gp.y; u[i * 4 + 2] = XR_R * sc; u[i * 4 + 3] = Math.min(1, o.k);
                if (this._lrUpperRest) want.add(this._lrUpperRest);
                const R = XR_R + 4;
                for (const sp of this._lrUpperPieces || []) {
                    const p = sp._p; if (!sp.visible || !(p[6] > o.feet)) continue;
                    const nx = Math.max(p[0], Math.min(o.mx, p[0] + p[2])), ny = Math.max(p[1], Math.min(o.my, p[1] + p[3]));
                    if ((nx - o.mx) * (nx - o.mx) + (ny - o.my) * (ny - o.my) <= R * R) want.add(sp);
                }
            });
        }
        const prev = this._lrXRaySet || new Set();
        for (const sp of prev) if (!want.has(sp)) sp.filters = null;
        for (const sp of want) if (!prev.has(sp)) sp.filters = [f];
        this._lrXRaySet = want;
    };

    // v1.4 เงาร่างผู้เล่น: วาดทับวัตถุ Upper แบบจางๆ เมื่อถูกซ่อน
    Spriteset_Map.prototype.lrUpdateGhost = function(s, ch) {
        const isParty = ch === $gamePlayer || (typeof Game_Follower !== "undefined" && ch instanceof Game_Follower);
        const k = isParty ? (s._lrHide || 0) : 0;
        let g = s._lrGhost;
        if (k < 0.02 || ch.isTransparent()) { if (g) g.visible = false; return; }
        if (!g) {
            g = s._lrGhost = new Sprite();
            g.z = 9;
            this._tilemap.addChild(g);
        }
        const gcol = lrGhostState().ghostColor;   // v1.5.7 <LR Ghost Color: r,g,b,a>
        if (g._lrCol !== gcol) { g._lrCol = gcol; g.setBlendColor(gcol); }
        g.bitmap = s.bitmap;
        const ub = s._upperBody, lb = s._lowerBody;
        if (s._frame.width === 0 && ub && lb && ub._frame.width > 0) {
            g.setFrame(ub._frame.x, ub._frame.y, ub._frame.width, ub._frame.height + lb._frame.height);
        } else {
            g.setFrame(s._frame.x, s._frame.y, s._frame.width, s._frame.height);
        }
        g.anchor.set(s.anchor.x, s.anchor.y);
        g.scale.set(s.scale.x, s.scale.y);
        g.x = s.x; g.y = s.y;
        g.opacity = Math.round(GHOST_OP * k);
        g.visible = true;
    };

    // v1.7.0 เงาร่างเฉพาะส่วนที่ถูกบัง: ชั้นเงาร่าง (z 9) ใช้ภาพบังเสมอเป็น mask สีขาว
    Spriteset_Map.prototype.lrCreateGhostMask = function(restBmp) {
        try {
            const w = restBmp.width, h = restBmp.height;
            const mb = new Bitmap(w, h);
            const cx = mb.context;
            cx.drawImage(restBmp.canvas, 0, 0);
            cx.globalCompositeOperation = "source-in";
            cx.fillStyle = "#ffffff";
            cx.fillRect(0, 0, w, h);
            cx.globalCompositeOperation = "source-over";
            mb.baseTexture.update();
            const mk = new Sprite(mb);
            mk.z = 9;
            const layer = new Sprite();
            layer.z = 9;
            this._tilemap.addChild(mk);
            this._tilemap.addChild(layer);
            layer.mask = mk;
            this._lrGhostMaskSpr = mk;
            this._lrGhostLayer = layer;
        } catch (e) {
            console.warn("LR_ParallaxLayers ghostMask", e);
            this._lrGhostLayer = null;
        }
    };
    Spriteset_Map.prototype.lrUpdateGhostMasked = function(s, ch, behind) {
        let g = s._lrGhostM;
        if (behind === false || !s.visible || !s.bitmap || ch.isTransparent() || s.opacity <= 0) { if (g) g.visible = false; if (s._lrGhost) s._lrGhost.visible = false; return; }
        if (s._lrGhost) s._lrGhost.visible = false;
        if (!g || g.parent !== this._lrGhostLayer) {
            g = s._lrGhostM = new Sprite();
            this._lrGhostLayer.addChild(g);
        }
        const gcol = lrGhostState().ghostColor;
        if (g._lrCol !== gcol) {
            g._lrCol = gcol;
            // ขาวดำก่อน แล้วย้อมฟ้า → เห็นลายตัวละครเป็นฟ้าหลายระดับ (มืด = กรมท่า, สว่าง = ฟ้าอ่อน)
            const k = (gcol[3] === undefined ? 170 : gcol[3]) / 255;
            g.setColorTone([Math.round((gcol[0] - 128) * 0.9), Math.round((gcol[1] - 128) * 0.9), Math.round((gcol[2] - 128) * 0.9), 255]);
            g.setBlendColor([gcol[0], gcol[1], gcol[2], Math.round(110 * k)]);
        }
        g.bitmap = s.bitmap;
        const ub = s._upperBody, lb = s._lowerBody;
        if (s._frame.width === 0 && ub && lb && ub._frame.width > 0) {
            g.setFrame(ub._frame.x, ub._frame.y, ub._frame.width, ub._frame.height + lb._frame.height);
        } else {
            g.setFrame(s._frame.x, s._frame.y, s._frame.width, s._frame.height);
        }
        g.anchor.set(s.anchor.x, s.anchor.y);
        g.scale.set(s.scale.x, s.scale.y);
        g.x = s.x; g.y = s.y;
        const op = this._lrUpperData && this._lrUpperData.ghostOpacity !== undefined ? Number(this._lrUpperData.ghostOpacity) : 200;
        g.opacity = Math.round(op * s.opacity / 255);
        g.visible = true;
    };

    // Position after the tilemap origin is set, so layers never lag a frame.
    const _Spriteset_Map_updateTilemap = Spriteset_Map.prototype.updateTilemap;
    Spriteset_Map.prototype.updateTilemap = function() {
        _Spriteset_Map_updateTilemap.call(this);
        if (!this._lrLayerSprites) return;
        const ox = Math.ceil(this._tilemap.origin.x);
        const oy = Math.ceil(this._tilemap.origin.y);
        for (const s of this._lrLayerSprites) s.updatePosition(ox, oy);
        for (const id of Object.keys(this._lrFogSprites)) this._lrFogSprites[id].updatePosition(ox, oy);
        for (const r of this._lrReflections.values()) r.refresh();
        if (this._lrUpperPieces) for (const u of this._lrUpperPieces) u.updatePosition(ox, oy);
        if (this._lrUpperRest) { this._lrUpperRest.x = -ox; this._lrUpperRest.y = -oy; }
        if (this._lrGhostMaskSpr) { this._lrGhostMaskSpr.x = -ox; this._lrGhostMaskSpr.y = -oy; }
        // v1.6.0 Upper ภาพสำรองตาม Switch (กลางวัน/กลางคืน)
        const ud = this._lrUpperData;
        if (ud && ud.altImage && ud.altSwitch && !!$gameSwitches.value(Number(ud.altSwitch)) !== this._lrUpperAlt) {
            for (const u of this._lrUpperPieces || []) { u.filters = null; if (u.parent) u.parent.removeChild(u); }
            if (this._lrUpperRest) { this._lrUpperRest.filters = null; if (this._lrUpperRest.parent) this._lrUpperRest.parent.removeChild(this._lrUpperRest); }
            this._lrUpperRest = null; this._lrOcc = null; this._lrXRaySet = new Set();
            if (this._lrGhostLayer) { this._lrGhostLayer.mask = null; for (const o of [this._lrGhostLayer, this._lrGhostMaskSpr]) if (o && o.parent) o.parent.removeChild(o); this._lrGhostLayer = this._lrGhostMaskSpr = null; }
            this.lrCreateUpper();
            for (const u of this._lrUpperPieces || []) u.updatePosition(ox, oy);
        }
    };

    Spriteset_Map.prototype.lrIsReady = function() {
        if (!this._lrLayerSprites) return true;
        if (this._lrLayerSprites.some(s => s.isLoading())) return false;
        if (this._lrUpperBitmap && !this._lrUpperBitmap.isReady() && !this._lrUpperBitmap.isError()) return false;
        return !Object.keys(this._lrFogSprites).some(id => this._lrFogSprites[id].isLoading());
    };

    //-------------------------------------------------------------------------
    // Scene_Map — wait for layer images
    //-------------------------------------------------------------------------
    const _Scene_Map_isReady = Scene_Map.prototype.isReady;
    Scene_Map.prototype.isReady = function() {
        const ready = _Scene_Map_isReady.call(this);
        if (!ready || !WAIT || !this._spriteset || !this._spriteset.lrIsReady) return ready;
        return this._spriteset.lrIsReady();
    };
})();
