# Data and method

ข้อมูลและวิธีของ CityMETER · Pharmacy รุ่น 0.1.1 (23 ตุลาคม 2569; ข้อมูลและวิธีเหมือนรุ่น 0.1.0; ชีตวิจัยตรวจแหล่ง 22 ต.ค. 2569) ป้ายหลักฐานตาม Landometer Master Brand Brief v0.5.3 §3.7: **Observed fact** · **Inference** · **Hypothesis** · **Owner-stated** · **Project evidence** ตัวเลขทุกตัวในเอกสารนี้มาจากไฟล์ใน repository และอ้าง field path ได้

## 1. แหล่งข้อมูลและวันที่

| ชั้น | แหล่ง | วันที่ | ไฟล์ในเดโม |
|---|---|---|---|
| ร้านที่มีใบอนุญาต | ทะเบียนผู้รับอนุญาตขายยาแผนปัจจุบัน (ขย1) สำนักงานคณะกรรมการอาหารและยา — [catalog.fda.moph.go.th dataset `036fc96e…`](https://catalog.fda.moph.go.th/dataset/036fc96e-d1be-4ec6-bf79-bfe685e32f51) ไฟล์ดิบ 18,183 แถว | catalogue ระบุข้อมูล ณ 28 พ.ค. 2569 · resource สร้าง/แก้ไข 4 ส.ค. 2569 · ดึง 22 ต.ค. 2569 | `data/pharmacies.json → sources[FDA_KHY1]` |
| ร้านยาในระบบของสภาเภสัชกรรม | [acc-pharm.com/DrugStore](https://www.acc-pharm.com/DrugStore) ไฟล์ดิบ 11,139 แถว — รายชื่อทั้งหมดในระบบ ไม่ใช่การรับรองทุกแห่ง | ดึง 22 ต.ค. 2569 (แหล่งไม่ระบุวันที่ข้อมูล) | `sources[ACC_PHARM_DRUGSTORE]` |
| ร้านยาคุณภาพ | [acc-pharm.com/Pharmacy](https://www.acc-pharm.com/Pharmacy) 3,110 แถว — ชั้นข้อมูลการอยู่ในรายชื่อร้านยาคุณภาพ ไม่ระบุวันเริ่มหรือหมดอายุการรับรอง | ดึง 22 ต.ค. 2569 | `sources[ACC_PHARM_QUALITY]`, แถว `cols.quality` |
| เครือร้าน | หน้าค้นหาสาขาและหน้าทางการของ 32 เครือที่ชีตวิจัยยืนยันขอบเขตแล้ว (`01_BRANDS`) | ตรวจ 22 ต.ค. 2569 | `brands[]`, `sources[CHAIN_SOURCES]` |
| ชีตที่รวมทั้งหมด | “CityMETER Pharmacy Thailand — Research Master 2026-10-22” แท็บ `02_STORES` (ไฟล์ภายใน ไม่อยู่ใน repository; SHA-256 ของไฟล์ที่ใช้สร้างอยู่ใน `meta.sheetSha256`) | 22 ต.ค. 2569 | `data/pharmacies.json` |
| ขอบเขตแขวง/ตำบล เขต/อำเภอ จังหวัด | CityMETER production (ข้อมูลฐานของพื้นที่ และรูปแขวง/ตำบล) | 23 ต.ค. 2569 | `data/area-index.json`, `data/frames/{CODE}.json`, `data/provinces.geojson`, `data/boundary-receipts.json` |
| ชื่ออังกฤษของเขต/อำเภอ และของแขวง/ตำบลที่ production ไม่มีชื่ออังกฤษ | OpenGISData-Thailand `districts.geojson` / `subdistricts.geojson` @ `fafcea1` (CC BY 4.0, อ้าง DOPA) — ใช้อ่านชื่อในหน้าภาษาอังกฤษ ไม่ใช้เป็นขอบเขต | ตาม commit | `data/area-index.json → metadata.englishNames`, `metadata.subdistrictEnglishFromOgd` |
| แผนที่ฐานและมวลอาคารเมือง | OpenFreeMap (OpenMapTiles schema, © OpenStreetMap contributors) | โหลดตอนเปิดหน้า | ไม่มีไฟล์ใน repository |

**สถานะของชีต (Observed fact, `meta.sheetStatus = research_only`):** ชีตเป็น research master ที่ทีมวิจัยระบุว่ายังต้องตรวจตัวตน สถานะ พิกัด ความซ้ำ และสิทธิ์ข้อมูลตามการใช้งาน เดโมนี้เผยแพร่ตามคำขอของเจ้าของเพื่อทดลองผลิตภัณฑ์ ไม่ใช่การรับรองว่าข้อมูลพร้อมใช้เชิงพาณิชย์ — การตรวจสิทธิ์การใช้ข้อมูลของแต่ละแหล่งอยู่ใน backlog (N02)

## 2. หน่วยข้อมูลและหน่วยนับ

หนึ่งแถว = หนึ่งแถวของ `02_STORES` คือ **outlet candidate ที่ผ่านกติการวมหลักฐานของชีต** (`meta.unit.row`) ร้านเดียวกันยังอาจมีหลายแถวเมื่อหลักฐานยืนยันตัวตนไม่พอ เดโมไม่รวม แยก หรือย้ายแถวใด

| หลักฐานของแถว (`vocab.evidence`) | แถว | ความหมาย |
|---|---:|---|
| `licensed` | 18,136 | มีเลขใบอนุญาต ขย1 จากทะเบียน อย. (อาจรวมหลักฐานจากสภาเภสัชกรรมหรือหน้าสาขาไว้ในแถวเดียวกัน) |
| `directory` | 3,384 | มาจากรายชื่อของสภาเภสัชกรรม ยังจับคู่กับใบอนุญาตไม่ได้ |
| `chain_source` | 1,726 | มาจากหน้าสาขาของเครือ ยังจับคู่กับใบอนุญาตไม่ได้ |

**หน่วยนับ (สัญญาของผลิตภัณฑ์, `meta.unit`):**

- **ค่าเริ่มต้น — ร้านที่มีใบอนุญาต ขย1 (“ร้าน”):** นับเฉพาะแถว `licensed` หนึ่งใบอนุญาต = หนึ่งร้าน เลขใบอนุญาตไม่ซ้ำกันเลยใน 18,136 แถว (ตรวจใน `tests/data.test.js`) จึงไม่นับร้านเดียวกันซ้ำจากหลายแหล่ง
- **ทุกรายการ (“รายการ”, `?count=all`):** นับทุกแถว 23,246 แถว ร้านเดียวกันอาจมีมากกว่าหนึ่งรายการ (ชีตแยก 1,221 คู่ไว้รอตรวจตัวตนข้ามแหล่ง, `meta.reviewQueue.cross_source_identity_review`) คำบนจอเปลี่ยนเป็น “รายการ” ทุกที่ (`js/model.js#unitWords`)
- ในแผงร้าน “รายการอื่นของเครือนี้ในพื้นที่ — อาจเป็นร้านเดียวกัน” แสดงแถวจากทุกหน่วยของเครือเดียวกันในแขวง/ตำบลเดียวกัน เพื่อให้เห็นว่าอาจซ้ำ ไม่ได้บอกว่าซ้ำ

**สิ่งที่ไม่อยู่ในชุดนี้ (Observed fact จากชีต):** ร้านที่มีใบอนุญาต ขย2 1,215 รายการ ชีตแยกไว้ “รอยืนยันรูปแบบร้าน” (`meta.reviewQueue.license_type_scope_review`) · 29 รายการที่ชื่อตรงกับเครือที่รอยืนยัน · 3 รายการที่แหล่งระบุว่าไม่จำหน่ายยา (`09_NOT_PHARMACY`) · เครือที่ยืนยันขอบเขตแล้วแต่ยังเก็บสาขาไม่ได้ 1 เครือ (Ya Nueng) ไม่อยู่ในตัวกรองเครือร้าน

**สถานะการเปิด:** ทุกแถวคือ `not_field_verified` ยกเว้นที่หน้าสาขาของเครือระบุว่าปิดชั่วคราวหรือกำลังจะเปิด (`vocab.status`) สถานะ “คงอยู่” ในทะเบียนเป็นสถานะตาม snapshot ไม่ใช่การตรวจใบอนุญาตสดหรือการยืนยันว่าร้านเปิดวันนี้ ใบอนุญาตทั้งหมดในไฟล์ระบุปีหมดอายุ พ.ศ. 2569 (แหล่งให้เฉพาะปี, `meta.licence.expiryYearBE`)

## 3. การเป็นสมาชิกของพื้นที่

ทะเบียนและรายชื่อให้ **ชื่อ** จังหวัด อำเภอ ตำบล ไม่ให้รหัส เดโมจับคู่ชื่อของแถวกับรหัสของ CityMETER production ตอน build (`scripts/build-data.py`) ตามลำดับ วิธีที่ใช้บันทึกในทุกแถว (`cols.admin`, แผงร้านบอกเป็นภาษาไทย):

| วิธี (`vocab.admin`) | แถว | กติกา |
|---|---:|---|
| `names` | 19,299 | ชื่อจังหวัด + อำเภอ + ตำบลของแถวตรงกับชื่อใน production หลัง normalize (ตัดคำนำหน้า อำเภอ/ตำบล/เขต/แขวง/อ./ต./จ., ตัดช่องว่างและอักขระไม่แสดงผล, ํา → ำ; อำเภอที่เขียนไม่มี “เมือง” รับได้เมื่อจังหวัดนั้นมีเพียง “เมือง…”) |
| `unique` | 29 | ชื่ออำเภอไม่พบ แต่ชื่อตำบลมีเพียงแห่งเดียวในจังหวัด |
| `point` | 528 | แถวไม่มีชื่อพื้นที่ที่ใช้ได้ แต่มีจุดที่แหล่งเผยแพร่: ตำบลของ production (เรขาคณิตความละเอียดเต็ม) ที่จุดนั้นตก และต้องอยู่ในจังหวัด (และอำเภอ ถ้ามี) ที่แถวระบุ |
| `district` | 107 | จับคู่ได้ถึงอำเภอ ชื่อตำบลไม่พบ (เช่น ชื่อก่อนแยกตำบล) — นับในอำเภอ ไม่อยู่ในสีของตำบลใด |
| `province` | 3,172 | ระบุได้ถึงจังหวัด (ส่วนใหญ่เป็นรายการจากรายชื่อสภาเภสัชกรรมที่ไม่มีชื่ออำเภอ/ตำบล) |
| `none` | 111 | ไม่ระบุจังหวัด — คงไว้ในรายชื่อ ไม่อยู่ในพื้นที่ใด |

- ร้านที่มีใบอนุญาต: 18,053 จาก 18,136 (99.5%) จับคู่ถึงแขวง/ตำบล · 74 ถึงอำเภอ · 9 ถึงจังหวัด
- เขต/อำเภอ และจังหวัดของแถว มาจากแขวง/ตำบลนั้น ตรวจแล้วว่าทุกแถวที่จับคู่ถึงตำบลอยู่ในอำเภอและจังหวัดของตัวเอง (`tests/data.test.js`)
- ตรวจกับแท็บความครอบคลุมรายจังหวัดของชีต (`07_PROVINCE_COVERAGE`): จำนวนแถวที่ระบุจังหวัดตรงกันทั้ง 77 จังหวัด (`meta.coverageCheck`) และ 7 แถวที่ไม่ระบุจังหวัดถูกวางในจังหวัดด้วยจุดของแหล่ง (`meta.provinceFromPoint`)
- ไม่มีการย้ายแถวด้วยจุดบนแผนที่ตอนแสดงผล ไม่เดาด้วยชื่อร้าน การจับจุดกับอาคาร (§7) ไม่เปลี่ยนสมาชิกของพื้นที่

## 4. พิกัด

- ทะเบียน ขย1 ไม่มีพิกัด พิกัดมาจากรายชื่อร้านยาคุณภาพของสภาเภสัชกรรมและหน้าสาขาของเครือ: **3,974 แถว (17%)** มีจุด (ร้านที่มีใบอนุญาต 2,573 แถว) (`meta.counts.points`)
- บทบาทของจุดคงตามแหล่ง (`vocab.pointRoles`): จุดจากรายชื่อร้านยาคุณภาพ (ยังไม่ตรวจ) · จุดสาขาจากหน้าทางการของเครือ · จุดจากระบบค้นหาสาขา · หมุดบนแผนที่สาขาของเครือ — ไม่ใช่ทางเข้าร้าน ไม่ใช่ผลสำรวจ
- เก็บเฉพาะค่าที่อยู่ในกรอบประเทศไทย (ละติจูด 5–21, ลองจิจูด 97–106) ปัด 6 ตำแหน่ง ไม่มี (0, 0) แทนค่าว่าง
- ร้านที่ไม่มีพิกัดไม่มีหมุด แต่ยังนับในสีของพื้นที่ ในโปรไฟล์ และในรายชื่อ (แผงบอก “มีพิกัดจากแหล่ง x/y”)

## 5. ขอบเขตพื้นที่

- **แขวง/ตำบล 7,436 กรอบ เขต/อำเภอ 928 จังหวัด 77** ทั้งประเทศจาก production — ใบรับ 7,514 ใบ (URL, ขนาด, SHA-256, เวลา) ใน `data/boundary-receipts.json` ผูกชุดใบรับด้วย `metadata.receiptsSha256`
- ทำให้เบาสำหรับเว็บด้วย mapshaper `-simplify interval=30 keep-shapes -clean` ครั้งเดียวทั้งประเทศ (คง topology) แล้วแยกเป็นไฟล์ละจังหวัด `data/frames/{CODE}.json` (`areas` + `districts` ที่ dissolve จากแขวง/ตำบล) จังหวัด dissolve แล้วทำให้เบาที่ 250 ม. สำหรับมุมมองประเทศ (`scripts/build-boundaries.py`)
- **ดัชนีพื้นที่** `data/area-index.json` เก็บชื่อ รหัส พื้นที่ จุดป้าย และกรอบของทุกพื้นที่โดยไม่มีเรขาคณิต อันดับ แผง กราฟ และการตั้งกล้องจึงทำงานได้ทันที ขอบเขตโหลดทีละจังหวัดเมื่อจำเป็น (`js/frames.js`)
- **พื้นที่ (ตร.กม.)** มาจาก `areaSqm` ของ production — ไม่คำนวณใหม่จากเส้นที่ทำให้เบา
- **ชื่ออังกฤษ** production ให้ชื่ออังกฤษของจังหวัดทั้ง 77 และแขวง/ตำบล 7,146 จาก 7,436 แห่ง แต่ไม่มีของเขต/อำเภอเลย `scripts/add-english-names.py` เติมจาก OpenGISData-Thailand @ `fafcea1` (ตรวจ SHA-256 ของไฟล์ก่อนใช้): เขต/อำเภอตามรหัส 927 จาก 928 (เหมือนเดโมระดับเขต/อำเภออื่นของ CityMETER) และแขวง/ตำบลที่ production ไม่มีชื่อ เฉพาะเมื่อรหัสและชื่อไทยตรงกัน 253 แห่ง (หลักเดียวกับ Fitness) ชื่ออังกฤษของ production คงไว้เสมอ ยังไม่มีชื่ออังกฤษ 37 แขวง/ตำบล (ส่วนใหญ่เป็นแขวงที่ตั้งใหม่ในกรุงเทพฯ) และอำเภอเวียงเก่า หน้าอังกฤษจึงแสดงชื่อไทยของพื้นที่เหล่านี้ ชื่อเป็นตัวช่วยอ่าน ไม่ใช่ชื่อทางการที่ยืนยันแล้ว
- กรอบเป็น navigation และตัวหารของความหนาแน่น ไม่ใช่การยืนยันเขตปกครองทางกฎหมาย

## 6. ตัวชี้วัด

| ตัวชี้วัด | สูตร | หมายเหตุ |
|---|---|---|
| ร้าน (หรือ รายการ) | จำนวนแถวในตัวกรองและหน่วยนับ | ค่าเริ่มต้นนับใบอนุญาต ขย1 |
| ร้าน/ตร.กม. (แขวง/ตำบล, เขต/อำเภอ) | ร้านในพื้นที่ ÷ `areaSqm`/10⁶ | LDS family `density.area`; ตัวหาร = พื้นที่ production |
| ร้าน/ตร.กม. ของหลายพื้นที่ | Σร้าน ÷ Σตร.กม. | ไม่เฉลี่ยอัตราส่วนรายพื้นที่ |
| ฐานเทียบของข้อค้นพบแรก | ร้านทั้งจังหวัดที่นำ ÷ ตร.กม. ของจังหวัดนั้น | กรุงเทพฯ 3,232 ร้าน ÷ 1,571.4 ตร.กม. = 2.06 |
| ร้าน/ตร.กม. ทั้งประเทศ / ทั้งจังหวัด | ร้านในตัวกรอง ÷ พื้นที่ประเทศหรือจังหวัด | รวมร้านที่ระบุได้ถึงอำเภอหรือจังหวัด |
| ร้านต่อจังหวัด | จำนวนแถว | LDS family `count` — ยอดรวมในมุมมองประเทศ ไม่ใช่ความหนาแน่น |
| ร้านยาคุณภาพ | แถวที่ `quality_accreditation_status = listed_validity_dates_unknown` | 3,103 แถว (ร้านที่มีใบอนุญาต 2,610 = 14.4%) ไม่ระบุวันหมดอายุการรับรอง |
| ประเภทร้าน | segment ของชีต → 5 กลุ่ม (§6.1) | การจัดกลุ่มเพื่ออ่านง่าย |

### 6.1 กลุ่มประเภทร้าน

กลุ่มเป็นการจัดเพื่ออ่านง่าย (Inference ของผู้จัดทำ) จาก segment ของชีต (`scripts/build-data.py#GROUPS`, `groups[]`) ผูกกับ LDS series ด้วย id กลุ่มคงที่ (`js/cues.js#GROUP_SERIES`)

| กลุ่ม | segment ที่รวม | ร้านที่มีใบอนุญาต | ทุกรายการ | series · รูปทรง |
|---|---|---:|---:|---|
| เครือร้านยา | chain, franchise_banner | 893 | 2,264 | 7 · หกเหลี่ยม |
| ร้านสุขภาพและความงาม | health_beauty_drugstore | 519 | 1,583 | 1 · วงกลม |
| เครือภูมิภาค/ท้องถิ่น | regional_chain, local_chain, local_retailer, retail_wholesale_operator | 5 | 120 | 3 · สามเหลี่ยม |
| ร้านยาของรัฐและสถาบัน | public_pharmacy, institutional_pharmacy, university_pharmacy | 25 | 36 | 4 · ข้าวหลามตัด |
| ร้านยาท้องถิ่น/ยังไม่ยืนยันเครือ | local_or_chain_unresolved | 16,694 | 19,243 | 8 · วงแหวน |

ร้านยาคุณภาพใช้ series 10 (บวก) เป็นคุณลักษณะ ไม่ใช่กลุ่ม ไม่ใช้ series 6 (ดาว) เพราะจะอ่านเป็นคะแนน

## 7. เครือร้าน และจุดของร้าน × อาคารบนแผนที่

- **เครือร้าน** 32 เครือ (`brands[]`, `01_BRANDS` สถานะ approved) แถวที่ผูกเครือมาจากรายชื่อสาขาของเครือเอง (`official_source_banner`) หรือชื่อร้านในแหล่งที่ระบุชื่อเครือเฉพาะ (`distinctive_banner_in_source_name`) — ร้านที่มีใบอนุญาต 1,442 ร้าน, ทุกรายการ 4,003 รายการ
- แถวที่ชื่อคล้ายเครือแต่หลักฐานไม่พอ (`cols.candidate`) แสดง “ยังไม่ยืนยัน” และไม่นับรวมกับเครือ
- เครือหลายเครือไม่มีชื่อเครือในทะเบียน ขย1 (ใบอนุญาตออกในชื่อนิติบุคคลหรือชื่อร้าน) จึงมี 0 ร้านในหน่วยใบอนุญาต แต่มีรายการจากหน้าสาขา — ตัวกรองเครือแสดงจำนวนตามหน่วยนับ และ empty state เสนอ “นับทุกรายการ”
- **โลโก้เครือ (รุ่น 0.5.0, 24 พ.ย. 2569):** รอบวิจัยนี้ไม่ได้รวบรวมโลโก้ (`meta.logos`) — ตามคำขอของเจ้าของ 24 พ.ย. 2569 จึงใช้ชุดกลางของตระกูลเดโม (`scripts/logo-kit/`, citymeter-logos 1.1.0 — D64 ของ CityMETER · Shopping Center; 1.1.0 เพิ่มโลโก้ศูนย์ D65 กฎแบรนด์เหมือน 1.0.0): คลังคือทุกไฟล์โลโก้ที่เดโมในตระกูลเผยแพร่แล้ว ตรวจ SHA-256 กับระเบียนที่เผยแพร่ · เครือได้โลโก้ด้วยรหัสของตัวเอง → รหัสเดียวกันในชุดอื่น → ชื่อที่ชีตวิจัยยืนยัน → รูปชื่อแบบตายตัว · สองไฟล์ชนกันไม่ใส่ ไม่ใช้ชื่อที่แค่คล้ายกัน · ผล: 4 จาก 32 เครือ (Watsons · Boots · matsukiyo · LAB Pharmacy) ด้วยรหัสเดียวกันที่ชีต Beauty ใช้ (`PHB-…`) ไฟล์ตามที่ CityMETER · Shopping Center เผยแพร่ · `python3 -I scripts/attach-family-logos.py --family <โฟลเดอร์ checkout> --checked-on 2026-11-24` → `data/brand-logos.json` และ `assets/brand-logos/` · `data/pharmacies.json` ไม่เปลี่ยน · แสดงข้างชื่อในชิปเครือร้านและแผงร้าน ไม่อยู่บนหมุด ไม่เปลี่ยนการนับ ตัวกรอง หรืออันดับ · อีก 28 เครือยังไม่มีไฟล์ในเดโมใด (`meta.without`) · การรวบรวมไฟล์ไม่ใช่ใบอนุญาตเครื่องหมายการค้า
- **โลโก้เครือจากคลังโลโก้ (รุ่น 0.5.1, 24 พ.ย. 2569):** ตามคำขอของเจ้าของ 24 พ.ย. 2569 — ชีตวิจัยใหญ่เกินกว่า Drive จะส่งออก จึงใช้ manifest ของคลังโลโก้ Pharmacy ที่ทีมวิจัยวางไว้ข้างไฟล์ (ตรวจ 9 พ.ย. 2569 · 32 แถว อ้างแถวของชีต · SHA-256 ของ manifest ใน `meta.library`) · เครือที่ชุดกลางยังไม่มีโลโก้ใช้ไฟล์ของคลังเมื่อผลเก็บแล้ว บทบาท brand_primary และไบต์ตรง SHA-256 ของ manifest (ค้นด้วย SHA-256 เท่านั้น) · พื้นรอง: พื้นเข้มเมื่อ manifest แนะนำพื้นเข้ม ไม่อย่างนั้นใช้กฎของชุดกลาง · ผล: 31 จาก 32 เครือมีโลโก้ (ชุดกลาง 16 ซึ่ง CityMETER · ศูนย์การค้าตรวจแล้ว · คลัง 14 · รหัสเดียวกันใน Beauty 1) · Tsuruha เป็นป้ายเครือร่วมจึงไม่ใช้ · ไฟล์ 27 ไฟล์ที่ดาวน์โหลดตรง SHA-256 ของ manifest ทุกไฟล์ · โลโก้ใช้ระบุชื่อเครือบนจอ ไม่เปลี่ยนการนับ และการรวบรวมไฟล์ไม่ใช่ใบอนุญาตเครื่องหมายการค้า
- **ข้อยกเว้นของเจ้าของ (รุ่น 0.5.2):** ตามคำขอของเจ้าของ 24 พ.ย. 2569 — Tsuruha ใช้ไฟล์ของคลังซึ่งเป็นป้ายเครือร่วม (`OWNER_ROLE_EXCEPTIONS`, รหัสนี้รหัสเดียว) · ครบ 32 จาก 32 เครือ
- ไม่มีสถานที่/อาคารเจ้าบ้าน (`meta.venues`)
- **จุด × อาคาร (ตอนแสดงผล, `js/building-join.js`):** จุดที่แหล่งเผยแพร่จับกับขอบอาคาร OpenStreetMap ที่แผนที่วาดในส่วนโฟกัส (ขอบเดิมก่อนทำมุมโค้ง) จุดที่ตกในหลายขอบไปที่ขอบเล็กสุด คำที่ใช้คือ “จุดตกในอาคาร” ไม่ใช่ “ตั้งอยู่ใน” — ไม่บอกชั้นหรือห้อง ไม่เปลี่ยนจำนวนของพื้นที่ใด กดอาคาร: มีจุดเดียว → ร้าน · หลายจุด → รายการ “ร้านยาที่จุดตกในอาคารนี้” · ไม่มีจุด → เลือกแขวง/ตำบลตรงนั้นตามปกติ อาคารที่เปิดอยู่ (หรืออาคารที่จุดของร้านที่เลือกตก) ใช้สีข้อมูล `--map-active-layer`

## 8. สถานะค่า (EVID-05) และการแสดงผล

| สถานะ | ความหมายในเดโม | บนแผนที่ |
|---|---|---|
| measured | แขวง/ตำบลที่มีร้านตามตัวกรอง | สีระดับของ `density.area` (5 ระดับเรขาคณิต) |
| measured_zero | ทะเบียน (หรือทุกแหล่งในหน่วย “ทุกรายการ”) ไม่มีร้านที่ระบุพื้นที่นี้ตามตัวกรอง — 0 ตามแหล่งข้อมูล ไม่ใช่การสำรวจภาคสนาม | สีระดับต่ำสุด + เส้นขอบศูนย์ 2 px |
| no_data | ไม่ใช้ในรุ่นนี้: ทะเบียน ขย1 ครอบคลุมทั้ง 77 จังหวัด (การรักษา no_data ยังอยู่ในโค้ดสำหรับแหล่งที่ไม่ครอบคลุม) | ลายเส้นทแยง 135° |
| out_of_scope | ไม่เกิดขึ้น (ทุกจังหวัดเป็นกรอบ) | ไม่วาด |

แถวที่ระบุได้เพียงอำเภอหรือจังหวัดไม่อยู่ในสีของแขวง/ตำบลใด แผงอำเภอและตำบลบอกจำนวนแถวเหล่านี้ไว้ สีข้อมูลทั้งหมดเป็นค่า HEX เดียวกันทั้งสองธีมตาม LDS 0.9.7 (`js/scales.js`, `assets/theme.css`) ดูการเลือกสเกลใน [docs/AREA_METHOD.md](docs/AREA_METHOD.md) และ [docs/CHART_SELECTION.md](docs/CHART_SELECTION.md)

## 9. ข้อมูลที่ไม่คัดลอก

ไม่คัดลอกเบอร์โทร ที่อยู่ ลิงก์แผนที่ หมายเหตุของนักวิจัย รหัส observation และระเบียนดิบของแหล่ง (`meta.excludedFields`) ลิงก์แหล่งของแถวจากหน้าสาขาคือหน้าสาธารณะของเครือ (ลิงก์ API หรือไฟล์ถูกแทนด้วยหน้าอ้างอิงของเครือ) ไม่มีลิงก์ไปเอกสารหรือไฟล์ส่วนตัว เลขใบอนุญาตเป็นตัวระบุสาธารณะของทะเบียนและเก็บไว้เป็นหลักฐาน

## 10. การสร้างไฟล์ข้อมูล

```sh
# ขอบเขต (อินพุต: คำตอบของบริการ CityMETER ที่เก็บไว้ + ใบรับ .meta.json)
python3 -I scripts/build-boundaries.py --api <api-dir> --geom <geom-dir> --out . --mapshaper <path-to-mapshaper>
# ชื่ออังกฤษที่ production ไม่มี (อินพุต: districts.geojson + subdistricts.geojson ของ OpenGISData-Thailand ที่ commit fafcea1)
python3 -I scripts/add-english-names.py --ogd <ogd-dir>
# ร้าน (อินพุตภายใน: xlsx ของชีตวิจัย)
python3 -I scripts/build-data.py --sheet <sheet.xlsx> --api <api-dir> --geom <geom-dir> --index data/area-index.json --out .
```

ต้องใช้ Python 3.11+ พร้อม `openpyxl` และ Node (mapshaper 0.6) อินพุตเป็นไฟล์ภายในจึงไม่อยู่ใน repository สคริปต์ตรวจตอน build: id ไม่ซ้ำ, segment/brand/source type/สถานะ/บทบาทจุดอยู่ในคำศัพท์ที่รู้จัก, รหัสพื้นที่มีอยู่ในดัชนี, ใบรับเรขาคณิตตรง SHA-256, จำนวนรายจังหวัดตรงแท็บความครอบคลุมของชีต

## 11. ข้อจำกัดที่ทราบ

1. ไม่ใช่สำมะโนร้านยา: ทะเบียนเป็น snapshot ข้อมูล ณ 28 พ.ค. 2569 และยังไม่ได้ตรวจภาคสนาม
2. สถานะใบอนุญาตตามทะเบียนไม่ใช่การยืนยันว่าร้านเปิดวันนี้; ปีหมดอายุมีเพียงปี พ.ศ.
3. หน่วยเริ่มต้นไม่รวม 5,110 รายการจากแหล่งอื่นที่ยังจับคู่ใบอนุญาตไม่ได้ — บางรายการอาจเป็นร้านที่มีใบอนุญาตในชื่ออื่น; หน่วย “ทุกรายการ” อาจนับร้านเดียวกันซ้ำ
4. ร้านที่มีใบอนุญาต ขย2 (1,215 รายการ) ไม่อยู่ในชุดนี้
5. พิกัดมีเพียง 17% ของแถว และเป็นจุดที่แหล่งเผยแพร่ ไม่ใช่ทางเข้าร้าน; การจับจุดกับอาคารเป็นผลแสดงผล ไม่ใช่ที่อยู่หรือชั้น
6. ความหนาแน่นใช้ตัวหารเป็นพื้นที่ทั้งตำบล รวมพื้นที่ที่ไม่ได้อยู่อาศัย (นา ป่า แหล่งน้ำ) และไม่ใช่ต่อประชากร
7. รายชื่อร้านยาคุณภาพไม่ระบุวันเริ่มหรือหมดอายุการรับรอง
8. เครือร้านนับเฉพาะชื่อที่ชีตยืนยัน; ไม่มีโลโก้เครือในรอบนี้
9. สิทธิ์การใช้ข้อมูลของแต่ละแหล่งเพื่อการเผยแพร่หรือเชิงพาณิชย์ยังไม่ได้ตรวจ (ชีตระบุให้ตรวจก่อนเผยแพร่)

## 12. How the area has changed (0.5.15, 2026-12-17)

The country and province overviews and district panel read CityMETER Administrative Area's shared trend files at
`../administrativearea/data/trend/`. The files are fetched on demand from the same site. Each chart has its own unit,
range choices, table, and source and retrieval date.

- **Registered population:** monthly figures from `population-pack/<province>.json` (`TH.json` for Thailand) for
  the geography being viewed. In a district panel the population chart uses the district's own figures.
- **Annual context:** births and deaths, registered moves, people employed, and electricity sold to homes and
  businesses. The district panel uses its province's series for these measures and labels it
  “ข้อมูลระดับจังหวัด · <ชื่อ>”. These provincial figures describe the area, not a pharmacy's customers, sales or licence count.
- **Definitions:** moves count notifications recorded in house registers. A move can be between provinces, so the country
  view has no moves chart. Employment is a Labour Force Survey estimate averaged over four quarters where all four are available.
- Missing values do not count as zero. A view with no data for the selected area offers no chart for that area.

## 13. อาคารทั้งไซต์ของศูนย์

- **สิ่งที่แสดง:** เมื่อเปิดร้านหรือสถานที่ในศูนย์ที่มีไซต์ตรวจแล้ว แผนที่วาดอาคารทุกหลังของไซต์นั้นเป็น 3 มิติในสีเดียวกัน ไม่ใช่เฉพาะหลังที่จุดของร้านตั้งอยู่
- **แหล่ง:** จุดภายในอาคารละหนึ่งจุดจาก CityMETER · Shopping Center (`data/venue-sites.json` · 394 ไซต์ 5,764 จุด · ชีตวิจัยส่งออก 16 ธ.ค. 2569) จับกับอาคาร OpenStreetMap ของแผนที่ฐาน และอาคารของ CityMETER เฉพาะที่ OpenStreetMap ไม่มี
- **กติกา:** ใช้อาคารที่จุดของร้านตั้งอยู่: ถ้าอาคารนั้นมีจุดไซต์ที่ตรวจแล้ว ร้านอยู่ในไซต์นั้น · ไม่จับคู่ด้วยชื่อหรือด้วยอาคารที่ใกล้ที่สุด · อาคารที่จุดของสถานที่อื่นตั้งอยู่ไม่ถูกนับเป็นของไซต์
- **ขอบเขต:** ศูนย์ที่ยังไม่มีไซต์ตรวจแล้วแสดงเฉพาะอาคารที่จุดของศูนย์หรือของร้านตั้งอยู่ · ความสูงเป็นค่าของแผนที่ฐานหรือแบบจำลอง ใช้ดูภาพ ไม่ใช่ค่าที่วัด · ตำแหน่งยูนิตของร้านในศูนย์ไม่ได้วาด · ถ้าไฟล์ไซต์โหลดไม่ได้ หน้านี้ยังทำงานและแสดงอาคารเท่าที่มีเหมือนเดิม
- **โค้ด:** `js/shell/venue-campus.js` (ชุดกลาง citymeter-shell 0.7.8 ไบต์เดียวกันทุกเดโม)

## 14. ข้อมูลติดต่อและที่อยู่ของบริการข้อมูล

- **ไม่มีข้อมูลติดต่อในไฟล์ที่เผยแพร่:** ไม่มีเบอร์โทรศัพท์ อีเมล บัญชี LINE หรือบัญชีผู้ใช้ ทั้งในข้อความและในตัวลิงก์ (`scripts/contact_rule.py` ถอดรหัสลิงก์แบบที่แถบที่อยู่แสดงก่อนตรวจ) ลิงก์ที่มีข้อมูลเหล่านี้ไม่เผยแพร่ แต่ร้าน สถานะ และวันที่ตรวจยังอยู่ครบ หน้าเว็บแสดงชื่อเว็บไซต์ของแหล่งกับเหตุผล (`urlSite`; ในตารางลิงก์ `urls` รายการนั้นเป็น `{site, withheld}` ที่ตำแหน่งเดิม)
- **รุ่น 0.5.21:** ไม่แสดงลิงก์หน้าแหล่งของ 5 ร้านใน 3 เครือ (หน้า LINE) และลิงก์ที่มาของโลโก้ 4 เครือ โลโก้ยังแสดงตามเดิม
- **ที่อยู่ของบริการข้อมูลและรหัสพื้นที่ภายในไม่อยู่ในไฟล์:** ใบรับ 7,514 ใบเรียกพื้นที่ด้วยรหัสทางการ กรอบแขวง/ตำบล เขต/อำเภอ และจังหวัดไม่มีรหัสภายใน แหล่งบอกเป็นคำ (“CityMETER production boundary record”) ค่า hash ของชุดใบรับ (`receiptsSha256`) จึงคำนวณใหม่ด้วยสูตรเดิม เส้นขอบเขตไม่เปลี่ยน
- **วิธีทำ:** `scripts/publication_filter.py` เป็นขั้นสุดท้ายของการสร้างข้อมูล ตัวสร้างส่งผลผ่านขั้นนี้ก่อนเขียนไฟล์ สั่งกับไฟล์ที่สร้างแล้วได้ด้วย `python3 -I scripts/publication_filter.py` (`--check` ตรวจอย่างเดียว) รุ่นนี้ใช้ขั้นนี้กับไฟล์ของรุ่น 0.5.20 เพราะชีตวิจัยไม่ได้อยู่ใน repo จึงไม่มีร้าน จุด หรือจำนวนใดเปลี่ยน
- **รายชื่อจังหวัดในแผง:** นับจากตัวกรองปัจจุบันทุกครั้ง (`js/app.js#update` สร้างแบบจำลองจังหวัดก่อนวาดแผง) ก่อนรุ่น 0.5.21 รายชื่อนี้ค้างตัวเลขของตัวกรองก่อนหน้า
- **ตรวจ:** `tests/publication-contact.test.js` อ่านทุกไฟล์ใน repo และไม่ผ่านเมื่อข้อมูลติดต่อหรือที่อยู่ของบริการกลับมา · `tests/source-links.test.js` เปิดหน้าที่ไม่แสดงลิงก์ · `tests/provinces.test.js` เปลี่ยนตัวกรองแล้วอ่านรายชื่อจังหวัด

## 15. อาคารของร้านที่ตั้งเดี่ยว

ร้านที่ไม่ได้อยู่ในศูนย์การค้าหรือสถานที่ที่หน้านี้รู้จัก หน้าเว็บหาอาคารให้ตอนเปิดร้าน (`js/lone-building.js`) และบอกในแผงทุกครั้งว่าหาอย่างไร ด้วยคำชุดเดียวกับเดโมอื่นของ CityMETER

- **อาคารที่หมุดตั้งอยู่:** จุดของร้านตกในขอบอาคารที่แผนที่วาด
- **อาคารที่ใกล้หมุดที่สุด:** จุดไม่ตกในอาคารใด จึงแสดงอาคารที่ใกล้ที่สุดในระยะไม่เกิน 25 เมตร ล้อมด้วยเส้นประบนพื้น พร้อมระยะจากจุดถึงผนัง และบอกว่ายังไม่ยืนยันว่าเป็นหลังนี้
- **ยังไม่พบอาคาร:** ไม่มีอาคารในระยะ 25 เมตร พูดคำนี้หลังจากอ่านอาคารรอบจุดแล้วเท่านั้น และหลังจากรู้แล้วว่าจุดไม่ได้อยู่ในศูนย์การค้าที่ตรวจขอบเขตไว้

อาคารที่ใกล้ที่สุดเป็นเพียงอาคารที่น่าจะใช่ ไม่นับเป็นร้านในอาคาร ไม่เปลี่ยนจำนวนร้านของอาคาร พื้นที่ หรือสถานที่ใด และไม่ใช่ที่อยู่ของร้าน

## Names, links, buildings and people round a point (release 0.5.29)

- **A name typed.** The list under the search box is made in the browser from the data of this page (`js/find.js`) and from the names of provinces, districts and subdistricts of CityMETER · Administrative Area (`data/market/names.json`). A name written another way, on the other keyboard layout or with a word one or two keys off is still found; a guess stands apart under its own heading. A press opens the view the name means, and nothing in the data changes.
- **The building of a pin.** While nothing is open, a close view colours the building each point stands in, else the nearest one within 25 m. Footprints are OpenStreetMap, or CityMETER Building V4 where the unit rules say so. It does not confirm that the place occupies that building. CityMETER’s buildings are waited for 2.5 seconds at most; until they come, or when the service does not answer, OpenStreetMap’s are drawn in their place.
- **Where this kind of business gathers.** The market section names the neighbourhoods of this kind, what they stand with and the places that look the same and have none, from `data/market/zones/pharmacy.json` of CityMETER · Administrative Area (its DATA_METHOD, section 28). They are drawn from the points of this page and are no administrative area. Standing near is an observation, not a cause.
- **All the places of one brand or one company.** A view about one of them shows every place it has here and says first how they stand by province. It counts what this page holds under the filters that are on; it is not the whole network of the brand.
- **People round a point.** About how many people live within a distance of a point comes from CityMETER · Resident: the registered people of November 2026, shared over the buildings that should be homes, in squares of about 180 m. It is an estimate, rounded to two figures. It says nothing about who passes by, who buys, or tenants and workers registered elsewhere.
- **Kept places.** A place kept with «เก็บ» stays in the reader's own browser; which place it is, is never sent.

## Counting the use of the page (release 0.5.30)

When the page is left, one line of numbers goes to citymeter.pages.dev itself: which page, its language, a small or a wide screen, opened from another page of the site, by a link or by itself, first time, again or often, the seconds it was on screen, and how many times something was opened, found by typing, shared, kept, compared or followed (`js/shell/tally.js` holds the whole list). There is no name of a place in it, no words typed, no address, no code for a reader or a device, and no cookie; nothing ties one line to another. The lines are kept for up to three months, and totals after that. A line under the answer says so and turns it off for that browser; a browser that asks not to be tracked is not counted, and neither is a copy of the page on another site.

## What stands round them, and what customers say (release 0.5.31)

- **What stands round them** (`why` in `data/market/zones/pharmacy.json` of CityMETER · Administrative Area; its DATA_METHOD, section 28): up to 900 places of this kind, each set against two businesses of another kind in the same district, like it inside or outside a shopping centre. Only what differs clearly is said, with the middle value of either side: people living near, students, markets, a main road and so on. It says what is there, not why they came.
- **What customers told those who asked** (`asked`): surveys, studies and interviews, each with its page, year, country and who was asked. An answer from another country says so. It is what those people said there and then, not the customers of every shop.
- **Registered people to December 2030** on the card of a neighbourhood are the middle of the projection. Until the release before this one the card gave the low end of its range, about 3 percentage points lower.

## How the published page receives the register (release 0.5.32)

- **The whole country first.** Every record with what a view of the country needs: its name, its area, its figures, and its point rounded to two decimals of a degree (about 1 km). Counts, lists, searches and shared links read this file alone.
- **The rest by province.** The exact point and what only the record's own panel says (its sources and links) come when a reader opens a record, a province or a district, or moves the map close enough for a kilometre to be seen (zoom 9). A record opens on its exact point; subdistricts are counted on exact points.
- **Nothing is dropped.** The file in this repository is whole. Where the site is put together it is divided and proved to make the same register again; a part of another release is never mixed in.
