# Verification record — Pharmacy 0.5.21 (2026-12-25)

**Release 0.5.34 (2027-01-01, cache tag `20270101-r5`):** citymeter-shell 0.16.0. The menu lists Condo for Sale, Condo for Rent and House for Sale, a link to a condominium or an estate of theirs opens it, and the list of what opens, grows or closes near a place names the place itself “here”. Otherwise this page looks and works as before. This demo's own tests pass.

**Release 0.5.33 (2027-01-01, cache tag `20270101-r4`):** citymeter-shell 0.15.0. A map that cannot start says why in plain words, a part of the page whose files a site does not hold leaves itself out, the market section says where a register does not reach, and a new block in it lists what opens, grows or closes near the place, each row with its year and the page it was read from. Otherwise this page looks and works as before. This demo's own tests pass.

**Release 0.5.32 (2027-01-01, cache tag `20270101-r1`):** citymeter-shell 0.14.0. Where the page is published its register arrives in parts: the whole country at once, with every point to about a kilometre, and the exact point and the sources of a place when a reader looks at its province. A place opens on its exact point as before, and every count, name and link is the same. The line under the answer that says use is counted also names the page of terms of use of the data. This demo's own tests pass.

**Release 0.5.31 (2026-12-31, cache tag `20261231-r7`):** citymeter-shell 0.13.0. The section of the neighbourhoods says what stands round the places of this kind more than round other businesses of the same district, and what customers told those who asked them. The registered people to December 2030 on a neighbourhood are the middle of the projection, no longer the low end of its range. An open neighbourhood stands clear of the legend, and its card on a phone keeps the count and the buttons. This demo's own tests pass.

**Release 0.5.30 (2026-12-31, cache tag `20261231-r5`):** citymeter-shell 0.12.0: how much the page is used is counted in totals, without knowing who; a line under the answer says what is counted and turns it off. No data file changes. This demo's own tests pass.

**Release 0.5.29 (2026-12-31, cache tag `20261231-r1`):** citymeter-shell 0.11.0: a name typed opens what it means, every view has a short link to send, a view about one brand or one company shows all of its places, a place can be kept and set beside another, and the market section says its findings as cards with the people who live round a point and shows the neighbourhoods where this kind of business gathers. No data file changes. This demo's own tests pass.

Contact data, service addresses and area ids of CityMETER out of the published files, quotations out of the documents, and the panel's province list follows the filter. No pharmacy, point, outline, logo or count changes.

- `python3 -I scripts/publication_filter.py`: the source pages of 5 pharmacies of 3 chains and the source links of 4 chain logos are LINE pages: they keep their place and name the site. The table of links keeps its 369 positions. A second run changes nothing (`--check`).
- Area ids: 7,514 receipts are named by official codes; 7,436 subdistrict, 928 district and 77 province frames carry no id of CityMETER; `metadata.receiptsSha256` is computed again with the same recipe in the 80 files that name it (`tests/data.test.js`). Coordinates, names, codes and areas are the same field by field.
- Province list: after a change to health and beauty drugstores the list reads Bangkok 201 at once; 0.5.20 kept the 3,232 of the view before until the next redraw. `tests/provinces.test.js` changes the filter and reads the list.
- `npm test` — **155/155 passed** (Node 22). `tests/publication-contact.test.js` fails on the files of 0.5.20.
- Family checker (hub `scripts/check-new-demo.mjs`): the same two checks as before this release stay open.
- Browser (local, Chromium, pinned MapLibre 5.6.2, no basemap tiles in this environment): pharmacy card with a withheld link in Thai at 1440 px and in English at 393 px, province list at 1440 px, light and dark: no page error, no sideways scroll, no missing translation.
- Not run: the builders (they need the research sheet or saved responses of the CityMETER service); they compile and write through the filter.
- Not checked: the live page (this release is not published yet), Safari and Firefox, real map tiles.

# Verification record — release 0.1.1 (2026-10-23)

ผลตรวจแยกตามระดับ ผลในเครื่องไม่ใช่หลักฐานแทนเว็บจริง ส่วน “Live” บันทึกหลังเผยแพร่บน GitHub Pages เท่านั้น เวลาเป็นเวลาไทย (UTC+7)

## 1. รุ่นและการเผยแพร่ (Observed fact)

