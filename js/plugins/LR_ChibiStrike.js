//=============================================================================
// LR_ChibiStrike.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [v1.9.22] ท่าพิเศษ "วาร์ปฟันหลายทิศ" + ท่ายิง/ร่ายระยะไกล (คำแพงยิงธนู, บุญมาเทียน) + คัตอินหลายเฟรม + คัตอินวิดีโอ
 * @author LightRukGame
 * @orderAfter VisuMZ_1_BattleCore
 * @orderAfter LR_BattleQuick
 *
 * @param SkillMap
 * @text สกิลที่ใช้ท่านี้
 * @desc สกิลID=ภาพแถวเฟรม@จำนวนเฟรม:จำนวนครั้งที่ฟัน คั่นด้วย | ; หรือใส่ Note สกิล <Chibi Strike: ภาพ@5> <Chibi Strike Hits: 4>
 * @default 233=Cards/TT_Chibi_1001_Atk@5:4
 *
 * @param WeaponMap
 * @text ท่าตามชนิดอาวุธ
 * @desc ชนิดอาวุธID=ภาพ@เฟรม>แอนิเมชันตอนฟันโดน คั่นด้วย | (อาวุธที่ถืออยู่ตอนนั้นเลือกท่าให้เอง) 6=คทา 2=ดาบ
 * @default 6=Cards/TT_Chibi_1001_Atk@5>126|2=Cards/TT_Chibi_1001_Sword@5>131
 *
 * @param Mix
 * @text ผสมอาวุธ (สลับทุกครั้งที่ฟัน)
 * @desc true = ฟันสลับท่าทุกอาวุธใน WeaponMap (เริ่มจากอาวุธที่ถือ) เช่น ดาบ → คทา → ดาบ → คทา ; Note สกิล <Chibi Strike Mix> / <Chibi Strike No Mix>
 * @type boolean
 * @default true
 *
 * @param HitAnim
 * @text แอนิเมชันตอนฟันโดน (ค่าเริ่ม)
 * @desc ใช้เมื่อไม่ตรง WeaponMap ; 0 = ใช้เอฟเฟกต์ในตัว ; Note สกิล <Chibi Strike Hit Anim: n>
 * @type animation
 * @default 0
 *
 * @param Camera
 * @text ใช้กล้อง VisuMZ (ActSeqCamera)
 * @desc ซูม/แพน/เอียงกล้องตามแต่ละครั้งที่ฟัน (ต้องมี VisuMZ_3_ActSeqCamera และเปิด "กล้องต่อสู้" ในตัวเลือก)
 * @type boolean
 * @default true
 *
 * @param CamAngle
 * @parent Camera
 * @text เอียงกล้องต่อการฟัน (องศา)
 * @desc กล้องเอียงสลับซ้าย/ขวาทุกครั้งที่วาร์ปฟัน 0 = ไม่เอียง (เดิม 3)
 * @type number
 * @decimals 1
 * @min 0
 * @default 1
 *
 * @param CamSwing
 * @parent Camera
 * @text ระยะกล้องเหวี่ยงตามฝั่ง (เท่า)
 * @desc กล้องเลื่อนตามฝั่งที่ตัวการ์ตูนโผล่ 0 = ไม่เลื่อน (เดิม 0.35)
 * @type number
 * @decimals 2
 * @min 0
 * @default 0.2
 *
 * @param Cutin
 * @text คัตอินก่อนท่า (แถบเฉียง)
 * @desc ใช้ภาพ CutIn_back1 / CutIn_back2 / CutIn_border ใน img/pictures ; สกิลที่มี <fesStyleCutin> จะข้ามอันนี้
 * @type boolean
 * @default true
 *
 * @param CutinPictures
 * @text ภาพหน้าคัตอิน
 * @desc ตัวละครID=ภาพ คั่นด้วย | ; 2 เฟรม: ภาพ1;ภาพ2 หรือ ภาพแถว@2 ; Note สกิล <Chibi Strike Cutin: ภาพ>
 * @default 1=Cutin_Khankhak_Frog
 *
 * @param CutinSwitch
 * @text เฟรมที่ 2 ขึ้นเมื่อ (เฟรมเกม หลังเริ่มคัตอิน)
 * @type number
 * @default 26
 *
 * @param CutinColor
 * @text สีขอบแถบ (hex)
 * @default ffd060
 *
 * @param CutinSe
 * @text เสียงคัตอิน
 * @type file
 * @dir audio/se
 * @default Flash2
 *
 * @param Scale
 * @text ขนาดตัวการ์ตูน
 * @type number
 * @decimals 2
 * @default 1.30
 *
 * @param StrikeFrame
 * @text เฟรมที่ฟันโดน (เริ่มที่ 0)
 * @type number
 * @default 2
 *
 * @param HideUI
 * @text ซ่อนหน้าต่างระหว่างท่า
 * @type boolean
 * @default true
 *
 * @param Dim
 * @text ความมืดฉากหลัง (0-255)
 * @desc 255 = ดำสนิท
 * @type number
 * @max 255
 * @default 240
 *
 * @param Solo
 * @text เหลือแต่ตัวที่ล็อกเป้า
 * @desc ระหว่างท่า ซ่อนศัตรู/ตัวละครอื่นทั้งหมด
 * @type boolean
 * @default true
 *
 * @param Zoom
 * @text ซูมเข้าเป้า (1 = ไม่ซูม)
 * @type number
 * @decimals 2
 * @default 1.50
 *
 * @param Charge
 * @text ชาร์จพลังก่อนฟัน (แฟลชเหลือง 3 ครั้ง)
 * @type boolean
 * @default true
 *
 * @param Bgm
 * @text เพลงระหว่างท่า (ว่าง = ไม่เปลี่ยน)
 * @type file
 * @dir audio/bgm
 * @default
 *
 * @param WarpAnim
 * @text แอนิเมชันตอนวาร์ปเข้าตี (Database)
 * @desc เล่นบนเป้าทุกครั้งที่วาร์ปเข้า (กลับด้านตามฝั่ง) ; 0 = ไม่ใช้
 * @type animation
 * @default 618
 *
 * @param WarpSe
 * @text เสียงวาร์ป
 * @type file
 * @dir audio/se
 * @default Wind7
 *
 * @param HitSe
 * @text เสียงฟัน
 * @type file
 * @dir audio/se
 * @default Sword4
 *
 * @param ShotMap
 * @text ท่ายิง/ร่ายระยะไกล (v1.9)
 * @desc สกิลID=ภาพ@เฟรม ค่าเพิ่มเติม... คั่นด้วย ; (ดู help) ตัวการ์ตูนยืนห่างเป้า เล่นท่า → ปล่อยกระสุนไปโดน
 * @default 226=Cards/TT_Chibi_1003_Shot@5 dur=10,10,44 muzzle=5,36 charge=5,36 chargefx=Cards/TT_FX_ChargeOrb@5x3*13 chargesc=0.42 aura=Cards/TT_FX_KampangAura@5x3*15 aurasc=1.3 aurafront=1 proj=Cards/TT_Chibi_FireArrow hit=Cards/TT_Chibi_ArrowHit@5 anim=578 hitse=Fire2,Explosion2 perfect=574 se=Crossbow se2=Wind4 far=1 face=right;147=Cards/TT_Chibi_1004_Cast@5 dur=20,10,34 muzzle=8,31 charge=47,9 candle=1 aura=Cards/TT_FX_BoonmaAura@5x3*15 aurasc=1.3 aurafront=1 summon=Cards/TT_Chibi_Ghoul@5x2 shits=2-4 sall=1 sanim=140 bleed=290 se=Fire1;316=Cards/TT_Chibi_1001_Chant@5 dur=14,22,30 muzzle=50,30 charge=50,58 aura=Cards/TT_FX_FrogAura@5x3*15 aurasc=1.2 aurafront=1 summon=Cards/TT_Chibi_TermiteKing@5x2 skind=thunder ssky=1 cutfx=flash sbg=Summon_SkyBG bgm=02_Brave:100 sdist=1.3 shits=1-3 sper=1 sall=1 sanim=1316 sanim2=1317 sdelay=10 bleed=571 se=Thunder1
 *
 * @param ShotDistance
 * @parent ShotMap
 * @text ระยะห่างจากเป้า (px)
 * @type number
 * @default 330
 *
 * @param ShotZoom
 * @parent ShotMap
 * @text ซูมกล้องตอนยิง
 * @type number
 * @decimals 2
 * @default 1.25
 *
 * @param CutinAnim
 * @text คัตอินหลายเฟรม (v1.9)
 * @desc ตัวละครID=ภาพ@จำนวนเฟรม คั่นด้วย | ; ใช้แทน CutinPictures และแทนคัตอิน Torigoya ของสกิลท่านี้ (เฟรมสลับตาม CutinSwitch ทุก 14 เฟรม)
 * @default 1=Cutin_Khankhak_Anim@3
 *
 * @param TorigoyaFrames
 * @text คัตอิน Torigoya แบบหลายเฟรม (v1.9.1)
 * @desc ภาพเดิมใน Torigoya=ภาพแถวเฟรม@จำนวน x= y= scale= at=เฟรมที่เปลี่ยนภาพ theme=gold (แถบสีทอง) คั่นด้วย ;
 * @default Cutin_Khankhak_Frog=Cutin_Khankhak_Anim@3 x=175 y=40 scale=1.45 at=0,12,24 theme=gold;Cutin_Kampang_Anim=Cutin_Kampang_Anim@3 x=-90 y=80 scale=1.45 at=0,12,24 theme=brown;Cutin_Boonma_Anim=Cutin_Boonma_Anim@3 x=-195 y=70 scale=1.3 at=0,12,24 theme=indigo;Cutin_DokChan_Anim=Cutin_DokChan_Anim@3 x=-130 y=122 scale=1.3 at=0,12,24 theme=green;Cutin_TidKhoon_Anim=Cutin_TidKhoon_Anim@3 x=40 y=110 scale=1.0 rot=0.45 at=0,12,24 theme=red
 *
 * @param ChargeAura
 * @text ออร่าตอนชาร์จก่อนฟัน (v1.9.3)
 * @desc ภาพแถวเฟรม คอลัมน์xแถว*จำนวน ; ตัวการ์ตูนยืนชาร์จบนออร่านี้ก่อนวาร์ปฟัน ; ว่าง = แบบเดิม (แฟลชอย่างเดียว)
 * @default Cards/TT_FX_FrogAura@5x3*15
 *
 * @param ChargePose
 * @text ท่าตอนยืนชาร์จ (v1.9.4)
 * @desc สกิลID=ภาพแถวเฟรม@จำนวน คั่นด้วย | ; เล่นทีละเฟรมตลอดช่วงชาร์จบนออร่า (ไม่ใส่ = ใช้เฟรมแรกของท่าฟัน)
 * @default 233=Cards/TT_Chibi_1001_Charge@5
 *
 * @param PerfectBurst
 * @text ระเบิดเมื่อกดเป๊ะ (v1.9.3)
 * @desc ภาพแถวเฟรม คอลัมน์xแถว*จำนวน เล่นที่เป้าทุกครั้งที่กด Enter ตรงจังหวะฟันพอดี ; ว่าง = ไม่มี
 * @default Cards/TT_FX_SlashBurst@5x3*15
 *
 * @param TorigoyaAdd
 * @text เพิ่มคัตอิน Torigoya ให้สกิล (v1.9.3)
 * @desc ตัวละครID:สกิลID=ภาพ คั่นด้วย | (เพิ่มในโค้ด ไม่ต้องแก้ Plugin Manager ของ Torigoya)
 * @default 3:226=Cutin_Kampang_Anim|4:147=Cutin_Boonma_Anim|9:56=Cutin_DokChan_Anim|10:198=Cutin_TidKhoon_Anim|1:316=Cutin_Khankhak_Frog
 *
 * @param HitFlash
 * @text แฟลชจอทุกครั้งที่ฟันโดน (v1.9.2)
 * @desc แดง,เขียว,น้ำเงิน,ความแรง (0-255) ; ว่าง = ไม่แฟลช
 * @default 255,200,60,150
 *
 * @param TimedHit
 * @text กด Enter ตามจังหวะฟัน (v1.7)
 * @desc ทุกครั้งที่ฟัน วงหดเข้าหาปุ่ม กดตอนวงปิด = ดาเมจเพิ่ม ; สู้อัตโนมัติ/สับสน = ไม่ต้องกด (ดาเมจปกติ)
 * @type boolean
 * @default true
 *
 * @param PerHitDamage
 * @text เลือดลดทุกครั้งที่ฟัน (v1.7)
 * @desc true = แบ่งดาเมจของสกิลเป็นครั้ง ๆ ตัวเลขขึ้นทุกครั้ง จบท่าสรุปยอดรวม (ไม่เล่นแอนิเมชันของสกิลซ้ำ)
 * @type boolean
 * @default true
 *
 * @param GoodBonus
 * @text กดทัน: ดาเมจรวม +% ต่อครั้ง
 * @type number
 * @default 10
 *
 * @param PerfectBonus
 * @text กดเป๊ะ: ดาเมจรวม +% ต่อครั้ง
 * @type number
 * @default 20
 *
 * @param PerfectWindow
 * @text ระยะกดเป๊ะ ± เฟรม
 * @type number
 * @default 5
 *
 * @param EarlyWindow
 * @text กดก่อนจังหวะได้ไม่เกิน (เฟรม)
 * @desc กดเร็วกว่านี้ = พลาดครั้งนั้น (กดรัวไม่ได้)
 * @type number
 * @default 10
 *
 * @param LateWindow
 * @text กดหลังจังหวะได้ไม่เกิน (เฟรม)
 * @type number
 * @default 6
 *
 * @param MovieMap
 * @text คัตอินวิดีโอ (v1.9.6)
 * @desc สกิลID=ไฟล์ใน movies (ไม่ใส่นามสกุล) ตัวเลือก actor= once=1 style=arrow|blade|spirit|water se=เฟรม:ชื่อ:เสียง:pitch,... endse=ชื่อ:เสียง:pitch คั่นด้วย | ; สกิลID ซ้ำ = สุ่มสลับ
 * @default 226=Cutin_Kampang_Aim actor=3 se=0:Wind7:60:120,24:Equip2:70:80 endse=Flash1:70:130|226=Cutin_Kampang_Volley actor=3 se=0:Wind7:50:90,40:Up4:60:120 endse=Flash1:70:130|233=Cutin_Khankhak_Blade style=blade se=0:Sword2:60:110,24:Fire1:70:100,96:Fire3:80:90 endse=Slash10:80:100|147=Cutin_Boonma_Spirit actor=4 style=spirit se=0:Wind4:60:70,36:Darkness3:60:110,100:Magic4:70:90 endse=Saint5:70:110|306=Cutin_Khankhak_Water style=water se=0:Sword2:60:110,30:Water1:70:110,70:Water5:75:90 endse=Slash10:80:100|316=Summon_TermiteKing actor=1 style=spirit precast=1 outcut=1 se=0:LR_SummonKK:50:100,300:LR_SummonCave:45:100,960:LR_SummonTK:50:100 endse=Thunder9:70:110
 *
 * @param MovieAfterCutin
 * @text คัตอินภาพ (Torigoya) ก่อนวิดีโอ
 * @desc เปิด = คัตอินภาพเดิมของสกิลเล่นก่อน แล้วต่อวิดีโอ ; ปิด = ข้ามคัตอินภาพ เล่นวิดีโออย่างเดียว
 * @type boolean
 * @default true
 *
 * @param MovieSkip
 * @text กดข้ามคัตอินวิดีโอได้
 * @desc Enter/Z/Esc/คลิก/แตะจอ ระหว่างวิดีโอ = ข้ามไปท่าทันที (v1.9.15 ค่าเริ่ม = ข้ามไม่ได้)
 * @type boolean
 * @default false
 *
 * @param OutdoorSkills
 * @text สกิลที่ใช้ได้เฉพาะกลางแจ้ง
 * @desc ID สกิลคั่นด้วยจุลภาค ; ในแมพในอาคาร/ดันเจี้ยนจะกดใช้ไม่ได้ (สีจาง) (v1.9.17)
 * @default 316
 *
 * @param IndoorMaps
 * @text แมพในอาคาร/ดันเจี้ยน
 * @desc ID แมพคั่นด้วยจุลภาค ; หรือใส่โน้ตแมพ <LR Indoor> (บังคับในอาคาร) / <LR Outdoor> (บังคับกลางแจ้ง) (v1.9.17)
 * @default 3,5,6,8,10,12,13,14,15,17,18,24,25,26,27,28,29,30,32,33,34,35,36,40,41,42,45,49,50,51,52,61,64,72
 *
 * @param WaterMaps
 * @text แมพใต้น้ำ (สายฟ้าโดนพวกเดียวกัน)
 * @desc ID แมพคั่นด้วยจุลภาค หรือโน้ตแมพ <LR Water> ; สกิลกลางแจ้งในแมพนี้ = ปาร์ตี้โดนไฟฟ้าด้วย (v1.9.17)
 * @default 53,54,55,56,57
 *
 * @param AllyWaterRate
 * @text ดาเมจที่พวกเดียวกันโดนในน้ำ (%)
 * @desc % ของดาเมจสูตรสกิลต่อเพื่อนแต่ละคน (1 ครั้ง) (v1.9.17)
 * @type number
 * @default 50
 *
 * @param MovieBar
 * @text แถบดำบน-ล่างของคัตอินวิดีโอ (%)
 * @desc ความสูงแถบดำแต่ละข้าง เป็น % ของความสูงจอ ; 0 = เต็มจอ (v1.9.15 ค่าเริ่ม) ; เดิม 9
 * @type number
 * @default 0
 *
 * @command Begin
 * @text เริ่ม (มืด/ซ่อน UI/ซูม)
 * @desc ใช้ใน Common Event ของ Action Sequence ; สกิลต้องมี Note <Chibi Strike Manual>
 * @arg charge
 * @text ชาร์จพลังก่อน
 * @type boolean
 * @default true
 *
 * @command Strike
 * @text วาร์ปฟัน
 * @desc ต่อด้วย VisuMZ "Wait For Animation" แล้ว "MECH: Action Effect" = ตัวเลขดาเมจขึ้นทุกครั้งที่ฟัน
 * @arg count
 * @text จำนวนครั้ง
 * @type number
 * @default 1
 *
 * @command End
 * @text จบ (คืนฉาก/UI)
 *
 * @help
 * ภาพแถวเฟรม = ท่าโจมตีเรียงแนวนอน หันซ้าย (เช่น img/pictures/Cards/TT_Chibi_1001_Atk.png)
 * v1.7 (PerHitDamage): ดาเมจของสกิล (สูตรเดิม) ถูกแบ่งเท่า ๆ กันตามจำนวนครั้งที่ฟัน เลือดลด+ตัวเลขขึ้นทุกครั้ง
 *   จบท่าขึ้นยอดรวม ; แอนิเมชันของสกิลใน Database ไม่ถูกเล่น (ใช้แอนิเมชันใน WeaponMap แทน)
 *   แต่ละครั้งสุ่มคริติคอล/หลบได้แยกกัน ; TP ที่ได้จากสกิลได้ครั้งเดียว
 * v1.7 (TimedHit): วงหดเข้าหาปุ่ม Enter ใต้ศัตรู กดตอนวงปิด (Enter/Z/Space/แตะจอ)
 *   เป๊ะ = ครั้งนั้น +PerfectBonus% ของดาเมจรวม , ทัน = +GoodBonus% , พลาด = ปกติ
 *   ค่าเริ่ม ฟัน 4 ครั้ง: เป๊ะครบ = x1.8 , ทันครบ = x1.4 ; ภาพปุ่มใช้ของ LR_Parry (Parry_Enter / Parry_Touch)
 * (ปิด PerHitDamage = แบบเดิม: เล่นท่าการ์ตูนก่อน แล้วค่อยเล่นแอนิเมชันของสกิล+ตัวเลขดาเมจครั้งเดียว)
 * ใส่ <fesStyleCutin> ในสกิลด้วย = คัตอิน FesStyleCutin เล่นก่อน แล้วค่อยเริ่มท่า
 * ท่าซ้ำ (Repeats) ของสกิลยังคิดดาเมจตามเดิม แต่ท่าการ์ตูนเล่นครั้งเดียวต่อการใช้สกิล
 *
 * v1.9 ท่ายิง/ร่ายระยะไกล (ShotMap) — แต่ละสกิล: สกิลID=ภาพแถวเฟรม@จำนวนเฟรม แล้วตามด้วยค่า (คั่นด้วยเว้นวรรค)
 *   dur=a,b,c    จำนวนเฟรมเกมของท่าก่อนปล่อย (เฟรมภาพ 0,1,2) ; เฟรมภาพถัดไป = ปล่อย, เฟรมสุดท้าย = ค้างท่า
 *   muzzle=x,y   จุดปล่อยกระสุน (% ของช่องภาพ จากซ้าย/บน) ในเฟรมที่ปล่อย
 *   charge=x,y   จุดชาร์จพลังระหว่างเล็ง (เฟรมภาพสุดท้ายก่อนปล่อย) ; ไม่ใส่ = ไม่มีชาร์จ
 *   chargefx=ภาพ@5x3*13 chargesc=0.42  ภาพแถวเฟรมลูกพลังที่จุดชาร์จ (ย่อตาม chargesc)
 *   aura=ภาพ@5x3*15 aurasc=1.3  ออร่าใต้เท้าคนยิงตั้งแต่โผล่จนปล่อย (2 ใน 3 แรกของเฟรม = โตขึ้น, ที่เหลือ = จางหลังปล่อย)
 *   proj=ภาพ     กระสุน (หัวชี้ซ้าย) ; proj=wisp = ไฟผีวาดด้วยโค้ด ; ว่าง = ไม่มีกระสุน
 *   hit=ภาพ@n    ประกายตอนโดน (แถวเฟรม) ; anim=n แอนิเมชัน Database ตอนโดน (Effekseer ได้)
 *   lead=n       ใช้แอนิเมชันที่มีลูกธนูพุ่งในตัว: เล่น anim ตอนปล่อย แล้วโดนหลังจากนั้น n เฟรม (ไม่ใช้ proj)
 *   hits=n       ยิงกี่ครั้ง (ค่าเริ่ม 1) ; se=เสียงตอนปล่อย ; hitse=เสียง,เสียง ตอนโดน (สำหรับ Effekseer ที่ไม่มีเสียง) ; travel=n เฟรมที่กระสุนบิน (ค่าเริ่ม 12)
 *   perfect=n    แอนิเมชันเพิ่มเมื่อกด Enter เป๊ะตอนกระสุนโดน (เช่น 574 ระเบิด)
 *   aurafront=1  วาดออร่าไว้ด้านหน้าตัวการ์ตูน (v1.9.5)
 *   candle=1     แสงไฟเทียนกระพริบที่จุด charge ตลอดท่า (v1.9.5)
 *   summon=ภาพ@5x2 shits=2-4 sanim=140 bleed=290  (v1.9.5) เรียกผี: ควันดำ → ผีโผล่ข้างเป้า ข่วนสุ่ม 2–4 ครั้ง สลับซ้าย/ขวา
 *                (แถวภาพสลับมุม) ; sanim = แอนิเมชันรอยข่วน ; bleed = แอนิเมชันเลือดเมื่อกด Enter ติด (ดี/เป๊ะ)
 *                sall=1 = แต่ละครั้งสุ่มข่วนศัตรูตัวไหนก็ได้ (เห็นศัตรูทุกตัว กล้องไม่ซูม)
 *   skind=thunder sdist=1.3  (v1.9.11) สิ่งที่เรียกเป็นสายฟ้า (พญาปลวก): ฟ้าผ่าลงมา → ลอยลงจากฟ้า (ไม่ใช่ควันดำ)
 *                โจมตีด้วยสายฟ้า (ไม่มีรอยข่วน) ; sdist = ระยะห่างจากเป้า (คูณ)
 *   sper=1 sanim2=370 sdelay=10  (v1.9.12) คอมโบทั้งแมพ: ศัตรูทุกตัวโดนตัวละ shits ครั้ง (เช่น 1-3) สลับกันเป็นรอบ ๆ
 *                สิ่งที่เรียกลอยอยู่ที่เดิม (ซ้ายของกลุ่มศัตรู) ฮิตถัดไปเร็ว (18 เฟรม) ; ดาเมจของแต่ละตัวแบ่งตามจำนวนฮิตที่ตัวนั้นโดน
 *                sanim2 = แอนิเมชันที่เล่นต่อจาก sanim ที่จุดเดิมหลัง sdelay เฟรม (369 → 370)
 *   far=1        ยิงจากที่ไกล: ฉากมืดเหลือแต่คนยิงกลางจอ (ขยายใหญ่) ยิงออกนอกจอ → ตัดภาพไปที่เป้า ลูกธนูพุ่งเข้ามาจากขอบจอ
 *   ตัวการ์ตูนยืนด้านขวาของเป้า (ถ้าเป้าชิดขวาจะย้ายไปซ้ายแล้วกลับภาพ) ; กด Enter ตอนกระสุนโดน = ดาเมจเพิ่มแบบเดียวกับท่าฟัน
 *   Note สกิล <Chibi Shot: ภาพ@5 dur=... > ใช้แทนค่าใน ShotMap ได้
 *
 * v1.9.6 คัตอินวิดีโอ (MovieMap): ใช้สกิล → คัตอินภาพ (Torigoya) → ลูกศรทองผ่าจอเปิดแถบหนัง → วิดีโอ
 *   → แถบหุบ + ปล่อยลูกศร (เส้นลม/ขนนก) → ท่าง้างธนูต่อทันที (ไม่วาร์ป) → แอนิเมชันสกิล
 *   ตัวเลือกเพิ่ม: dir=left (ลูกศรทรานซิชันพุ่งซ้าย) title=1 (แสดงชื่อสกิลในแถบล่าง)
 *   วางไฟล์ที่ movies/ชื่อ.webm (+ .mp4 สำรอง) ; MovieAfterCutin ปิด = ข้ามคัตอินภาพ
 *   ถ้าวิดีโอโหลดไม่ทัน/เล่นไม่ได้ จะใช้คัตอิน Torigoya แบบเดิมอัตโนมัติ ; ระหว่างวิดีโอ ATB หยุดเดิน
 *   once=1 = เล่นวิดีโอครั้งแรกของแต่ละการต่อสู้เท่านั้น ครั้งต่อไปใช้คัตอินเดิม
 *   สกิลเดียวใส่หลายวิดีโอได้ (ใส่สกิลID ซ้ำ) = สุ่มสลับ ไม่เล่นอันเดิมซ้ำติดกัน
 *   ค่าเริ่มต้น: 226 ยิงจุดตาย = สุ่มสลับ Cutin_Kampang_Aim / Cutin_Kampang_Volley (คำแพง actor 3)
 * v1.9.7 style= สีทรานซิชันวิดีโอ: arrow (ค่าเริ่ม ลูกศรทอง+ขนนก) | blade (ดาบไฟทอง-ส้ม ไม่มีหัวลูกศร + ลูกไฟ)
 *   | spirit (เส้นฟ้าวิญญาณ + ควันผี) ; 233 ฟันคันคาก = Cutin_Khankhak_Blade (blade)
 *   147 เงามืด I (บุญมา actor 4) = Cutin_Boonma_Spirit (spirit)
 * v1.9.8 style=water (เส้นฟ้าน้ำ + หยดน้ำกระเซ็น + ไอหมอก) ; 306 ฟันวารีคันคาก = Cutin_Khankhak_Water (water)
 * v1.9.9 ละอองเรืองแสง (glow) ลอยขึ้น-ขยายตัว ทับวิดีโอตลอดคัตอิน + พุ่งตอนจบ: blade = แดง (233 ฟันเพลิงคันคาก) | water = ฟ้า-น้ำเงิน (306)
 * v1.9.17 OutdoorSkills/IndoorMaps: สกิล 316 ใช้ไม่ได้ในอาคาร/ดันเจี้ยน (สีจางในเมนูสกิล) ; WaterMaps (เมืองบาดาล 053–057): ใช้ได้แต่ปาร์ตี้โดนไฟฟ้า 50% คนละครั้ง
 * v1.9.17 ฉากบนฟ้าขยับมากขึ้น (ลอยโยก/ส่าย/กล้องสั่น/สายฟ้าแตกกิ่งพาดฟ้าเข้าลูกโป่ง) → สายฟ้ารวมที่ลูกโป่ง + แฟลช → ชี้มือลงปล่อยสายฟ้าลงข้างล่าง
 * v1.9.17 เส้นแสงแนวตั้งทั้งจอ (แบบ VisuMZ Cutin): ช่วงชาร์จไหลขึ้น สว่างตามเกจ / ช่วงปล่อยพุ่งลง
 * v1.9.17 TRP_ParticleMZ: thunder_w ทั่วฟ้า + เมฆ cloud_w/cloud_shadow_w ช่วงชาร์จพลังในฉากบนฟ้า (ชั้น screen) ; cutfx=thunder จะเพิ่ม thunder_w2 ทับคัตอิน
 * v1.9.17 316 ใช้ cutfx=flash (แฟลชเหลือง + แถบสั่น ไม่มีสายฟ้าในคัตอิน ตามที่ผู้ใช้ขอ)
 * v1.9.17 ShotMap cutfx=thunder: คัตอินแถบเฉียงมีสายฟ้าขาวฟ้าฟาดผ่าน + แฟลชเหลือง + แถบสั่น (316)
 * v1.9.17 ทรานซิชันหมอกทอง + แฟลช: คัตอิน → ท่าร่าย → วิดีโอ → ฉากบนฟ้า (316)
 * v1.9.19 สกิลสายฟ้า (skind=thunder) ปิดท้าย: สายฟ้ายักษ์ลงกลางกลุ่มศัตรู + จอขาวทั้งฉาก + สั่นแรง + ศัตรูโดนช็อต แฟลชขาว/ดำสลับ สั่นโยก ~0.9 วิ
 * v1.9.20 สายฟ้าปิดท้าย: แสงระเบิดขึ้นจากพื้นใต้ศัตรู → จอขาวค้าง ~2 วิ → เฟดกลับ
 * v1.9.21 (316) ลูกบอลสายฟ้าที่อกพญาปลวกโตตามจำนวนครั้งที่กด E (เฉพาะฉากบนฟ้า): พองทุกครั้งที่กด, 3 ระดับ (เงินเทา → เงินอ่อน → ขาว),
 *         ข้ามระดับมีวงแสง + เสียง, เต็มขึ้น "MAX!", สายฟ้าที่ชี้ลงยิงออกจากบอล (ไม่โยนบอล) ; ฉากฟาดศัตรูเหมือน v1.9.20
 *         (ผู้ใช้ 3 พ.ย.: บอลอยู่หน้าอก ไม่ใหญ่มาก สีขาวเงิน → รัศมี 10–32 px, ขาวเงินทุกระดับ)
 *         แล้วค่อยลด HP ฮิตสุดท้าย (ตัวเลขดาเมจ + ศัตรูโดนช็อต + สั่น) — FIN_* ในโค้ด
 *         + ฉากบนฟ้า: สายฟ้าแลบแปล๊บ ๆ รอบตัวพญาปลวก (แรงขึ้นตามเกจชาร์จ/ตอนกด) ไม่ให้ดูเป็นภาพนิ่ง
 *         + ระหว่างจอขาว: เสียงฟ้าผ่าก้องเป็นเอคโค่ (ซ้ำเบาลงเรื่อย ๆ สลับซ้าย-ขวา) + เงาสายฟ้าจาง ๆ ตามจังหวะ — FIN_ECHO
 *         + ตอนเฟดกลับ ศัตรูที่ยังรอดลด HP พร้อมกันทุกตัว: แบ่งดาเมจให้ทุกตัวมีส่วนแบ่ง "ปิดท้าย" 1 ส่วน
 *           (รวมดาเมจต่อตัวเท่าเดิม แค่ย้ายส่วนหนึ่งมาลงตอนปิดท้าย)
 * v1.9.18 316: คัตอินใช้ของ Torigoya (Tween, ภาพ Cutin_Khankhak_Frog → Cutin_Khankhak_Anim ธีมทอง เหมือนสกิล 233/306)
 *   MovieMap precast=1 + คัตอิน Torigoya: รอคัตอินจบ → หมอกทอง+แฟลช → ท่าร่ายบนสนาม → วิดีโอ
 *   มูฟวี่ช่วงคันคากร่ายเหลือ 5 วิ (การ์ตูนใหม่ โจงกระเบนเขียว, เสียงดนตรี+เวท ไม่มีเสียงพูด) → SE ถ้ำเฟรม 300, พญาปลวกเฟรม 960
 * v1.9.17 มูฟวี่ 316 = คันคากร่าย 10 วิ (LR_SummonKK) → หมอกทอง → พญาปลวกในถ้ำ 11 วิ (LR_SummonCave เฟรม 600) → หมอกทอง → Seedance 30 วิ (LR_SummonTK เฟรม 1260) ; outcut=1 จบแล้วตัดเข้าฉากบนฟ้าทันที ; เพลง 02_Brave เสียง 100
 * v1.9.16 ShotMap bgm=ชื่อ:เสียง:pitch = เพลงเฉพาะท่า (316 = 02_Brave) ; sbg= พื้นหลังฉากบนฟ้า
 * v1.9.16 ฉากบนฟ้า (ssky) วางบนฉากในพิกัดจอ — แก้ภาพเยื้องไปมุมขวาล่างเมื่อกล้อง VisuMZ ขยับ
 * v1.9.15 คัตอินวิดีโอทุกอัน: เต็มจอ (MovieBar 0) และกดข้ามไม่ได้ (MovieSkip false)
 * v1.9.15 ssky=1 (316): ฉากบนฟ้า = พญาปลวกลอยกลางเมฆเคลื่อน ฟ้าผ่าเข้าตัว → กด E รัว ๆ (มือถือ: แตะรัว ๆ) ชาร์จดาเมจสูงสุด x1.6
 *         → ยิงสายฟ้าลงข้างล่าง → ตัดกลับมาที่ศัตรู สายฟ้าฟาดลงมาจากฟ้า (ไม่เห็นพญาปลวกบนสนาม)
 * v1.9.14 MovieMap precast=1: ลำดับ = คัตอินภาพ (แถบเฉียง) → ตัวการ์ตูนคนร่ายท่าร่าย (เฟรม 0–2) บนสนาม → วิดีโอ → ท่าต่อ
 *         (316: คัตอิน → คันคากจิบิร่าย → วิดีโอคันคาก+พญาปลวก → พญาปลวกจิบิ → แอนิเมชัน)
 * v1.9.13 316 ตามสตอรีบอร์ดผู้ใช้: คัตอิน = คันคากสวดแล้วสลายเป็นละอองทอง → คลิป Seedance พญาปลวก (มีเสียง LR_SummonTK)
 *         ต่อจากวิดีโอ: ไม่เห็นคันคาก (หายไปแล้ว) พญาปลวกจิบิลอยอยู่ ฟาดสายฟ้าลงพื้น แล้วคอมโบ 1316→1317 (Thunder 1/2 ขาวฟ้า)
 *         สายฟ้าของพญาปลวกเป็นสีขาวฟ้าทั้งหมด ; กดข้ามวิดีโอ = หยุดเสียง SE ของวิดีโอด้วย
 * v1.9.12 316 คัตอินยาว ~30 วิ (สวด → อาณาจักรปลวกมืด → พญาปลวกลอยจากรัง → ฟ้าผ่าลูกโป่ง → ยิงสายฟ้าใส่กล้อง) กด Enter ข้ามได้ ; ต่อด้วยสวดสั้น ๆ แล้วเรียก
 * v1.9.12 316 คอมโบสายฟ้าทั้งแมพ: ศัตรูทุกตัวโดน 1–3 ฮิต (แอนิเมชัน 369 Thunder1 ต่อด้วย 370 Thunder2)
 * v1.9.11 ShotMap 316 คันคากสวดคาถา (TT_Chibi_1001_Chant) → พญาปลวกนั่งเก้าอี้ลูกโป่งลอยลงมาฟาดสายฟ้า (skind=thunder)
 * v1.9.10 316 อัญเชิญพญาปลวก (คันคาก actor 1) = Summon_TermiteKing (spirit) — คันคากสวดคาถา → พญาปลวกผุด + สายฟ้า
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("LR_ChibiStrike");
    const SCALE = Number(P.Scale || 1.3) || 1.3;
    const STRIKE_F = Number(P.StrikeFrame === undefined ? 2 : P.StrikeFrame);
    const HIDE_UI = String(P.HideUI) !== "false";
    const DIM = Number(P.Dim === undefined ? 240 : P.Dim);
    const SOLO = String(P.Solo) !== "false";
    const ZOOM = Number(P.Zoom === undefined ? 1.5 : P.Zoom) || 1;
    const CHARGE = String(P.Charge) !== "false";
    const BGM_NAME = String(P.Bgm || "");
    const WARP_ANIM = Number(P.WarpAnim === undefined ? 618 : P.WarpAnim) || 0;
    const WARP_SE = String(P.WarpSe || "Wind7"), HIT_SE = String(P.HitSe || "Sword4");
    const HIT_ANIM = Number(P.HitAnim || 0) || 0;
    const USE_CAM = String(P.Camera) !== "false";
    const CAM_ANGLE = P.CamAngle === undefined || P.CamAngle === "" ? 1 : Number(P.CamAngle) || 0;
    const CAM_SWING = P.CamSwing === undefined || P.CamSwing === "" ? 0.2 : Number(P.CamSwing) || 0;
    const USE_CUT = String(P.Cutin) !== "false";
    const MIX = String(P.Mix) !== "false";
    const CUT_COLOR = parseInt(String(P.CutinColor || "ffd060").replace("#", ""), 16) || 0xffd060;
    const CUT_SE = String(P.CutinSe === undefined ? "Flash2" : P.CutinSe);
    const CUT_SWITCH = Number(P.CutinSwitch || 26) || 26;
    // v1.7 กดตามจังหวะ + ดาเมจทุกครั้งที่ฟัน
    const TIMED = String(P.TimedHit) !== "false", PER_HIT = String(P.PerHitDamage) !== "false";
    const GOOD_B = Number(P.GoodBonus === undefined ? 10 : P.GoodBonus) / 100, PERF_B = Number(P.PerfectBonus === undefined ? 20 : P.PerfectBonus) / 100;
    // v1.9.21b (ผู้ใช้: "สกิลไม่ค่อยสมูท ทำให้กดจังหวะยาก") ขยายช่วงกด: เป๊ะ ±3→±5 , ก่อน 8→10 , หลัง 4→6 เฟรม ; วงหด 30→40 เฟรม (เห็นนานขึ้น)
    const W_PERF = Number(P.PerfectWindow === undefined ? 5 : P.PerfectWindow), W_EARLY = Number(P.EarlyWindow === undefined ? 10 : P.EarlyWindow), W_LATE = Number(P.LateWindow === undefined ? 6 : P.LateWindow);
    const PP = PluginManager.parameters("LR_Parry");
    const BTN_IMG = (Utils.isMobileDevice() && PP.ImageTouch) ? PP.ImageTouch : (PP.Image || "Parry_Enter");
    const APPROACH = 40;
    // "ภาพ1;ภาพ2" หรือ "ภาพ@2" → [{file, n, i}]
    const cutFrames = spec => {
        const out = [];
        String(spec || "").split(";").map(x => x.trim()).filter(Boolean).forEach(x => {
            const m = /^(.+?)@(\d+)$/.exec(x), f = m ? m[1] : x, n = m ? Number(m[2]) : 1;
            for (let i = 0; i < n; i++) out.push({ file: f, n, i });
        });
        return out;
    };
    const CUTMAP = {};
    String(P.CutinPictures === undefined ? "1=Cutin_Khankhak_Frog" : P.CutinPictures).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*(.+?)\s*$/.exec(t); if (m) CUTMAP[Number(m[1])] = m[2];
    });
    const WMAP = {};
    String(P.WeaponMap === undefined ? "6=Cards/TT_Chibi_1001_Atk@5>126|2=Cards/TT_Chibi_1001_Sword@5>131" : P.WeaponMap).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*([^@>]*)(?:@(\d+))?(?:>(\d+))?\s*$/.exec(t);
        if (m) WMAP[Number(m[1])] = { file: m[2].trim(), frames: Number(m[3] || 1), anim: Number(m[4] || 0) };
    });
    const MAP = {};
    String(P.SkillMap === undefined ? "233=Cards/TT_Chibi_1001_Atk@5:4" : P.SkillMap).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*([^@:]+)(?:@(\d+))?(?::(\d+))?\s*$/.exec(t);
        if (m) MAP[Number(m[1])] = { file: m[2].trim(), frames: Number(m[3] || 1), hits: Number(m[4] || 4) };
    });
    // v1.9 ท่ายิง/ร่ายระยะไกล
    const HIT_FLASH = String(P.HitFlash === undefined ? "255,200,60,150" : P.HitFlash).split(",").map(Number);
    // v1.9.3 ภาพแถวเฟรมแบบ MV: "ไฟล์@คอลัมน์xแถว*จำนวน"
    const sheetSpec = v => { const m = /^\s*([^@]+?)\s*(?:@(\d+)x(\d+)(?:\*(\d+))?)?\s*$/.exec(String(v || "")); if (!m || !m[1]) return null; const c = Number(m[2] || 1), r = Number(m[3] || 1); return { file: m[1], cols: c, rows: r, n: Number(m[4] || c * r) }; };
    const AURA = sheetSpec(P.ChargeAura === undefined ? "Cards/TT_FX_FrogAura@5x3*15" : P.ChargeAura);
    const BURST = sheetSpec(P.PerfectBurst === undefined ? "Cards/TT_FX_SlashBurst@5x3*15" : P.PerfectBurst);
    const CPOSE = {};
    String(P.ChargePose === undefined ? "233=Cards/TT_Chibi_1001_Charge@5" : P.ChargePose).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*([^@]+?)\s*(?:@(\d+))?\s*$/.exec(t); if (m) CPOSE[Number(m[1])] = { file: m[2], n: Number(m[3] || 1) };
    });
    // ตั้งเฟรม i ของภาพแถวเฟรมให้สไปรต์
    // v1.9.4 ออร่าแบบลื่น: 2 สไปรต์ไล่ภาพ (ADD) ; เฟรม 0–4 โตขึ้น, 5–9 วนไป-กลับ, 10–14 จาง ; ช่องละ AURA_P เฟรมเกม
    const AURA_P = 3;
    const makeAura = (parent, at, file, x, y, sc) => {
        const bmp = ImageManager.loadPicture(file), mk = () => { const s = new Sprite(bmp); s.anchor.set(0.5, 0.74); s.x = x; s.y = y; s.scale.set(sc); s.blendMode = PIXI.BLEND_MODES.ADD; return s; };
        const a = mk(), b = mk(); parent.addChildAt(b, Math.max(0, at)); parent.addChildAt(a, Math.max(0, at)); a.opacity = b.opacity = 0;
        return { a, b, base: 255 };
    };
    const auraLoopIndex = t => { const intro = 5 * AURA_P; if (t < intro) return t / AURA_P; const u = ((t - intro) / AURA_P) % 8; return 5 + (u <= 4 ? u : 8 - u); };
    const showAura = (A, sh, fi) => {
        const i = Math.max(0, Math.min(sh.n - 1, Math.floor(fi))), j = Math.min(sh.n - 1, i + 1), fr = Math.max(0, Math.min(1, fi - i));
        setSheetFrame(A.a, sh, i); setSheetFrame(A.b, sh, j);
        A.a.opacity = A.base * (1 - fr); A.b.opacity = A.base * fr;
    };
    const killAura = A => { if (!A) return; [A.a, A.b].forEach(s => s.parent && s.parent.removeChild(s)); };
    const setSheetFrame = (spr, sh, i) => { const b = spr.bitmap; if (!b || !b.isReady() || !b.width) return; const w = Math.floor(b.width / sh.cols), h = Math.floor(b.height / sh.rows); i = Math.max(0, Math.min(sh.n - 1, i)); spr.setFrame((i % sh.cols) * w, Math.floor(i / sh.cols) * h, w, h); };
    const SHOT_D = Number(P.ShotDistance === undefined ? 330 : P.ShotDistance) || 330;
    const SHOT_Z = Number(P.ShotZoom === undefined ? 1.25 : P.ShotZoom) || 1;
    const parseShot = spec => {
        const parts = String(spec || "").trim().split(/\s+/), m = /^([^@]+)(?:@(\d+))?$/.exec(parts.shift() || "");
        if (!m) return null;
        const o = { file: m[1].trim(), frames: Number(m[2] || 5), hits: 1, shot: true, dur: [10, 10, 24], muzzle: [5, 30], proj: "", hit: "", hitN: 1, anim: 0, lead: 0, se: "", travel: 12, far: false };
        for (const kv of parts) {
            const i = kv.indexOf("="); if (i < 0) continue;
            const k = kv.slice(0, i).toLowerCase(), v = kv.slice(i + 1);
            if (k === "dur") o.dur = v.split(",").map(Number).filter(n => n >= 0);
            else if (k === "muzzle") o.muzzle = v.split(",").map(Number);
            else if (k === "charge") o.charge = v.split(",").map(Number);
            else if (k === "chargefx") o.chargefx = sheetSpec(v);
            else if (k === "chargesc") o.chargesc = Number(v) || 0.5;
            else if (k === "aura") o.aura = sheetSpec(v);
            else if (k === "aurasc") o.aurasc = Number(v) || 1;
            else if (k === "proj") o.proj = v;
            else if (k === "hit") { const h = /^([^@]*)(?:@(\d+))?$/.exec(v); o.hit = h ? h[1] : ""; o.hitN = h && h[2] ? Number(h[2]) : 1; }
            else if (k === "anim") o.anim = Number(v) || 0;
            else if (k === "lead") o.lead = Number(v) || 0;
            else if (k === "hits") o.hits = Math.max(1, Number(v) || 1);
            else if (k === "se") o.se = v;
            else if (k === "se2") o.se2 = v;   // v1.9.22 เสียงที่สองตอนปล่อย (เช่น ปิ้ว Wind4) — ตรงจังหวะลูกศรออกจากคันพอดี
            else if (k === "hitse") o.hitse = v.split(",").filter(Boolean);
            else if (k === "perfect") o.perfectAnim = Number(v) || 0;
            else if (k === "travel") o.travel = Math.max(4, Number(v) || 12);
            else if (k === "far") o.far = v !== "0" && v !== "false";
            else if (k === "face") o.faceR = /^r/i.test(v);   // v1.9.6 face=right = ยิงหันขวา (ตรงกับคัตอินภาพ/วิดีโอ) ; ใช้กับ far=1
            else if (k === "aurafront") o.aurafront = v !== "0" && v !== "false";   // v1.9.5
            else if (k === "candle") o.candle = v !== "0" && v !== "false";
            else if (k === "summon") o.summon = sheetSpec(v);
            else if (k === "shits") { const r = v.split("-").map(Number); const a = Math.max(1, r[0] || 1); o.shits = [a, Math.max(a, r[1] || a)]; }
            else if (k === "sanim") o.sanim = Number(v) || 0;
            else if (k === "bleed") o.bleed = Number(v) || 0;
            else if (k === "sall") o.sall = v !== "0" && v !== "false";
            else if (k === "skind") o.skind = v.toLowerCase();   // v1.9.11 thunder = พญาปลวกสายฟ้า
            else if (k === "sdist") o.sdist = Number(v) || 1;
            else if (k === "ssky") o.ssky = v !== "0" && v !== "false";   // v1.9.15 ฉากบนฟ้า + กด E ชาร์จ
            else if (k === "cutfx") o.cutfx = String(v).toLowerCase();   // v1.9.17 thunder = สายฟ้าฟาดรอบแถบคัตอิน + แฟลชเหลือง
            else if (k === "sbg") o.sbg = v;   // v1.9.16 ภาพพื้นหลังฉากบนฟ้า (img/pictures)
            else if (k === "bgm") { const q = v.split(":"); o.bgm = { name: q[0], volume: Number(q[1] || 90), pitch: Number(q[2] || 100), pan: 0 }; }   // v1.9.16 เพลงเฉพาะท่า (เริ่มพร้อมคัตอิน จบท่า = กลับเพลงต่อสู้เดิม)
            else if (k === "sper") o.sper = v !== "0" && v !== "false";   // v1.9.12 ฮิตต่อศัตรูแต่ละตัว
            else if (k === "sanim2") o.sanim2 = Number(v) || 0;
            else if (k === "sdelay") o.sdelay = Math.max(1, Number(v) || 10);
        }
        return o;
    };
    const SHOT = {};
    String(P.ShotMap === undefined ? "226=Cards/TT_Chibi_1003_Shot@5 dur=10,10,44 muzzle=5,36 charge=5,36 chargefx=Cards/TT_FX_ChargeOrb@5x3*13 chargesc=0.42 aura=Cards/TT_FX_KampangAura@5x3*15 aurasc=1.3 aurafront=1 proj=Cards/TT_Chibi_FireArrow hit=Cards/TT_Chibi_ArrowHit@5 anim=578 hitse=Fire2,Explosion2 perfect=574 se=Crossbow se2=Wind4 far=1 face=right;147=Cards/TT_Chibi_1004_Cast@5 dur=20,10,34 muzzle=8,31 charge=47,9 candle=1 aura=Cards/TT_FX_BoonmaAura@5x3*15 aurasc=1.3 aurafront=1 summon=Cards/TT_Chibi_Ghoul@5x2 shits=2-4 sall=1 sanim=140 bleed=290 se=Fire1;316=Cards/TT_Chibi_1001_Chant@5 dur=14,22,30 muzzle=50,30 charge=50,58 aura=Cards/TT_FX_FrogAura@5x3*15 aurasc=1.2 aurafront=1 summon=Cards/TT_Chibi_TermiteKing@5x2 skind=thunder ssky=1 cutfx=flash sbg=Summon_SkyBG bgm=02_Brave:100 sdist=1.3 shits=1-3 sper=1 sall=1 sanim=1316 sanim2=1317 sdelay=10 bleed=571 se=Thunder1" : P.ShotMap)
        .split(";").forEach(t => { const m = /^\s*(\d+)\s*=\s*(.+)$/.exec(t); if (m) { const o = parseShot(m[2]); if (o) SHOT[Number(m[1])] = o; } });
    const CUTANIM = {};
    String(P.CutinAnim === undefined ? "1=Cutin_Khankhak_Anim@3" : P.CutinAnim).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*(.+?)\s*$/.exec(t); if (m) CUTANIM[Number(m[1])] = m[2];
    });
    window.LR_ChibiStrike = { SHOT, CUTANIM, parseShot };
    const rollHits = o => {   // v1.9.5 ; v1.9.12 sper = สุ่มจำนวนฮิตต่อศัตรูแต่ละตัว แล้วเรียงเป็นรอบ ๆ (คอมโบทั้งแมพ)
        if (!o || !o.shits) return o;
        const roll = () => o.shits[0] + Math.floor(Math.random() * (o.shits[1] - o.shits[0] + 1));
        const alive = o.sper && typeof $gameTroop !== "undefined" && $gameTroop ? $gameTroop.aliveMembers() : [];
        if (!alive.length) { o.hits = roll(); o.tplan = null; o.tcount = null; return o; }
        const cnt = new Map(alive.map(e => [e, roll()])), plan = [];
        for (let r = 0; r < o.shits[1]; r++) { const rd = alive.filter(e => cnt.get(e) > r); for (let i = rd.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rd[i], rd[j]] = [rd[j], rd[i]]; }
            if (plan.length && rd.length > 1 && rd[0] === plan[plan.length - 1]) rd.push(rd.shift()); plan.push(...rd); }
        if (finOf(o, true) && plan.length) { const lastT = plan[plan.length - 1]; o.tfin = alive.filter(e => e !== lastT); for (const e of o.tfin) cnt.set(e, cnt.get(e) + 1); } else o.tfin = null;   // v1.9.20 ส่วนแบ่งปิดท้ายของตัวอื่น
        o.tplan = plan; o.tcount = cnt; o.hits = plan.length; return o;
    };
    const baseInfo = item => {
        if (!item || !DataManager.isSkill(item)) return null;
        const n = item.note || "", m = /<Chibi Strike:\s*([^@>]+)(?:@(\d+))?\s*>/i.exec(n);
        if (m) { const h = /<Chibi Strike Hits:\s*(\d+)\s*>/i.exec(n); return { file: m[1].trim(), frames: Number(m[2] || 1), hits: h ? Number(h[1]) : 4 }; }
        const ms = /<Chibi Shot:\s*([^>]+)>/i.exec(n);
        if (ms) return rollHits(parseShot(ms[1]));
        return MAP[item.id] || (SHOT[item.id] ? rollHits(Object.assign({}, SHOT[item.id], { dur: SHOT[item.id].dur.slice(), muzzle: SHOT[item.id].muzzle.slice() })) : null);
    };
    // v1.4 เลือกท่า+แอนิเมชันตอนโดนตามอาวุธที่ถือ (คทา 126 / ดาบ 131)
    const infoOf = (item, subj) => {
        const b = baseInfo(item);
        if (!b) return null;
        const n = item.note || "", ha = /<Chibi Strike Hit Anim:\s*(\d+)\s*>/i.exec(n);
        const info = Object.assign({ anim: ha ? Number(ha[1]) : HIT_ANIM }, b);
        const cn = /<Chibi Strike Cutin:\s*([^>]+)>/i.exec(n);
        // v1.6.1 ถ้า TorigoyaMZ_SkillCutIn ตั้งคัตอินให้สกิลนี้แล้ว → ไม่เล่นคัตอินในตัว (รอของ Torigoya แทน)
        const tori = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.CutInManager;
        const toriHas = !!(tori && subj && subj.isActor && subj.isActor() && tori.getConfigByActor(subj, item).length);
        const aid = subj && subj.isActor && subj.isActor() ? subj.actorId() : 0;
        info.cutin = USE_CUT && !toriHas && !/<fesStyleCutin>/i.test(n) ? (cn ? cn[1].trim() : (aid ? CUTANIM[aid] || CUTMAP[aid] || "" : "")) : "";
        info.tori = toriHas;   // v1.9.18 สกิลนี้ใช้คัตอิน Torigoya (Tween)
        info.skillName = item.name; info.skillId = item.id;
        if (info.shot) { info.vars = []; return info; }   // v1.9 ท่ายิง: ไม่สลับอาวุธ
        const ws = subj && subj.isActor && subj.isActor() ? subj.weapons() : [];
        let held = null;
        for (const w of ws) {
            const e = w && WMAP[w.wtypeId];
            if (!e) continue;
            held = e;
            if (e.file) { info.file = e.file; info.frames = e.frames; }
            if (e.anim && !ha) info.anim = e.anim;
            break;
        }
        // v1.6 ผสมอาวุธ: ท่าแต่ละครั้งวนตามรายการ (อาวุธที่ถือก่อน)
        info.vars = [{ file: info.file, frames: info.frames, anim: info.anim }];
        const mix = /<Chibi Strike No Mix>/i.test(n) ? false : (/<Chibi Strike Mix>/i.test(n) || MIX);
        if (mix) for (const k in WMAP) { const e = WMAP[k]; if (e !== held && e.file && e.file !== info.file) info.vars.push({ file: e.file, frames: e.frames, anim: ha ? info.anim : (e.anim || info.anim) }); }
        return info;
    };
    const se = name => AudioManager.playSe({ name, volume: 90, pitch: 100 + Math.floor(Math.random() * 20 - 10), pan: 0 });
    // v1.9.1 คัตอิน Torigoya แบบหลายเฟรม: แทนภาพตัวละครด้วยภาพแถวเฟรม แล้วเปลี่ยนเฟรมตามเวลา (ยิ้ม → จริงจัง → คำราม)
    {
        const TFR = {};
        String(P.TorigoyaFrames === undefined ? "Cutin_Khankhak_Frog=Cutin_Khankhak_Anim@3 x=175 y=40 scale=1.45 at=0,12,24 theme=gold;Cutin_Kampang_Anim=Cutin_Kampang_Anim@3 x=-90 y=80 scale=1.45 at=0,12,24 theme=brown;Cutin_Boonma_Anim=Cutin_Boonma_Anim@3 x=-195 y=70 scale=1.3 at=0,12,24 theme=indigo;Cutin_DokChan_Anim=Cutin_DokChan_Anim@3 x=-130 y=122 scale=1.3 at=0,12,24 theme=green;Cutin_TidKhoon_Anim=Cutin_TidKhoon_Anim@3 x=40 y=110 scale=1.0 rot=0.45 at=0,12,24 theme=red" : P.TorigoyaFrames).split(";").forEach(t => {
            const m = /^\s*([^=]+?)\s*=\s*([^@\s]+)(?:@(\d+))?(.*)$/.exec(t); if (!m) return;
            const e = { file: m[2], n: Number(m[3] || 1), x: 0, y: 0, scale: 1, at: [0] };
            (m[4] || "").trim().split(/\s+/).forEach(kv => { const q = kv.split("="); if (q.length < 2) return;
                if (q[0] === "x") e.x = Number(q[1]) || 0; else if (q[0] === "y") e.y = Number(q[1]) || 0;
                else if (q[0] === "scale") e.scale = Number(q[1]) || 1; else if (q[0] === "at") e.at = q[1].split(",").map(Number);
                else if (q[0] === "theme") e.theme = q[1]; else if (q[0] === "rot") e.rot = Number(q[1]) || 0; });   // v1.9.5 rot = เอียงภาพ (เรเดียน)
            TFR[m[1]] = e;
        });
        const W = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.Sprite_CutInWoss;
        // ธีมสีแถบ: gold = ทอง (พื้นน้ำตาลทอง, ลายวิ่งโทนทอง, ขอบทอง)
        const THEMES = { gold: { c1: "#2b1600", c2: "#f2b632", back: [140, 70, -120, 0], border: [110, 70, -40, 0], flash: [255, 210, 80] },
                         brown: { c1: "#1a0d05", c2: "#8b5a2b", back: [90, 30, -70, 0], border: [80, 40, -20, 0], flash: [255, 255, 255] },
                         indigo: { c1: "#07081f", c2: "#3e4bb8", back: [-50, -30, 100, 0], border: [-10, 0, 110, 0], flash: [180, 190, 255] },   // v1.9.5 บุญมา
                         green: { c1: "#071a0c", c2: "#4f9e3c", back: [-50, 60, -50, 0], border: [-10, 80, -20, 0], flash: [200, 255, 170] },    // ดอกจาน
                         red: { c1: "#220303", c2: "#c4321f", back: [130, -40, -70, 0], border: [120, -10, -40, 0], flash: [255, 170, 120] } };  // ทิดคูณ
        // v1.9.3 เพิ่ม config คัตอินให้ Torigoya จากโค้ด (actorId:skillId=ภาพ)
        const TP = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.parameter;
        if (TP && Array.isArray(TP.actorConfig)) {
            String(P.TorigoyaAdd === undefined ? "3:226=Cutin_Kampang_Anim|4:147=Cutin_Boonma_Anim|9:56=Cutin_DokChan_Anim|10:198=Cutin_TidKhoon_Anim|1:316=Cutin_Khankhak_Frog" : P.TorigoyaAdd).split("|").forEach(t => {
                const m = /^\s*(\d+)\s*:\s*(\d+)\s*=\s*(.+?)\s*$/.exec(t); if (!m) return;
                const a = Number(m[1]), k = Number(m[2]);
                if (TP.actorConfig.some(c => c.actorId === a && c.skillId === k)) return;   // มีใน Plugin Manager แล้ว ใช้อันนั้น
                TP.actorConfig.push({ base: "", actorId: a, skillId: k, render: "", picture: m[3], pictureX: 0, pictureY: 0, pictureScale: 1, advanced: "",
                    backColor1: "", backColor2: "", backTone: { isUse: false, red: -128, green: -128, blue: 128 }, borderTone: { isUse: false, red: 0, green: 0, blue: 0 },
                    backImage1: "", backImage2: "", borderImage: "", borderBlendMode: "", sound: { name: "", volume: 90, pitch: 100, pan: 0 }, note: "", meta: {} });
            });
        }
        const themeOf = sp => { const e = sp.params && TFR[sp.params.picture]; return e && THEMES[e.theme] || null; };
        if (W) {
            const B = Torigoya.SkillCutIn.Sprite_CutInBase || W;
            [["getBackColor1", "c1"], ["getBackColor2", "c2"], ["getBackTone", "back"], ["getBorderTone", "border"]].forEach(([fn, key]) => {
                const _o = W.prototype[fn] || B.prototype[fn];
                if (!_o) return;
                W.prototype[fn] = function() { const t = themeOf(this); return t ? (Array.isArray(t[key]) ? t[key].slice() : t[key]) : _o.call(this); };
            });
        }
        if (W && W.prototype._createCharacterInnerSprite) {
            const _ci = W.prototype._createCharacterInnerSprite;
            W.prototype._createCharacterInnerSprite = function() {
                const e = this.params && TFR[this.params.picture];
                if (!e) return _ci.call(this);
                const bmp = ImageManager.loadPicture(e.file), sp = new Sprite(bmp);
                sp.anchor.x = sp.anchor.y = 0.5;
                sp.x = (this.params.pictureX || 0) + e.x; sp.y = (this.params.pictureY || 0) + e.y;
                sp._lrBase = (this.params.pictureScale || 1) * e.scale; sp.scale.x = sp.scale.y = sp._lrBase; sp.rotation = e.rot || 0;
                sp._lrE = e; sp._lrF = 0;
                sp._lrSet = i => { sp._lrF = i; if (bmp.isReady() && bmp.width) { const fw = Math.floor(bmp.width / e.n); sp.setFrame(fw * i, 0, fw, bmp.height); } };
                sp._lrSet(0); if (!bmp.isReady()) bmp.addLoadListener(() => sp._lrSet(sp._lrF));
                (this._lrAnim = this._lrAnim || []).push(sp);
                return sp;
            };
            const _up = W.prototype.onUpdate;
            W.prototype.onUpdate = function() {
                _up.call(this);
                if (!this._lrAnim) return;
                this._lrT = (this._lrT || 0) + 1;
                this._lrAnim.forEach((sp, k) => {
                    const e = sp._lrE; let i = 0;
                    e.at.forEach((t, j) => { if (this._lrT >= t) i = j; });
                    i = Math.min(i, e.n - 1);
                    if (i !== sp._lrF) { sp._lrSet(i); sp._lrPunch = 8; if (k === 0) AudioManager.playSe({ name: "Flash1", volume: 60, pitch: 120, pan: 0 }); }
                    if (sp._lrPunch > 0) sp._lrPunch--;
                    sp.scale.x = sp.scale.y = sp._lrBase * (1 + (sp._lrPunch || 0) * 0.012);
                    const th = THEMES[e.theme], fc = (th && th.flash) || [255, 255, 255];   // แฟลชตอนเปลี่ยนหน้า (สีตามธีม)
                    sp.setBlendColor([fc[0], fc[1], fc[2], Math.round((sp._lrPunch || 0) * 26)]);
                });
            };
        }
    }

    // ---- โหลดภาพไว้ก่อนเข้าสู้ ----
    const _start = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function() {
        _start.call(this);
        // v1.5.1 โหลดภาพทุกอาวุธไว้ก่อน (สลับอาวุธกลางศึกแล้วใช้ได้ทันที)
        for (const k in WMAP) if (WMAP[k].file) ImageManager.loadPicture(WMAP[k].file).smooth = false;
        if (TIMED) ImageManager.loadSystem(BTN_IMG);
        for (const a of $gameParty.members()) for (const sk of a.skills()) { const i = infoOf(sk, a); if (i) { ImageManager.loadPicture(i.file).smooth = false; if (i.cutin) ["CutIn_back1", "CutIn_back2", "CutIn_border", ...cutFrames(i.cutin).map(o => o.file)].forEach(f => ImageManager.loadPicture(f)); if (i.shot) { if (i.proj && i.proj !== "wisp") ImageManager.loadPicture(i.proj); if (i.hit) ImageManager.loadPicture(i.hit).smooth = false; if (i.chargefx) ImageManager.loadPicture(i.chargefx.file); if (i.aura) ImageManager.loadPicture(i.aura.file); if (i.summon) ImageManager.loadPicture(i.summon.file).smooth = false; } } }
        if (AURA) ImageManager.loadPicture(AURA.file); if (BURST) ImageManager.loadPicture(BURST.file);
        for (const k in CPOSE) ImageManager.loadPicture(CPOSE[k].file).smooth = false;
    };

    // ---- โหมดอัตโนมัติ: เริ่มตอนเริ่มใช้สกิล (VisuMZ รอจนท่าจบก่อนเล่นแอนิเมชันสกิลและคิดดาเมจ) ----
    const _startAction = BattleManager.startAction;
    BattleManager.startAction = function() {
        const mv = lrMovieFor(this);   // v1.9.6 คัตอินวิดีโอ: ต่อจากคัตอิน Torigoya (หรือแทน ถ้าปิด MovieAfterCutin)
        if (mv && MOVIE_AFTER) { _startAction.call(this); lrMoviePlay(mv, this); }
        else if (mv) {
            const tp = this.torigoyaSkillCutIn_playCutIn;
            this.torigoyaSkillCutIn_playCutIn = function() {};
            try { _startAction.call(this); } finally { if (tp) this.torigoyaSkillCutIn_playCutIn = tp; else delete this.torigoyaSkillCutIn_playCutIn; }
            lrMoviePlay(mv, this);
        } else _startAction.call(this);
        const act = this._action, sc = SceneManager._scene;
        if (!act || act._lrCSDone || !(sc instanceof Scene_Battle) || !sc._spriteset) return;
        const item = act.item(), info = infoOf(item, act.subject());
        if (!info || /<Chibi Strike Manual>/i.test(item.note || "")) return;
        const tgt = lrFindTarget(act, this._targets);
        if (!tgt) return;
        const bmp = ImageManager.loadPicture(info.file);
        if (!bmp.isReady() || !bmp.width) return;
        lrReadyVars(info);
        act._lrCSDone = true;
        const st = sc._spriteset.lrBeginChibiStrike(tgt, bmp, info, CHARGE && !info.shot);
        if (st) {
            st.queue = info.hits; st.auto = true;
            if (mv && (sc._lrMovPend || sc._lrMov)) st.afterMovie = true;   // v1.9.6 ต่อจากวิดีโอ
            if (PER_HIT && act.isDamage && act.isDamage() || PER_HIT && act.isHpEffect && act.isHpEffect()) {   // v1.7
                const su = act.subject();
                st.act = act; act._lrCSApplied = true; act._lrCSTarget = tgt;
                st.timed = TIMED && su.isActor() && !su.isAutoBattle() && !su.isConfused();
                st.res = []; st.dealt = []; st.total = 0; st.mulSum = 0; st.hitCount = 0;
            }
        }
    };
    const lrReadyVars = info => {   // ใช้เฉพาะภาพที่โหลดเสร็จแล้ว
        info.vars = (info.vars || []).map(v => Object.assign(v, { bmp: ImageManager.loadPicture(v.file) })).filter(v => v.bmp.isReady() && v.bmp.width);
    };
    const lrFindTarget = (act, list) => {
        const subj = act && act.subject();
        const pool = [...(list || []), ...(BattleManager._allTargets || []), ...$gameTroop.aliveMembers()];
        return pool.find(t => t && t.isAlive && t.isAlive() && subj && t.isEnemy() !== subj.isEnemy()) || null;
    };

    // ---- โหมดสั่งเอง (Common Event ของ VisuMZ Action Sequence) : Begin → (Strike + Action Effect) × n → End ----
    PluginManager.registerCommand("LR_ChibiStrike", "Begin", function(a) {
        const sc = SceneManager._scene, act = BattleManager._action;
        if (!(sc instanceof Scene_Battle) || !act) return;
        const info = infoOf(act.item(), act.subject()) || MAP[Object.keys(MAP)[0]];
        const tgt = lrFindTarget(act, BattleManager._targets);
        if (!info || !tgt) return;
        const bmp = ImageManager.loadPicture(info.file);
        if (!bmp.isReady()) return;
        lrReadyVars(info);
        act._lrCSDone = true;
        sc._spriteset.lrBeginChibiStrike(tgt, bmp, info, String(a.charge) !== "false");
    });
    PluginManager.registerCommand("LR_ChibiStrike", "Strike", function(a) {
        const ss = SceneManager._scene && SceneManager._scene._spriteset, st = ss && ss._lrCS;
        if (st) st.queue += Math.max(1, Number(a.count || 1));
    });
    PluginManager.registerCommand("LR_ChibiStrike", "End", function() {
        const ss = SceneManager._scene && SceneManager._scene._spriteset, st = ss && ss._lrCS;
        if (st) st.ending = true;
    });

    // ---- v1.4 กล้อง VisuMZ ActSeqCamera ----
    const camOK = () => USE_CAM && Imported.VisuMZ_3_ActSeqCamera && $gameScreen.setBattleZoom && ConfigManager.battleCamera !== false;
    const camSave = () => {
        const d = $gameScreen.battleCameraData ? $gameScreen.battleCameraData() : {};
        return { x: d.cameraXTarget, y: d.cameraYTarget, ox: d.cameraOffsetXTarget || 0, oy: d.cameraOffsetYTarget || 0,
                 z: d.zoomScaleTarget || 1, an: $gameScreen.getBattleAngle ? $gameScreen.getBattleAngle() : 0 };
    };
    const camRestore = (c, dur) => {
        if (!c || !camOK()) return;
        if (c.x !== undefined) $gameScreen.setBattleCameraPoint(c.x, c.y, dur, "InOutSine");
        $gameScreen.setBattleCameraOffset(c.ox, c.oy, dur, "InOutSine");
        $gameScreen.setBattleZoom(c.z, dur, "InOutSine");
        if ($gameScreen.setBattleAngle) $gameScreen.setBattleAngle(c.an || 0, dur, "InOutSine");
    };

    // ---- ลำดับท่า ----
    const SPOTS = [[150, 0], [-150, -6], [118, -120], [-118, -112], [0, -168], [175, -60], [-175, -50], [60, -150]];
    const T_IN = 7, T_ATK = 22, T_OUT = 7, T_HIT = T_IN + T_ATK + T_OUT, T_FADE = 12, T_CHARGE = 42;

    Spriteset_Battle.prototype.lrBeginChibiStrike = function(target, bmp, info, charge) {
        const sp = this.findTargetSprite ? this.findTargetSprite(target) : null;
        if (!sp) return null;
        if (this._lrCS) this.lrEndChibiStrike();
        const scn = SceneManager._scene;
        const st = this._lrCS = { target, tsp: sp, bmp, info, t: 0, phase: "pre", pt: 0, charge: charge ? T_CHARGE : 0, queue: 0, hit: 0, ht: -1, ending: false, auto: false,
            layerVis: scn._windowLayer ? scn._windowLayer.visible : true };
        const g = sp.getGlobalPosition(new PIXI.Point()), b = sp.getBounds ? sp.getBounds() : null;
        const pf = this._battleField.toLocal(g);
        st.cx = pf.x; st.feet = pf.y;
        if (b && b.height > 8) { const pt = this._battleField.toLocal(new PIXI.Point(g.x, b.y)); st.h = Math.max(60, pf.y - pt.y); st.cx = this._battleField.toLocal(new PIXI.Point(b.x + b.width / 2, g.y)).x; }
        else st.h = 150;
        st.gx = g.x; st.gy = b && b.height > 8 ? b.y + b.height / 2 : g.y - 75;   // จุดซูม (พิกัดจอ)
        if (info.shot) {   // v1.9 ตำแหน่งคนยิง: ขวาของเป้า (ชิดขวาเกิน → ซ้าย กลับภาพ)
            const m = Math.max(0.85, Math.min(1.2, st.h / 170)), D = SHOT_D * m;
            st.side = info.far ? (info.faceR ? -1 : 1) : (st.cx + D + 70 > Graphics.width ? -1 : 1);
            st.sx = st.cx + st.side * D; st.sy = st.feet + 16; st.shotD = D;
            if (info.sall) {   // v1.9.5 เรียกผีโจมตีสุ่มทุกตัว: คนร่ายยืนขวาของศัตรูตัวขวาสุด
                let mx = st.cx;
                for (const e of $gameTroop.aliveMembers()) { const es = this.findTargetSprite(e); if (es) mx = Math.max(mx, this.lrCSGeom(st, es).cx); }
                const lim = this._battleField.toLocal(new PIXI.Point(Graphics.width - 95, 0)).x;
                st.side = 1; st.sx = Math.min(mx + 170 * m, lim); st.shotD = st.sx - st.cx;
            }
            st.projBmp = info.proj && info.proj !== "wisp" ? ImageManager.loadPicture(info.proj) : null;
            st.hitBmp = info.hit ? ImageManager.loadPicture(info.hit) : null;
            if (info.sbg) ImageManager.loadPicture(info.sbg);   // v1.9.16 โหลดพื้นหลังฉากบนฟ้าไว้ก่อน
        }
        const dim = new PIXI.Graphics(); dim.beginFill(0x000000, 1); dim.drawRect(-1600, -1200, Graphics.width + 3200, Graphics.height + 2400); dim.endFill(); dim.alpha = 0;
        // วางใต้ battleField ใน _baseSprite = ฉากหลังมืดทั้งจอ แม้กล้อง VisuMZ แพน/หมุน
        const host = this._baseSprite && this._baseSprite.children.includes(this._battleField) ? this._baseSprite : null;
        if (host) host.addChildAt(dim, host.children.indexOf(this._battleField)); else this._battleField.addChildAt(dim, 0);
        st.dim = dim;
        const f = new Sprite(bmp); f.anchor.set(0.5, 1); f.visible = false; this._battleField.addChild(f); st.spr = f;
        st.fx = []; st.hidden = [];
        if (SOLO) for (const o of [...(info.sall ? [] : (this._enemySprites || [])), ...(this._actorSprites || [])]) if (o && o !== sp && o.renderable) { o.renderable = false; st.hidden.push(o); }   // sall = เห็นศัตรูทุกตัว
        const BG = info.bgm || (BGM_NAME ? { name: BGM_NAME, volume: 90, pitch: 100, pan: 0 } : null);   // v1.9.16 bgm= ต่อสกิล
        if (BG) { st.bgm = AudioManager.saveBgm(); AudioManager.playBgm(BG); }
        return st;
    };
    const _isAnim = Spriteset_Battle.prototype.isAnimationPlaying;
    Spriteset_Battle.prototype.isAnimationPlaying = function() {
        const st = this._lrCS;
        // โหมดสั่งเอง: ว่าง (รอคำสั่งถัดไป) = ไม่บล็อก ให้ VisuMZ ทำ Action Effect ได้
        const busy = st && st.phase !== "pre" && (st.phase === "cut" || st.phase === "in" || st.phase === "out" || st.ht >= 0 || st.queue > 0 || (st.auto && st.phase !== "idle"));
        return !!busy || _isAnim.call(this);
    };
    const _upd = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _upd.call(this);
        if (this._lrCS) this.lrUpdateChibiStrike();
    };

    Spriteset_Battle.prototype.lrUpdateChibiStrike = function() {
        const st = this._lrCS, scn = SceneManager._scene, f = st.spr;
        st.t++; st.pt++;
        if (HIDE_UI && scn._windowLayer && st.phase !== "out") scn._windowLayer.visible = false;
        // เฟส
        if (st.phase === "pre") {   // รอคัตอิน FesStyleCutin (<fesStyleCutin>) เล่นจบก่อน
            const pdc = scn._lrMovPend;
            if (pdc && pdc.o.precast && !pdc.castDone && st.info.shot) {   // v1.9.14 คัตอินภาพ → ท่าร่าย → (วิดีโอเริ่มเอง)
                if (st.info.tori && !st.toriDone) {   // v1.9.18 คัตอิน Torigoya: รอเล่นจบ → หมอกทอง + แฟลช → ท่าร่าย
                    const tc = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.CutInManager, pl = !!(tc && tc.isPlaying());
                    st.toriWait = (st.toriWait || 0) + 1; if (pl) st.toriSeen = true;
                    if ((pl || (!st.toriSeen && st.toriWait < 30)) && st.toriWait < 600) { if (HIDE_UI && scn._windowLayer) scn._windowLayer.visible = false; return; }
                    st.toriDone = true;
                    if (st.info.ssky) { lrMist(10, 40); st.toriMist = 0; }
                }
                if (st.toriMist !== undefined && st.toriMist < 10) { st.toriMist++; return; }   // ให้หมอกขึ้นเต็มก่อนตัวการ์ตูนโผล่
                if (st.info.cutin && !st.cutDone) {
                    if (this.lrCSMakeCutin(st)) { st.cutDone = true; st.preCast = true; st.phase = "cut"; st.pt = 0; return; }
                    st.cutWait = (st.cutWait || 0) + 1;
                    if (st.cutWait < 45) return;
                    st.cutDone = true;
                }
                this.lrCSPreCast(st, pdc);
                return;
            }
            const lw = BattleManager._logWindow;
            const tori = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.CutInManager;
            const fes = (lw && ((lw._methods || []).some(m => /cutin/i.test(m.name)) || lw._lrFesBusy)) || (tori && tori.isPlaying()) || lrMovieHold();   // v1.9.6 รอวิดีโอ (ปล่อยท่าตอนแฟลชขาวท้ายวิดีโอ)
            if (fes && (st.pt < 600 || lrMovieHold())) { if (HIDE_UI && scn._windowLayer) scn._windowLayer.visible = st.layerVis; return; }   // วิดีโอมีตัวจับเวลาของตัวเอง
            if (st.info.cutin && !st.cutDone && st.afterMovie && st.info.skind && st.info.summon) st.cutDone = true;   // v1.9.13 อัญเชิญหลังวิดีโอ: คนอัญเชิญหายไปแล้ว ไม่ขึ้นแถบหน้าคันคาก
            if (st.info.cutin && !st.cutDone) {
                if (this.lrCSMakeCutin(st)) { st.cutDone = true; st.phase = "cut"; st.pt = 0; return; }
                st.cutWait = (st.cutWait || 0) + 1;   // v1.9 รอโหลดภาพคัตอินสูงสุด 45 เฟรม
                if (st.cutWait < 45) return;
                st.cutDone = true;
            }
            this.lrCSStartIn(st);
        }
        if (st.phase === "cut") {
            st.dim.alpha = (DIM / 255) * Math.min(1, st.pt / 24);
            if (st.preCast && !st.mistCut && st.pt >= CUT_OPEN + CUT_HOLD + CUT_CLOSE - 14 && st.info.ssky) { st.mistCut = true; lrMist(14, 46); }   // v1.9.17 ใกล้จบคัตอิน: หมอกทองม้วนเข้า + แฟลช
            if (this.lrCSUpdateCutin(st)) { if (st.preCast) { st.preCast = false; st.phase = "pre"; st.pt = 0; } else this.lrCSStartIn(st); }   // v1.9.14 คัตอินจบ → กลับไปร่ายก่อนวิดีโอ
            return;
        }
        if (st.phase === "in") {
            st.dim.alpha = Math.max(st.dim.alpha, (DIM / 255) * Math.min(1, st.pt / T_FADE));
            // ชาร์จพลัง: แฟลชเหลือง 3 ครั้ง
            const c = st.pt - T_FADE;
            if (st.charge && c >= 0 && c < st.charge && c % 14 === 0) { $gameScreen.startFlash([255, 220, 80, 55], 10); se(c === 28 ? "Saint5" : "Up4"); }
            if (st.charge && AURA && !st.info.shot) this.lrCSChargeAura(st, f, c);   // v1.9.3 ยืนชาร์จบนออร่า
            if (st.act) this.lrCSInput(st);   // v1.7 รับกดตั้งแต่ช่วงชาร์จ (ครั้งแรก)
            if (st.pt >= T_FADE + st.charge) { st.phase = "hits"; st.pt = 0; }
        } else if (st.phase === "hits" || st.phase === "idle") {
            if (st.ht < 0 && st.queue > 0) { st.queue--; st.ht = 0; st.phase = "hits"; }
            if (st.act) this.lrCSInput(st);   // v1.7
            if (st.ht >= 0) {
                if (st.info.shot) this.lrCSDrawShot(st, f, st.hit, st.ht); else this.lrCSDrawHit(st, f, st.hit, st.ht);
                if (st.act) this.lrCSCheckDeal(st);   // v1.7
                st.ht++;
                if (st.ht >= hitLen(st, st.hit)) { st.ht = -1; st.hit++; if (!st.info.shot || st.hit >= st.info.hits) f.visible = false; }
            }
            if (st.ht < 0 && st.queue === 0) {
                if (st.auto || st.ending) { st.phase = "out"; st.pt = 0; if (st.act) this.lrCSSummary(st); if (st.cam) camRestore(st.cam, 24); else if (ZOOM > 1) $gameScreen.startZoom(st.gx, st.gy, 1, 24); }
                else st.phase = "idle";
            }
        } else if (st.phase === "out") {
            st.dim.alpha = (DIM / 255) * Math.max(0, 1 - st.pt / 14);
            if (st.pt >= 14) { this.lrEndChibiStrike(); return; }
        }
        if (st.act) this.lrCSRing(st);   // v1.7
        { const cur = st.fx; st.fx = [];   // v1.9 เอฟเฟกต์ที่เกิดระหว่างอัปเดต (หางกระสุน) ไม่หลุดจากรายการ
          const keep = cur.filter(o => { o.life--; o.update && o.update(o); if (o.life <= 0) { o.s.parent && o.s.parent.removeChild(o.s); return false; } return true; });
          st.fx = keep.concat(st.fx); }
        if (st.flash > 0) { st.flash--; st.tsp.setBlendColor([255, 255, 255, st.flash * 22]); if (!st.flash) st.tsp.setBlendColor([0, 0, 0, 0]); }
    };

    // v1.9.3 ชาร์จก่อนฟัน: ตัวการ์ตูนยืนข้างเป้า (จุดวาร์ปแรก) บนออร่า แล้ววาร์ปเข้าท่าฟัน
    Spriteset_Battle.prototype.lrCSChargeAura = function(st, f, c) {
        if (c < 0) return;
        const [ox, oy] = SPOTS[0], m = Math.max(0.8, st.h / 170), s = SCALE * Math.max(0.8, Math.min(1.4, st.h / 170));
        const x = st.cx + ox * m, y = st.feet + oy;
        if (c === 0) {
            st.aura = makeAura(this._battleField, this._battleField.children.indexOf(f), AURA.file, x, y + 6, 1.25 * s); se("Up4");
        }
        const q = Math.min(1, c / Math.max(1, st.charge));
        if (st.aura) { st.aura.base = 230 + 25 * Math.sin(c * 0.3); showAura(st.aura, AURA, auraLoopIndex(c)); }
        const cp = CPOSE[st.info.skillId], pb = cp && ImageManager.loadPicture(cp.file);
        f.visible = true; f.x = x; f.y = y;
        if (pb && pb.isReady() && pb.width) {   // v1.9.4 ท่าชาร์จหลายเฟรม: ยืน → ชูดาบ → ชี้ดาบ → ตะโกน → พร้อมพุ่ง
            if (f.bitmap !== pb) f.bitmap = pb;
            const cuts = [0, 0.18, 0.36, 0.58, 0.86]; let fi = 0;
            for (let i = 0; i < cp.n; i++) if (q >= (cuts[i] !== undefined ? cuts[i] : i / cp.n)) fi = i;
            const pw = Math.floor(pb.width / cp.n); f.setFrame(fi * pw, 0, pw, pb.height);
            st.bladeSpec = BLADE[cp.file] && BLADE[cp.file][fi] || null;   // v1.9.5 พลังรวมที่ใบดาบ
        } else { const fw = Math.floor(st.bmp.width / st.info.frames); f.setFrame(0, 0, fw, st.bmp.height); }
        f.scale.set(s, s * (1 + Math.sin(c * 0.6) * 0.015)); f.opacity = 255 * Math.min(1, c / 8);
        f.setBlendColor([255, 230, 120, Math.round(22 + 22 * Math.sin(c * 0.5))]);   // v1.9.5 ย้อมทองน้อยลง ให้เห็นดาบ
        if (st.bladeSpec) this.lrCSBladeCharge(st, f, st.bladeSpec, q, c);
        if (c >= st.charge - 1) {   // วาร์ปหายไปเริ่มฟัน
            if (st.blade) { st.blade.clear(); st.blade.visible = false; st.bladeSpec = null; }
            this.lrCSGhost(st, f); f.visible = false; f.setBlendColor([0, 0, 0, 0]);
            if (f.bitmap !== st.bmp) f.bitmap = st.bmp;   // คืนภาพท่าฟัน
            if (st.aura) {   // ช่วงจาง 10–14 ต่อหลังวาร์ป
                const A = st.aura; st.aura = null; const L = 5 * AURA_P;
                st.fx.push({ s: A.a, life: L, update: o => showAura(A, AURA, 10 + (L - o.life) / AURA_P) });
                st.fx.push({ s: A.b, life: L, update: () => {} });
            }
        }
    };
    // v1.9.14 ท่าร่ายก่อนวิดีโอ: ยืน → ไหว้ → สวด (เฟรม 0–2 ไม่มีสายฟ้า) + ประกายทองลอยขึ้น แล้วแสงทองกลืนตัว → วิดีโอ
    const PRECAST = [[0, 10], [1, 16], [2, 44]];
    Spriteset_Battle.prototype.lrCSPreCast = function(st, pd) {
        const f = st.spr, t = pd.ct = (pd.ct || 0) + 1, TOT = PRECAST.reduce((a, b) => a + b[1], 0);
        st.dim.alpha = Math.max(st.dim.alpha, (DIM / 255) * Math.min(1, t / 20));
        const s = SCALE * Math.max(0.85, Math.min(1.25, st.h / 170)) * 0.92, nf = st.info.frames, fw = Math.floor(st.bmp.width / nf);
        let fi = 0, u = t; for (const [fr, n] of PRECAST) { fi = fr; if (u <= n) break; u -= n; }
        let a = 1, sx = 1, sy = 1, white = 0;
        if (t < SHOT_IN) { const q = t / SHOT_IN; a = q; sx = 0.3 + 0.7 * q; sy = 1.4 - 0.4 * q; white = 255 * (1 - q); }
        if (t > TOT - 10) white = 255 * (t - (TOT - 10)) / 10;
        if (st.bmp.isReady() && st.bmp.width) {
            f.visible = true; f.x = st.sx; f.y = st.sy + Math.sin(t * 0.12) * 1.5;
            f.setFrame(fi * fw, 0, fw, st.bmp.height); f.scale.set(s * sx * st.side, s * sy); f.opacity = 255 * a;
            f.setBlendColor([255, 232, 160, Math.round(white)]);
        }
        if (t === 1) {
            AudioManager.playSe({ name: "Magic4", volume: 65, pitch: 90, pan: 0 });
            const ring = new PIXI.Graphics(); ring.x = st.sx; ring.y = st.sy; ring.blendMode = PIXI.BLEND_MODES.ADD; this._battleField.addChild(ring);
            st.fx.push({ s: ring, life: TOT + 6, update: o => { const q = Math.min(1, (TOT + 6 - o.life) / 16), p = 0.75 + 0.25 * Math.sin(o.life * 0.3); o.s.clear(); o.s.lineStyle(3, 0xffd36a, 0.85 * q * p); o.s.drawEllipse(0, 0, 70 * s * q, 18 * s * q); o.s.lineStyle(2, 0xffe9a8, 0.6 * q * p); o.s.drawEllipse(0, 0, 50 * s * q, 12 * s * q); } });
        }
        if (t === 26) AudioManager.playSe({ name: "Saint5", volume: 55, pitch: 110, pan: 0 });
        if (t % 3 === 0) this.lrCSSpark(st, st.sx + (Math.random() - 0.5) * 70 * s, st.sy - Math.random() * 30 * s, Math.random() < 0.5 ? 0xffe08a : 0xffd36a);
        { const cur = st.fx; st.fx = []; const keep = cur.filter(o => { o.life--; o.update && o.update(o); if (o.life <= 0) { o.s.parent && o.s.parent.removeChild(o.s); return false; } return true; }); st.fx = keep.concat(st.fx); }
        if (t === TOT - 12) lrMist(12, 44);   // v1.9.17 หมอกทอง + แฟลช → วิดีโอ
        if (t >= TOT) { pd.castDone = true; f.visible = false; AudioManager.playSe({ name: "Up4", volume: 60, pitch: 120, pan: 0 }); }
    };
    Spriteset_Battle.prototype.lrCSStartIn = function(st) {
        st.phase = "in"; st.pt = 0;
        if (st.info.shot && st.info.far) {   // v1.9 ยิงจากที่ไกล: ฉากมืด คนยิงอยู่กลางจอคนเดียว
            if (camOK()) st.cam = camSave();
            const p = this._battleField.toLocal(new PIXI.Point(Graphics.width * (st.side < 0 ? 0.4 : 0.6), Graphics.height * 0.84));
            st.sx = p.x; st.sy = p.y; st.farScale = 1.55;
            { const cam = new PIXI.Container(), f = st.spr; this._battleField.addChild(cam); st.farCam = cam; if (f.parent) f.parent.removeChild(f); cam.addChild(f); }   // v1.9.5 กล้องจำลอง
            if (st.tsp.renderable) { st.tsp.renderable = false; st.hidden.push(st.tsp); st.tspHidden = true; }
            if (st.afterMovie) { st.dim.alpha = 1; st.pt = T_FADE; return; }   // v1.9.6 ต่อจากวิดีโอ: ไม่วาร์ป เห็นง้างธนูทันที
            se("Teleport");
            return;
        }
        if (st.info.shot && st.info.sall) {   // v1.9.5 เรียกผีสุ่มทุกตัว: กล้องเห็นทั้งฝูง ไม่ซูม
            if (camOK()) { st.cam = camSave(); $gameScreen.setBattleCameraOffset(0, 0, 24, "InOutSine"); $gameScreen.setBattleZoom(1, 24, "InOutSine"); }
            se("Teleport");
            return;
        }
        if (st.info.shot) {   // v1.9 กล้องอยู่กลางระหว่างคนยิงกับเป้า
            if (camOK()) {
                st.cam = camSave();
                $gameScreen.setBattleCameraTargets([st.target], 24, "InOutSine");
                $gameScreen.setBattleCameraOffset(Math.round(st.side * st.shotD * 0.45), -Math.round(st.h * 0.3), 24, "InOutSine");
                $gameScreen.setBattleZoom(SHOT_Z, 30, "InOutSine");
            } else if (SHOT_Z > 1) $gameScreen.startZoom(st.gx + st.side * st.shotD * 0.45, st.gy, SHOT_Z, 24);
            se("Teleport");
            return;
        }
        if (camOK()) {   // กล้อง VisuMZ: โฟกัสเป้า + ซูมช้า ๆ ระหว่างชาร์จ
            st.cam = camSave();
            $gameScreen.setBattleCameraTargets([st.target], 24, "InOutSine");
            $gameScreen.setBattleCameraOffset(0, -Math.round(st.h * 0.35), 24, "InOutSine");
            $gameScreen.setBattleZoom(ZOOM, 24 + st.charge, "InOutSine");
        } else if (ZOOM > 1) $gameScreen.startZoom(st.gx, st.gy, ZOOM, 24);
        se("Teleport");
    };

    // ---- v1.5 คัตอินแถบเฉียง (ภาพ CutIn_back1/back2/border ของ Ruたん) ----
    const CUT_OPEN = 9, CUT_HOLD = 52, CUT_CLOSE = 10, CUT_H = 290;
    const easeOut = q => 1 - Math.pow(1 - q, 3);
    Spriteset_Battle.prototype.lrCSMakeCutin = function(st) {
        const b1 = ImageManager.loadPicture("CutIn_back1"), b2 = ImageManager.loadPicture("CutIn_back2"),
              bd = ImageManager.loadPicture("CutIn_border");
        const frs = cutFrames(st.info.cutin).map(o => Object.assign(o, { bmp: ImageManager.loadPicture(o.file) }));
        if (!frs.length || ![b1, b2, bd, ...frs.map(o => o.bmp)].every(b => b.isReady() && b.width)) return false;
        const pic = frs[0].bmp;
        const W = Graphics.width, H = Graphics.height, BW = W * 1.6;
        const root = new PIXI.Container(); root.x = W / 2; root.y = H / 2; root.rotation = -0.07;
        const band = new PIXI.Container(); root.addChild(band);
        const tex = bmp => new PIXI.Texture(bmp.baseTexture);
        const bg = new PIXI.TilingSprite(tex(b2), BW, CUT_H); bg.anchor.set(0.5); bg.tint = 0x2a3550; band.addChild(bg);
        const streak = new PIXI.TilingSprite(tex(b1), BW, CUT_H); streak.anchor.set(0.5); streak.tileScale.set(1, CUT_H / b1.height);
        streak.blendMode = PIXI.BLEND_MODES.ADD; streak.alpha = 0.55; band.addChild(streak);
        // หน้าตัวละคร (ตัดขอบตามแถบ)
        const ps = new Sprite(pic); ps.anchor.set(0.5, 0.42); const sc = (CUT_H * 1.25) / pic.height; ps.scale.set(sc);
        const setFr = o => { ps.bitmap = o.bmp; const fw = Math.floor(o.bmp.width / o.n); ps.setFrame(fw * o.i, 0, fw, o.bmp.height); };
        setFr(frs[0]);
        const mask = new PIXI.Graphics(); mask.beginFill(0xffffff); mask.drawRect(-BW / 2, -CUT_H / 2, BW, CUT_H); mask.endFill();
        band.addChild(mask); ps.mask = mask; band.addChild(ps);
        // ชื่อท่า
        const nb = new Bitmap(520, 80); nb.fontSize = 54; nb.fontBold = true; nb.outlineWidth = 8; nb.outlineColor = "rgba(0,0,0,0.85)";
        nb.textColor = "#fff4c8"; nb.drawText(st.info.skillName || "", 0, 0, 520, 80, "right");
        const ns = new Sprite(nb); ns.anchor.set(1, 0.5); band.addChild(ns);
        // ขอบหยัก บน/ล่าง
        const mkB = flip => { const t = new PIXI.TilingSprite(tex(bd), BW, bd.height); t.anchor.set(0.5, 0.5); t.tint = CUT_COLOR; if (flip) t.scale.y = -1; band.addChild(t); return t; };
        const top = mkB(true), bot = mkB(false);
        top.y = -CUT_H / 2; bot.y = CUT_H / 2;
        const fl = new PIXI.Graphics(); fl.beginFill(0xffffff); fl.drawRect(-W, -H, W * 2, H * 2); fl.endFill(); fl.alpha = 0; root.addChild(fl);
        let bl = null, yfl = null;
        if (st.info.cutfx === "thunder" || st.info.cutfx === "flash") {   // v1.9.17 thunder = สายฟ้า + แฟลชเหลือง ; flash = แฟลชเหลือง + แถบสั่นอย่างเดียว
            yfl = new PIXI.Graphics(); yfl.beginFill(0xffd23c); yfl.drawRect(-W, -H, W * 2, H * 2); yfl.endFill(); yfl.alpha = 0; yfl.blendMode = PIXI.BLEND_MODES.ADD; root.addChildAt(yfl, root.children.indexOf(band));
            bl = new PIXI.Graphics(); bl.blendMode = PIXI.BLEND_MODES.ADD; root.addChild(bl);
        }
        SceneManager._scene.addChild(root);
        st.cut = { root, band, bg, streak, ps, ns, top, bot, fl, sc, frs, setFr, fi: 0, punch: 0, bl, yfl, bolts: [], BW, bolt: st.info.cutfx === "thunder" };
        if (bl && st.cut.bolt) lrTrpPlay("lrCutThunder", "thunder_w2");   // v1.9.17 TRP สายฟ้าเหลืองทับคัตอิน (เฉพาะ cutfx=thunder)
        AudioManager.playSe({ name: CUT_SE, volume: 90, pitch: 100, pan: 0 });
        return true;
    };
    Spriteset_Battle.prototype.lrCSUpdateCutin = function(st) {
        const c = st.cut, t = st.pt, W = Graphics.width;
        if (!c) return true;
        // v1.5 สลับเฟรมหน้า (เช่น ยิ้ม → จริงจัง): แฟลชขาว + กระตุกซูม + เส้นความเร็วเร่ง
        const want = c.frs.length > 1 ? Math.min(c.frs.length - 1, Math.floor(Math.max(0, t - CUT_SWITCH) / 14) + (t >= CUT_SWITCH ? 1 : 0)) : 0;
        if (want !== c.fi) { c.fi = want; c.setFr(c.frs[want]); c.punch = 10; AudioManager.playSe({ name: "Flash1", volume: 70, pitch: 120, pan: 0 }); }
        if (c.punch > 0) c.punch--;
        c.bg.tilePosition.x -= 3; c.streak.tilePosition.x -= 26 + c.punch * 4; c.top.tilePosition.x += 4; c.bot.tilePosition.x -= 4;
        let open = 1;
        if (t < CUT_OPEN) open = easeOut(t / CUT_OPEN);
        else if (t >= CUT_OPEN + CUT_HOLD) open = 1 - Math.min(1, (t - CUT_OPEN - CUT_HOLD) / CUT_CLOSE);
        c.band.scale.y = Math.max(0.001, open);
        c.fl.alpha = t < 6 ? 0.7 * (1 - t / 6) : 0;
        // หน้า: พุ่งเข้าจากซ้าย → ลอยช้า → พุ่งออกขวา
        const pIn = easeOut(Math.min(1, t / 14));
        let px = -W * 0.95 + (W * 0.95 - W * 0.2) * pIn + Math.max(0, t - 14) * 0.5;
        if (t >= CUT_OPEN + CUT_HOLD) px += Math.pow(t - CUT_OPEN - CUT_HOLD, 2) * 6;
        c.ps.x = px; c.ps.y = 10; c.ps.scale.set(c.sc * (1.06 - 0.06 * pIn + c.punch * 0.008));
        c.ps.setBlendColor([255, 255, 255, t < 10 ? Math.round(200 * (1 - t / 10)) : Math.round(c.punch * 18)]);
        if (c.bl) this.lrCSCutThunder(c, t, open);   // v1.9.17
        // ชื่อท่า: เลื่อนเข้าจากขวา
        const nIn = easeOut(Math.min(1, Math.max(0, t - 8) / 14));
        c.ns.x = W * 0.62 - W * 0.22 * nIn - Math.max(0, t - 22) * 0.3; c.ns.y = CUT_H * 0.22; c.ns.opacity = 255 * nIn * open;
        if (t >= CUT_OPEN + CUT_HOLD + CUT_CLOSE) { this.lrCSKillCutin(st); return true; }
        return false;
    };
    // v1.9.17 อนุภาค TRP_ParticleMZ (ExPreset) — ชั้น screen = ทับคัตอิน/ฉากบนฟ้า ; ไม่มีปลั๊กอิน = ข้ามเงียบ ๆ
    const lrTrp = () => (typeof $gameScreen !== "undefined" && $gameScreen && $gameScreen._particle && $gameScreen._particle.particleSet) ? $gameScreen._particle : null;
    const lrTrpPlay = (id, name) => { const p = lrTrp(); if (p) try { p.particleSet(0, id, SceneManager._scene instanceof Scene_Battle ? "battleWeather" : "weather", name, "screen"); } catch (e) { console.warn("LR_ChibiStrike TRP", e); } };   // v1.9.17b ในฉากต่อสู้ต้องใช้ battleWeather (weather ไม่แสดงในฉากต่อสู้)
    const lrTrpOff = id => { const p = lrTrp(); if (p) try { p.particleOff(id); } catch (e) { /* ignore */ } };
    // v1.9.17b ย้ายคอนเทนเนอร์ TRP เข้าฉากบนฟ้า (ใต้สายฟ้า/UI) + ปรับความทึบ + สายฟ้า TRP เป็นขาวฟ้า (เดิมม่วง)
    const lrTrpSys = () => { const sc = SceneManager._scene; if (!sc) return null; for (const k in sc) { const v = sc[k]; if (v && v._emitters) return v; } return null; };
    const TRP_LOOK = { lrSkyFog: { a: 0.5, at: "king" }, lrSkyFogS: { a: 0.55, at: "king" }, lrSkyThunder: { a: 0.85, wb: true, at: "layer" } };   // เมฆอยู่หลังตัวพญาปลวก
    const lrTrpAdopt = (host, at) => {
        const ps = lrTrpSys(); if (!ps || !host) return;
        const E = Array.isArray(ps._emitters) ? ps._emitters : Object.values(ps._emitters);
        for (const e of E) { const L = e && TRP_LOOK[e._id], c = e && e._container; if (!L || !c || c._lrAdopted) continue;
            const ref = at[L.at], ix = ref ? host.children.indexOf(ref) : -1;
            if (c.parent) c.parent.removeChild(c); host.addChildAt(c, ix >= 0 ? ix : host.children.length); c._lrAdopted = true; c.alpha = L.a;
            if (L.wb && PIXI.filters && PIXI.filters.ColorMatrixFilter) { const f = new PIXI.filters.ColorMatrixFilter(), g = [0.3, 0.59, 0.11];
                f.matrix = [g[0] * 0.9, g[1] * 0.9, g[2] * 0.9, 0, 0.02, g[0] * 0.97, g[1] * 0.97, g[2] * 0.97, 0, 0.05, g[0] * 1.15, g[1] * 1.15, g[2] * 1.15, 0, 0.1, 0, 0, 0, 1, 0]; c.filters = [f]; } }
    };
    const lrTrpClear = id => { const p = lrTrp(); if (p && p.particleClear) try { p.particleClear(id, true); } catch (e) { /* ignore */ } };
    const lrTrpExceed = (id, sec) => { const p = lrTrp(); if (p && p.particleExceed) try { p.particleExceed(id, sec); } catch (e) { /* ignore */ } };
    // v1.9.17 สายฟ้าฟาดผ่านแถบคัตอิน (ขาวฟ้า) + แฟลชเหลือง + แถบสั่น
    const CUT_BOLT_AT = [2, 11, 20, 29, 38, 47, 56];
    const cutBoltPath = (ax, ay, bx, by, n, amp) => { const pts = [[ax, ay]], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
        for (let i = 1; i < n; i++) { const q = i / n, o = (Math.random() - 0.5) * 2 * amp * Math.sin(Math.PI * q); pts.push([ax + dx * q + nx * o, ay + dy * q + ny * o]); }
        pts.push([bx, by]); return pts; };
    Spriteset_Battle.prototype.lrCSCutThunder = function(c, t, open) {
        const W = Graphics.width, H2 = CUT_H / 2;
        if (CUT_BOLT_AT.includes(t) && !c.bolt) {   // cutfx=flash: แฟลชเหลือง + แถบสั่นตามจังหวะเดิม ไม่มีสายฟ้า
            c.yfl.alpha = t === 2 ? 0.75 : 0.4; c.punch = Math.max(c.punch, 5);
            if (t === 2 || t === 38) AudioManager.playSe({ name: "Flash2", volume: 60, pitch: t === 2 ? 100 : 120, pan: 0 });
        } else if (CUT_BOLT_AT.includes(t)) {
            const n = t === 2 || t === 38 ? 3 : 2;
            for (let i = 0; i < n; i++) {
                const x0 = (Math.random() - 0.5) * W * 1.1, x1 = x0 + (Math.random() - 0.5) * 260;
                const main = cutBoltPath(x0, -H2 - 150 - Math.random() * 80, x1, H2 + 120 + Math.random() * 80, 11, 34), paths = [main];
                for (let k = 0; k < 2; k++) { const p = main[2 + Math.floor(Math.random() * (main.length - 4))], a = Math.PI / 2 + (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.5), l = 70 + Math.random() * 90;
                    paths.push(cutBoltPath(p[0], p[1], p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, 4, 12)); }
                c.bolts.push({ paths, life: 7, max: 7, w: 5 + Math.random() * 3 });
            }
            const yy = (Math.random() < 0.5 ? -1 : 1) * H2;   // สายฟ้าวิ่งเลียบขอบแถบ
            c.bolts.push({ paths: [cutBoltPath(-W * 0.8, yy, W * 0.8, yy, 18, 16)], life: 6, max: 6, w: 3 });
            c.yfl.alpha = t === 2 ? 0.75 : 0.45; c.punch = Math.max(c.punch, 6);
            AudioManager.playSe({ name: t === 2 || t === 38 ? "Thunder9" : "Thunder1", volume: t === 2 || t === 38 ? 75 : 50, pitch: 100 + Math.floor(Math.random() * 30), pan: 0 });
        }
        c.yfl.alpha = Math.max(0, c.yfl.alpha - 0.07);
        const shk = c.bolts.length || c.yfl.alpha > 0.2; c.band.x = shk ? (Math.random() - 0.5) * 8 : 0; c.band.y = shk ? (Math.random() - 0.5) * 6 : 0;
        const g = c.bl; g.clear();
        c.bolts = c.bolts.filter(b => {
            const q = b.life / b.max, fl = 0.6 + 0.4 * Math.random();
            b.paths.forEach((P, j) => { const ww = b.w * (j ? 0.5 : 1);
                [[ww * 3.2, 0x9fd8ff, 0.25 * q * fl], [ww, 0xd8f0ff, 0.9 * q * fl], [Math.max(1, ww * 0.4), 0xffffff, q]].forEach(([lw, col, al]) => {
                    g.lineStyle(lw, col, al * Math.max(0.2, open)); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); }); });
            return --b.life > 0;
        });
    };
    Spriteset_Battle.prototype.lrCSKillCutin = function(st) {
        const c = st.cut; if (!c) return;
        if (c.bl) lrTrpOff("lrCutThunder");
        if (c.root.parent) c.root.parent.removeChild(c.root);
        c.root.destroy({ children: true, texture: false, baseTexture: false });
        st.cut = null;
    };

    Spriteset_Battle.prototype.lrCSDrawHit = function(st, f, k, ht) {
        const [ox, oy] = SPOTS[k % SPOTS.length];
        const side = ox >= 0 ? 1 : -1;                 // อยู่ขวาของศัตรู = หันซ้าย (ภาพเดิม)
        const s = SCALE * Math.max(0.8, Math.min(1.4, st.h / 170));
        f.visible = true;
        f.x = st.cx + ox * Math.max(0.8, st.h / 170); f.y = st.feet + oy;
        if (ht === 0 && st.info.vars && st.info.vars.length) {   // v1.6 เปลี่ยนอาวุธตามลำดับ
            const v = st.info.vars[k % st.info.vars.length];
            st.bmp = v.bmp; st.info.frames = v.frames; st.info.anim = v.anim; f.bitmap = v.bmp;
        }
        const nf = st.info.frames, fw = Math.floor(st.bmp.width / nf);
        let fi = 0, a = 1, sx = 1, sy = 1, white = 0;
        if (ht === 0) {
            const an = WARP_ANIM && $dataAnimations[WARP_ANIM];
            if (an) { Game_Temp._lrCSOwn = true; $gameTemp.requestAnimation([st.target], WARP_ANIM, side < 0); Game_Temp._lrCSOwn = false; }   // แอนิเมชันวาร์ป (มีเสียงในตัว)
            else se(WARP_SE);
            if (st.cam) {   // กล้องเหวี่ยงตามฝั่งที่โผล่ + เอียงสลับซ้ายขวา
                const m = Math.max(0.8, st.h / 170);
                $gameScreen.setBattleCameraOffset(Math.round(ox * m * CAM_SWING), Math.round(oy * 0.4 - st.h * 0.35), T_IN + 4, "OutCubic");
                if ($gameScreen.setBattleAngle) $gameScreen.setBattleAngle(-side * CAM_ANGLE, T_IN + 6, "OutCubic");
                $gameScreen.setBattleZoom(ZOOM, T_IN, "OutCubic");
            }
        }
        if (st.cam && ht === T_IN + Math.floor(T_ATK * (STRIKE_F + 0.5) / nf) + 4) $gameScreen.setBattleZoom(ZOOM, 10, "OutCubic");
        if (ht < T_IN) { const q = ht / T_IN; a = q; sx = 0.25 + 0.75 * q; sy = 1.5 - 0.5 * q; white = 255 * (1 - q); }
        else if (ht < T_IN + T_ATK) {
            const q = (ht - T_IN) / T_ATK; fi = Math.min(nf - 1, Math.floor(q * nf));
            if (ht === T_IN + Math.floor(T_ATK * (STRIKE_F + 0.5) / nf)) this.lrCSImpact(st, f, side);
        } else {
            const q = (ht - T_IN - T_ATK) / T_OUT; fi = nf - 1; a = 1 - q; sx = 1 - 0.8 * q; sy = 1 + 0.4 * q; white = 255 * q;
            if (ht === T_IN + T_ATK) { this.lrCSGhost(st, f); this.lrCSTrail(st, k); }
        }
        f.setFrame(fi * fw, 0, fw, st.bmp.height);
        f.scale.set(s * sx * side, s * sy); f.opacity = 255 * a;
        f.setBlendColor([255, 255, 255, Math.round(white)]);
    };

    // =====================================================================
    // v1.9 ท่ายิง/ร่ายระยะไกล
    // =====================================================================
    const SHOT_IN = 8, SHOT_HOLD = 20, SHOT_OUT = 10, FAR_OUT = 9, FAR_GAP = 5, FAR_IN = 13;
    // v1.9.20 สายฟ้าปิดท้าย: แสงจากพื้น FIN_PRE เฟรม → ขาวขึ้น FIN_RAMP → ค้าง FIN_HOLD (2 วิ) → เฟดกลับ FIN_FADE → ลด HP แล้วดูต่อ FIN_TAIL
    const FIN_PRE = 4, FIN_RAMP = 8, FIN_HOLD = 120, FIN_FADE = 36, FIN_TAIL = 34, FIN_DEAL = FIN_PRE + FIN_RAMP + FIN_HOLD + FIN_FADE;
    const FIN_ECHO = [[16, 70, 80, -40], [34, 52, 76, 40], [56, 36, 72, -25], [82, 22, 68, 25]];   // [เฟรมหลังขาวเต็ม, เสียง, pitch, pan] เอคโค่ฟ้าผ่า
    const finOf = (o, last) => last && o.summon && o.skind === "thunder" && FIN_HOLD > 0;
    // แผนเวลาของนัดที่ k: rel = เฟรมที่ปล่อย, imp = เฟรมที่โดน, len = ยาวทั้งหมด
    const SM_IN = 12, GA = [5, 6, 5, 5, 6], GA_SUM = 27, GHOUL_D = 118;   // v1.9.5 เรียกผี: ควันขึ้น / เฟรมท่าข่วน / ระยะจากกลางเป้า
    const shotPlan = (st, k) => {
        const o = st.info, d = o.dur, last = k >= o.hits - 1;
        if (o.summon) {   // v1.9.5 นัดแรก = ร่ายเทียน แล้วผีโผล่ ; นัดต่อไป = ผีโผล่อีกฝั่งทันที
            const seq = [];
            if (k === 0 && st.afterMovie && o.skind) seq.push([0, 2]);   // v1.9.13 คนอัญเชิญหายไปในวิดีโอแล้ว → พญาปลวกออกทันที   // v1.9.12 ต่อจากวิดีโอยาว: สวดสั้น ๆ (ไหว้ → สวด → ชูมือ) แล้วเรียก
            else if (k === 0) { seq.push([0, SHOT_IN]); d.forEach((n, i) => seq.push([i, n])); }
            let t = 0; for (const x of seq) t += x[1];
            const fin = finOf(o, last);   // v1.9.20
            if (o.ssky && k === 0) { const rel = t, gs = rel + 4, skyEnd = gs + (st.timed ? SKY_T : SKY_A), imp = skyEnd + 26, aE = imp + 8;   // v1.9.15 ฉากบนฟ้า
                return { seq, rel, imp, len: Math.max(aE + 2, fin ? imp + FIN_DEAL + FIN_TAIL : 0) + (last ? SHOT_OUT + 8 : 0), finDeal: fin ? imp + FIN_DEAL : 0, last, gs, a0: imp - 7, aE, sky: true, skyEnd, relF: Math.min(o.frames - 2, d.length), holdF: o.frames - 1 }; }
            if (o.tplan && k > 0) { const imp = 8, aE = 16; return { seq, rel: 0, imp, len: Math.max(aE + 2, fin ? imp + FIN_DEAL + FIN_TAIL : 0) + (last ? SHOT_OUT + 8 : 0), finDeal: fin ? imp + FIN_DEAL : 0, last, gs: 0, a0: 0, aE, combo: true, relF: Math.min(o.frames - 2, d.length), holdF: o.frames - 1 }; }   // v1.9.12 ฮิตคอมโบเร็ว
            const rel = t, gs = k === 0 ? rel + 4 : 0, a0 = gs + SM_IN, imp = a0 + GA[0] + GA[1] + 1, aE = a0 + GA_SUM;
            return { seq, rel, imp, len: Math.max(aE + 2, fin ? imp + FIN_DEAL + FIN_TAIL : 0) + (last ? SHOT_OUT + 8 : 0), finDeal: fin ? imp + FIN_DEAL : 0, last, gs, a0, aE, relF: Math.min(o.frames - 2, d.length), holdF: o.frames - 1 };
        }
        const seq = [];   // [เฟรมภาพ, จำนวนเฟรมเกม]
        if (k === 0 && st.afterMovie) seq.push([d.length - 1, d[d.length - 1]]);   // v1.9.6 ต่อจากวิดีโอ: เริ่มที่ท่าง้าง
        else if (k === 0) { seq.push([0, SHOT_IN]); d.forEach((n, i) => seq.push([i, n])); }
        else d.forEach((n, i) => { if (i > 0) seq.push([i, Math.max(6, Math.round(n * 0.7))]); });
        let t = 0; for (const s of seq) t += s[1];
        const rel = t, fly = o.far ? FAR_OUT + FAR_GAP + FAR_IN : (o.lead > 0 ? o.lead : o.travel), imp = rel + fly;
        const len = Math.max(imp + SHOT_HOLD, rel + 24) + (last ? SHOT_OUT : 0);
        return { seq, rel, imp, len, last, relF: Math.min(o.frames - 2, d.length), holdF: o.frames - 1 };
    };
    Spriteset_Battle.prototype.lrCSDrawShot = function(st, f, k, ht) {
        const P2 = st._plan && st._planK === k ? st._plan : (st._plan = shotPlan(st, k), st._planK = k, st._plan);
        const s = SCALE * Math.max(0.85, Math.min(1.25, st.h / 170)) * 0.92 * (st.info.far ? st.farScale || 1.5 : 1), nf = st.info.frames, fw = Math.floor(st.bmp.width / nf);
        f.visible = true; f.x = st.sx; f.y = st.sy;
        if (st.hideCaster === undefined) st.hideCaster = !!(st.afterMovie && st.info.skind && st.info.summon);   // v1.9.13
        if (st.hideCaster) {   // คนอัญเชิญสลายไปในวิดีโอแล้ว: เหลือแต่สิ่งที่ถูกอัญเชิญ
            f.visible = false;
            this.lrCSDrawGhoul(st, k, ht, P2);
            if (ht === P2.imp) this.lrCSSummonImpact(st, k);
            if (ht === P2.imp + 4 && st.cam) $gameScreen.setBattleZoom(st.info.sall ? 1 : SHOT_Z, 14, "OutCubic");
            return;
        }
        if (st.info.aura && k === 0) this.lrCSShotAura(st, f, s, ht, P2);   // v1.9.4 ออร่าใต้เท้า
        if (st.info.candle && k === 0 && ht === 0) this.lrCSCandle(st, s);    // v1.9.5 แสงไฟเทียน
        if (st.info.summon) this.lrCSDrawGhoul(st, k, ht, P2);
        if (st.info.far) {   // ยิงจากที่ไกล
            if (k === 0 && ht < P2.rel + FAR_OUT) this.lrCSFarCamera(st, ht, P2, s);   // v1.9.5
            if (ht < P2.rel + FAR_OUT) st.dim.alpha = Math.min(1, st.dim.alpha + 0.06);
            else st.dim.alpha = Math.max(DIM / 255, st.dim.alpha - 0.05);
            if (ht === P2.rel + FAR_OUT) this.lrCSFarCut(st);
            if (ht === P2.rel + FAR_OUT + FAR_GAP) this.lrCSFarIncoming(st);
            if (ht >= P2.rel + FAR_OUT) {
                if (ht === P2.imp) this.lrCSShotImpact(st, f);
                if (ht === P2.imp + 4 && st.cam) $gameScreen.setBattleZoom(st.info.sall ? 1 : SHOT_Z, 14, "OutCubic");
                f.visible = false; return;
            }
        }
        let fi = 0, a = 1, sx = 1, sy = 1, white = 0, t = 0, dx = 0;
        if (ht < P2.rel) {
            for (const [fr, n] of P2.seq) { if (ht < t + n) { fi = fr; break; } t += n; }
            if (k === 0 && ht < SHOT_IN && !st.afterMovie) { const q = ht / SHOT_IN; a = q; sx = 0.3 + 0.7 * q; sy = 1.4 - 0.4 * q; white = 255 * (1 - q); }
            // เล็ง: ประกายที่ปลายลูกธนู/เปลวเทียน + กล้องดันเข้า
            const lastDur = st.info.dur[st.info.dur.length - 1];
            if (k === 0) st.candleQ = Math.max(0, Math.min(1, (ht - (P2.rel - lastDur)) / lastDur));
            if (st.info.charge) {   // ชาร์จพลังที่ปลายลูกธนู/เปลวเทียน ตลอดช่วงเล็ง
                if (ht === P2.rel - lastDur + 2) { this.lrCSCharge(st, s, lastDur - 2); if (st.cam && !st.info.far) $gameScreen.setBattleZoom(st.info.sall ? 1 : SHOT_Z + 0.07, lastDur, "InOutSine"); }
            } else {
                const aimAt = P2.rel - Math.min(14, lastDur - 2);
                if (ht === aimAt) { this.lrCSGlint(st, s); if (st.cam && !st.info.far) $gameScreen.setBattleZoom(st.info.sall ? 1 : SHOT_Z + 0.07, 12, "OutCubic"); }
            }
        } else {
            const sm = !!st.info.summon, k0 = !sm || k === 0;
            fi = ht < P2.rel + 6 && k0 ? P2.relF : P2.holdF;
            if (ht < P2.rel + 4 && k0) dx = st.side * (4 - (ht - P2.rel)) * 1.5;   // แรงสะท้อนตอนปล่อย
            if (ht === P2.rel && k0) this.lrCSRelease(st, s, P2);
            if (k === 0) st.candleQ = Math.max(0, (st.candleQ || 0) - 0.04);
            if (ht === P2.imp) { if (sm) this.lrCSSummonImpact(st, k); else this.lrCSShotImpact(st, f); }
            if (ht === P2.imp + 4 && st.cam) $gameScreen.setBattleZoom(st.info.sall ? 1 : SHOT_Z, 14, "OutCubic");
            if (P2.last && ht >= P2.len - SHOT_OUT) { const q = (ht - (P2.len - SHOT_OUT)) / SHOT_OUT; a = 1 - q; sx = 1 - 0.7 * q; sy = 1 + 0.35 * q; white = 255 * q; }
        }
        f.x += dx;
        f.setFrame(fi * fw, 0, fw, st.bmp.height);
        f.scale.set(s * sx * st.side, s * sy); f.opacity = 255 * a;
        f.setBlendColor([255, 255, 255, Math.round(white)]);
    };
    // จุดปล่อย (พิกัด battleField)
    const muzzleOf = (st, s, pt) => {
        const fw = Math.floor(st.bmp.width / st.info.frames), fh = st.bmp.height, m = pt || st.info.muzzle;
        return [st.sx + (m[0] / 100 * fw - fw / 2) * s * st.side, st.sy - (fh - m[1] / 100 * fh) * s];
    };
    const hitPoint = st => [st.cx, st.feet - st.h * 0.5];
    // v1.9.5 เล่นแอนิเมชัน Database ที่จุด (x,y) บน battleField (ค่าเริ่ม = จุดที่ลูกธนู/กระสุนโดน) แทนกลางตัวศัตรู
    const reqAnimAt = (st, targets, id, mirror, x, y) => {
        if (!id || !$dataAnimations[id]) return false;
        const ss = SceneManager._scene && SceneManager._scene._spriteset, p = x === undefined ? hitPoint(st) : [x, y];
        const at = ss && ss._battleField ? { bf: ss._battleField, x: p[0], y: p[1] } : null;
        const q = $gameTemp._animationQueue, n0 = q ? q.length : 0;
        Game_Temp._lrAtPending = at;   // VisuMZ สร้างสไปรต์ทันทีใน requestAnimation → ติดตำแหน่งตอน setup
        try { Game_Temp._lrCSOwn = true; $gameTemp.requestAnimation(targets, id, mirror); }
        finally { Game_Temp._lrCSOwn = false; Game_Temp._lrAtPending = null; }
        if (at && q && q.length > n0) q[q.length - 1]._lrAt = at;   // กรณีสร้างทีหลัง (ไม่ใช่ VisuMZ)
        return true;
    };
    // ภาพวงกลมฟุ้ง (ไล่สี) สร้างครั้งเดียว
    const SOFT = {};
    const softBmp = (key, stops) => {
        if (SOFT[key]) return SOFT[key];
        const b = new Bitmap(128, 128), c = b.context, g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
        stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(0, 0, 128, 128);
        if (b.baseTexture) b.baseTexture.update();
        return (SOFT[key] = b);
    };
    const smokeBmp = () => softBmp("smoke3", [[0, "rgba(4,2,8,1)"], [0.45, "rgba(12,6,18,0.9)"], [0.75, "rgba(34,16,48,0.4)"], [1, "rgba(30,14,40,0)"]]);
    const wispBmp = () => softBmp("wispG", [[0, "rgba(150,255,170,0.55)"], [0.5, "rgba(80,200,120,0.18)"], [1, "rgba(40,120,60,0)"]]);
    const warmBmp = () => softBmp("warm", [[0, "rgba(255,214,140,1)"], [0.3, "rgba(255,150,50,0.6)"], [1, "rgba(255,90,20,0)"]]);
    // ตำแหน่งใบดาบในท่าชาร์จ (พิกเซลในช่องภาพ): [ปลายx, ปลายy, ด้ามx, ด้ามy] ต่อเฟรม
    const BLADE = { "Cards/TT_Chibi_1001_Charge": [[33, 136, 59, 115], [48, 3, 49, 69], [7, 106, 44, 106], [4, 106, 39, 107], [114, 137, 88, 105]] };
    // v1.9.5 พลังไหลเข้าใบดาบ + ดาวที่ปลายดาบ (คันคากชาร์จ)
    Spriteset_Battle.prototype.lrCSBladeCharge = function(st, f, b, q, c) {
        if (!st.blade) { const g = new PIXI.Graphics(); g.blendMode = PIXI.BLEND_MODES.ADD; this._battleField.addChild(g); st.blade = g; }
        const pw = f._frame.width, ph = f._frame.height;
        const P = (px, py) => [f.x + (px - pw / 2) * f.scale.x, f.y + (py - ph) * f.scale.y];
        const [tx, ty] = P(b[0], b[1]), [hx, hy] = P(b[2], b[3]);
        const g = st.blade, pul = 0.78 + 0.22 * Math.sin(c * 0.8), I = (0.3 + 0.7 * q) * pul;
        g.visible = true; g.clear();
        g.lineStyle(16 * I + 4, 0xffb52e, 0.22 * I); g.moveTo(hx, hy); g.lineTo(tx, ty);
        g.lineStyle(7 * I + 2, 0xffe48a, 0.55 * I); g.moveTo(hx, hy); g.lineTo(tx, ty);
        g.lineStyle(2, 0xffffff, 0.9 * I); g.moveTo(hx, hy); g.lineTo(tx, ty);
        const r = (5 + 15 * q) * pul;
        g.lineStyle(0); g.beginFill(0xffcf50, 0.3 * I); g.drawCircle(tx, ty, r * 1.9); g.endFill();
        g.beginFill(0xffffff, 0.95 * I); g.drawCircle(tx, ty, r * 0.45); g.endFill();
        g.lineStyle(2, 0xfff2b0, 0.9 * I); g.moveTo(tx - r * 2.4, ty); g.lineTo(tx + r * 2.4, ty); g.moveTo(tx, ty - r * 2.4); g.lineTo(tx, ty + r * 2.4);
        if (c % 2 === 0) {   // ประกายไหลเข้าหาใบดาบ
            const u = 0.2 + Math.random() * 0.8, px = hx + (tx - hx) * u, py = hy + (ty - hy) * u, a = Math.random() * Math.PI * 2, R = 55 + Math.random() * 55;
            const p = new PIXI.Graphics(); p.beginFill(Math.random() < 0.5 ? 0xffd34d : 0xffffff, 1); p.drawRect(-2, -2, 4, 4); p.endFill();
            p.blendMode = PIXI.BLEND_MODES.ADD; p.x = px + Math.cos(a) * R; p.y = py + Math.sin(a) * R; this._battleField.addChild(p);
            const sx = p.x, sy = p.y;
            st.fx.push({ s: p, life: 11, update: o => { const k = 1 - (o.life - 1) / 11, e = k * k; o.s.x = sx + (px - sx) * e; o.s.y = sy + (py - sy) * e; o.s.alpha = 0.35 + 0.65 * k; } });
        }
    };
    const CANDLE = { "Cards/TT_Chibi_1004_Cast": [[63.4, 44], [46.4, 25], [45.4, 9], [7.4, 31], [23.6, 31.5]] };   // เปลวเทียน (% ช่องภาพ) ต่อเฟรม
    // v1.9.5 แสงไฟเทียน: แสงส้มส่องรอบตัว + เปลวกระพริบ + ลูกไฟเล็กลอยขึ้น (ตามตัวการ์ตูนจนจางหาย)
    Spriteset_Battle.prototype.lrCSCandle = function(st, s) {
        const bf = this._battleField, pool = new Sprite(warmBmp()), glow = new Sprite(warmBmp()), core = new PIXI.Graphics();
        [pool, glow].forEach(o => { o.anchor.set(0.5, 0.5); o.blendMode = PIXI.BLEND_MODES.ADD; bf.addChild(o); });
        core.blendMode = PIXI.BLEND_MODES.ADD; bf.addChild(core);
        const self = this;
        st.fx.push({ s: pool, life: 1e6, update: () => {} }, { s: glow, life: 1e6, update: () => {} });
        st.fx.push({ s: core, life: 1e6, update: o => {
            const f = st.spr, vis = f.visible ? f.opacity / 255 : 0, q = st.candleQ || 0;
            const fw = Math.floor(st.bmp.width / st.info.frames), fi = fw ? Math.round(f._frame.x / fw) : 0, CT = CANDLE[st.info.file];
            const [x, y] = muzzleOf(st, s, CT && CT[fi] || st.info.charge), X = x + (f.x - st.sx);   // เปลวเทียนตามท่าแต่ละเฟรม
            const fl = 0.85 + 0.15 * Math.sin(st.t * 0.9) + (Math.random() - 0.5) * 0.12;
            pool.x = X; pool.y = y + 30 * s; pool.scale.set((2.1 + 0.9 * q) * s * fl); pool.opacity = 255 * vis * (0.3 + 0.25 * q);
            glow.x = X; glow.y = y; glow.scale.set((0.55 + 0.45 * q) * s * fl); glow.opacity = 255 * vis * (0.75 + 0.25 * q);
            const g = o.s; g.clear(); if (vis <= 0) return;
            const h = (7 + 4 * q) * s * fl;
            g.beginFill(0xff7a1a, 0.55 * vis); g.drawEllipse(X, y - h * 0.35, h * 0.55, h); g.endFill();
            g.beginFill(0xffe6a0, 0.9 * vis); g.drawEllipse(X, y - h * 0.15, h * 0.28, h * 0.55); g.endFill();
            if (Math.random() < 0.25 + 0.4 * q) {   // ลูกไฟเล็กลอยขึ้น
                const p = new PIXI.Graphics(); p.beginFill(Math.random() < 0.5 ? 0xffa53a : 0xffe08a, 1); p.drawRect(-1.5, -1.5, 3, 3); p.endFill();
                p.blendMode = PIXI.BLEND_MODES.ADD; p.x = X + (Math.random() - 0.5) * 10; p.y = y - 4; bf.addChild(p);
                const vx = (Math.random() - 0.5) * 0.8, ph = Math.random() * 6;
                st.fx.push({ s: p, life: 22, update: e => { e.s.y -= 1.3; e.s.x += vx + Math.sin(st.t * 0.3 + ph) * 0.4; e.s.alpha = e.life / 22; } });
            }
        } });
    };
    // v1.9.11 สายฟ้าซิกแซก (เส้นหยัก + กิ่ง) กระพริบแล้วจาง
    Spriteset_Battle.prototype.lrCSBolt = function(st, x0, y0, x1, y1, color, life, w) {
        const mk = (ax, ay, bx, by, n, amp) => { const pts = [[ax, ay]], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
            for (let i = 1; i < n; i++) { const q = i / n, o = (Math.random() - 0.5) * 2 * amp * Math.sin(Math.PI * q); pts.push([ax + dx * q + nx * o, ay + dy * q + ny * o]); }
            pts.push([bx, by]); return pts; };
        const L = Math.hypot(x1 - x0, y1 - y0), main = mk(x0, y0, x1, y1, Math.max(6, Math.round(L / 34)), Math.min(46, L * 0.09)), paths = [main];
        for (let k = 0; k < 2; k++) { const i = 1 + Math.floor(Math.random() * (main.length - 2)), p = main[i], a = Math.atan2(y1 - y0, x1 - x0) + (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.5), l = L * (0.12 + Math.random() * 0.12);
            paths.push(mk(p[0], p[1], p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, 4, l * 0.15)); }
        const g = new PIXI.Graphics(); g.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(g);
        const draw = q => { g.clear(); const fl = 0.55 + 0.45 * Math.random();
            paths.forEach((P, j) => { const ww = w * (j ? 0.5 : 1);
                [[ww * 3, color, 0.22 * q * fl], [ww, color, 0.9 * q * fl], [Math.max(1, ww * 0.4), 0xffffff, q]].forEach(([lw, c, al]) => { g.lineStyle(lw, c, al); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); }); }); };
        draw(1); st.fx.push({ s: g, life, update: o => draw(o.life / life) });
    };
    // ---- v1.9.15 ฉากบนฟ้า: พญาปลวกลอยกลางเมฆ ฟ้าผ่าเข้าตัว → กด E รัว ๆ ชาร์จ → ยิงสายฟ้าลงข้างล่าง ----
    const SKY_M0 = 26, SKY_WIN = 150, SKY_AUTO = 40, SKY_OUT = 44, SKY_CV = 16;   // v1.9.17 OUT 18→44 (รวมสายฟ้า → แฟลช → ชี้มือลงปล่อยสายฟ้า)
    const SKY_T = SKY_M0 + SKY_WIN + SKY_OUT, SKY_A = SKY_M0 + SKY_AUTO + SKY_OUT;
    const SKY_HANDS = { 0: [40, -100], 1: [46, -150], 2: [40, -108], 4: [58, -112], 6: [48, -100] };   // v1.9.17 ตำแหน่งมือขวา (พิกเซลชีต จากเท้า) ต่อท่า
    const MASH_STEP = 0.075, MASH_DECAY = 0.0016, MASH_MAX = 0.6;
    const BALL_R0 = 10, BALL_RG = 22, BALL_T1 = 1 / 3, BALL_T2 = 0.75, BALL_AT = [27, -93];   // v1.9.21 รัศมีบอล (px) = R0 + RG×เกจ ; ระดับที่เกจ 1/3 (x1.20) และ 0.75 (x1.45) ; จุดบอล = หน้าอกเยื้องขวา (พิกเซลชีตจากเท้า)
    let lrMashN = 0;
    window.addEventListener("keydown", e => { if ((e.code === "KeyE" || e.key === "e" || e.key === "E") && !e.repeat) lrMashN++; });
    const skyCloudBmp = () => softBmp("skyCloud", [[0, "rgba(98,110,142,0.95)"], [0.45, "rgba(62,70,100,0.72)"], [1, "rgba(36,42,66,0)"]]);
    // v1.9.20 สายฟ้าแลบรอบตัว: เส้นหยัก ๆ เกาะขอบวงรีรอบลำตัว (cx,cy,rx,ry) n เส้น + กิ่งแตกออกด้านนอกบางเส้น
    const lrCrackle = (G, cx, cy, rx, ry, n, amp, pal) => {   // pal (v1.9.21) = [สีเรือง, สีเส้น1, สีเส้น2] ไม่ใส่ = ฟ้าขาวแบบเดิม
        for (let i = 0; i < n; i++) {
            const a0 = Math.random() * Math.PI * 2, span = 0.35 + Math.random() * 0.65, segs = 5 + (Math.random() * 3 | 0), out = 0.95 + Math.random() * 0.2, P = [];
            for (let j = 0; j <= segs; j++) { const a = a0 + span * j / segs, r = out + (Math.random() - 0.5) * 0.24 * amp; P.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
            const col = Math.random() < 0.5 ? (pal ? pal[1] : 0xffffff) : (pal ? pal[2] : 0xbfeeff), line = (w, c, al, Q) => { G.lineStyle(w, c, al); G.moveTo(Q[0][0], Q[0][1]); for (let j = 1; j < Q.length; j++) G.lineTo(Q[j][0], Q[j][1]); };
            line(7, pal ? pal[0] : 0x6fb8ff, 0.16, P); line(2.6, col, 0.85, P); line(1, 0xffffff, 1, P);
            if (Math.random() < 0.4) { const q = P[(P.length / 2) | 0], a = Math.atan2(q[1] - cy, q[0] - cx) + (Math.random() - 0.5) * 0.8, L = 16 + Math.random() * 34 * amp;
                const B = [q, [q[0] + Math.cos(a) * L * 0.5 + (Math.random() - 0.5) * 8, q[1] + Math.sin(a) * L * 0.5 + (Math.random() - 0.5) * 8], [q[0] + Math.cos(a) * L, q[1] + Math.sin(a) * L]];
                line(4, 0x8fd0ff, 0.25, B); line(1.4, 0xe6f6ff, 0.95, B); }
        }
    };
    Spriteset_Battle.prototype.lrCSSkyBuild = function(st) {
        const W = Graphics.width, H = Graphics.height, c = new PIXI.Container();
        const bgB = new Bitmap(W, H); bgB.gradientFillRect(0, 0, W, H, "#03050c", "#1a2440", true); c.addChild(new Sprite(bgB));
        const bgp = st.info.sbg ? new Sprite(ImageManager.loadPicture(st.info.sbg)) : null;   // v1.9.16 เมฆพายุ (จากคลิปพญาปลวก) เลื่อนช้า ๆ
        if (bgp) { bgp.anchor.set(0.5, 0.5); bgp.x = W / 2; bgp.y = H / 2; c.addChild(bgp); }
        const cb = skyCloudBmp(), mk = (n, y0, y1, k0, k1, v) => { const a = []; for (let i = 0; i < n; i++) { const s = new Sprite(cb); s.anchor.set(0.5, 0.5);
            s.x = Math.random() * (W + 600) - 300; s.y = y0 + Math.random() * (y1 - y0); const k = k0 + Math.random() * (k1 - k0); s.scale.set(k * (1.7 + Math.random()), k);
            s.opacity = 140 + Math.random() * 110; s._v = v * (0.6 + Math.random() * 0.8); c.addChild(s); a.push(s); } return a; };
        const back = mk(18, H * 0.05, H * 0.8, 1.6, 3.4, 0.6);
        if (bgp) for (const s of back) s.opacity *= 0.55;
        const orb = new Sprite(softBmp("skyOrb", [[0, "rgba(255,255,255,1)"], [0.3, "rgba(200,235,255,0.75)"], [1, "rgba(120,190,255,0)"]])); orb.anchor.set(0.5, 0.5); orb.blendMode = PIXI.BLEND_MODES.ADD; orb.opacity = 0; c.addChild(orb);   // v1.9.17 แสงรวมพลังที่ลูกโป่ง
        const king = new Sprite(ImageManager.loadPicture(st.info.summon.file)); king.anchor.set(0.5, 1); king.bitmap.smooth = false; king.visible = false; c.addChild(king);
        const arc = new PIXI.Graphics(); arc.blendMode = PIXI.BLEND_MODES.ADD; c.addChild(arc);   // v1.9.20 สายฟ้าแลบรอบตัว
        const ball = new Sprite(softBmp("skyBall", [[0, "rgba(255,255,255,1)"], [0.22, "rgba(225,245,255,0.95)"], [0.5, "rgba(140,200,255,0.55)"], [1, "rgba(80,150,255,0)"]])); ball.anchor.set(0.5, 0.5); ball.blendMode = PIXI.BLEND_MODES.ADD; ball.visible = false; c.addChild(ball);   // v1.9.17 บอลไฟฟ้าในมือ
        const ballG = new PIXI.Graphics(); ballG.blendMode = PIXI.BLEND_MODES.ADD; c.addChild(ballG);
        const vl = new PIXI.Graphics(); vl.blendMode = PIXI.BLEND_MODES.ADD; c.addChild(vl);   // v1.9.17 เส้นแสงแนวตั้ง (ตอนปล่อยสายฟ้าลง)
        const layer = new PIXI.Container(); c.addChild(layer);
        c.addChild(ball); c.addChild(ballG);   // v1.9.21 บอลอยู่เหนือชั้นฟ้าแลบ TRP (เดิมโดนทับจนดูเป็นสีเทา)
        const front = mk(12, H * 0.74, H * 1.08, 2.4, 4.2, 1.6);
        const ui = new PIXI.Container(); c.addChild(ui);
        const wf = new PIXI.Graphics(); wf.beginFill(0xffffff, 1); wf.drawRect(0, 0, W, H); wf.endFill(); wf.alpha = 1; c.addChild(wf);
        // v1.9.16 วางบนฉาก (พิกัดจอ) ใต้หน้าต่าง — ไม่ผูกกับ spriteset ที่กล้อง VisuMZ เลื่อน/ซูม (เดิมเยื้องไปมุมขวาล่าง)
        const scn = SceneManager._scene, wl = scn && scn._windowLayer, wi = wl ? scn.children.indexOf(wl) : -1;
        if (scn && wi >= 0) scn.addChildAt(c, wi); else if (scn) scn.addChild(c); else this.addChild(c);
        st.skyO = { c, bgp, orb, ball, ballG, vl, arc, slot: 0, shake: 0, kick: 0, lastPress: -99, back, front, king, layer, ui, wf, g: 0, seen: lrMashN, W, H, kx: W * 0.5, ky: H * 0.74, flash: 0, wfl: 0, ui2: null, pump: 0, tier: 0, maxShown: false };
    };
    Spriteset_Battle.prototype.lrCSSkyUI = function(st) {
        const o = st.skyO, W = o.W, H = o.H, ui = o.ui;
        const tb = new Bitmap(560, 44); tb.fontFace = $gameSystem.mainFontFace(); tb.fontSize = 28; tb.fontBold = true; tb.outlineWidth = 6; tb.outlineColor = "rgba(0,10,30,0.95)";
        tb.textColor = "#dff3ff"; tb.drawText(Utils.isMobileDevice() ? "แตะรัว ๆ เพื่อชาร์จพลังสายฟ้า!" : "กด E รัว ๆ เพื่อชาร์จพลังสายฟ้า!", 0, 0, 560, 44, "center");
        const ts = new Sprite(tb); ts.anchor.set(0.5, 0.5); ts.x = W / 2 + 28; ts.y = H - 104; ui.addChild(ts);
        const key = new PIXI.Graphics(); key.x = W / 2 - 250; key.y = H - 104; ui.addChild(key);
        const kb = new Bitmap(48, 48); kb.fontFace = $gameSystem.mainFontFace(); kb.fontSize = 30; kb.fontBold = true; kb.textColor = "#0a1630"; kb.drawText(Utils.isMobileDevice() ? "☝" : "E", 0, 0, 48, 48, "center");
        const ks = new Sprite(kb); ks.anchor.set(0.5, 0.5); ks.x = key.x; ks.y = key.y; ui.addChild(ks);
        const bar = new PIXI.Graphics(); bar.x = W / 2 - 200; bar.y = H - 70; ui.addChild(bar);
        const mb = new Bitmap(140, 40); mb.fontFace = $gameSystem.mainFontFace(); mb.fontSize = 28; mb.fontBold = true; mb.outlineWidth = 6; mb.outlineColor = "rgba(0,10,30,0.95)";
        const ms = new Sprite(mb); ms.anchor.set(0, 0.5); ms.x = W / 2 + 212; ms.y = H - 61; ui.addChild(ms);
        o.ui2 = { key, ks, bar, mb, ms, last: "" };
    };
    Spriteset_Battle.prototype.lrCSSkyEnd = function(st) {
        const o = st.skyO; if (!o) return;
        ["lrSkyThunder", "lrSkyFog", "lrSkyFogS"].forEach(lrTrpClear);   // v1.9.17b ลบทันที (กันอนุภาคค้างอัปเดตหลังคอนเทนเนอร์ถูกทำลาย)
        for (const ch of [...o.c.children]) if (ch._lrAdopted) o.c.removeChild(ch);   // คอนเทนเนอร์ของ TRP ไม่ทำลายเอง ให้ TRP จัดการ
        st.fx = st.fx.filter(e => { if (e.s && e.s.parent === o.layer) { e.s.parent.removeChild(e.s); return false; } return true; });
        if (o.c.parent) o.c.parent.removeChild(o.c);
        o.c.destroy({ children: true });
        st.skyO = null;
    };
    Spriteset_Battle.prototype.lrCSSky = function(st, ht, P2) {
        const S = ht - P2.gs; if (S < 0) return;
        if (!st.skyO || st.skyO.cover) {   // v1.9.17 หมอกทองเปิดฉากบนฟ้า (cover = สร้างไว้ตั้งแต่วิดีโอจบ จอขาวรอ)
            if (!st.skyO) { if (S > 2) return; this.lrCSSkyBuild(st); }
            st.skyO.cover = false; lrMist(2, 40); AudioManager.playSe({ name: "Wind10", volume: 70, pitch: 90, pan: 0 });
        }
        const o = st.skyO, W = o.W, H = o.H, sh = st.info.summon;
        if (ht >= P2.skyEnd) { this.lrCSSkyEnd(st); $gameScreen.startFlash([255, 255, 255, 255], 26); return; }   // v1.9.17 ขาวเต็มจอแล้วค่อยจางเข้าฉากศัตรูถูกฟ้าผ่า
        const M0 = SKY_M0, M1 = M0 + (st.timed ? SKY_WIN : SKY_AUTO), R = M1, END = P2.skyEnd - P2.gs;
        for (const c of o.back) { c.x -= c._v; if (c.x < -360) c.x += W + 720; }
        if (o.bgp && o.bgp.bitmap.isReady() && o.bgp.bitmap.width) {   // v1.9.16 เมฆพายุ: เลื่อนซ้ายช้า ๆ + ซูมเข้าเล็กน้อย + สว่างวาบตามฟ้าผ่า
            const bw = o.bgp.bitmap.width, bh = o.bgp.bitmap.height, k0 = Math.max(W / bw, H / bh) * (1.04 + S * 0.0004);
            o.bgp.scale.set(k0); o.bgp.x = W / 2 + Math.max(-(bw * k0 - W) / 2, (bw * k0 - W) / 2 - S * 0.35);
            o.bgp.setBlendColor([200, 225, 255, Math.round(o.flash * 0.45)]);
        }
        for (const c of o.front) { c.x -= c._v; if (c.x < -420) c.x += W + 840; }
        // พญาปลวก: ลอยขึ้นมาจากล่าง แล้วลอยโยก
        const k = o.king, sc = 1.5, rise = S < 18 ? Math.pow(1 - S / 18, 2) * 120 : 0;
        o.kick = Math.max(0, o.kick - 1); o.shake = Math.max(0, o.shake * 0.86 - 0.2);
        o.c.x = o.shake ? (Math.random() - 0.5) * o.shake : 0; o.c.y = o.shake ? (Math.random() - 0.5) * o.shake : 0;   // v1.9.17 กล้องสั่นตามฟ้าผ่า
        if (k.bitmap.isReady() && k.bitmap.width) {   // v1.9.17 ขยับมากขึ้น: ลอยโยก ส่าย ไหว กระตุกตอนกด / ท่า 1↔6 ระหว่างชาร์จ / ท่า 2 ชี้มือลงปล่อยสายฟ้า
            const slot = S < 20 ? 0 : S < R - SKY_CV ? (S - o.lastPress < 6 ? 1 : ((S >> 3) % 2 ? 6 : 1)) : S < R + 6 ? 1 : (S < R + 10 ? 4 : 2);
            setSheetFrame(k, sh, slot); o.slot = slot;
            k.visible = true; k.x = o.kx + Math.sin(S * 0.031) * 22 + (o.kick ? (Math.random() - 0.5) * 6 : 0);
            k.y = o.ky + rise + Math.sin(S * 0.09) * 11 + o.kick * 1.2; k.rotation = Math.sin(S * 0.05) * 0.045;
            const ps = 1 + o.kick * 0.008 + (S >= R - SKY_CV && S < R ? 0.04 * (S - (R - SKY_CV)) / SKY_CV : 0);
            k.scale.set(sc * ps, sc * ps);
            k.opacity = Math.min(255, S * 20);
        }
        if (o.arc) {   // v1.9.20 สายฟ้าแลบแปล๊บ ๆ รอบตัว: วาดใหม่ทุก 2 เฟรม เว้นบางจังหวะให้กะพริบ ; แรงขึ้นตามเกจ/ตอนกด/ตอนปล่อยพลัง
            const G = o.arc, on = S >= 20 && S < END - 4 && k.visible;
            if (!on) G.clear();
            else if (S % 2 === 0) {
                G.clear();
                const rel = S >= R - SKY_CV, pw = Math.min(1.6, 0.45 + 0.9 * o.g + (o.kick ? 0.4 : 0) + (rel ? 0.6 : 0) + (S < 34 ? 0.5 : 0));
                if (Math.random() < 0.78 + 0.2 * Math.min(1, pw)) {
                    const ks = k.scale.y, n = Math.round(1 + 3.2 * pw + Math.random() * 2);
                    lrCrackle(G, k.x, k.y - 104 * ks, 62 * ks, 106 * ks, n, pw);
                    if (Math.random() < 0.35 * pw) o.flash = Math.max(o.flash, 34 + Math.random() * 40);   // ตัวสว่างวาบเบา ๆ ตามแลบ
                    if (Math.random() < 0.12 * pw) { const a = Math.random() * Math.PI * 2; this.lrCSSpark(st, k.x + Math.cos(a) * 66 * ks, k.y - 104 * ks + Math.sin(a) * 110 * ks, Math.random() < 0.5 ? 0xffffff : 0xbfeeff); }
                }
            }
        }
        const bx = k.x, by = k.y - 180 * sc;   // ลูกโป่ง
        if (o.orb) { const pulse = 0.85 + 0.15 * Math.sin(S * 0.5), cv = S >= R - SKY_CV && S <= R ? (S - (R - SKY_CV)) / SKY_CV : 0;
            o.orb.x = bx; o.orb.y = by; o.orb.scale.set((0.9 + 2.2 * o.g + 3.5 * cv) * pulse); o.orb.opacity = S < 20 ? 0 : S <= R ? 120 + 100 * o.g + 35 * cv : Math.max(0, 255 - (S - R) * 12); }
        if (o.ball) {   // v1.9.21 ลูกบอลสายฟ้าในมือ: โตตามจำนวนครั้งที่กด (เกจ o.g) + พองทุกครั้งที่กด + 3 ระดับสี ; ปล่อยพลัง = พุ่งลงล่าง
            const HP0 = SKY_HANDS[o.slot] || SKY_HANDS[0], on = S >= M0 && S < END;
            const tx0 = k.x + BALL_AT[0] * k.scale.x, ty0 = k.y + BALL_AT[1] * k.scale.y;   // จุดบอลหน้าอก (ตามตัวพญาปลวก ; ไล่ตามนุ่ม ๆ)
            if (o.hsx === undefined || !on) { o.hsx = tx0; o.hsy = ty0; } else { o.hsx += (tx0 - o.hsx) * 0.25; o.hsy += (ty0 - o.hsy) * 0.25; }
            const hx0 = o.hsx, hy0 = o.hsy;
            const ge = st.timed ? o.g : Math.min(0.7, Math.max(0, (S - M0) / Math.max(1, R - M0)) * 0.7);   // ออโต้: โตเองถึงราวระดับ 2
            o.pump = Math.max(0, o.pump * 0.8 - 0.01);
            const cv2 = S >= R - SKY_CV && S < R ? (S - (R - SKY_CV)) / SKY_CV : S >= R ? 1 : 0;
            const tier = ge >= BALL_T2 ? 2 : ge >= BALL_T1 ? 1 : 0;
            let Rp = (BALL_R0 + BALL_RG * ge) * (1 + 0.2 * o.pump) * (1 + 0.15 * cv2) * (0.95 + 0.05 * Math.sin(S * 0.9));
            const cx = hx0, cy = hy0;   // บอลอยู่ที่หน้าอก ไม่ใหญ่มาก ; ปล่อยพลังแล้วยังอยู่ที่เดิม ไม่โยนลงไป
            o.bpx = cx; o.bpy = cy;
            const vis = on;
            o.ball.visible = vis; o.ball.x = cx; o.ball.y = cy; o.ball.scale.set(Rp * 2.2 / 128); o.ball.opacity = 140 + 40 * Math.random();
            o.ball.setBlendColor([0, 0, 0, 0]);
            const g = o.ballG; g.clear();
            if (vis) {
                const rim = tier === 2 ? 0xffffff : tier === 1 ? 0xe8eef6 : 0xc9d3e0, SILVER = [0xaab6c6, 0xffffff, 0xe6edf5];   // ขาวเงิน
                g.lineStyle(0);
                if (tier === 2) { g.beginFill(0xe8eef6, 0.18); g.drawCircle(cx, cy, Rp * 1.35); g.endFill(); }   // ระดับ 3: รัศมีเงินรอบบอล
                for (let i = 0; i < 6; i++) { g.beginFill(i < 2 ? rim : 0xf2f5fa, 0.16 + 0.04 * i); g.drawCircle(cx, cy, Rp * (1.02 - i * 0.12)); g.endFill(); }   // ไล่แสงจากขอบเข้าแกน
                g.beginFill(0xffffff, 1); g.drawCircle(cx, cy, Rp * (tier === 2 ? 0.4 : 0.32)); g.endFill();
                lrCrackle(g, cx, cy, Rp * 0.5, Rp * 0.5, 1 + Math.round(2 * ge), 0.4 + 0.5 * ge, SILVER);   // สายฟ้าวนข้างในบอล
                g.lineStyle(1.5 + tier, rim, 0.95); g.drawCircle(cx + (Math.random() - 0.5) * 2, cy + (Math.random() - 0.5) * 2, Rp);
                lrCrackle(g, cx, cy, Rp * 0.95, Rp * 0.95, 2 + Math.round(4 * ge) + (o.pump > 0.5 ? 1 : 0), 0.45 + 0.6 * ge, SILVER);   // สายฟ้าวิ่งรอบผิวบอล
                {   // สายฟ้าเส้นเล็กต่อจากบอลเข้าฝ่ามือ
                    for (let i = 0; i < 2; i++) { g.lineStyle(1.6, i ? 0xbfeeff : 0xffffff, 0.85); g.moveTo(hx0, hy0);
                        for (let jj = 1; jj <= 3; jj++) g.lineTo(hx0 + (cx - hx0) * jj / 3 + (Math.random() - 0.5) * 10, hy0 + (cy - hy0) * jj / 3 + (Math.random() - 0.5) * 10); }
                }
            }
            if (on && S < R && tier > o.tier) {   // ข้ามระดับ: วงแสงกระแทก + ประกาย + เสียง
                const ring = new PIXI.Graphics(); ring.blendMode = PIXI.BLEND_MODES.ADD; o.layer.addChild(ring); const rc = tier === 2 ? 0xffffff : 0xe8eef6;
                st.fx.push({ s: ring, life: 16, update: e => { const q = 1 - e.life / 16; e.s.clear(); e.s.lineStyle(6 * (1 - q) + 1, rc, 0.9 * (1 - q)); e.s.drawCircle(cx, cy, Rp * (1 + 2.2 * q)); } });
                for (let i = 0; i < 12; i++) this.lrCSSpark(st, cx, cy, i % 2 ? rc : 0xffffff);
                o.flash = Math.max(o.flash, 110); o.shake = Math.max(o.shake, 10);
                AudioManager.playSe({ name: "Flash2", volume: 55, pitch: tier === 2 ? 150 : 125, pan: 0 });
            }
            if (on && S < R) o.tier = Math.max(o.tier, tier);
            if (on && S < R && st.timed && !o.maxShown && o.g >= 0.97) {   // เต็มเกจ
                o.maxShown = true;
                const b = new Bitmap(220, 64); b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 44; b.fontBold = true; b.outlineWidth = 8; b.outlineColor = "rgba(20,28,40,0.95)"; b.textColor = "#f4f7fb"; b.drawText("MAX!", 0, 0, 220, 64, "center");
                const sp = new Sprite(b); sp.anchor.set(0.5, 0.5); sp.x = cx; sp.y = cy - Rp - 34; sp.scale.set(1.8); o.layer.addChild(sp);
                st.fx.push({ s: sp, life: 40, update: e => { e.s.scale.set(Math.max(1, e.s.scale.x - 0.1)); e.s.y -= 0.5; e.s.opacity = Math.min(255, e.life * 14); } });
                AudioManager.playSe({ name: "Thunder11", volume: 70, pitch: 130, pan: 0 });
            }
        }
        o.flash = Math.max(0, o.flash - 18); k.setBlendColor([235, 246, 255, Math.round(o.flash * 0.7)]);
        o.wfl = Math.max(0, o.wfl - 0.08);
        o.wf.alpha = Math.max(o.wfl, S < 14 ? 1 - S / 14 : S > END - 12 ? Math.pow((S - (END - 12)) / 12, 0.8) : 0);   // v1.9.17 สายฟ้าครั้งสุดท้าย → เฟดออกเป็นขาว
        const HP = SKY_HANDS[o.slot] || SKY_HANDS[0], hand = () => [k.x + HP[0] * sc * k.scale.x / sc, k.y + HP[1] * sc * k.scale.y / sc], top = () => [k.x + (Math.random() - 0.5) * 30, k.y - 205 * sc];
        // ฟ้าผ่าเข้าตัว
        if (S === 20) {
            const [tx, ty] = top();
            this.lrCSBolt(st, tx + 60, -40, tx, ty, 0xe6f6ff, 16, 9); this.lrCSBolt(st, tx - 80, -40, k.x, k.y - 100 * sc, 0xa8dcff, 14, 6);
            for (let i = 0; i < 18; i++) this.lrCSSpark(st, k.x + (Math.random() - 0.5) * 120, k.y - Math.random() * 300, i % 2 ? 0xbfeeff : 0xffffff);
            o.flash = 255; o.wfl = 0.55; o.shake = 14; for (const c of o.back) c.setBlendColor([200, 225, 255, 150]);
            $gameScreen.startFlash([220, 240, 255, 170], 10); $gameScreen.startShake(5, 9, 12);
            AudioManager.playSe({ name: "Thunder11", volume: 90, pitch: 100, pan: 0 });
        }
        if (S > 20 && S < 40) for (const c of o.back) c.setBlendColor([200, 225, 255, Math.max(0, 150 - (S - 20) * 8)]);
        // ช่วงชาร์จ
        if (S === M0 && st.timed) { this.lrCSSkyUI(st); o.seen = lrMashN; }
        if (S === M0) {   // v1.9.17 TRP สายฟ้าแลบทั่วฟ้า + เมฆเคลื่อน (cloud_w + cloud_shadow_w) ช่วงชาร์จพลัง
            lrTrpPlay("lrSkyThunder", "thunder_w");
            lrTrpPlay("lrSkyFogS", "cloud_shadow_w"); lrTrpExceed("lrSkyFogS", 100);   // v1.9.17 เมฆ (แบบอีเวนต์ 雲 ในเดโม TRP)
            lrTrpPlay("lrSkyFog", "cloud_w"); lrTrpExceed("lrSkyFog", 100);
        }
        if (S === R) { lrTrpOff("lrSkyFog"); lrTrpOff("lrSkyFogS"); }   // ปล่อยพลัง = หมอกค่อย ๆ จางออก
        if (S >= M0) lrTrpAdopt(o.c, { king: o.orb || o.king, layer: o.layer });   // v1.9.17b เมฆ/สายฟ้า TRP อยู่ใต้สายฟ้าของเรา + UI
        if (S >= M0 && S < R) {
            let press = 0;
            if (st.timed) { press = lrMashN - o.seen; o.seen = lrMashN; if (TouchInput.isTriggered()) press++; }
            else if ((S - M0) % 9 === 0) press = 1;
            if (st.timed) o.g = Math.max(0, o.g - MASH_DECAY);
            const edge = () => { const r = Math.random(); return r < 0.4 ? [-40, Math.random() * H * 0.55] : r < 0.8 ? [W + 40, Math.random() * H * 0.55] : [Math.random() * W, -40]; };
            if ((S - M0) % 7 === 0) { const [ex, ey] = edge(); this.lrCSBolt(st, ex, ey, bx + (Math.random() - 0.5) * 30, by + (Math.random() - 0.5) * 30, 0xa8dcff, 9, 3); o.shake = Math.max(o.shake, 4); }   // v1.9.17 สายฟ้าแตกกิ่งพาดฟ้าเข้าหาลูกโป่ง
            if (press) { o.lastPress = S; o.kick = 6; o.pump = 1; o.shake = Math.max(o.shake, 6 + 6 * o.g); }
            for (let i = 0; i < press; i++) {
                if (st.timed) o.g = Math.min(1, o.g + MASH_STEP);
                const [ex, ey] = edge(), [qx, qy] = hand(); this.lrCSBolt(st, ex, ey, qx + (Math.random() - 0.5) * 10, qy + (Math.random() - 0.5) * 10, i ? 0xbfeeff : 0xffffff, 8, 4 + 5 * o.g);   // v1.9.17 กด E = สายฟ้าสาดเข้าบอลในมือ
                if (Math.random() < 0.6) { const [ex2, ey2] = edge(); this.lrCSBolt(st, ex2, ey2, qx, qy, 0xa8dcff, 6, 2 + 3 * o.g); }
                for (let j = 0; j < 4; j++) this.lrCSSpark(st, k.x + (Math.random() - 0.5) * 90, k.y - Math.random() * 280, 0xdff3ff);
                o.flash = Math.max(o.flash, 70 + 70 * o.g);   // v1.9.16 เดิม 120+120g ทำให้ตัวพญาปลวกขาวซีดตลอดช่วงกดรัว
                AudioManager.playSe({ name: "Thunder1", volume: 38 + Math.round(30 * o.g), pitch: 105 + Math.round(55 * o.g) + Math.floor(Math.random() * 12), pan: 0 });   // v1.9.21 เสียงสูงขึ้นตามเกจ
            }
            if (Math.random() < 0.15 + 0.5 * o.g) { const [hx, hy] = hand(); this.lrCSBolt(st, hx, hy, hx + (Math.random() - 0.5) * 120, hy + (Math.random() - 0.5) * 120, 0xbfeeff, 5, 2); }
            const u = o.ui2;
            if (u) {
                const blink = (S >> 3) % 2 === 0;
                u.key.clear(); u.key.beginFill(blink ? 0xdff3ff : 0x9fd2ff, 1); u.key.lineStyle(3, 0x0a1630, 1); u.key.drawRoundedRect(-24, -24, 48, 48, 8); u.key.endFill();
                u.key.scale.set(press ? 1.25 : Math.max(1, u.key.scale.x - 0.05)); u.ks.scale.set(u.key.scale.x);
                const bw = 400, f = o.g;
                u.bar.clear(); u.bar.beginFill(0x061026, 0.85); u.bar.lineStyle(3, 0xbfeeff, 0.9); u.bar.drawRoundedRect(0, 0, bw, 20, 10); u.bar.endFill();
                if (f > 0) { u.bar.lineStyle(0); u.bar.beginFill(f >= BALL_T2 ? 0xffffff : f >= BALL_T1 ? 0xbfeeff : 0x3fa0ff, 1); u.bar.drawRoundedRect(3, 3, (bw - 6) * f, 14, 7); u.bar.endFill(); }
                u.bar.lineStyle(2, 0x0a1630, 0.9); for (const tq of [BALL_T1, BALL_T2]) { u.bar.moveTo(3 + (bw - 6) * tq, 2); u.bar.lineTo(3 + (bw - 6) * tq, 18); }   // v1.9.21 ขีดบอกระดับ
                const txt = "x" + (1 + MASH_MAX * f).toFixed(2);
                if (txt !== u.last) { u.last = txt; u.mb.clear(); u.mb.textColor = f > 0.85 ? "#ffffff" : "#bfeeff"; u.mb.drawText(txt, 0, 0, 140, 40, "left"); }
            }
        }
        // v1.9.17 สายฟ้าจากทั่วฟ้าพุ่งมารวมที่ลูกโป่ง → แฟลช → ชี้มือลงปล่อยสายฟ้าลงข้างล่าง
        if (S >= R - SKY_CV && S < R && (S - (R - SKY_CV)) % 2 === 0) {
            if (o.ui) o.ui.visible = false;
            const [qx, qy] = hand();
            for (let i = 0; i < 3; i++) { const a = Math.random() * Math.PI * 2, d = Math.max(W, H) * 0.75, tb = i === 2; this.lrCSBolt(st, (tb ? bx : qx) + Math.cos(a) * d, (tb ? by : qy) + Math.sin(a) * d * 0.7, tb ? bx : qx, tb ? by : qy, i ? 0xa8dcff : 0xe6f6ff, 6, 4 + 3 * Math.random()); }   // v1.9.17 รวมเข้าบอลในมือ (+ลูกโป่ง)
            o.flash = Math.max(o.flash, 90); o.shake = Math.max(o.shake, 8);
            AudioManager.playSe({ name: "Thunder1", volume: 55, pitch: 110 + (S - (R - SKY_CV)) * 3, pan: 0 });
        }
        if (S === R) {
            st.mashMul = 1 + MASH_MAX * (st.timed ? o.g : 0);
            if (o.ui) o.ui.visible = false;
            o.flash = 255; o.wfl = 0.95; o.shake = 22;
            for (let i = 0; i < 24; i++) this.lrCSSpark(st, bx, by, i % 2 ? 0xbfeeff : 0xffffff);
            AudioManager.playSe({ name: "Thunder9", volume: 95, pitch: 90, pan: 0 }); AudioManager.playSe({ name: "Flash2", volume: 80, pitch: 100, pan: 0 });
            if (st.timed) {   // แสดงตัวคูณที่ชาร์จได้
                const b = new Bitmap(320, 70); b.fontFace = $gameSystem.mainFontFace(); b.fontSize = 46; b.fontBold = true; b.outlineWidth = 8; b.outlineColor = "rgba(0,10,30,0.95)";
                b.textColor = o.g > 0.85 ? "#ffffff" : "#bfeeff"; b.drawText("ชาร์จ x" + st.mashMul.toFixed(2), 0, 0, 320, 70, "center");
                const sp = new Sprite(b); sp.anchor.set(0.5, 0.5); sp.x = W / 2; sp.y = H * 0.24; sp.scale.set(1.6); o.layer.addChild(sp);
                st.fx.push({ s: sp, life: 36, update: e => { e.s.scale.set(Math.max(1, e.s.scale.x - 0.08)); e.s.y -= 0.4; } });
            }
        }
        if (o.vl) {   // v1.9.17 เส้นแสงแนวตั้งทั้งจอ (แบบ light line ของ VisuMZ Cutin): ชาร์จ = ไหลขึ้น สว่างตามเกจ ; ปล่อยพลัง = พุ่งลงเร็ว
            const g = o.vl, chg = S >= M0 && S < R, rel = S >= R && S < END;
            const q = chg ? 0.3 + 0.7 * Math.max(o.g, st.timed ? 0 : (S - M0) / Math.max(1, R - M0)) : rel ? Math.min(1, (END - S) / 10) : 0;
            if (!o.vls) o.vls = [];
            const want = chg ? 42 : rel ? 56 : 0, dir = rel ? 1 : -1;
            while (o.vls.length < want) o.vls.push({ x: Math.random() * W, y: Math.random() * H, len: 60 + Math.random() * 220, w: Math.random() < 0.25 ? 3 : 1.4, v: 10 + Math.random() * 18, a: 0.4 + Math.random() * 0.6 });
            if (o.vls.length > want) o.vls.length = want;
            g.clear();
            if (q > 0) for (const L of o.vls) {
                L.y += dir * L.v * (rel ? 2.2 : 1 + o.g);
                if (dir < 0 && L.y + L.len < 0) { L.y = H + Math.random() * 60; L.x = Math.random() * W; }
                if (dir > 0 && L.y > H) { L.y = -L.len - Math.random() * 60; L.x = Math.random() * W; }
                const al = L.a * q;
                g.lineStyle(L.w * 4, 0x5fb4ff, 0.16 * al); g.moveTo(L.x, L.y); g.lineTo(L.x, L.y + L.len);
                g.lineStyle(L.w * 1.8, 0x9fd8ff, 0.45 * al); g.moveTo(L.x, L.y); g.lineTo(L.x, L.y + L.len);
                g.lineStyle(Math.max(1, L.w * 0.6), 0xffffff, 0.85 * al); g.moveTo(L.x, L.y + L.len * 0.15); g.lineTo(L.x, L.y + L.len * 0.85);
            }
        }
        if (S >= R + 10 && S <= END - 12 && (S - (R + 10)) % 5 === 0) {   // ชี้มือลง: สายฟ้าใหญ่หลายเส้นพุ่งลงข้างล่างต่อเนื่อง
            const [hx, hy] = o.bpx !== undefined ? [o.bpx, o.bpy] : hand(), first = S === R + 10 || S + 5 > END - 12;   // ครั้งแรกและครั้งสุดท้าย = ใหญ่ ; v1.9.21 ยิงออกจากลูกบอล
            for (let i = 0; i < (first ? 5 : 3); i++) this.lrCSBolt(st, hx, hy, W * (0.12 + 0.76 * Math.random()), H + 60, i ? 0xa8dcff : 0xffffff, first ? 14 : 9, (i ? 5 : 11) * (first ? 1.2 : 1));
            for (let i = 0; i < (first ? 16 : 6); i++) this.lrCSSpark(st, hx, hy, i % 2 ? 0xbfeeff : 0xffffff);
            o.flash = Math.max(o.flash, first ? 220 : 120); o.wfl = Math.max(o.wfl, first ? 0.6 : 0.25); o.shake = Math.max(o.shake, first ? 20 : 10);
            if (first) { $gameScreen.startShake(9, 10, 20); AudioManager.playSe({ name: "Thunder9", volume: 95, pitch: 95, pan: 0 }); AudioManager.playSe({ name: "Explosion4", volume: 80, pitch: 100, pan: 0 }); }
            else AudioManager.playSe({ name: "Thunder6", volume: 60, pitch: 100 + Math.floor(Math.random() * 20), pan: 0 });
        }
    };
    // v1.9.13 พญาปลวกฟาดสายฟ้าลงพื้นกลางกลุ่มศัตรู: สายฟ้าใหญ่ 3 เส้น + คลื่นกระแทกบนพื้น + ประกาย
    Spriteset_Battle.prototype.lrCSGroundBlast = function(st, hx, hy) {
        const gs = $gameTroop.aliveMembers().map(e => this.findTargetSprite(e)).filter(Boolean).map(p => this.lrCSGeom(st, p));
        if (!gs.length) return;
        const gx = gs.reduce((a, g) => a + g.cx, 0) / gs.length, gy = gs.reduce((a, g) => a + g.feet, 0) / gs.length + 4;
        const xs = gs.map(g => g.cx), w = Math.max(120, Math.max(...xs) - Math.min(...xs));
        const SK = st.info.ssky;   // v1.9.15 จากฟ้า: 3 เส้นลงคนละจุด
        this.lrCSBolt(st, SK ? gx + (Math.random() - 0.5) * 40 : hx, hy, gx, gy, 0xdff3ff, 16, 10);
        this.lrCSBolt(st, SK ? gx - w * 0.5 : hx, hy, gx - w * 0.45, gy + 6, 0xa8dcff, 13, 6);
        this.lrCSBolt(st, SK ? gx + w * 0.5 : hx, hy, gx + w * 0.45, gy + 6, 0xa8dcff, 13, 6);
        const bf = this._battleField;
        for (let r = 0; r < 2; r++) {
            const ring = new PIXI.Graphics(); ring.x = gx; ring.y = gy; ring.blendMode = PIXI.BLEND_MODES.ADD; bf.addChild(ring);
            const L = 22 + r * 6;
            st.fx.push({ s: ring, life: L, update: o => { const q = 1 - o.life / L; o.s.clear(); o.s.lineStyle(6 * (1 - q) + 1, r ? 0x7fc8ff : 0xe6f6ff, 0.9 * (1 - q)); o.s.drawEllipse(0, 0, (40 + (w + 220) * 0.6 * q) * (r ? 1.15 : 1), (10 + 34 * q) * (r ? 1.15 : 1)); } });
        }
        for (let i = 0; i < 26; i++) this.lrCSSpark(st, gx + (Math.random() - 0.5) * w * 1.2, gy - Math.random() * 20, i % 3 ? 0xbfeeff : 0xffffff);
        $gameScreen.startFlash([220, 240, 255, 150], 10); $gameScreen.startShake(8, 10, 18);
        AudioManager.playSe({ name: "Thunder11", volume: 90, pitch: 95, pan: 0 });
        AudioManager.playSe({ name: "Explosion4", volume: 75, pitch: 100, pan: 0 });
    };
    // v1.9.11 พญาปลวกลงมา: ฟ้าผ่าลงจุดเรียก + แสงวาบ + ประกายไฟฟ้า (แทนควันดำ)
    Spriteset_Battle.prototype.lrCSStormIn = function(st, x, y, m) {
        // v1.9.12 ผู้ใช้: "การอัญเชิญไม่ต้องมีฟ้าผ่า" → ลอยลงมาพร้อมแสงทองนุ่ม ๆ + ประกาย (ไม่มีสายฟ้า/ไม่สั่นจอ)
        const bf = this._battleField, ring = new PIXI.Graphics(); ring.x = x; ring.y = y; ring.blendMode = PIXI.BLEND_MODES.ADD; bf.addChild(ring);
        st.fx.push({ s: ring, life: 24, update: o => { const q = 1 - o.life / 24; o.s.clear(); o.s.lineStyle(3 * (1 - q) + 1, 0xffe08a, 0.7 * (1 - q)); o.s.drawEllipse(0, 0, (30 + 100 * q) * m, (8 + 24 * q) * m); } });
        for (let i = 0; i < 14; i++) this.lrCSSpark(st, x + (Math.random() - 0.5) * 80 * m, y - 40 - Math.random() * 160 * m, i % 2 ? 0xffe9a8 : 0xfff3a0);
        $gameScreen.startFlash([255, 240, 200, 70], 12);
        AudioManager.playSe({ name: "Saint5", volume: 70, pitch: 90, pan: 0 });
    };
    // v1.9.5 ควันดำพวยพุ่งจากพื้น (เรียกผี)
    Spriteset_Battle.prototype.lrCSSmoke = function(st, x, y, m, n, life) {
        const bf = this._battleField;
        const sh = new PIXI.Graphics(); sh.x = x; sh.y = y; bf.addChild(sh);   // เงาดำบนพื้น
        st.fx.push({ s: sh, life: life + 8, update: o => { const q = 1 - o.life / (life + 8); o.s.clear(); o.s.beginFill(0x07040c, 0.75 * Math.sin(Math.PI * Math.min(1, q * 1.3))); o.s.drawEllipse(0, 0, (40 + 50 * q) * m, (10 + 12 * q) * m); o.s.endFill(); } });
        for (let i = 0; i < n; i++) {
            const g = i % 5 === 4, p = new Sprite(g ? wispBmp() : smokeBmp()); p.anchor.set(0.5, 0.5);
            if (g) p.blendMode = PIXI.BLEND_MODES.ADD;
            const ox = (Math.random() - 0.5) * 70 * m, L = life + Math.floor(Math.random() * 10), dl = Math.floor(Math.random() * 7);
            p.x = x + ox; p.y = y - Math.random() * 16 * m; p.opacity = 0; p.rotation = Math.random() * 6; bf.addChild(p);
            const vy = -(2.2 + Math.random() * 3.2) * m, vx = ox * 0.012 + (Math.random() - 0.5) * 0.5;
            const s0 = (0.45 + Math.random() * 0.4) * m, s1 = s0 * (2.2 + Math.random() * 1.3);
            st.fx.push({ s: p, life: L + dl, update: o => {
                const t = L + dl - o.life - dl; if (t < 0) return;
                const q = t / L; o.s.x += vx; o.s.y += vy * (1 - 0.5 * q); o.s.scale.set(s0 + (s1 - s0) * q);
                o.s.opacity = 255 * Math.min(1, q * 6) * Math.min(1, (1 - q) * 1.8) * (g ? 0.8 : 1); o.s.rotation += 0.02;
            } });
        }
        AudioManager.playSe({ name: "Darkness3", volume: 70, pitch: 70 + Math.floor(Math.random() * 20), pan: 0 });
    };
    // v1.9.5 ผีสัมพเวสี: แต่ละครั้งสุ่มเป้า (sall=1 = ศัตรูทุกตัว) สุ่มฝั่ง (มักสลับซ้าย/ขวา) สุ่มมุมท่า ; หันเข้าหาเป้า เอนตัวพุ่งเข้าข่วน
    const GSEQ = [[0, 1, 2, 3, 4], [0, 1, 3, 2, 4], [1, 1, 2, 3, 0]];
    Spriteset_Battle.prototype.lrCSGeom = function(st, sp) {
        const g = sp.getGlobalPosition(new PIXI.Point()), b = sp.getBounds ? sp.getBounds() : null, pf = this._battleField.toLocal(g);
        let cx = pf.x, h = 150;
        if (b && b.height > 8) { const pt = this._battleField.toLocal(new PIXI.Point(g.x, b.y)); h = Math.max(60, pf.y - pt.y); cx = this._battleField.toLocal(new PIXI.Point(b.x + b.width / 2, g.y)).x; }
        return { cx, feet: pf.y, h };
    };
    Spriteset_Battle.prototype.lrCSGhoulPlan = function(st, k) {
        const sh = st.info.summon; if (!sh) return;
        if (st.info.tplan) {   // v1.9.12 คอมโบทั้งแมพ: เป้าตามแผน (ตายแล้ว = สุ่มตัวที่ยังอยู่) ; สิ่งที่เรียกลอยอยู่ที่เดิมซ้ายของกลุ่มศัตรู
            const alive = $gameTroop.aliveMembers(); let tg = st.info.tplan[k];
            if (!tg || !tg.isAlive()) tg = alive.length ? alive[Math.floor(Math.random() * alive.length)] : st.target;
            const sp = tg && this.findTargetSprite(tg);
            if (sp && tg !== st.target) { if (st.tsp) st.tsp.setBlendColor([0, 0, 0, 0]); st.target = tg; st.tsp = sp; Object.assign(st, this.lrCSGeom(st, sp)); }
            if (!st.thAnchor) {
                const gs = alive.map(e => this.findTargetSprite(e)).filter(Boolean).map(p => this.lrCSGeom(st, p));
                const L = gs.length ? gs.reduce((a, b) => a.cx < b.cx ? a : b) : { cx: st.cx, feet: st.feet, h: st.h }, m = Math.max(0.85, Math.min(1.2, L.h / 190));
                let ax = L.cx - GHOUL_D * m * (st.info.sdist || 1); const gx = this._battleField.toGlobal(new PIXI.Point(ax, L.feet)).x;
                if (gx < 90) ax += (90 - gx) / Math.max(0.5, this._battleField.scale.x || 1);
                const fy = gs.length ? gs.reduce((a, b) => a + b.feet, 0) / gs.length : st.feet;
                st.thAnchor = { x: ax, y: fy - 26, m };
            }
            (st.ghPlan = st.ghPlan || [])[k] = { side: -1, row: k % Math.max(1, sh.rows), dist: 1, dy: 0, seq: GSEQ[k % 2] };
            return;
        }
        if (st.info.sall) {   // สุ่มศัตรูที่ยังไม่ตาย
            const alive = $gameTroop.aliveMembers();
            const tg = alive.length ? alive[Math.floor(Math.random() * alive.length)] : st.target;
            const sp = tg && this.findTargetSprite(tg);
            if (sp && tg !== st.target) { if (st.tsp) st.tsp.setBlendColor([0, 0, 0, 0]); st.target = tg; st.tsp = sp; Object.assign(st, this.lrCSGeom(st, sp)); }
        }
        const prev = st.ghPlan && st.ghPlan[k - 1], m = Math.max(0.85, Math.min(1.2, st.h / 190));
        let side = prev ? (Math.random() < 0.75 ? -prev.side : prev.side) : (Math.random() < 0.5 ? -1 : 1);
        const scr = side2 => this._battleField.toGlobal(new PIXI.Point(st.cx + side2 * GHOUL_D * m, st.feet)).x;
        if (scr(side) < 70 || scr(side) > Graphics.width - 70) side = -side;   // ชิดขอบจอ → ไปอีกฝั่ง
        (st.ghPlan = st.ghPlan || [])[k] = { side, row: Math.floor(Math.random() * Math.max(1, sh.rows)), dist: 0.88 + Math.random() * 0.25,
            dy: Math.round(Math.random() * 12), seq: GSEQ[Math.floor(Math.random() * GSEQ.length)] };
    };
    Spriteset_Battle.prototype.lrCSDrawGhoul = function(st, k, ht, P2) {
        const sh = st.info.summon; if (!sh) return;
        if (st.info.ssky) {   // v1.9.15 ไม่เห็นพญาปลวกบนสนาม: ฉากบนฟ้าแยก แล้วสายฟ้าฟาดลงมาจากฟ้า
            if (!st.ghPlan || !st.ghPlan[k]) this.lrCSGhoulPlan(st, k);
            if (k === 0 && P2.sky) this.lrCSSky(st, ht, P2);
            return;
        }
        if (!st.gh) {
            const b = ImageManager.loadPicture(sh.file); b.smooth = false;
            st.gh = new Sprite(b); st.gh.anchor.set(0.5, 1); st.gh.visible = false; this._battleField.addChild(st.gh);
        }
        if (!st.ghPlan || !st.ghPlan[k]) this.lrCSGhoulPlan(st, k);
        const g = st.gh, pl = st.ghPlan[k], side = pl.side;
        const m = Math.max(0.85, Math.min(1.2, st.h / 190)), sc = SCALE * 0.92 * m;
        const TH = st.info.skind === "thunder";   // v1.9.11 พญาปลวกสายฟ้า
        const A = st.thAnchor, bob = TH ? Math.sin(st.t * 0.14) * 3 : 0;   // v1.9.12 จุดลอยคงที่ (คอมโบ)
        const x = A ? A.x : st.cx + side * GHOUL_D * m * pl.dist * (st.info.sdist || 1), y = (A ? A.y : st.feet + 4 + pl.dy) + bob;
        const stay = TH && A && !P2.last;   // คอมโบยังไม่จบ = ลอยค้างไว้
        if (ht < P2.gs || (ht > P2.aE && !stay)) { g.visible = false; return; }
        const t = ht - P2.gs;
        if (t === 0 && !P2.combo) { if (TH) this.lrCSStormIn(st, x, y, m); else this.lrCSSmoke(st, x, y, m, 24, 30); }
        if (ht === P2.aE && !stay) {   // ละลายกลับเข้าควัน
            const d = new Sprite(g.bitmap); d.anchor.set(0.5, 1); d.setFrame(g._frame.x, g._frame.y, g._frame.width, g._frame.height);
            d.x = g.x; d.y = g.y; d.rotation = g.rotation; d.scale.set(g.scale.x, g.scale.y); d.setBlendColor(TH ? [255, 250, 210, 200] : [12, 0, 24, 170]); this._battleField.addChild(d);
            st.fx.push({ s: d, life: 12, update: o => { o.s.opacity = o.life * 21; o.s.y += TH ? -7 : 2; o.s.scale.y *= TH ? 1.02 : 0.97; o.s.scale.x *= TH ? 0.96 : 1; } });
            if (TH) { for (let i = 0; i < 10; i++) this.lrCSSpark(st, g.x + (Math.random() - 0.5) * 60 * m, y - 60 - Math.random() * 120 * m, 0xffe9a8); AudioManager.playSe({ name: "Up4", volume: 55, pitch: 110, pan: 0 }); }
            else this.lrCSSmoke(st, g.x, y, m * 0.8, 9, 18);
            g.visible = false; return;
        }
        let slot = 0, a = 1, dy = 0, dark = 0, dx = 0, rot = 0;
        if (P2.combo) slot = t < 3 ? 1 : t < 9 ? 2 : t < 15 ? 3 : 4;   // v1.9.12 ฮิตคอมโบ: ง้าง → ฟาด → ฟาดซ้ำ → ค้าง
        else if (ht > P2.aE) slot = 4;
        else if (t < SM_IN) { a = Math.max(0, Math.min(1, (t - 3) / (SM_IN - 3))); dy = TH ? -90 * (1 - a) * (1 - a) : 26 * (1 - a); dark = 230 * (1 - a); }
        else { let u = t - SM_IN; for (let i = 0; i < GA.length; i++) { if (u < GA[i]) { slot = i; break; } u -= GA[i]; slot = i; } }
        if (slot === 1) rot = -side * (TH ? 0.02 : 0.05);                                   // ง้างเข้าหาเป้า
        if (slot === 2 || slot === 3) { dx = -side * (TH ? 10 : 26) * m; rot = -side * (TH ? 0.03 : 0.1); }   // พุ่ง + เอนตัวเข้าหาเป้าตอนข่วน
        if (!g.bitmap.isReady() || !g.bitmap.width) return;
        setSheetFrame(g, sh, pl.row * sh.cols + pl.seq[slot]);
        g.visible = true; g.x = x + dx; g.y = y + dy; g.opacity = 255 * a; g.rotation = rot;
        g.scale.set(-side * sc, sc * (1 + Math.sin(st.t * 0.25) * 0.012));
        g.setBlendColor(TH ? [255, 252, 225, Math.round(dark)] : [12, 0, 24, Math.round(dark)]);
    };
    Spriteset_Battle.prototype.lrCSSummonImpact = function(st, k) {
        const pl = st.ghPlan && st.ghPlan[k], side = pl ? pl.side : (k % 2 === 0 ? -1 : 1);
        const x = st.cx + side * 16, y = st.feet - st.h * (0.42 + Math.random() * 0.14);
        st.hitPt = [x, y]; st.hitSide = side;
        if (!reqAnimAt(st, [st.target], st.info.sanim, side > 0, x, y)) { se(HIT_SE); se("Blow3"); }
        if (st.info.skind === "thunder") {   // v1.9.11 พญาปลวก: ฟ้าผ่าลงเป้า + สายฟ้าจากมือ
            const g = st.gh, SK = st.info.ssky, topY = this._battleField.toLocal(new PIXI.Point(0, -30)).y;   // v1.9.15 ssky = สายฟ้าลงมาจากฟ้า
            const hx = SK ? x + (Math.random() - 0.5) * 120 : g ? g.x - side * 34 * Math.abs(g.scale.y) : x + side * 80, hy = SK ? topY : g ? g.y - 120 * Math.abs(g.scale.y) : y - 40;
            this.lrCSBolt(st, x + (Math.random() - 0.5) * 60, y - 560, x, y, 0xbfeeff, 12, 6);
            if (k === 0) { this.lrCSGroundBlast(st, hx, hy); this.lrCSWaterSplash(st); }   // v1.9.13 ฟาดสายฟ้าลงพื้นก่อน แล้วแอนิเมชันระเบิดที่เป้า ; v1.9.17 ใต้น้ำ = โดนพวกเดียวกัน
            this.lrCSBolt(st, hx, hy, x, y, 0xe6f6ff, 9, 4);
            for (let i = 0; i < 12; i++) this.lrCSSpark(st, x, y, i % 3 ? 0xbfeeff : 0xffffff);
            const a2 = st.info.sanim2, tg = st.target;   // v1.9.12 เล่นแอนิเมชันที่ 2 ต่อที่จุดเดิม (369 → 370)
            if (a2 && $dataAnimations[a2]) { const self = this, dl = st.info.sdelay || 10, g2 = new PIXI.Container(); this._battleField.addChild(g2);
                st.fx.push({ s: g2, life: dl, update: o => { if (o.life === 1 && tg && tg.isAlive && (tg.isAlive() || st.info.sall)) reqAnimAt(st, [tg], a2, side > 0, x, y); } }); }
            if (!st.info.sanim || !$dataAnimations[st.info.sanim]) AudioManager.playSe({ name: "Thunder9", volume: 80, pitch: 95 + Math.floor(Math.random() * 15), pan: 0 });
            $gameScreen.startFlash([225, 240, 255, st.info.tplan ? 55 : 110], st.info.tplan ? 4 : 6);
            if (st.cam && !st.info.sall) $gameScreen.setBattleZoom(SHOT_Z + 0.08, 3, "OutQuad");
            $gameScreen.startShake(5, 9, 10); st.flash = 8;
            if (st._plan && st._plan.last && !st.finale) { st.finale = true; this.lrCSThunderFinale(st, x, y); }   // v1.9.19 ปิดท้ายสายฟ้ายักษ์
            return;
        }
        const L = Math.max(46, st.h * 0.28);   // รอยข่วน 3 เส้น
        for (let i = -1; i <= 1; i++) this.lrCSLine(st, x + side * L + i * 14, y - L, x - side * L + i * 14, y + L, 4, 0xbfffc8, 11);
        for (let i = 0; i < 8; i++) this.lrCSSpark(st, x, y, i % 2 ? 0x9dffb0 : 0x2b1838);
        if (st.cam && !st.info.sall) $gameScreen.setBattleZoom(SHOT_Z + 0.08, 3, "OutQuad");
        $gameScreen.startShake(4, 9, 8);
        st.flash = 8;
    };
    // v1.9.19 ปิดท้ายสกิลสายฟ้า: สายฟ้ายักษ์ฟาดลงกลางกลุ่มศัตรู ; v1.9.20 + แสงระเบิดจากพื้น → จอขาวค้าง ~2 วิ → เฟดกลับ (ลด HP ใน lrCSFinaleHit)
    let lrPillarBmp = null;
    const pillarBmp = () => {
        if (lrPillarBmp) return lrPillarBmp;
        const b = new Bitmap(96, 320), c = b.context;
        const g = c.createLinearGradient(0, 320, 0, 0); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(235,248,255,0.85)"); g.addColorStop(1, "rgba(190,225,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, 96, 320);
        c.globalCompositeOperation = "destination-in";
        const h = c.createLinearGradient(0, 0, 96, 0); h.addColorStop(0, "rgba(0,0,0,0)"); h.addColorStop(0.5, "rgba(0,0,0,1)"); h.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = h; c.fillRect(0, 0, 96, 320); c.globalCompositeOperation = "source-over";
        b._baseTexture.update(); return (lrPillarBmp = b);
    };
    Spriteset_Battle.prototype.lrCSThunderFinale = function(st, hx, hy) {
        const bf = this._battleField, topY = bf.toLocal(new PIXI.Point(0, -40)).y;
        const foes = (this._enemySprites || []).filter(sp => sp && sp._enemy && sp._enemy.isAppeared && sp._enemy.isAppeared() && sp.parent);
        const pts = foes.map(sp => [sp.x, sp.y - Math.max(40, (sp.bitmap && sp.bitmap.height || 160) * Math.abs(sp.scale.y) * 0.45)]);
        const cx = pts.length ? pts.reduce((a, p) => a + p[0], 0) / pts.length : hx, cy = pts.length ? pts.reduce((a, p) => a + p[1], 0) / pts.length : hy;
        const fy = foes.length ? foes.reduce((a, sp) => a + sp.y, 0) / foes.length : cy + 80;   // แนวพื้นใต้เท้าศัตรู
        this.lrCSBolt(st, cx + (Math.random() - 0.5) * 40, topY, cx, cy + 40, 0xe8f8ff, 26, 26);       // สายฟ้าหลักขนาดใหญ่
        this.lrCSBolt(st, cx - 60, topY, cx + 10, cy + 30, 0xbfeeff, 22, 14);
        pts.forEach(p => this.lrCSBolt(st, p[0] + (Math.random() - 0.5) * 160, topY, p[0], p[1], 0xd8f4ff, 20, 12));
        for (let i = 0; i < 26; i++) this.lrCSSpark(st, cx + (Math.random() - 0.5) * 200, cy + (Math.random() - 0.5) * 80, i % 3 ? 0xbfeeff : 0xffffff);
        // v1.9.20 แสงระเบิดขึ้นจากพื้น: เสาแสงใต้ศัตรูทุกตัว + วงแสงแผ่บนพื้น + ประกายพุ่งขึ้น
        const feet = foes.length ? foes.map(sp => [sp.x, sp.y]) : [[cx, fy]];
        feet.concat([[cx, fy]]).forEach(([x, y], i) => {
            const big = i === feet.length, p = new Sprite(pillarBmp()); p.anchor.set(0.5, 1); p.x = x; p.y = y + 12; p.blendMode = PIXI.BLEND_MODES.ADD; p.scale.set(0.2, 0.1); bf.addChild(p);
            const L = FIN_PRE + FIN_RAMP + 10;
            st.fx.push({ s: p, life: L, t: 0, update: o => { const t = o.t++, k = Math.min(1, t / (FIN_PRE + FIN_RAMP)); o.s.scale.set((big ? 4.2 : 2.2) * (0.25 + 0.75 * k), (big ? 3.6 : 2.6) * k * k + 0.1); o.s.opacity = 255; } });
            const r = new PIXI.Graphics(); r.blendMode = PIXI.BLEND_MODES.ADD; r.x = x; r.y = y + 6; bf.addChild(r);
            st.fx.push({ s: r, life: L, t: 0, update: o => { const t = o.t++, k = Math.min(1, t / (FIN_PRE + FIN_RAMP)); o.s.clear();
                o.s.beginFill(0xffffff, 0.55 * (1 - k * 0.3)); o.s.drawEllipse(0, 0, (big ? 380 : 150) * k + 20, (big ? 70 : 34) * k + 6); o.s.endFill();
                o.s.lineStyle(5, 0xd8f4ff, 0.9); o.s.drawEllipse(0, 0, (big ? 520 : 210) * k + 30, (big ? 96 : 46) * k + 8); } });
            if (!big) for (let j = 0; j < 10; j++) this.lrCSSpark(st, x + (Math.random() - 0.5) * 90, y - Math.random() * 30, j % 2 ? 0xffffff : 0xd8f4ff);
        });
        // จอขาวทั้งจอ (ทับหน้าต่างด้วย) : ขึ้น → ค้าง ~2 วิ → เฟดกลับ
        const scn = SceneManager._scene, ov = new Sprite(new Bitmap(Graphics.width, Graphics.height));
        ov.bitmap.fillAll("white"); ov.opacity = 0; scn.addChild(ov);
        st.fx.push({ s: ov, life: FIN_DEAL + 2, t: 0, update: o => { const t = o.t++, a = t - FIN_PRE, b = a - FIN_RAMP - FIN_HOLD;
            o.s.opacity = a < 0 ? 0 : a < FIN_RAMP ? 255 * a / FIN_RAMP : b < 0 ? 255 : 255 * Math.max(0, 1 - b / FIN_FADE);
            if (a >= FIN_RAMP && st.dim) st.dim.alpha = Math.max(0, st.dim.alpha * 0.95);   // ระหว่างจอขาว: เอาม่านมืดของท่าออก กลับมาเห็นสนามรบสว่างตอน HP ลด
            if (t === FIN_PRE + FIN_RAMP) AudioManager.playSe({ name: "Explosion4", volume: 85, pitch: 70, pan: 0 });
            for (let e = 0; e < FIN_ECHO.length; e++) if (t === FIN_PRE + FIN_RAMP + FIN_ECHO[e][0]) {   // เอคโค่ฟ้าผ่า: เสียงซ้ำเบาลง + เงาสายฟ้าจางบนจอขาว
                const E = FIN_ECHO[e]; AudioManager.playSe({ name: "Thunder13", volume: E[1], pitch: E[2], pan: E[3] });
                const gx = Graphics.width * (0.5 + E[3] / 160 + (Math.random() - 0.5) * 0.1), eg = new PIXI.Graphics(); scn.addChild(eg);
                const P = [[gx + (Math.random() - 0.5) * 80, -10]]; for (let j = 1; j <= 9; j++) P.push([P[j - 1][0] + (Math.random() - 0.5) * 70, -10 + j * Graphics.height * 0.62 / 9]);
                const A = 0.42 * E[1] / 70, L = 18;
                st.fx.push({ s: eg, life: L, update: q => { const k = q.life / L; q.s.clear();
                    [[14, 0xb4d2f0, 0.18], [5, 0x8fb4dc, 0.45], [2, 0x6f9ccc, 0.8]].forEach(([w, c, al]) => { q.s.lineStyle(w, c, al * A * k); q.s.moveTo(P[0][0], P[0][1]); for (let j = 1; j < P.length; j++) q.s.lineTo(P[j][0], P[j][1]); }); } });
            } } });
        $gameScreen.startShake(9, 9, 24);
        AudioManager.playSe({ name: "Thunder13", volume: 95, pitch: 85, pan: 0 });
        AudioManager.playSe({ name: "Earth5", volume: 80, pitch: 80, pan: 0 });
        st.finFoes = foes;
    };
    // v1.9.20 ตอนจอเฟดกลับ: ศัตรูโดนช็อต + สั่น + เสียงไฟฟ้า แล้ว lrCSDeal ลด HP ต่อทันที
    Spriteset_Battle.prototype.lrCSFinaleHit = function(st) {
        if (st.finHit) return; st.finHit = true;
        (st.finFoes || []).forEach((sp, i) => { if (sp && sp.parent) { sp._lrShockT = 0; sp._lrShockI = i; } });   // ใส่สถานะช็อต (อัปเดตใน Sprite_Enemy.update หลังของเดิม)
        $gameScreen.startShake(8, 9, 30); $gameScreen.startFlash([225, 240, 255, 140], 8);
        AudioManager.playSe({ name: "Thunder7", volume: 85, pitch: 90, pan: 0 });
        AudioManager.playSe({ name: "Paralyze1", volume: 70, pitch: 100, pan: 0 });
    };
    // v1.9.19 ศัตรูโดนช็อต: ขาว 3 เฟรม ↔ ดำ 3 เฟรม + สั่นโยก ~1 วิ (ทำหลัง update เดิม เพื่อไม่ให้เอฟเฟกต์โดนตี/กะพริบทับ)
    const SHOCK_ON = 48, SHOCK_FADE = 15;
    const _lrSEupd = Sprite_Enemy.prototype.update;
    Sprite_Enemy.prototype.update = function() {
        _lrSEupd.apply(this, arguments);
        if (this._lrShockT === undefined) return;
        const tgt = this._dragonbones || this._mainSprite || this;   // ภาพจริงของศัตรู (Dragonbones / VisuMZ mainSprite)
        const t = this._lrShockT++, i = this._lrShockI || 0, F = this._lrShockF || (this._lrShockF = new PIXI.filters.ColorMatrixFilter());
        const off = () => { if (tgt.filters) { tgt.filters = tgt.filters.filter(x => x !== F); if (!tgt.filters.length) tgt.filters = null; } this.rotation = 0; this._lrShockT = undefined; };
        if (t >= SHOCK_ON + SHOCK_FADE || /collapse/i.test(this._effectType || "")) return off();
        const on = t < SHOCK_ON, ph = Math.floor((t + i) / 3) % 2, q = on ? 1 : 1 - (t - SHOCK_ON) / SHOCK_FADE;
        if (on && ph === 1) F.matrix = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0];   // ดำทั้งตัว
        else { const k = 1 - q; F.matrix = [k, 0, 0, 0, q, 0, k, 0, 0, q, 0, 0, k, 0, q, 0, 0, 0, 1, 0]; }   // ขาวทั้งตัว (จางกลับตอนท้าย)
        const fl = tgt.filters || []; if (!fl.includes(F)) tgt.filters = fl.concat([F]);
        const amp = 7 * q;
        this.x += (Math.random() - 0.5) * 2 * amp; this.rotation = Math.sin(t * 1.3 + i) * 0.06 * q;
    };
    // v1.9.5 ชั้นวาดของคนยิง (โหมดยิงไกล: อยู่ในกล้องจำลอง farCam)
    Spriteset_Battle.prototype.lrLayer = function(st) { return st && st.skyO && st.skyO.layer.parent ? st.skyO.layer : st && st.farCam && st.farCam.parent ? st.farCam : this._battleField; };
    // v1.9.5 เส้นความเร็วแบบอนิเมะ รวมสายตาที่จุด (gx,gy) บนจอ
    Spriteset_Battle.prototype.lrCSSpeedLines = function(st, life, gx, gy, col, power) {
        const g = new PIXI.Graphics(); g.blendMode = PIXI.BLEND_MODES.ADD; this.addChild(g);
        const W = Graphics.width, H = Graphics.height, R = Math.hypot(W, H), pw = power || 1;
        st.fx.push({ s: g, life, update: o => {
            const q = o.life / life; g.clear();
            const n = Math.round(40 * pw);
            for (let i = 0; i < n; i++) {
                const a = Math.random() * Math.PI * 2, r0 = R * (0.22 + Math.random() * 0.3), w = (2 + Math.random() * 6) * pw;
                const ca = Math.cos(a), sa = Math.sin(a), x0 = gx + ca * r0, y0 = gy + sa * r0, x1 = gx + ca * R, y1 = gy + sa * R;
                g.beginFill(col, (0.18 + Math.random() * 0.4) * Math.min(1, q * 2.5));
                g.moveTo(x0, y0); g.lineTo(x1 - sa * w, y1 + ca * w); g.lineTo(x1 + sa * w, y1 - ca * w); g.closePath(); g.endFill();
            }
        } });
    };
    // v1.9.5 กล้องจำลองตอนยิงไกล: เริ่มที่หน้า → ไล่ลงตามตัว → ถอยเห็นทั้งตัว → ดันเข้าหาธนูตอนชาร์จ → กลับปกติตอนปล่อย
    const easeIO = q => q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
    Spriteset_Battle.prototype.lrCSFarCamera = function(st, ht, P2, s) {
        const cam = st.farCam; if (!cam) return;
        const fh = st.bmp.height * s, top = st.sy - fh, ay = st.sy - fh * 0.5, lastDur = st.info.dur[st.info.dur.length - 1], cs = P2.rel - lastDur;
        let z = 1, fx = st.sx, fy = ay;
        if (ht < 12 && !st.afterMovie) { z = 2.7; fy = top + fh * 0.17; fx = st.sx + 6 * st.side; }
        else if (ht < 32 && !st.afterMovie) { const q = easeIO((ht - 12) / 20); z = 2.7 - 1.0 * q; fy = top + fh * (0.17 + 0.38 * q); }
        else if (ht < cs) { const q = easeIO((ht - 32) / Math.max(1, cs - 32)); z = 1.7 - 0.7 * q; fy = top + fh * (0.55 - 0.05 * q); }
        else if (ht < P2.rel) { const q = easeIO((ht - cs) / Math.max(1, P2.rel - cs)); const [mx, my] = muzzleOf(st, s, st.info.charge); z = 1 + 0.3 * q; fx = st.sx + (mx - st.sx) * 0.6 * q; fy = ay + (my - ay) * 0.6 * q; }
        else { const q = Math.min(1, (ht - P2.rel) / 3); const [mx, my] = muzzleOf(st, s, st.info.charge); z = 1.3 - 0.3 * q; fx = st.sx + (mx - st.sx) * 0.6 * (1 - q); fy = ay + (my - ay) * 0.6 * (1 - q); }
        cam.pivot.set(fx, fy); cam.position.set(st.sx, ay); cam.scale.set(z);
        if (ht === cs) { const p = cam.toGlobal(new PIXI.Point(...muzzleOf(st, s, st.info.charge))); this.lrCSSpeedLines(st, lastDur, p.x, p.y, 0xffe6c0, 0.7); }
        if (ht === P2.rel) { const p = this._battleField.toGlobal(new PIXI.Point(...muzzleOf(st, s))); this.lrCSSpeedLines(st, 9, p.x, p.y, 0xffffff, 1.2); $gameScreen.startFlash([255, 255, 255, 120], 5); }
    };

    Spriteset_Battle.prototype.lrCSGlint = function(st, s) {
        const [x, y] = muzzleOf(st, s);
        const g = new PIXI.Graphics(); g.x = x; g.y = y; g.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(g);
        const col = st.info.proj === "wisp" ? 0xb79bff : 0xffe08a;
        st.fx.push({ s: g, life: 16, update: o => {
            const q = 1 - o.life / 16, r = 6 + 26 * Math.sin(q * Math.PI);
            o.s.clear(); o.s.lineStyle(2, col, 0.9); o.s.moveTo(-r, 0); o.s.lineTo(r, 0); o.s.moveTo(0, -r * 0.7); o.s.lineTo(0, r * 0.7);
            o.s.beginFill(0xffffff, 0.9 * (1 - q)); o.s.drawCircle(0, 0, 3 + 3 * Math.sin(q * Math.PI)); o.s.endFill(); o.s.rotation += 0.12;
        } });
        AudioManager.playSe({ name: "Saint5", volume: 55, pitch: 150, pan: 0 });
    };
    // v1.9.4 ออร่าใต้เท้าคนยิง: โตขึ้นจนถึงตอนปล่อย แล้วเล่นช่วงจาง
    Spriteset_Battle.prototype.lrCSShotAura = function(st, f, s, ht, P2) {
        const A = st.info.aura;
        const PL = f.parent || this._battleField;
        if (ht === 0 && !st.shotAura) st.shotAura = makeAura(PL, PL.children.indexOf(f) + (st.info.aurafront ? 1 : 0), A.file, st.sx, st.sy + 4, s * (st.info.aurasc || 1));   // v1.9.5 aurafront = หน้าตัว
        const S = st.shotAura; if (!S) return;
        let fi;
        if (ht < P2.rel) { fi = auraLoopIndex(ht); S.base = (225 + 30 * Math.sin(ht * 0.3)) * (st.info.aurafront ? 0.8 : 1); }
        else fi = 10 + (ht - P2.rel) / AURA_P;
        if (fi >= A.n || (st.info.far && ht >= P2.rel + FAR_OUT)) { killAura(S); st.shotAura = null; return; }
        showAura(S, A, fi);
    };
    // ชาร์จพลัง: ประกายไหลเข้าหาจุดชาร์จ + ลูกแสงโตขึ้น + วงหดเข้า
    Spriteset_Battle.prototype.lrCSCharge = function(st, s, T) {
        const [x, y] = muzzleOf(st, s, st.info.charge), wisp = st.info.proj === "wisp";
        const cA = wisp ? 0x8f6bff : 0xff8a2a, cB = wisp ? 0xd9ccff : 0xffe08a;
        const core = new PIXI.Graphics(); core.x = x; core.y = y; core.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(core);
        const cf = st.info.chargefx;
        if (cf) {   // v1.9.3 ลูกพลังจากภาพแถวเฟรม
            const fx = new Sprite(ImageManager.loadPicture(cf.file)); fx.anchor.set(0.5, 0.56); fx.x = x; fx.y = y;
            fx.scale.set((st.info.chargesc || 0.45) * (st.farScale || 1)); fx.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(fx);
            setSheetFrame(fx, cf, 0);
            st.fx.push({ s: fx, life: T, update: q => { setSheetFrame(q.s, cf, Math.floor((1 - q.life / T) * cf.n)); } });
        }
        const self = this;
        st.fx.push({ s: core, life: T, update: q => {
            const t = 1 - q.life / T, pul = 1 + Math.sin(q.life * 0.9) * 0.15, r = (3 + 13 * t) * pul;
            q.s.clear();
            q.s.beginFill(cA, 0.25 + 0.2 * t); q.s.drawCircle(0, 0, r * 2.4); q.s.endFill();
            q.s.beginFill(cB, 0.6); q.s.drawCircle(0, 0, r * 1.3); q.s.endFill();
            q.s.beginFill(0xffffff, 0.95); q.s.drawCircle(0, 0, r * 0.6); q.s.endFill();
            // ประกายไหลเข้า
            for (let i = 0; i < 2; i++) {
                const a = Math.random() * Math.PI * 2, R = 60 + Math.random() * 60;
                const p = new PIXI.Graphics(); p.beginFill(Math.random() < 0.5 ? cA : cB, 1); p.drawRect(-2, -2, 4, 4); p.endFill();
                p.x = x + Math.cos(a) * R; p.y = y + Math.sin(a) * R; p.blendMode = PIXI.BLEND_MODES.ADD; self.lrLayer(st).addChild(p);
                const sx = p.x, sy = p.y;
                st.fx.push({ s: p, life: 12, update: o => { const k = 1 - (o.life - 1) / 12, e = k * k; o.s.x = sx + (x - sx) * e; o.s.y = sy + (y - sy) * e; o.s.alpha = 0.4 + 0.6 * k; } });
            }
            // วงหดเข้าทุก 12 เฟรม
            if (q.life % 12 === 0) {
                const ring = new PIXI.Graphics(); ring.x = x; ring.y = y; ring.blendMode = PIXI.BLEND_MODES.ADD; self.lrLayer(st).addChild(ring);
                st.fx.push({ s: ring, life: 12, update: o => { const k = 1 - o.life / 12; o.s.clear(); o.s.lineStyle(3, cA, 0.3 + 0.7 * k); o.s.drawCircle(0, 0, 70 * (1 - k) + 6); } });
            }
        } });
        AudioManager.playSe({ name: "Up4", volume: 70, pitch: 90, pan: 0 });
    };
    Spriteset_Battle.prototype.lrCSRelease = function(st, s, P2) {
        const [x0, y0] = muzzleOf(st, s), [x1, y1] = hitPoint(st), o = st.info;
        if (o.se) AudioManager.playSe({ name: o.se, volume: 90, pitch: 100 + Math.floor(Math.random() * 10), pan: 0 });
        if (o.se2) AudioManager.playSe({ name: o.se2, volume: 75, pitch: 85 + Math.floor(Math.random() * 10), pan: 0 });   // v1.9.22
        // วงลมที่จุดปล่อย
        const ring = new PIXI.Graphics(); ring.x = x0; ring.y = y0; ring.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(ring);
        const rc = o.proj === "wisp" ? 0xc7a8ff : 0xffb15a;
        st.fx.push({ s: ring, life: 12, update: q => { const t = 1 - q.life / 12; q.s.clear(); q.s.lineStyle(4 * (1 - t) + 1, rc, 1 - t); q.s.drawEllipse(0, 0, 8 + 34 * t, 14 + 46 * t); } });
        if (o.charge) {   // ปล่อยพลังที่ชาร์จไว้: แสงวาบที่จุดปล่อย
            const fl = new PIXI.Graphics(); fl.x = x0; fl.y = y0; fl.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(fl);
            st.fx.push({ s: fl, life: 10, update: q => { const t = 1 - q.life / 10; q.s.clear(); q.s.beginFill(0xffffff, 0.9 * (1 - t)); q.s.drawCircle(0, 0, 10 + 30 * t); q.s.endFill(); q.s.beginFill(rc, 0.5 * (1 - t)); q.s.drawCircle(0, 0, 22 + 50 * t); q.s.endFill(); } });
            AudioManager.playSe({ name: "Flash1", volume: 55, pitch: 140, pan: 0 });
        }
        if (o.lead > 0) {   // แอนิเมชัน (Effekseer) ที่มีลูกธนูพุ่งในตัว
            const an = o.anim && $dataAnimations[o.anim];
            if (an) reqAnimAt(st, [st.target], o.anim, st.side < 0);   // v1.9.5 เล่นที่จุดโดน
            return;
        }
        if (!o.proj) return;
        if (o.far) {   // ยิงออกไปนอกจอทางที่หัน (ปกติซ้าย ; face=right ขวา)
            const q = this._battleField.toLocal(new PIXI.Point(st.side < 0 ? Graphics.width + 260 : -260, this._battleField.toGlobal(new PIXI.Point(x0, y0)).y));
            this.lrCSFly(st, x0, y0, q.x, q.y, FAR_OUT, 1.25);
            return;
        }
        this.lrCSFly(st, x0, y0, x1, y1, o.travel, 1);
    };
    // กระสุนบินจาก (x0,y0) ไป (x1,y1) ใน T เฟรม
    Spriteset_Battle.prototype.lrCSFly = function(st, x0, y0, x1, y1, T, big) {
        const o = st.info, ang = Math.atan2(y1 - y0, x1 - x0);
        let spr;
        if (o.proj === "wisp") {   // ไฟผี: ลูกไฟม่วง-ฟ้ามีหางเปลว
            spr = new PIXI.Graphics(); spr.blendMode = PIXI.BLEND_MODES.ADD;
        } else {
            if (!st.projBmp || !st.projBmp.isReady()) return;
            spr = new Sprite(st.projBmp); spr.anchor.set(0.03, 0.55);
            const L = Math.max(150, Math.min(300, Math.hypot(x1 - x0, y1 - y0) * 0.8)) * (big || 1);
            const k = L / st.projBmp.width; spr.scale.set(k, (Math.cos(ang) > 0 ? -1 : 1) * k);
            spr.rotation = ang - Math.PI;
        }
        spr.x = x0; spr.y = y0; this.lrLayer(st).addChild(spr);
        const self = this; let px = x0, py = y0;
        st.fx.push({ s: spr, life: T, update: q => {
            const t = 1 - (q.life - 1) / T, e = t * t * (3 - 2 * t) * 0.35 + t * 0.65;
            const nx = x0 + (x1 - x0) * e, ny = y0 + (y1 - y0) * e;
            q.s.x = nx; q.s.y = ny;
            if (o.proj === "wisp") {
                const g = q.s, fl = Math.sin(t * 40) * 2; g.clear();
                g.beginFill(0x5b3bd6, 0.35); g.drawCircle(0, 0, 22 + fl); g.endFill();
                g.beginFill(0x9d7bff, 0.6); g.drawCircle(0, 0, 14 + fl * 0.5); g.endFill();
                g.beginFill(0xe9e0ff, 0.95); g.drawCircle(0, 0, 7); g.endFill();
            }
            // หางแสง + ประกายหลุด
            self.lrCSLine(st, px, py, nx, ny, o.proj === "wisp" ? 9 : 6, o.proj === "wisp" ? 0x8f6bff : 0xff7a2a, 10);
            if (Math.random() < 0.8) self.lrCSSpark(st, nx, ny, o.proj === "wisp" ? 0xc8b4ff : 0xffd27a);
            px = nx; py = ny;
        } });
    };
    // ยิงจากที่ไกล: ตัดภาพไปที่เป้า
    Spriteset_Battle.prototype.lrCSFarCut = function(st) {
        if (st.tspHidden) st.tsp.renderable = true;
        st.fx.forEach(o => { if (o.s.parent) o.s.parent.removeChild(o.s); }); st.fx = [];   // ล้างเอฟเฟกต์ฝั่งคนยิงก่อนตัดภาพ
        if (st.farCam) { killAura(st.shotAura); st.shotAura = null; const f = st.spr; if (f.parent === st.farCam) { st.farCam.removeChild(f); this._battleField.addChild(f); } if (st.farCam.parent) st.farCam.parent.removeChild(st.farCam); st.farCam = null; }
        $gameScreen.startFlash([255, 255, 255, 90], 8);
        if (st.cam) {
            if (!st.info.sall) {
            $gameScreen.setBattleCameraTargets([st.target], 8, "OutCubic");
            $gameScreen.setBattleCameraOffset(0, -Math.round(st.h * 0.3), 8, "OutCubic");
            $gameScreen.setBattleZoom(SHOT_Z, 8, "OutCubic"); }
        } else if (SHOT_Z > 1) $gameScreen.startZoom(st.gx, st.gy, SHOT_Z, 8);
    };
    Spriteset_Battle.prototype.lrCSFarIncoming = function(st) {   // ลูกธนูพุ่งเข้ามาจากขอบจอขวา
        const [x1, y1] = hitPoint(st), g = this._battleField.toGlobal(new PIXI.Point(x1, y1));
        const p = this._battleField.toLocal(new PIXI.Point(st.side < 0 ? -220 : Graphics.width + 220, g.y - 70));   // face=right = เข้ามาจากขอบซ้าย
        AudioManager.playSe({ name: "Wind7", volume: 70, pitch: 140, pan: st.side < 0 ? -40 : 40 });
        this.lrCSFly(st, p.x, p.y, x1, y1, FAR_IN, 1.2);
    };
    Spriteset_Battle.prototype.lrCSSpark = function(st, x, y, col) {
        const p = new PIXI.Graphics(); p.beginFill(col, 1); p.drawRect(-2, -2, 4, 4); p.endFill();
        p.x = x + (Math.random() - 0.5) * 10; p.y = y + (Math.random() - 0.5) * 10; p.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(p);
        const vx = (Math.random() - 0.5) * 3, vy = -Math.random() * 2;
        st.fx.push({ s: p, life: 14, update: q => { q.s.x += vx; q.s.y += vy; q.s.alpha = q.life / 14; } });
    };
    Spriteset_Battle.prototype.lrCSShotImpact = function(st, f) {
        const o = st.info, [x, y] = hitPoint(st);
        if (!o.lead) {
            const an = o.anim && $dataAnimations[o.anim];
            if (an) reqAnimAt(st, [st.target], o.anim, st.side < 0);   // v1.9.5 ไฟลุกตรงจุดที่ลูกธนูโดน
            else { se(HIT_SE); se("Blow3"); }
        }
        (o.hitse || []).forEach((n, i) => AudioManager.playSe({ name: n, volume: i ? 70 : 90, pitch: 100 + Math.floor(Math.random() * 10), pan: 0 }));
        if (st.cam) $gameScreen.setBattleZoom(SHOT_Z + 0.16, 3, "OutQuad");
        $gameScreen.startShake(5, 9, 10);
        { const p = this._battleField.toGlobal(new PIXI.Point(x, y)); this.lrCSSpeedLines(st, 12, p.x, p.y, 0xffffff, 1.1); $gameScreen.startFlash([255, 250, 230, 170], 5); }   // v1.9.5 เฟรมกระแทกแบบฉากแอ็กชัน
        st.flash = 10;
        // ประกายตอนโดน (ภาพแถวเฟรม)
        if (st.hitBmp && st.hitBmp.isReady() && st.hitBmp.width) {
            const n = Math.max(1, o.hitN), w = Math.floor(st.hitBmp.width / n), per = 3;
            const sc = Math.max(1.1, Math.min(2.4, st.h * 1.25 / st.hitBmp.height));
            const mk = (add) => { const h = new Sprite(st.hitBmp); h.anchor.set(0.5, 0.5); h.x = x; h.y = y; h.scale.set(sc, sc);
                if (add) { h.blendMode = PIXI.BLEND_MODES.ADD; h.opacity = 150; } this._battleField.addChild(h); return h; };
            const h1 = mk(false), h2 = mk(true);
            [h1, h2].forEach(h => st.fx.push({ s: h, life: n * per, update: q => { const i = Math.min(n - 1, Math.floor((n * per - q.life) / per)); q.s.setFrame(i * w, 0, w, st.hitBmp.height); } }));
            h1.setFrame(0, 0, w, st.hitBmp.height); h2.setFrame(0, 0, w, st.hitBmp.height);
        }
        for (let i = 0; i < 10; i++) this.lrCSSpark(st, x, y, i % 2 ? 0xffffff : (o.proj === "wisp" ? 0xb39bff : 0xffb347));
    };

    Spriteset_Battle.prototype.lrCSBurst = function(st) {
        const bmp = ImageManager.loadPicture(BURST.file);
        if (!bmp.isReady() || !bmp.width) return;
        const x = st.cx + (Math.random() - 0.5) * 30, y = st.feet - st.h * 0.5 + (Math.random() - 0.5) * 30;
        const sc = Math.max(1.3, Math.min(2.6, st.h * 1.9 / (bmp.height / BURST.rows)));
        const per = 2, L = BURST.n * per;
        [false, true].forEach(add => {
            const b = new Sprite(bmp); b.anchor.set(0.5, 0.5); b.x = x; b.y = y; b.scale.set(sc * (add ? 1.08 : 1));
            if (add) { b.blendMode = PIXI.BLEND_MODES.ADD; b.opacity = 150; }
            this._battleField.addChild(b); setSheetFrame(b, BURST, 0);
            st.fx.push({ s: b, life: L, update: o => setSheetFrame(o.s, BURST, Math.floor((L - o.life) / per)) });
        });
        AudioManager.playSe({ name: "Explosion2", volume: 75, pitch: 100 + Math.floor(Math.random() * 20), pan: 0 });
        $gameScreen.startShake(7, 9, 12);
    };
    Spriteset_Battle.prototype.lrCSImpact = function(st, f, side) {
        const an = st.info.anim && $dataAnimations[st.info.anim];
        if (an) { Game_Temp._lrCSOwn = true; $gameTemp.requestAnimation([st.target], st.info.anim, side < 0); Game_Temp._lrCSOwn = false; }   // 126 คทา / 131 ดาบ (มีเสียงในตัว)
        else { se(HIT_SE); se("Blow3"); }
        if (st.cam) $gameScreen.setBattleZoom(ZOOM + 0.15, 3, "OutQuad");   // กระตุกซูมตอนโดน
        if (HIT_FLASH.length === 4 && HIT_FLASH.every(n => n >= 0)) $gameScreen.startFlash(HIT_FLASH.slice(), 10);   // v1.9.2 แฟลชทองทุกครั้งที่ฟัน
        $gameScreen.startShake(4, 9, 8);
        { const a = Math.random() * Math.PI, L = Math.max(140, st.h * 0.9), mx = st.cx, my = st.feet - st.h * 0.5;
          this.lrCSLine(st, mx - Math.cos(a) * L, my - Math.sin(a) * L, mx + Math.cos(a) * L, my + Math.sin(a) * L, 6, 0xffe27a, 10); }
        st.flash = 10;
        // รอยฟันโค้งสีทอง
        const g = new PIXI.Graphics(), cx = st.cx, cy = st.feet - st.h * 0.5, r = Math.max(60, st.h * 0.45), a0 = Math.random() * Math.PI * 2;
        g.lineStyle(10, 0xffe9a0, 1); g.arc(0, 0, r, a0, a0 + Math.PI * 0.9);
        g.lineStyle(4, 0xffffff, 1); g.arc(0, 0, r - 2, a0 + 0.15, a0 + Math.PI * 0.85);
        g.x = cx; g.y = cy; g.blendMode = PIXI.BLEND_MODES.ADD; this._battleField.addChild(g);
        st.fx.push({ s: g, life: 14, update: o => { o.s.alpha = o.life / 14; o.s.scale.set(1 + (14 - o.life) * 0.03); o.s.rotation += 0.05 * side; } });
        // ประกายรอบจุดโดน
        for (let i = 0; i < 8; i++) {
            const p = new PIXI.Graphics(); p.beginFill(i % 2 ? 0xffffff : 0xffd34d, 1); p.drawCircle(0, 0, 3 + Math.random() * 3); p.endFill();
            p.x = cx; p.y = cy; p.blendMode = PIXI.BLEND_MODES.ADD; this._battleField.addChild(p);
            const ang = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 6;
            st.fx.push({ s: p, life: 16, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, update: o => { o.s.x += o.vx; o.s.y += o.vy; o.vx *= 0.88; o.vy *= 0.88; o.s.alpha = o.life / 16; } });
        }
    };
    // v1.2 แสงเส้น (line light): ทางวาร์ปไปจุดถัดไป
    Spriteset_Battle.prototype.lrCSSpot = function(st, k) {
        const [ox, oy] = SPOTS[k % SPOTS.length], m = Math.max(0.8, st.h / 170);
        return [st.cx + ox * m, st.feet + oy - 60 * m];
    };
    Spriteset_Battle.prototype.lrCSLine = function(st, x0, y0, x1, y1, w, color, life) {
        const g = new PIXI.Graphics();
        const draw = (q) => {
            g.clear();
            const ww = w * q;
            g.lineStyle(ww * 2.6, color, 0.25 * q); g.moveTo(x0, y0); g.lineTo(x1, y1);   // เรือง
            g.lineStyle(ww, color, 0.9 * q); g.moveTo(x0, y0); g.lineTo(x1, y1);
            g.lineStyle(Math.max(1, ww * 0.35), 0xffffff, q); g.moveTo(x0, y0); g.lineTo(x1, y1);   // แกนขาว
        };
        draw(1); g.blendMode = PIXI.BLEND_MODES.ADD; this.lrLayer(st).addChild(g);
        st.fx.push({ s: g, life, update: o => draw(o.life / life) });
    };
    Spriteset_Battle.prototype.lrCSTrail = function(st, k) {
        const [x0, y0] = this.lrCSSpot(st, k), [x1, y1] = this.lrCSSpot(st, k + 1);
        this.lrCSLine(st, x0, y0, x1, y1, 7, 0x9fd8ff, 12);
        // เส้นความเร็วบาง ๆ ขนานกัน
        for (let i = -1; i <= 1; i += 2) this.lrCSLine(st, x0, y0 + i * 10, x1, y1 + i * 10, 2, 0xffffff, 8);
    };
    Spriteset_Battle.prototype.lrCSGhost = function(st, f) {   // ภาพติดตาตอนวาร์ปหาย
        const g = new Sprite(f.bitmap || st.bmp); g.anchor.set(0.5, 1); g.setFrame(f._frame.x, f._frame.y, f._frame.width, f._frame.height);
        g.x = f.x; g.y = f.y; g.scale.set(f.scale.x, f.scale.y); g.blendMode = PIXI.BLEND_MODES.ADD; g.setBlendColor([140, 200, 255, 200]);
        this._battleField.addChild(g);
        st.fx.push({ s: g, life: 12, update: o => { o.s.opacity = o.life * 18; o.s.scale.x *= 0.92; o.s.y -= 2; } });
    };
    Spriteset_Battle.prototype.lrEndChibiStrike = function() {
        const st = this._lrCS, scn = SceneManager._scene;
        if (!st) return;
        if (st.skyO) this.lrCSSkyEnd(st);   // v1.9.15
        this.lrCSKillCutin(st);
        if (st.ring && st.ring.parent) st.ring.parent.removeChild(st.ring);   // v1.7
        if (st.act && st.killed && st.target.isDead() && !st.target._lrCSCollapsed) { st.target._lrCSCollapsed = true; st.target.performCollapse(); }
        killAura(st.aura); killAura(st.shotAura);
        [st.dim, st.spr, st.gh, st.blade, st.farCam, ...st.fx.map(o => o.s)].forEach(s => s && s.parent && s.parent.removeChild(s));
        st.tsp.setBlendColor([0, 0, 0, 0]);
        (st.hidden || []).forEach(o => { o.renderable = true; });
        if (scn._windowLayer) scn._windowLayer.visible = st.layerVis;
        if (st.cam && st.phase !== "out") camRestore(st.cam, 1);
        if (!st.cam && ZOOM > 1 && $gameScreen.zoomScale() !== 1) $gameScreen.setZoom(0, 0, 1);
        if (st.bgm) AudioManager.replayBgm(st.bgm);
        this._lrCS = null;
    };
    // =====================================================================
    // v1.7 ดาเมจทุกครั้งที่ฟัน + กด Enter ตามจังหวะ
    // =====================================================================
    const pressed = () => Input.isTriggered("ok") || TouchInput.isTriggered();
    const impOf = (st, k) => st.info.shot ? shotPlan(st, k || 0).imp : T_IN + Math.floor(T_ATK * (STRIKE_F + 0.5) / Math.max(1, st.info.frames));
    const hitLen = (st, k) => st.info.shot ? shotPlan(st, k).len : T_HIT;
    // ครั้งถัดไปที่ต้องกด: { k, remain } (remain = เฟรมก่อนถึงจังหวะฟันโดน, ติดลบ = เลยมาแล้ว)
    const nextBeat = st => {
        const H = st.info.hits;
        let k = -1, remain = 0;
        if (st.phase === "in") { k = 0; remain = (T_FADE + st.charge - st.pt) + impOf(st, 0); }
        else if (st.phase === "hits") {
            if (st.ht < 0) { k = st.hit; remain = impOf(st, k) + 1; }
            else if (!st.dealt[st.hit]) { k = st.hit; remain = impOf(st, k) - st.ht; }
            else { k = st.hit + 1; remain = (hitLen(st, st.hit) - st.ht) + impOf(st, k); }
        }
        return k >= 0 && k < H ? { k, remain } : null;
    };
    Spriteset_Battle.prototype.lrCSInput = function(st) {
        if (st.skyO) return;   // v1.9.15 ฉากบนฟ้า: Enter ยังไม่นับ
        if (!st.timed || st.killed) return;
        if (!pressed()) return;
        Input.clear(); TouchInput.clear();
        const b = nextBeat(st);
        if (!b || st.res[b.k]) return;
        const d = -b.remain;   // ติดลบ = กดก่อน
        let r;
        if (Math.abs(d) <= W_PERF) r = "perfect";
        else if (d >= -W_EARLY && d <= W_LATE) r = "good";
        else if (d < -W_EARLY) r = "early";
        else return;
        st.res[b.k] = r;
        this.lrCSPop(st, r);
        if (r === "perfect") AudioManager.playSe({ name: "Flash2", volume: 75, pitch: 150, pan: 0 });
        else if (r === "good") AudioManager.playSe({ name: "Cursor2", volume: 85, pitch: 120, pan: 0 });
        else AudioManager.playSe({ name: "Buzzer1", volume: 60, pitch: 130, pan: 0 });
    };
    Spriteset_Battle.prototype.lrCSCheckDeal = function(st) {
        const k = st.hit, imp = impOf(st, k);
        if (st.dealt[k] || st.ht < imp) return;
        if (!st.res[k] && st.timed && !st.killed && st.ht < imp + W_LATE) return;   // ยังรอกดได้อีกนิด
        if (!st.res[k]) { st.res[k] = st.timed ? "miss" : "auto"; if (st.timed && !st.killed) this.lrCSPop(st, "miss"); }
        const fd = st.info.shot && st.info.summon ? shotPlan(st, k).finDeal : 0;   // v1.9.20 ฮิตสุดท้ายสายฟ้า: รอจอขาวเฟดกลับก่อนค่อยลด HP
        if (fd && st.ht < fd) return;
        if (fd) this.lrCSFinaleHit(st);
        this.lrCSDeal(st, k);
        if (fd) { for (const e of (st.info.tfin || [])) this.lrCSDealExtra(st, e, st.res[k]); if (st.info.sall) st.killed = $gameTroop.aliveMembers().length === 0; }   // v1.9.20 ทุกตัวลด HP พร้อมกัน
    };
    // v1.9.17 ใต้น้ำ: สกิลสายฟ้ากลางแจ้ง (316) ไฟฟ้าวิ่งผ่านน้ำ ปาร์ตี้โดนด้วย คนละ 1 ครั้ง
    Spriteset_Battle.prototype.lrCSWaterSplash = function(st) {
        if (st.waterDone || !OUTDOOR_SKILLS.has(st.info.skillId) || !lrIsWater() || !st.act || ALLY_WATER <= 0) return;
        st.waterDone = true;
        const su = st.act.subject(), allies = $gameParty.aliveMembers(); if (!su || !allies.length) return;
        const a = new Game_Action(su); a.setSkill(st.info.skillId);
        for (const m of allies) {
            m.clearResult(); m.result().used = true;
            const v = Math.max(1, Math.floor(a.makeDamageValue(m, false) * ALLY_WATER));
            a.executeHpDamage(m, v); m.startDamagePopup();
            if (m.isDead()) m.performCollapse();
        }
        if (st.info.sanim && $dataAnimations[st.info.sanim]) $gameTemp.requestAnimation(allies, st.info.sanim);
        $gameScreen.startFlash([215, 238, 255, 160], 10);
        AudioManager.playSe({ name: "Thunder6", volume: 80, pitch: 120, pan: 0 });
    };
    Spriteset_Battle.prototype.lrCSDeal = function(st, k) {
        st.dealt[k] = true;
        const act = st.act, t = st.target, r = st.res[k], H = st.info.tcount && st.info.tcount.get(t) || st.info.hits;   // v1.9.12 คอมโบ: แบ่งดาเมจตามจำนวนฮิตของตัวนั้น
        const m = (1 + (r === "perfect" ? PERF_B : r === "good" ? GOOD_B : 0) * H) * (st.mashMul || 1);   // v1.9.15 × ชาร์จกด E   // ส่วนแบ่งของครั้งนี้ × โบนัส
        st.mulSum += m; st.hitCount++;
        if (!act || !t.isAlive()) return;
        act._lrCSMul = m / H; act._lrCSInner = true; act._lrCSFirst = !st.gaveUser;
        Game_Temp._lrCSMute = true;   // v1.9.4 ไม่เล่นแอนิเมชันบัฟ/ดีบัฟ (ควันม่วงหลังท่า)
        try { act.apply(t); } finally { act._lrCSInner = false; act._lrCSMul = 0; Game_Temp._lrCSMute = false; }
        st.gaveUser = true;
        const res = t.result();
        if (res.hpAffected && res.hpDamage > 0) st.total += res.hpDamage;
        t.startDamagePopup();
        if (r === "perfect" && BURST && !st.info.shot) this.lrCSBurst(st);   // v1.9.3 กดเป๊ะ = ระเบิด
        if (r === "perfect" && st.info.shot && st.info.perfectAnim && $dataAnimations[st.info.perfectAnim]) {   // v1.9.4 ยิงเป๊ะ = ระเบิดเพิ่ม
            reqAnimAt(st, [t], st.info.perfectAnim, st.side < 0);   // v1.9.5 ระเบิดตรงจุดที่ลูกธนูโดน
            AudioManager.playSe({ name: "Explosion2", volume: 85, pitch: 90, pan: 0 }); $gameScreen.startShake(7, 9, 14);
        }
        if (st.info.summon && (r === "perfect" || r === "good") && st.info.bleed) {   // v1.9.5 กดติด = เลือดไหล
            const [bx, by] = st.hitPt || hitPoint(st);
            reqAnimAt(st, [t], st.info.bleed, (st.hitSide || 0) > 0, bx, by + 6);
            if (r === "perfect") { $gameScreen.startFlash(st.info.skind === "thunder" ? [215, 238, 255, 120] : [170, 0, 0, 80], 8); $gameScreen.startShake(6, 9, 10); }
        }
        if (st.info.sall) {   // v1.9.5 ตัวที่ตายระหว่างท่าล้มทันที ; จบเมื่อศัตรูหมด
            if (t.isDead() && !t._lrCSCollapsed) { t._lrCSCollapsed = true; t.performCollapse(); }
            st.killed = $gameTroop.aliveMembers().length === 0;
        } else if (t.isDead()) st.killed = true;
    };
    // v1.9.20 ส่วนแบ่งดาเมจ "ปิดท้าย" ของศัตรูตัวอื่น (ไม่ใช่เป้าของฮิตสุดท้าย) — ลงพร้อมกันตอนจอเฟดกลับ
    Spriteset_Battle.prototype.lrCSDealExtra = function(st, t, r) {
        const act = st.act; if (!act || !t || !t.isAlive()) return;
        const H = st.info.tcount && st.info.tcount.get(t) || st.info.hits;
        const m = (1 + (r === "perfect" ? PERF_B : r === "good" ? GOOD_B : 0) * H) * (st.mashMul || 1);
        st.mulSum += m; st.hitCount++;
        act._lrCSMul = m / H; act._lrCSInner = true; act._lrCSFirst = false;
        Game_Temp._lrCSMute = true;
        try { act.apply(t); } finally { act._lrCSInner = false; act._lrCSMul = 0; Game_Temp._lrCSMute = false; }
        const res = t.result();
        if (res.hpAffected && res.hpDamage > 0) st.total += res.hpDamage;
        t.startDamagePopup();
        if (st.info.sall && t.isDead() && !t._lrCSCollapsed) { t._lrCSCollapsed = true; t.performCollapse(); }
    };
    // วง + ปุ่ม (หน้าตาเดียวกับ LR_Parry) ใต้เท้าศัตรู
    const roundRing = (w, h, lw, col) => {
        const b = new Bitmap(w + lw * 2 + 4, h + lw * 2 + 4), c = b.context, r = h / 2, x = lw + 2, y = lw + 2;
        c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
        c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
        c.lineTo(x + r, y + h); c.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.stroke();
        b.baseTexture.update(); const s = new Sprite(b); s.anchor.set(0.5, 0.5); return s;
    };
    Spriteset_Battle.prototype.lrCSRing = function(st) {
        if (!st.timed) return;
        if (st.skyO) { if (st.ring) st.ring.visible = false; return; }   // v1.9.15 ระหว่างฉากบนฟ้า (กด E) ไม่ขึ้นวง Enter
        if (!st.ring) {
            const root = new Sprite(); root.visible = false;
            root._tg = roundRing(160, 58, 3, "rgba(255,255,255,0.55)");
            root._rg = roundRing(160, 58, 5, "rgba(255,214,90,1)"); root._rg.blendMode = 1;
            root._bt = new Sprite(ImageManager.loadSystem(BTN_IMG)); root._bt.anchor.set(0.5, 0.68);
            root.addChild(root._tg); root.addChild(root._rg); root.addChild(root._bt);
            SceneManager._scene.addChild(root); st.ring = root;
        }
        const R = st.ring, b = st.killed ? null : nextBeat(st);
        const pos = this._battleField.toGlobal(new PIXI.Point(st.cx, st.feet + 40));
        R.x = Math.max(110, Math.min(Graphics.width - 110, pos.x)); R.y = Math.max(80, Math.min(Graphics.height - 60, pos.y));
        const show = b && !st.res[b.k] && b.remain <= APPROACH && b.remain >= -W_LATE;
        R.visible = !!show;
        if (!show) return;
        const q = Math.max(0, b.remain) / APPROACH, inWin = -b.remain >= -W_EARLY && -b.remain <= W_LATE;
        R._rg.scale.set(1 + q * 1.4); R._rg.opacity = 255 * Math.min(1, (1 - q) * 3);
        const bm = R._bt.bitmap;
        if (bm.isReady()) { const w = bm.width / 4; R._bt.setFrame((inWin ? 1 : 0) * w, 0, w, bm.height); }
        R._bt.scale.set(inWin ? 1.08 : 1);
        R.opacity = 255 * Math.min(1, (APPROACH - b.remain + 6) / 8);
    };
    // ตัวหนังสือผลการกดแต่ละครั้ง
    Spriteset_Battle.prototype.lrCSPop = function(st, r) {
        const txt = r === "perfect" ? "เป๊ะ!!" : r === "good" ? "ดี!" : r === "early" ? "เร็วไป" : "พลาด";
        const col = r === "perfect" ? "#ffb347" : r === "good" ? "#ffe27a" : "#9fb4c8";
        const bmp = new Bitmap(240, 64); bmp.fontFace = $gameSystem.mainFontFace(); bmp.fontSize = r === "perfect" ? 40 : 32; bmp.fontBold = true;
        bmp.outlineWidth = 7; bmp.outlineColor = "rgba(20,6,0,0.9)"; bmp.textColor = col; bmp.drawText(txt, 0, 0, 240, 64, "center");
        const s = new Sprite(bmp); s.anchor.set(0.5, 0.5);
        const pos = this._battleField.toGlobal(new PIXI.Point(st.cx, st.feet + 40));
        s.x = Math.max(110, Math.min(Graphics.width - 110, pos.x)); s.y = Math.max(80, Math.min(Graphics.height - 60, pos.y)) - 52;
        SceneManager._scene.addChild(s);
        let life = 30; s.scale.set(1.6);
        s.update = function() { life--; this.y -= 1.2; this.scale.set(Math.max(1, this.scale.x - 0.1)); this.opacity = Math.min(255, life * 14); if (life <= 0 && this.parent) this.parent.removeChild(this); };
        if (st.ring && r !== "miss") { const bm = st.ring._bt.bitmap; if (bm.isReady()) { const w = bm.width / 4; st.ring._bt.setFrame((r === "early" ? 2 : 3) * w, 0, w, bm.height); } }
    };
    // จบท่า: ยอดรวม + ตัวคูณ
    Spriteset_Battle.prototype.lrCSSummary = function(st) {
        if (st.ring) st.ring.visible = false;
        if (!st.hitCount || st.total <= 0) return;
        if (st.info.shot && st.info.hits <= 1) return;   // v1.9 ยิงนัดเดียว: ตัวเลขดาเมจพอแล้ว
        const H = st.info.hits, mul = st.mulSum / Math.max(1, st.hitCount);
        const np = st.res.filter(x => x === "perfect").length, ng = st.res.filter(x => x === "good").length;
        const bmp = new Bitmap(560, 150); bmp.fontFace = $gameSystem.mainFontFace(); bmp.fontBold = true;
        bmp.fontSize = 30; bmp.outlineWidth = 6; bmp.outlineColor = "rgba(0,0,0,0.85)"; bmp.textColor = "#ffffff";
        bmp.drawText("ดาเมจรวม", 0, 0, 560, 40, "center");
        bmp.fontSize = 66; bmp.outlineWidth = 10; bmp.outlineColor = "rgba(40,10,0,0.95)"; bmp.textColor = np === H && st.timed ? "#ffb347" : "#ffe27a";
        bmp.drawText(st.total.toLocaleString(), 0, 34, 560, 74, "center");
        if (st.timed) {
            bmp.fontSize = 24; bmp.outlineWidth = 5; bmp.outlineColor = "rgba(0,0,0,0.85)"; bmp.textColor = "#ffffff";
            bmp.drawText("x" + mul.toFixed(2) + "   เป๊ะ " + np + " · ดี " + ng + (np === H ? "   PERFECT!" : ""), 0, 108, 560, 36, "center");
        }
        const s = new Sprite(bmp); s.anchor.set(0.5, 0.5); s.x = Graphics.width / 2; s.y = Graphics.height * 0.3;
        SceneManager._scene.addChild(s);
        if (np === H && st.timed) AudioManager.playSe({ name: "Flash1", volume: 80, pitch: 120, pan: 0 });
        let t = 0; s.opacity = 0;
        s.update = function() { t++; const k = Math.min(1, t / 8); this.scale.set(1.3 - 0.3 * k); this.opacity = t < 70 ? 255 * k : Math.max(0, 255 - (t - 70) * 16); if (t > 90 && this.parent) this.parent.removeChild(this); };
    };
    // ดาเมจ: แบ่งตามครั้งที่ฟัน × โบนัส
    const _mdv = Game_Action.prototype.makeDamageValue;
    Game_Action.prototype.makeDamageValue = function(target, critical) {
        const v = _mdv.call(this, target, critical);
        return this._lrCSInner && this._lrCSMul ? Math.round(v * this._lrCSMul) : v;
    };
    const _aue = Game_Action.prototype.applyItemUserEffect;
    Game_Action.prototype.applyItemUserEffect = function(target) {
        if (this._lrCSInner && !this._lrCSFirst) return;   // TP ของสกิลได้ครั้งเดียว
        _aue.call(this, target);
    };
    // ตอน VisuMZ คิดผลสกิลหลังจบท่า: ดาเมจลงไปแล้วทีละครั้ง → ไม่คิดซ้ำ ไม่ขึ้นตัวเลขซ้ำ
    const _gaApply = Game_Action.prototype.apply;
    Game_Action.prototype.apply = function(target) {
        if (this._lrCSApplied && !this._lrCSInner && target === this._lrCSTarget) {
            const r = target.result(); r.clear(); r.used = false;
            return;
        }
        _gaApply.call(this, target);
    };
    // ไม่เล่นแอนิเมชันของสกิลใน Database ซ้ำหลังจบท่า
    const _reqAnim = Game_Temp.prototype.requestAnimation;
    Game_Temp.prototype.requestAnimation = function(targets, animationId, mirror) {
        if (Game_Temp._lrCSMute && !Game_Temp._lrCSOwn) return;
        const act = $gameParty.inBattle() ? BattleManager._action : null;
        if (act && act._lrCSApplied && !Game_Temp._lrCSOwn) {
            const item = act.item();
            if (item) {
                const sid = item.animationId, su = act.subject();
                if (animationId === sid || (sid < 0 && su && su.attackAnimationId1 && animationId === su.attackAnimationId1())) return;
            }
        }
        _reqAnim.call(this, targets, animationId, mirror);
    };
    if (Game_Temp.prototype.requestFauxAnimation) {
        const _rfa = Game_Temp.prototype.requestFauxAnimation;
        Game_Temp.prototype.requestFauxAnimation = function() { if (Game_Temp._lrCSMute && !Game_Temp._lrCSOwn) return; return _rfa.apply(this, arguments); };
    }
    // v1.9.5 แอนิเมชันที่ขอผ่าน reqAnimAt: ย้ายไปเล่นที่จุดที่กำหนด (Effekseer + MV)
    if (Spriteset_Base.prototype.createAnimation) {
        const _sbCA = Spriteset_Base.prototype.createAnimation;
        Spriteset_Base.prototype.createAnimation = function(request) {
            if (!request || !request._lrAt) return _sbCA.apply(this, arguments);
            const prev = Game_Temp._lrAtPending; Game_Temp._lrAtPending = request._lrAt;
            try { return _sbCA.apply(this, arguments); } finally { Game_Temp._lrAtPending = prev; }
        };
    }
    [window.Sprite_Animation, window.Sprite_AnimationMV].forEach(K => {
        if (!K || !K.prototype.setup) return;
        const _su = K.prototype.setup;
        K.prototype.setup = function() { _su.apply(this, arguments); if (Game_Temp._lrAtPending) this._lrAt = Game_Temp._lrAtPending; };
    });
    if (window.Sprite_Animation && Sprite_Animation.prototype.targetPosition) {
        const _saTP = Sprite_Animation.prototype.targetPosition;
        Sprite_Animation.prototype.targetPosition = function(renderer) {
            const a = this._lrAt;
            if (a && a.bf && a.bf.parent) { const p = a.bf.toGlobal(new PIXI.Point(a.x, a.y)); return new Point(p.x, p.y); }
            return _saTP.apply(this, arguments);
        };
    }
    if (window.Sprite_AnimationMV && Sprite_AnimationMV.prototype.updatePosition) {
        const _smUP = Sprite_AnimationMV.prototype.updatePosition;
        Sprite_AnimationMV.prototype.updatePosition = function() {
            _smUP.apply(this, arguments);
            const a = this._lrAt;
            if (a && a.bf && a.bf.parent && this.parent) { const p = this.parent.toLocal(a.bf.toGlobal(new PIXI.Point(a.x, a.y))); this.x = p.x; this.y = p.y; }
        };
    }
    const _term = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() { if (this._spriteset && this._spriteset._lrCS) this._spriteset.lrEndChibiStrike(); _term.call(this); };
    // ---- v1.9.6 คัตอินวิดีโอ (MovieMap) ----
    const MOVIE = {};
    String(P.MovieMap === undefined ? "226=Cutin_Kampang_Aim actor=3 se=0:Wind7:60:120,24:Equip2:70:80 endse=Flash1:70:130|226=Cutin_Kampang_Volley actor=3 se=0:Wind7:50:90,40:Up4:60:120 endse=Flash1:70:130|233=Cutin_Khankhak_Blade style=blade se=0:Sword2:60:110,24:Fire1:70:100,96:Fire3:80:90 endse=Slash10:80:100|147=Cutin_Boonma_Spirit actor=4 style=spirit se=0:Wind4:60:70,36:Darkness3:60:110,100:Magic4:70:90 endse=Saint5:70:110|306=Cutin_Khankhak_Water style=water se=0:Sword2:60:110,30:Water1:70:110,70:Water5:75:90 endse=Slash10:80:100|316=Summon_TermiteKing actor=1 style=spirit precast=1 outcut=1 se=0:LR_SummonKK:50:100,300:LR_SummonCave:45:100,960:LR_SummonTK:50:100 endse=Thunder9:70:110" : P.MovieMap).split("|").forEach(t => {
        const m = /^\s*(\d+)\s*=\s*(\S+)(.*)$/.exec(t); if (!m) return;
        const o = { file: m[2], se: [], endse: { name: "Flash1", volume: 70, pitch: 130, pan: 0 }, actor: 0, once: false, dir: 1, title: false, style: "arrow" };
        const seOf = q => ({ name: q[0], volume: Number(q[1] || 80), pitch: Number(q[2] || 100), pan: 0 });
        m[3].trim().split(/\s+/).filter(Boolean).forEach(kv => {
            const i = kv.indexOf("="), k = kv.slice(0, i), v = kv.slice(i + 1);
            if (k === "actor") o.actor = Number(v) || 0;
            else if (k === "once") o.once = v !== "0" && v !== "false";
            else if (k === "precast") o.precast = v !== "0" && v !== "false";
            else if (k === "outcut") o.outcut = v !== "0" && v !== "false";   // v1.9.17 วิดีโอจบ = ตัดเข้าท่าต่อทันที (ไม่หุบแถบ ไม่เห็นสนามคั่น)   // v1.9.14 คัตอินภาพ + ท่าร่ายบนสนามก่อนวิดีโอ
            else if (k === "se") o.se = v.split(",").map(x => x.split(":")).filter(q => q[1]).map(q => Object.assign(seOf(q.slice(1)), { at: Number(q[0]) || 0 }));
            else if (k === "endse") o.endse = v && v !== "none" ? seOf(v.split(":")) : null;
            else if (k === "dir") o.dir = /^l/i.test(v) ? -1 : 1;   // ทิศลูกศรทรานซิชัน (ค่าเริ่ม right)
            else if (k === "title") o.title = v !== "0" && v !== "false";   // แสดงชื่อสกิลในแถบล่าง (ค่าเริ่ม ไม่แสดง)
            else if (k === "style") o.style = String(v).toLowerCase();   // v1.9.7 arrow | blade | spirit (+v1.9.8 water)
        });
        o.skill = Number(m[1]); (MOVIE[o.skill] = MOVIE[o.skill] || []).push(o);
    });
    // v1.9.17 สกิลกลางแจ้ง (316 อัญเชิญพญาปลวก): ในอาคาร/ดันเจี้ยนใช้ไม่ได้
    const idSet = v => new Set(String(v || "").split(/[,\s]+/).map(Number).filter(n => n > 0));
    const OUTDOOR_SKILLS = idSet(P.OutdoorSkills === undefined ? "316" : P.OutdoorSkills);
    const INDOOR_MAPS = idSet(P.IndoorMaps === undefined ? "3,5,6,8,10,12,13,14,15,17,18,24,25,26,27,28,29,30,32,33,34,35,36,40,41,42,45,49,50,51,52,61,64,72" : P.IndoorMaps);
    const lrIsIndoor = () => { const m = $dataMap && $dataMap.meta || {}; if (m["LR Outdoor"]) return false; return !!m["LR Indoor"] || ($gameMap && INDOOR_MAPS.has($gameMap.mapId())); };
    window.LR_IsIndoor = lrIsIndoor;
    const WATER_MAPS = idSet(P.WaterMaps === undefined ? "53,54,55,56,57" : P.WaterMaps), ALLY_WATER = Math.max(0, Number(P.AllyWaterRate === undefined ? 50 : P.AllyWaterRate)) / 100;
    const lrIsWater = () => !!(($dataMap && $dataMap.meta || {})["LR Water"]) || ($gameMap && WATER_MAPS.has($gameMap.mapId()));
    const _lrMeetsSk = Game_BattlerBase.prototype.meetsSkillConditions;
    Game_BattlerBase.prototype.meetsSkillConditions = function(skill) {
        if (skill && OUTDOOR_SKILLS.has(skill.id) && lrIsIndoor()) return false;
        return _lrMeetsSk.call(this, skill);
    };
    const MOVIE_SKIP = String(P.MovieSkip) === "true";   // v1.9.15 ค่าเริ่ม = กดข้ามไม่ได้ (ทุกคัตอินวิดีโอ)
    const MOVIE_BAR = Math.max(0, Number(P.MovieBar === undefined || P.MovieBar === "" ? 0 : P.MovieBar)) / 100;   // v1.9.15 0 = เต็มจอ
    const MOVIE_AFTER = String(P.MovieAfterCutin) !== "false";
    const toriPlaying = () => { const t = window.Torigoya && Torigoya.SkillCutIn && Torigoya.SkillCutIn.CutInManager; return !!(t && t.isPlaying()); };
    const movieUrl = f => "movies/" + (/\.(webm|mp4|m4v)$/i.test(f) ? f : f + (Utils.canPlayWebm() ? ".webm" : ".mp4"));
    const lrMovieLoad = file => {
        const el = document.createElement("video"), v = { el, err: false, played: false, tex: null, res: null };
        el.muted = true; el.loop = false; el.playsInline = true; el.setAttribute("playsinline", ""); el.preload = "auto";
        el.addEventListener("error", () => { if (v.el) { v.err = true; console.warn("LR_ChibiStrike: เล่นวิดีโอไม่ได้ → " + movieUrl(file)); } });
        el.src = movieUrl(file);
        try { el.load(); } catch (e) { v.err = true; }
        v.tex = PIXI.Texture.from(el, { resourceOptions: { autoPlay: false, autoLoad: true, updateFPS: 0 } });
        const res = v.tex.baseTexture && v.tex.baseTexture.resource;
        if (res && typeof res.update === "function") { if ("autoUpdate" in res) res.autoUpdate = false; v.res = res; }
        return v;
    };
    const lrMovieFree = v => {
        if (!v || !v.el) return;
        const el = v.el; v.el = null;
        try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) { /* ignore */ }
        if (v.tex) { try { v.tex.destroy(true); } catch (e) { /* ignore */ } v.tex = null; }
    };
    const lrMovieOn = () => { const sc = SceneManager._scene; return !!(sc && (sc._lrMov || sc._lrMovPend)); };
    const lrMovieHold = () => { const sc = SceneManager._scene; return !!(sc && (sc._lrMovPend || (sc._lrMov && sc._lrMov.out < 0))); };
    const lrMovieFor = bm => {
        const su = bm._subject, act = su && su.currentAction && su.currentAction(), item = act && act.item();
        if (!su || !su.isActor() || !item || !DataManager.isSkill(item)) return null;
        const sc = SceneManager._scene;
        if (!(sc instanceof Scene_Battle) || !sc._lrMovies || sc._lrMov || sc._lrMovPend) return null;
        const ok = (MOVIE[item.id] || []).filter(o => {   // v1.9.6 หลายวิดีโอต่อสกิล = สุ่มสลับ
            const v = sc._lrMovies[o.file];
            return (!o.actor || su.actorId() === o.actor) && v && !v.err && v.el && v.tex && v.el.readyState >= 2 && !(o.once && v.played);
        });
        if (!ok.length) return null;
        const last = sc._lrMovLast && sc._lrMovLast[item.id], pool = ok.length > 1 ? ok.filter(o => o.file !== last) : ok;
        return pool[Math.floor(Math.random() * pool.length)];
    };
    const lrMoviePlay = (o, bm) => {
        const sc = SceneManager._scene, item = bm._subject && bm._subject.currentAction() && bm._subject.currentAction().item();
        (sc._lrMovLast = sc._lrMovLast || {})[o.skill] = o.file;
        sc._lrMovPend = { o, v: sc._lrMovies[o.file], title: item ? item.name : "", wait: 0 };   // เริ่มจริงเมื่อคัตอินภาพจบ
        sc.lrTryMovieCut();
        if (bm._logWindow) bm._logWindow.setWaitMode("effect");
    };
    const _isEff = Spriteset_Battle.prototype.isEffecting;
    Spriteset_Battle.prototype.isEffecting = function() { return lrMovieOn() || _isEff.call(this); };
    // ระหว่างวิดีโอ หน้าต่างคำสั่ง (ATB) ไม่รับปุ่ม — ปุ่มใช้ข้ามวิดีโออย่างเดียว
    ["processHandling", "processTouch", "processCursorMove"].forEach(fn => {
        const _o = Window_Selectable.prototype[fn];
        Window_Selectable.prototype[fn] = function() { if (lrMovieOn() && SceneManager._scene instanceof Scene_Battle) return; _o.call(this); };
    });
    const _mvStart = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function() {
        _mvStart.call(this);
        this._lrMovies = this._lrMovies || {};
        for (const a of $gameParty.members()) for (const sk of a.skills()) {
            for (const o of MOVIE[sk.id] || []) if ((!o.actor || a.actorId() === o.actor) && !this._lrMovies[o.file]) this._lrMovies[o.file] = lrMovieLoad(o.file);
        }
    };
    // v1.9.6 ทรานซิชันนักธนู
    //   เข้า: จอมืด → ลูกศรทองพุ่งผ่ากลางจอ ทิ้งรอยเส้นทอง → เส้นแยกเป็นขอบทองสองเส้น เปิดจอเป็นแถบหนังให้เห็นวิดีโอ
    //   ออก: แถบหนังหุบกลับเป็นเส้นเดียว → เส้นทองพุ่งออกเหมือนปล่อยลูกศร + เส้นลม + ขนนกปลิว → จอดำจางเห็นท่าง้างธนู
    const T_STREAK = 9, T_OPEN = 14, T_CLOSE = 8, T_FLY = 12, T_TAIL = 22;
    const easeO = k => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
    const easeI = k => Math.pow(Math.min(1, Math.max(0, k)), 3);
    const GOLD = 0xffc860, GOLD_LINE = 0xd8b25a, HOT = 0xfff4d6;
    // v1.9.7 ชุดสีทรานซิชันตาม style=
    const MOV_STYLE = {
        arrow:  { col: GOLD,     line: GOLD_LINE, hot: HOT,      head: true,  part: "feather", flash: [255, 240, 200, 110] },
        blade:  { col: 0xffa040, line: 0xe0902a,  hot: 0xfff0c8, head: false, part: "ember",   flash: [255, 200, 120, 120],
                  glow: [0xff1e0a, 0xff3a12, 0xff5a20], glowCore: 0xffd2b0, glowRate: 0.8 },   // v1.9.9 ละอองแดง
        spirit: { col: 0x6fd0ff, line: 0x4aa8e8,  hot: 0xe8f8ff, head: false, part: "wisp",    flash: [170, 220, 255, 110] },
        water:  { col: 0x3aa6ff, line: 0x2a86e0,  hot: 0xe6f7ff, head: false, part: "drop",    flash: [140, 200, 255, 120], n: 20, part2: "wisp", n2: 5,   // v1.9.8
                  glow: [0x1a4cff, 0x2a7dff, 0x3fb4ff], glowCore: 0xdff2ff, glowRate: 0.8 }   // v1.9.9 ละอองฟ้า-น้ำเงิน
    };
    Scene_Battle.prototype.lrStartMovieCut = function(o, v, title) {
        if (!v || !v.el || !v.tex) return false;
        const W = Graphics.width, H = Graphics.height, BAR = Math.round(H * MOVIE_BAR), TB = Math.max(BAR, Math.round(H * 0.09));
        const SP = MOV_STYLE[o.style] || MOV_STYLE.arrow;
        const c = new PIXI.Container();
        const back = new PIXI.Graphics(); back.beginFill(0x000000, 1).drawRect(0, 0, W, H).endFill(); back.alpha = 0; c.addChild(back);
        const vwrap = new PIXI.Container(); c.addChild(vwrap);
        const vs = new PIXI.Sprite(v.tex); vs.anchor.set(0.5); vs.x = W / 2; vs.y = H / 2; vwrap.addChild(vs);
        const mask = new PIXI.Graphics(); c.addChild(mask); vwrap.mask = mask;
        const lines = new PIXI.Graphics(); lines.blendMode = PIXI.BLEND_MODES.ADD; c.addChild(lines);
        const fx = new PIXI.Container(); c.addChild(fx);
        let name = null;
        if (title && o.title) {
            const b = new Bitmap(W, TB); b.fontFace = $gameSystem.mainFontFace(); b.fontSize = Math.round(TB * 0.5);
            b.textColor = "#f3d27a"; b.outlineColor = "rgba(20,10,0,0.9)"; b.outlineWidth = 5;
            b.drawText(title, 0, 0, W - 48, TB, "right");
            name = new Sprite(b); name.y = H - TB + 1; name.opacity = 0; c.addChild(name);
        }
        const flash = new PIXI.Graphics(); flash.blendMode = PIXI.BLEND_MODES.ADD;   // แสงวาบตอนปล่อยลูกศร: แถบแสงแนวนอนกลางจอ
        [[H * 0.42, 0.18], [H * 0.2, 0.32], [H * 0.07, 0.6], [6, 1]].forEach(([bh, a]) => flash.beginFill(bh > 10 ? SP.col : 0xffffff, a).drawRect(0, H / 2 - bh / 2, W, bh).endFill());
        flash.alpha = 0; c.addChild(flash);
        this.addChild(c);
        const el = v.el;
        try { if (el.currentTime > 0) el.currentTime = 0; } catch (e) { /* ignore */ }
        const pr = el.play(); if (pr && pr.catch) pr.catch(() => { if (this._lrMov && this._lrMov.v === v) this._lrMov.fail = true; });
        v.played = true;
        this._lrMov = { o, v, sp: SP, c, back, vwrap, vs, mask, lines, fx, flash, name, W, H, BAR, cy: H / 2, hOpen: H - 2 * BAR, dir: o.dir || 1,
            parts: [], t: 0, out: -1, max: Math.round(((el.duration || 4) + 1.5) * 60), fail: false };
        mask.beginFill(0xffffff, 1).drawRect(0, H / 2, W, 0).endFill();
        return true;
    };
    // ช่องเปิดของจอ (สูง h กลางจอ) + ขอบทองสองเส้น
    const lrMovSlit = (m, h, glow) => {
        const y0 = m.cy - h / 2;
        m.mask.clear(); m.mask.beginFill(0xffffff, 1).drawRect(0, y0, m.W, Math.max(0, h)).endFill();
        if (h <= 0.5 || h >= m.H - 1) return;   // v1.9.15 เปิดเต็มจอแล้ว = ไม่มีขอบทอง
        const L = m.lines;
        L.lineStyle(6, m.sp.col, 0.22 + 0.4 * glow); L.moveTo(0, y0); L.lineTo(m.W, y0); L.moveTo(0, y0 + h); L.lineTo(m.W, y0 + h);
        L.lineStyle(2, glow > 0.05 ? m.sp.hot : m.sp.line, 0.85 + 0.15 * glow); L.moveTo(0, y0); L.lineTo(m.W, y0); L.moveTo(0, y0 + h); L.lineTo(m.W, y0 + h);
    };
    // ลูกศรทอง: เส้นจาก x0 ไปปลาย tip (หัวลูกศรชี้ตาม dir)
    const lrMovArrow = (m, x0, tip, a, head) => {
        const L = m.lines, y = m.cy, d = m.dir;
        L.lineStyle(9, m.sp.col, 0.28 * a); L.moveTo(x0, y); L.lineTo(tip, y);
        L.lineStyle(2.5, m.sp.hot, a); L.moveTo(x0, y); L.lineTo(tip, y);
        const hot = tip - d * Math.min(Math.abs(tip - x0), m.W * 0.22);
        L.lineStyle(5, 0xffffff, 0.75 * a); L.moveTo(hot, y); L.lineTo(tip, y);
        if (head && m.sp.head) { L.lineStyle(0); L.beginFill(m.sp.hot, a); L.moveTo(tip + d * 6, y); L.lineTo(tip - d * 18, y - 8); L.lineTo(tip - d * 12, y); L.lineTo(tip - d * 18, y + 8); L.closePath(); L.endFill(); }
    };
    // อนุภาค: ประกายทอง / เส้นลม / ขนนก
    const lrMovPart = (m, kind, x, y) => {
        const g = new PIXI.Graphics(), d = m.dir, p = { g, kind, life: 0, x, y, vx: 0, vy: 0, vr: 0, max: 16 };
        if (kind === "spark") { g.blendMode = PIXI.BLEND_MODES.ADD; g.beginFill(m.sp.col, 1).drawCircle(0, 0, 1.5 + Math.random() * 2).endFill(); p.vx = d * (1 + Math.random() * 3); p.vy = (Math.random() - 0.5) * 3; p.max = 12 + Math.random() * 10; }
        else if (kind === "wind") { g.blendMode = PIXI.BLEND_MODES.ADD; const len = 120 + Math.random() * 260; g.lineStyle(1 + Math.random() * 2, Math.random() < 0.5 ? 0xffffff : m.sp.col, 0.9); g.moveTo(-d * len, 0); g.lineTo(0, 0); p.vx = d * (38 + Math.random() * 34); p.max = 10 + Math.random() * 8; }
        else if (kind === "ember") {   // v1.9.7 ลูกไฟจากดาบ: ลอยขึ้น ส้ม-ทอง
            g.blendMode = PIXI.BLEND_MODES.ADD; const r = 2 + Math.random() * 3.5;
            g.beginFill(0xff7a1a, 0.55).drawCircle(0, 0, r * 2.2).endFill(); g.beginFill(0xffd27a, 1).drawCircle(0, 0, r).endFill();
            p.vx = d * (3 + Math.random() * 7); p.vy = -1 - Math.random() * 3.5; p.max = 22 + Math.random() * 14;
        }
        else if (kind === "wisp") {   // v1.9.7 ควันวิญญาณ: ก้อนฟ้าจาง ลอยขึ้นแล้วขยาย
            g.blendMode = PIXI.BLEND_MODES.ADD; const r = 10 + Math.random() * 14;
            for (let i = 6; i >= 1; i--) g.beginFill(i <= 1 ? 0xdff4ff : 0x6fd0ff, i <= 1 ? 0.16 : 0.055).drawEllipse(0, 0, r * (0.45 + i * 0.32) * 1.7, r * (0.45 + i * 0.32) * 0.75).endFill();   // ซ้อนจางเป็นควันนุ่ม
            p.vx = d * (1.5 + Math.random() * 4); p.vy = -0.8 - Math.random() * 1.6; p.vr = 0.012 + Math.random() * 0.02; p.max = 30 + Math.random() * 14;
        }
        else if (kind === "glow") {   // v1.9.9 ละอองเรืองแสง: ลอยขึ้นช้า ๆ ส่าย ขยายตัว เรืองแล้วจางหาย
            g.blendMode = PIXI.BLEND_MODES.ADD; const G = m.sp.glow || [m.sp.col], col = G[Math.floor(Math.random() * G.length)], r = 6 + Math.random() * 10;
            for (let i = 5; i >= 1; i--) g.beginFill(col, 0.09).drawCircle(0, 0, r * (0.35 + i * 0.3)).endFill();
            g.beginFill(m.sp.glowCore || 0xffffff, 0.85).drawCircle(0, 0, r * 0.28).endFill();
            p.vx = (Math.random() - 0.5) * 0.8; p.vy = -0.5 - Math.random() * 1.3; p.vr = 0.6 + Math.random() * 0.9; p.ph = Math.random() * 60; p.max = 50 + Math.random() * 40; g.scale.set(0.4);
        }
        else if (kind === "drop") {   // v1.9.8 หยดน้ำ: พุ่งออกแล้วตกตามแรงโน้มถ่วง (ยาวตามทิศที่วิ่ง)
            const r = 2 + Math.random() * 3;
            g.beginFill(0x3aa6ff, 0.5).drawEllipse(0, 0, r * 2.6, r * 1.2).endFill(); g.beginFill(0xe6f7ff, 0.95).drawEllipse(r * 0.5, -r * 0.2, r * 1.2, r * 0.55).endFill();
            p.vx = d * (4 + Math.random() * 9); p.vy = -2.5 - Math.random() * 4.5; p.max = 26 + Math.random() * 12;
        }
        else {   // ขนนก
            const L2 = 14 + Math.random() * 10; g.beginFill(0xfff8ea, 0.95); g.drawEllipse(0, 0, L2, L2 * 0.26); g.endFill();
            g.lineStyle(1, 0xc9a25a, 0.9); g.moveTo(-L2 * 1.15, 0); g.lineTo(L2, 0);
            p.vx = d * (5 + Math.random() * 9); p.vy = -1.5 - Math.random() * 2.5; p.vr = (Math.random() - 0.5) * 0.3; g.rotation = Math.random() * Math.PI; p.max = 26 + Math.random() * 12;
        }
        g.x = x; g.y = y; m.fx.addChild(g); m.parts.push(p);
    };
    const lrMovParts = m => {
        m.parts = m.parts.filter(p => {
            p.life++; p.x += p.vx; p.y += p.vy; p.g.x = p.x; p.g.y = p.y;
            if (p.kind === "feather") { p.vy += 0.12; p.vx *= 0.96; p.g.rotation += p.vr; }
            else if (p.kind === "ember") { p.vy -= 0.05; p.vx *= 0.95; }
            else if (p.kind === "wisp") { p.vx *= 0.97; p.g.scale.set(1 + p.life * p.vr * 2); }
            else if (p.kind === "drop") { p.vy += 0.35; p.vx *= 0.97; p.g.rotation = Math.atan2(p.vy, p.vx); }
            else if (p.kind === "glow") { p.vx += Math.sin((p.life + p.ph) * 0.08) * 0.03; p.g.scale.set(0.4 + p.vr * p.life / p.max); }
            p.g.alpha = p.kind === "glow" ? Math.sin(Math.PI * p.life / p.max) : Math.max(0, 1 - p.life / p.max);
            if (p.life >= p.max) { if (p.g.parent) p.g.parent.removeChild(p.g); p.g.destroy(); return false; }
            return true;
        });
    };
    Scene_Battle.prototype.lrUpdateMovieCut = function() {
        const m = this._lrMov, el = m.v.el; m.t++;
        if (!el) { this.lrEndMovieCut(); return; }
        if (m.v.res && (!el.paused || m.t < 3)) m.v.res.update();
        if (el.videoWidth) m.base = Math.max(m.W / el.videoWidth, m.H / el.videoHeight);
        const W = m.W, d = m.dir, L = m.lines;
        L.clear();
        if (m.out < 0) {
            m.back.alpha = Math.min(1, m.t / 6);
            const q = easeO(m.t / T_STREAK), start = d > 0 ? -20 : W + 20, tip = d > 0 ? -W * 0.1 + W * 1.35 * q : W * 1.1 - W * 1.35 * q;
            const hq = easeO((m.t - T_STREAK + 1) / T_OPEN);
            if (hq <= 0) {
                lrMovArrow(m, start, tip, 1, true);
                if (tip > -10 && tip < W + 10) for (let i = 0; i < 2; i++) lrMovPart(m, "spark", tip - d * Math.random() * 40, m.cy + (Math.random() - 0.5) * 6);
            }
            lrMovSlit(m, m.hOpen * hq, Math.max(0, 1 - hq * 1.4));
            if (m.sp.glow && hq > 0.2 && Math.random() < m.sp.glowRate) lrMovPart(m, "glow", Math.random() * W, m.cy + (Math.random() * 0.9 - 0.3) * m.hOpen * 0.5 * hq);   // v1.9.9 ละอองเรืองแสงทับวิดีโอ
            m.vs.scale.set((m.base || 1) * (1 + 0.07 * (1 - easeO((m.t - T_STREAK) / 24))));
            if (m.name) { m.name.opacity = Math.round(255 * easeO((m.t - T_STREAK - 6) / 12)); }
            for (const se of m.o.se) if (se.at === m.t - 1) AudioManager.playSe(se);
            lrMovParts(m);
            const done = el.ended || (el.duration && el.currentTime >= el.duration - 0.04) || m.t > m.max || m.fail || m.v.err;
            const skip = MOVIE_SKIP && m.t > 8 && (Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered());
            if (done || skip) { m.out = 0; try { el.pause(); } catch (e) { /* ignore */ } if (skip && !done) AudioManager.stopSe(); }   // v1.9.13 ข้าม = หยุดเสียงคลิป
            if ((done || skip) && m.o.outcut) {   // v1.9.17 ตัดตรงเข้าฉากบนฟ้า (จอขาว) ไม่เห็นศัตรูคั่น
                const ss = this._spriteset, cs = ss && ss._lrCS;
                if (cs && cs.info.ssky && !cs.skyO && ss.lrCSSkyBuild) { ss.lrCSSkyBuild(cs); cs.skyO.cover = true; }
                if (m.o.endse) AudioManager.playSe(m.o.endse);
                this.lrEndMovieCut();
            }
            return;
        }
        const o = ++m.out;
        if (o <= T_CLOSE) {   // แถบหนังหุบเข้ากลางจอ
            const k = easeI(o / T_CLOSE);
            lrMovSlit(m, m.hOpen * (1 - k), k);
            if (m.name) m.name.opacity = Math.round(255 * (1 - k));
        }
        if (o === T_CLOSE) {   // ปล่อยลูกศร
            m.vwrap.visible = false; m.flash.alpha = 1; m.flash.scale.y = 1;
            if (m.o.endse) AudioManager.playSe(m.o.endse);
            AudioManager.playSe({ name: "Wind7", volume: 70, pitch: 150, pan: 0 });
            $gameScreen.startFlash(m.sp.flash, 16);
            for (let i = 0; i < 14; i++) lrMovPart(m, "wind", Math.random() * W, m.cy + (Math.random() - 0.5) * m.H * 0.7);
            for (let i = 0; i < (m.sp.n || (m.sp.part === "feather" ? 7 : 12)); i++) lrMovPart(m, m.sp.part, W * (0.2 + Math.random() * 0.6), m.cy + (Math.random() - 0.5) * (m.sp.part === "feather" ? 30 : 90));
            if (m.sp.glow) for (let i = 0; i < 12; i++) lrMovPart(m, "glow", W * (0.1 + Math.random() * 0.8), m.cy + (Math.random() - 0.5) * 120);   // v1.9.9
            if (m.sp.part2) for (let i = 0; i < (m.sp.n2 || 5); i++) lrMovPart(m, m.sp.part2, W * (0.2 + Math.random() * 0.6), m.cy + (Math.random() - 0.5) * 90);   // v1.9.8
        }
        if (o >= T_CLOSE) {   // เส้นทองพุ่งออกนอกจอ + จอดำจางหาย
            const k = (o - T_CLOSE) / T_FLY, start = d > 0 ? -20 : W + 20, tail = start + d * W * 1.3 * easeI(k), tip = tail + d * W * 1.4;
            if (k < 1) lrMovArrow(m, tail, tip, 1 - k * 0.5, false);
            m.back.alpha = 1 - easeO((o - T_CLOSE - 1) / 12);
            m.flash.alpha *= 0.8; m.flash.scale.y = Math.max(0.05, m.flash.scale.y * 0.82); m.flash.y = m.cy * (1 - m.flash.scale.y);
        }
        lrMovParts(m);
        if (o >= T_CLOSE + T_TAIL) this.lrEndMovieCut();
    };
    Scene_Battle.prototype.lrEndMovieCut = function() {
        const m = this._lrMov; this._lrMov = null;
        if (!m) return;
        if (m.c.parent) m.c.parent.removeChild(m.c);
        if (m.name && m.name.bitmap) m.name.bitmap.destroy();
        m.vwrap.mask = null;
        m.c.destroy({ children: true });   // ไม่ทำลายเท็กซ์เจอร์วิดีโอ (ใช้ซ้ำได้ทั้งการต่อสู้)
        const el = m.v.el; if (el) { try { el.pause(); el.currentTime = 0; } catch (e) { /* ignore */ } }
    };
    Scene_Battle.prototype.lrTryMovieCut = function() {
        const pd = this._lrMovPend;
        if (!pd || this._lrMov) return;
        if (toriPlaying() && ++pd.wait < 600) return;   // รอคัตอินภาพ Torigoya เล่นจบก่อน
        if (pd.o.precast && !pd.castDone) {   // v1.9.14 รอคัตอินภาพ + ท่าร่ายของตัวการ์ตูนก่อน (ไม่มีท่า = ข้ามทันที)
            const cs = this._spriteset && this._spriteset._lrCS; pd.cw = (pd.cw || 0) + 1;
            if (cs && cs.info && cs.info.shot ? pd.cw < 420 : pd.cw < 3) return;
        }
        this._lrMovPend = null;
        this.lrStartMovieCut(pd.o, pd.v, pd.title);
    };
    // ---- v1.9.17 ทรานซิชันหมอกทอง + แฟลช (คัตอิน → ท่าร่าย → วิดีโอ → ฉากบนฟ้า) ----
    const goldMistBmp = () => softBmp("goldMist", [[0, "rgba(255,230,160,0.9)"], [0.45, "rgba(255,205,100,0.5)"], [1, "rgba(255,185,70,0)"]]);
    Scene_Battle.prototype.lrGoldMist = function(peak, life) {
        const W = Graphics.width, H = Graphics.height, c = new PIXI.Container(), bmp = goldMistBmp(), puffs = [];
        this.addChild(c);
        for (let i = 0; i < 18; i++) {
            const s = new Sprite(bmp); s.anchor.set(0.5, 0.5); s.blendMode = PIXI.BLEND_MODES.ADD;
            s._a = (i / 18) * Math.PI * 2 + Math.random() * 0.35; s._r = 0.55 + Math.random() * 0.35; s._k = (2.4 + Math.random() * 1.8) * W / 1104; s._sp = (Math.random() - 0.5) * 0.02;
            c.addChild(s); puffs.push(s);
        }
        const fl = new PIXI.Graphics(); fl.beginFill(0xfff0c8, 1); fl.drawRect(0, 0, W, H); fl.endFill(); fl.alpha = 0; c.addChild(fl);
        (this._lrMists = this._lrMists || []).push({ c, puffs, fl, t: 0, peak: Math.max(1, peak), life: Math.max(peak + 4, life), W, H });
    };
    Scene_Battle.prototype.lrUpdateMists = function() {
        if (!this._lrMists || !this._lrMists.length) return;
        this._lrMists = this._lrMists.filter(m => {
            m.t++;
            const t = m.t, P = m.peak, L = m.life, inq = Math.min(1, t / P), outq = t <= P ? 0 : (t - P) / (L - P);
            const r = t <= P ? 1 - 0.55 * (inq * inq) : 0.45 + 0.9 * outq;   // หมอกม้วนเข้ากลางจอ แล้วแผ่ออก
            const al = t <= P ? inq : Math.max(0, 1 - outq);
            for (const s of m.puffs) {
                s._a += s._sp; s.x = m.W / 2 + Math.cos(s._a) * m.W * 0.62 * s._r * r; s.y = m.H / 2 + Math.sin(s._a) * m.H * 0.62 * s._r * r;
                s.scale.set(s._k * (0.8 + 0.5 * (t <= P ? inq : 1 + outq))); s.opacity = 255 * 0.75 * al;
            }
            m.fl.alpha = t <= P ? Math.pow(inq, 3) * 0.95 : Math.max(0, 0.95 * (1 - outq * 1.6));
            if (t >= L) { if (m.c.parent) m.c.parent.removeChild(m.c); m.c.destroy({ children: true }); return false; }
            return true;
        });
    };
    const lrMist = (peak, life) => { const sc = SceneManager._scene; if (sc && sc.lrGoldMist) sc.lrGoldMist(peak, life); };
    const _mvUpd = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _mvUpd.call(this);
        this.lrUpdateMists();
        if (this._lrMovPend) this.lrTryMovieCut();
        else if (this._lrMov) this.lrUpdateMovieCut();
    };
    const _mvTerm = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() {
        this._lrMovPend = null; this._lrMists = null;
        if (this._lrMov) this.lrEndMovieCut();
        _mvTerm.call(this);
        if (this._lrMovies) { for (const k in this._lrMovies) lrMovieFree(this._lrMovies[k]); this._lrMovies = null; }
    };
})();