| รุ่น | commit | Pages run (`pages build and deployment`) | ไบต์บนเว็บ (`npm run verify:live`) |
|---|---|---|---|
| 0.1.0 · tag `20261023-r1` | `d017202` | 39892203569 · success · 48 วินาที · เริ่ม 09:55 น. | 155/155 (154 ไฟล์ที่เผยแพร่ + หน้าแรก, 77,601,435 bytes) · manifest 177 ไฟล์ 77,708,095 bytes, working tree clean |
| 0.1.1 · tag `20261023-r2` | `2de06fb` | 39895008003 · success · 10:26–10:27 น. | 156/156 (155 ไฟล์ + หน้าแรก, 77,633,258 bytes) · manifest 178 ไฟล์ 77,742,465 bytes, working tree clean |
| บันทึกผลตรวจ (เอกสารนี้ + สถานะ P10/P11 ใน JSON; โค้ดและ tag เดียวกับ `2de06fb`) | commit ถัดจาก `2de06fb` | ดู `RELEASE_RECEIPT.json` ใน bundle | `verify:live` ทุกไฟล์ → `evidence/live-attestation.json` ใน bundle |

GitHub Pages ของ `montri-th/pharmacy` เปิดจาก Chrome ของเจ้าของ (Settings → Pages → Deploy from a branch → `main` / `(root)`) เพราะ API path `repos/{owner}/{repo}/pages` ถูก proxy ของสภาพแวดล้อมสร้างงานปฏิเสธ (HTTP 403) — ใช้แหล่งเดียวกับ Restaurants และ Luxury Brands ไม่มี workflow เพิ่ม ไม่มี `.nojekyll` (ไม่มีไฟล์ขึ้นต้นด้วย `_` และไม่มีแท็ก Liquid ในไฟล์ .md/.html)

## 2. Automated — `npm test`

63/63 ผ่าน (Node 22) บนข้อมูลจริง เพิ่มในรุ่นนี้:

- `tests/massing.test.js` — ข้อค้นพบแรกระดับประเทศ (ดินแดง · คลองเตยเหนือ · ลุมพินี) ต้องใช้ 11 ไทล์ z14 และอยู่ในขอบ `MAX_TILES` 16 · โฟกัสที่ใหญ่กว่าขอบเก็บไทล์ที่ใกล้กล้องที่สุด · focus tier เริ่มซูม 12 ใน 3D เมื่อไทล์ครบ ซูม 13 ในมุมแผนผังหรือเมื่อไทล์ถูกตัด · การสร้างใหม่ตามซูมไม่เปิด city tier กลับในมุมแผนผัง
- `tests/scales.test.js` — ขอบบนของระดับสุดท้ายพิมพ์เหมือนค่าความหนาแน่นในป้ายและแผง (`10–41.2` ไม่ใช่ `10–41`) ตรวจกับ 6 ค่าสูงสุด

## 3. LDS parity — `npm run check:lds -- --lds <ไฟล์ LDS>`

130/130 กับ `Landometer-Design-System-v0.9.7.md` (SHA-256 `d3085cbc0a50195f1cbf0c77b1d77c0d19b84364daf2948eb367348d65432d96`): LUT `density.area` และ `count` 41 ค่าทั้งสองธีม, anchors, `scaleVersion`, classes 3/5/7/9, noData, foundation, map roles, dataState, series 1–10 fill/ink — รุ่นนี้ไม่เปลี่ยนค่าสีใด

## 4. Rendered harness ในเครื่อง (Playwright, Chromium + SwiftShader, MapLibre 5.6.2 จากแพ็กเกจ npm)

ไทล์ OpenFreeMap ถูกบล็อกในสภาพแวดล้อมสร้างงาน จึงไม่มีแผนที่ฐานและมวลอาคารในภาพเหล่านี้ — ใช้ตรวจผัง ข้อความ และการทำงาน ไม่ใช่หน้าตาจริง

20 สถานการณ์ ready ครบ ไม่มี console error (1440×900 และ 390×844 สองธีม) ผลเฉพาะของรุ่นนี้:

| สถานการณ์ | ผล |
|---|---|
| `?province=CMI&areas=all` | ซูม 7.02 เห็นเชียงใหม่ทั้งจังหวัด; ตำบลของจังหวัดมีสี 204 กรอบ; คำอธิบาย “แขวง/ตำบล · ร้าน/ตร.กม.” ระดับ >0–0.02 · 0.02–0.1 · 0.1–0.5 · 0.5–2 · 2–11.2 |
| กดตำบลในจังหวัดที่ซูม 7 | เปิดตำบล 500206 (เชียงใหม่) กล้องไปซูม 10.74 |
| กดจังหวัดอื่นที่ซูม 7 | ตัวกรองจังหวัดย้ายเป็นสุโขทัย (STI) |
| กดเชียงใหม่จากมุมทั้งประเทศ | ซูม 4.70 → 7.02 (0.1.0 ตรึงที่ 8.05) |
| แถบเครื่องมือมือถือ 390 px | 5 ปุ่มในแถวเดียว `scrollWidth` 330 = `clientWidth` 330; “วิธีใช้” และ “Product statement” อยู่บนสุดของแผ่นข้อมูล; เปิดวิธีใช้จากแผ่นได้ ปิดแล้ว focus กลับปุ่มเดิม |
| ข้อค้นพบบนมือถือ | “2.1 ร้าน/ตร.กม.” และ “11.7 ร้าน/ตร.กม.” ขึ้นบรรทัดพร้อมกัน ไม่แยกที่ “/” |

## 5. Live — เดินตรวจรุ่น 0.1.0 (Project evidence)

Chrome ของเจ้าของ (macOS, แผนที่ฐานและมวลอาคาร OpenFreeMap จริง) ที่ https://montri-th.github.io/pharmacy/ หน้าต่าง 1440×813 ปรับขนาดไม่ได้ จึงตรวจจอแคบด้วย frame ขนาด 390×844 บนต้นทางเดียวกัน (layout และ media query ของ 390 px จริง แต่ไม่ใช่อุปกรณ์จริงและไม่มี touch)

ทำงานตามสัญญา: โหลด DOM 1.62 วินาที หน้า ready พร้อมข้อค้นพบ 14.5 ร้าน/ตร.กม. (ดินแดง · คลองเตยเหนือ · ลุมพินี 145 ร้าน 10 ตร.กม. · ทั้งกรุงเทพมหานคร 2.1 · หมากแข้ง อุดรธานี 11.7) · กดป้ายลุมพินี → แผงแขวง (34 ร้าน 10.1 ร้าน/ตร.กม. อันดับ 5 จาก 110) และมวลอาคาร 3 มิติ · กดสัญลักษณ์ร้าน → popup และแผงร้าน (เครือ เลขใบอนุญาต วันที่ทะเบียน รายชื่อร้านยาคุณภาพ ที่มาของพิกัด) · กดอาคารที่มี 2 จุด → “ร้านยาที่จุดตกในอาคารนี้” 2 ร้าน อาคารเป็นสีข้อมูล · “ทั้งประเทศ” → กรอบจังหวัดตามจำนวน · กดเชียงใหม่ → ตัวกรองจังหวัดและข้อค้นพบแบบจำนวน 18% · ธีมสว่าง/มืด · attribution อ่านได้ไม่ถูกบัง (console ของการโหลดครั้งแรกไม่ได้บันทึกในรอบนี้ — ตรวจใน §6)

ประเด็นที่พบและแก้ในรุ่น 0.1.1:

| # | สิ่งที่พบบนเว็บจริง | สาเหตุ | แก้ |
|---|---|---|---|
| L1 | ภาพแรกเป็นแผนที่เอียงที่ไม่มีมวลอาคารเลย (กล้องซูม 12.61 pitch 56; `queryRenderedFeatures` ของชั้นอาคาร = 0) | focus tier เริ่มซูม 13 และโฟกัสต้องการ 11 ไทล์แต่ขอบเดิม 9 (ส่วนของลุมพินีหาย 2 ไทล์) | ไทล์ ≤ 16 เลือกที่ใกล้กล้องก่อน วางแผนใหม่หลังกล้องหยุด; focus tier จากซูม 12 ใน 3D เมื่อไทล์ครบ (ทดลองบนหน้าเว็บโดยเปิดชั้นจากซูม 11 ชั่วคราว: อาคารในโฟกัส 13,820 หลังแสดงที่ซูม 12.61) |
| L2 | เลือกเชียงใหม่แล้วเห็นจังหวัดไม่ครบ (บนและล่างหลุดจอ) | กล้องจังหวัดถูกตรึงที่ซูม ≥ 8.05 เพื่อให้เห็นสีตำบล แต่เชียงใหม่ต้องใช้ราว 6.8 — ประมาณจากกรอบทุกจังหวัดและ padding ของกล้อง: ราว 25/77 จังหวัดถูกตัดที่ 1440×813, 42 ที่ 1280×720 | มุมมองจังหวัด: จังหวัดที่เลือกแสดงตำบลของตัวเองตั้งแต่ซูม 4 กล้องจัดทั้งจังหวัด ไม่มีจังหวัดใดเป็นสีจำนวน คำอธิบายและการกดตามไปด้วย |
| L3 | คำอธิบายบอกระดับสูงสุด “10–41” แต่ป้าย “สุริยวงศ์ 41.2” | ขอบบนปัดเป็นจำนวนเต็มเมื่อ ≥ 10 | ขอบบนพิมพ์แบบเดียวกับค่าความหนาแน่น: “10–41.2” |
| L4 | มือถือ 390 px: ปุ่ม “วิธีใช้” ถูกซ่อนในแถบเลื่อน (เนื้อหา 372 px ในแถว 330 px) | 6 ปุ่ม (เพิ่ม “ทั้งประเทศ” จาก Restaurants) | มือถือแนวตั้งเหลือ 5 ปุ่ม; “วิธีใช้” และ “Product statement” อยู่บนสุดของแผ่นข้อมูล |
| L5 | มือถือ: “2.1 ร้าน/” กับ “ตร.กม.” แยกบรรทัด | ตัดบรรทัดหลัง “/” | ตัวเลขกับหน่วยอยู่ในช่วงเดียวกัน (`js/panel.js#nw`) |
| L6 | “18 ร้านที่มีพิกัดในจอ · จุดบริบท 2,554” อ่านเหมือน 2,554 จุดอยู่ในจอ | ตัวเลขที่สองคือจุดเทานอกโฟกัสทั้งหมดของตัวกรอง | “จุดนอกโฟกัสทั้งหมด 2,554” (ไม่แสดงเมื่อเป็น 0) |

## 6. Live — รุ่น 0.1.1 (Project evidence)

Chrome ของเจ้าของ แผนที่ฐานและมวลอาคารจริง บน `2de06fb` (tag `20261023-r2` ทุกไฟล์ที่โหลด):

| flow | ผลที่เห็น |
|---|---|
| ภาพแรก desktop | ซูม 12.61 pitch 56 · มวลอาคารโฟกัสแสดงตั้งแต่ซูม 12: 14,428 หลังจาก 11 ไทล์ (ไม่ถูกตัด) ฝั่งตะวันออกของลุมพินีมีอาคารแล้ว สวนลุมพินีไม่มี · คำอธิบาย “10–41.2” · “18 ร้านที่มีพิกัดในจอ · จุดนอกโฟกัสทั้งหมด 2,554” · DOMContentLoaded 1.86 วินาที load 2.29 วินาที · console ไม่มีข้อความระหว่างโหลด (เริ่มเก็บก่อนเปิดหน้า) |
| งานของมวลอาคารโฟกัส | สร้างใหม่จาก 11 ไทล์ที่ cache แล้ว (14,428 หลัง) 198–284 ms ต่อครั้ง ทำหลังกล้องหยุดเท่านั้น |
| มุมมองจังหวัด | “ทั้งประเทศ” → กดเชียงใหม่ → `?province=CMI&areas=all` ซูม 6.78 แผนผัง เห็นทั้งจังหวัด ตำบลมีสี 204 กรอบ คำอธิบาย “>0–0.02 · 0.02–0.1 · 0.1–0.5 · 0.5–2 · 2–11.2 · 0” |
| กดในจังหวัดที่ซูม 6.78 | เปิดตำบลบ่อหลวง (501604 อำเภอฮอด) 1 ร้าน 412 ตร.กม. “น้อยกว่า 30 ร้าน · ไม่จัดอันดับ” · มวลอาคารรอซูม 13 เพราะไทล์ถูกตัด (16 ไทล์ใกล้กล้อง พบ 15 หลัง) · กลับ → ซูม 6.78 |
| กดจังหวัดอื่นที่ซูม 6.78 | ตัวกรองย้ายเป็นลำปาง (`?province=LPG&areas=all`) ซูม 7.17 เห็นทั้งจังหวัด ข้อค้นพบแบบจำนวน 30% |
| `?province=UDN` (โฟกัสอัตโนมัติ) | ข้อค้นพบแบบจำนวน 49% หมากแข้ง · กุมภวาปี · ศรีสุทโธ กล้องแผนผังซูม 8.93 ตามพื้นที่โฟกัส ไม่มีมวลอาคารในแผนผังต่ำกว่าซูม 13 |
| จอแคบ 390×844 (frame ต้นทางเดียวกัน) | ธีมมืด: ภาพแรกซูม 12.15 pitch 56 มีมวลอาคารโฟกัส · แถบเครื่องมือ 5 ปุ่ม 330/330 px · หน้าไม่มี scroll แนวนอน (390) · ธีมสว่าง: แผ่นข้อมูลมี “วิธีใช้” และ “Product statement” · กดจริงเปิดวิธีใช้ ปิดแล้ว focus กลับปุ่มเดิม · “2.1 ร้าน/ตร.กม.” และ “11.7 ร้าน/ตร.กม.” ไม่แยกบรรทัด |

ธีมที่เปลี่ยนระหว่างตรวจ (มืด/สว่าง) คืนเป็น “Auto” ใน Chrome ของเจ้าของหลังตรวจเสร็จ

## 7. ข้อจำกัดของการตรวจ

- ไม่ได้ตรวจบนอุปกรณ์มือถือจริงหรือด้วย touch — จอแคบตรวจด้วย frame 390×844 ใน Chrome desktop
- ไม่ได้ตรวจ CVD screen reader และลำดับ Tab ทั้งหน้า; ปุ่มใหม่ในแผ่นข้อมูลตรวจเฉพาะว่าเปิดวิธีใช้ได้และ focus กลับปุ่มเดิม
- ความสูงอาคารเป็นของ OpenStreetMap ผ่าน OpenFreeMap ใช้เป็นบริบทเท่านั้น
- สิทธิ์การใช้ข้อมูลของแต่ละแหล่งยังไม่ได้ตรวจ (backlog N02) — ชีตวิจัยระบุ `research_only`

## 8. รุ่น 0.5.0 — โลโก้เครือร้านจากชุดกลางของตระกูลเดโม (`20261124-r1`) — local

- ตามคำขอของเจ้าของ 24 พ.ย. 2569 (ถามที่ CityMETER · Shopping Center; D64 ที่นั่นคือวิธีเดียวกันทุกเดโม)
- `python3 -I scripts/attach-family-logos.py --family <checkouts> --checked-on 2026-11-24`: คลัง 1,347 ไฟล์จาก 8 เดโม ไม่มีไฟล์ไม่ตรง SHA-256 · 4 จาก 32 เครือมีโลโก้ ทั้งหมดด้วยรหัสเดียวกันในชุด Beauty (`same-id`): Boots `PHB-929433e4…` · Watsons `PHB-094826b4…` · matsukiyo `PHB-53866673…` · LAB Pharmacy `PHB-c616dca1…` · ไฟล์ 4 ไฟล์ใน `assets/brand-logos/` (39 KB) ไบต์ตามที่ CityMETER · Shopping Center เผยแพร่ · รันซ้ำได้ไบต์เดิม
- `npm test`: 105 / 105 (ใหม่ `tests/brand-logos.test.js` 4 ข้อ: ไบต์ของ kit · กฎของ kit · ไฟล์และเครือ · ระเบียนที่ไม่ปลอดภัยไม่ถูกวาด)
- ชุดกลางในรุ่นนี้คือ citymeter-logos 1.1.0 (ไบต์เดียวกับ CityMETER · Shopping Center 0.9.8; 1.1.0 เพิ่ม `VenuePool` สำหรับโลโก้ศูนย์ กฎแบรนด์เหมือน 1.0.0) · `data/brand-logos.json` สร้างใหม่ด้วย 1.1.0 ได้ 4 เครือเดิม ไฟล์เดิม ต่างแค่ `meta.kit` และ commit ต้นทาง (Shopping Center `d10ca3e` บน main)
- บล็อก `data/brand-logos.json` (Headless Chrome 1,440 px): ประกาศ “ข้อมูลไม่ครบ — โลโก้เครือร้าน: เครือร้านแสดงชื่ออย่างเดียว ไม่มีโลโก้” ชิปเครือร้านแสดงชื่อ 12 ชิป ไม่มีโลโก้ หน้าอื่นทำงานตามเดิม
- Headless Chrome บนเซิร์ฟเวอร์ในเครื่อง (แผนที่ฐานถูก proxy ของตู้ทำงานกั้น ตรวจเฉพาะแผง): กรุงเทพฯ 1,440 px ธีมสว่าง — ชิป “เครือร้านที่พบมากที่สุด” แสดงโลโก้ Boots และ Watsons ข้างชื่อ เครืออื่นแสดงชื่ออย่างเดียว · ภาษาอังกฤษ 390 px ธีมมืด `__citymeterI18n.missing` ว่าง · แผงร้าน (render ใน node จากข้อมูลจริง): Watsons และ Boots มีโลโก้เหนือชื่อเครือ Fascino แสดงชื่ออย่างเดียว

## 9. รุ่น 0.5.0 — live (24 พ.ย. 2569)

- เจ้าของอนุมัติให้ merge และเผยแพร่ 24 พ.ย. 2569 · PR #16 merged `28460ab`
- GitHub Pages: `index.html` ใช้แท็ก `20261124-r1` · `npm run handoff:manifest` (215 ไฟล์, commit `28460ab`) · `npm run verify:live` 185 ok · 0 failed
- citymeter.pages.dev: the portal's deploy run 45318129145 สำเร็จ “114 / 114 live checks passed”
- Headless Chrome บน GitHub Pages 1,440 px (แผนที่ฐานถูก proxy ของตู้ทำงานกั้น): ชิปเครือร้านของกรุงเทพฯ แสดงโลโก้ Boots (`287a9650b56b68d1d91b.png`) และ Watsons (`ec9a8e0cb4883ab32013.png`) · `__citymeterI18n.missing` 0
- ยังไม่ได้ตรวจด้วยตาใน Chrome ของเจ้าของบน citymeter.pages.dev: ส่วนขยาย Claude in Chrome ไม่ได้เชื่อมต่อระหว่างตรวจ

## 10. รุ่น 0.5.1 — โลโก้เครือจากคลังโลโก้ของ Pharmacy (`20261124-r2`) — local

- manifest ของคลังโลโก้ Pharmacy (ตรวจ 9 พ.ย. 2569, 32 แถว) · ดาวน์โหลด 27 ไฟล์ brand_primary ที่ยังไม่มีผ่าน Google Drive connector ตรง SHA-256 ของ manifest ทุกไฟล์
- `python3 -I scripts/attach-family-logos.py --family /home/claude --checked-on 2026-11-24 --library … --files …` (ศูนย์การค้าที่ `fa973d1`): 31 จาก 32 เครือมีโลโก้ (own 16 · library 14 · same-id 1) · Tsuruha ไม่มี (ป้ายเครือร่วม)
- contact sheet 31 โลโก้บนพื้นมืด: อ่านได้บนพื้นรองทุกเครือ

## 11. รุ่น 0.5.1 — live (24 พ.ย. 2569)

- merge PR #18 → `c8b6bf3` · deploy run 45352962191: 114/114 live checks · pharmacy key OK · `npm run verify:live`: 212 ok · 0 ไม่ตรง
- citymeter.pages.dev ในเบราว์เซอร์ในแอป Claude: แท็ก `20261124-r2` · ชิปเครือร้าน 12 ชิปบนหน้าแรก 11 ชิปมีโลโก้และโหลดครบ · ชิปที่ไม่มีโลโก้คือ Tsuruha (ป้ายเครือร่วม)

## 12. รุ่น 0.5.2 — Tsuruha ตามข้อยกเว้นของเจ้าของ (`20261124-r3`) — local

- ไฟล์ Tsuruha ดาวน์โหลดผ่าน Google Drive connector ตรง SHA-256 ของ manifest ของคลัง · `attach-family-logos.py` (ศูนย์การค้าที่ `bb07800`): 32 จาก 32 เครือมีโลโก้ (own 16 · library 15 · same-id 1) · Tsuruha อ่านได้บนพื้นสว่าง

## 13. รุ่น 0.5.2 — live (24 พ.ย. 2569)

- merge PR #20 → `80e91a0` (พร้อม Shopping Center PR #46 → `ce8ecb6`) · deploy run 45370853586 ล้มที่ขั้นดึง snapshot (GitHub Pages ของ governmentoffice ตอบ HTTP 503 ชั่วคราว) · dispatch ซ้ำ run 45371005759: 114/114 live checks · pharmacy key OK
- `npm run handoff:manifest` (243 ไฟล์) · `npm run verify:live`: 212 ok · `data/frames/CTI.json` ได้ 503 ชั่วคราว ดึงซ้ำได้ 200 ไบต์ตรง
- citymeter.pages.dev ในเบราว์เซอร์ในแอป Claude: แท็ก `20261124-r3` · ชิปเครือร้าน 12 ชิปบนหน้าแรกมีโลโก้และโหลดครบ 12 จาก 12 เมื่อเลื่อนมาในจอ (โหลดแบบ lazy) · ชิป Tsuruha: `assets/brand-logos/4f9bb92db0f867f4dee0.svg` ตอบ 200, 11,679 ไบต์, SHA-256 ขึ้นต้น `4f9bb92db0f867f4` ตรงชื่อไฟล์ · พื้นรองสว่าง อ่านได้ในภาพหน้าจอ
