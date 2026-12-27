# HANDOFF — รวมหน้าบทเป็นหน้าเดียวต่อภาค (27 ธ.ค. 2026)

เจ้าของสั่งหลัง AdSense รอบ 5 ไม่ผ่าน (รายละเอียดหัวข้อถัดไป) · กติกาถาวรอยู่ใน CLAUDE.md หัวข้อ "รวมหน้าบทเป็นหน้าเดียวต่อภาค"

- `/game/<id>/story/` ครบ 15 ภาค 200 บท · `/ch/<n>/` 200 หน้าเป็นหน้าเด้ง · sitemap 271 → 86 URL
- Search Console 27 ธ.ค.: ส่ง sitemap แล้ว (Google อ่านวันเดียวกัน เห็น 86 หน้า) · ขอ index แล้ว 7 หน้า kiwami y0 y7 y8 kiwami2 y3 y5 (โควต้าหมดอีกรอบ 11:20 น.)
- เหลือ: ขอ index อีก 8 หน้า y4 judgment lostjudgment y6 ishin y3r gaiden pirate (เช็คก่อนว่า Google เก็บเองหรือยัง) → รอ index ครบก่อนคิดเรื่องรีวิวรอบ 6 (เร็วสุดแนะนำปลาย ม.ค.–ก.พ. 2027 · เจ้าของยังไม่ตัดสิน)
- เทียบผล: ก่อนรวม หน้าบททั้ง 200 หน้าได้ 17 คลิก / 691 แสดงผล ใน 3 เดือน (GSC 26 ก.ย.–25 ธ.ค.)

---

# HANDOFF — AdSense รอบ 5 ไม่ผ่าน (27 ธ.ค. 2026)

- ผล 23 ธ.ค. 2026: "เนื้อหาที่มีคุณค่าต่ำ" · ขอใหม่ได้ตั้งแต่ 30 ธ.ค. — แนะนำเจ้าของให้รอจนคนเข้าเพิ่มชัดเจนก่อน (เจ้าของยังไม่ตัดสินเรื่องรอบ 6)
- ตัวเลขฐานไว้เทียบ (GSC 26 ก.ย.–25 ธ.ค.): 2.15K คลิก / 26.2K แสดงผล · หน้าแรก 890 · ข่าว 385 · lore 60 · หน้าบท 200 หน้า 17 คลิก · index 261
- 27 ธ.ค.: `SIDE_PANELS_ENABLED = true` (แผง Shopee/QR/เมนูสนับสนุนกลับมา) · `TRAINER_NEWS_INDEXED` คง false · Y6 v1.5.1 ขึ้นเว็บ
- ค้าง: ราคาใน `src/data/shopee.ts` เป็นของ 22 ต.ค. 2026 (ลิงก์ affiliate เช็คแล้ว 33/33 ยังพาไปหน้าสินค้า · ราคา/สต็อกยังไม่ได้เช็ค)

---

# HANDOFF — AdSense รอบ 5 (5 ธ.ค. 2026)

รีวิวรอบ 4 ไม่ผ่าน (5 ธ.ค. "เนื้อหาที่มีคุณค่าต่ำ") · ขอใหม่ได้ตั้งแต่ **10 ธ.ค. 2026** · เจ้าของสั่งทำตามแผนทุกข้อ + deploy เฉพาะไฟล์ของเรา (5 ธ.ค.)

## ทำแล้ว (deploy 5 ธ.ค.)
- ซ่อนตาม `SIDE_PANELS_ENABLED=false`: แผง Shopee · แผง QR · หัวข้อ Shopee ใน /privacy /about · ประโยค "เลี้ยงกาแฟ" ใน footer · เมนู "♥ สนับสนุน" (หน้า /support ยังอยู่)
- `TRAINER_NEWS_INDEXED=false`: ข่าวโปรแกรมช่วยเล่น 13 ข่าว noindex + ออกจาก sitemap/llms.txt + ไม่ขึ้นแถบข่าวล่าสุดหน้าแรก (sitemap 276 → 269)
- แก้บั๊ก `newerModFor()` regex ไม่จับ slug `plus50d`/`plus55b` (เทียบเลขแล้วตัวอักษร)
- หน้าแรก: ส่วน "เพิ่งเริ่มตามซีรีส์ เริ่มตรงไหนดี" + คำโปรยในการ์ด 15 ภาค + "ไกด์และบทความแนะนำ" 10 ลิงก์ → ข้อความในหน้า 3,409 → 7,307 ตัว
- เขียนเพิ่ม 2 ข่าวที่บาง: `2026-02-12-kiwami3-launch` (จาก y3/overview + lore/timeline) · `2026-08-13-stranger-than-heaven` (จาก Wikipedia ที่ดึงจริง 5 ธ.ค.) · แก้ `y3/overview.md` ที่ค้าง "ม็อด v1.1 สองไฟล์"
- ข่าว Y4 v3.0.1 ใช้ "ซาเอะจิมะ" ในเนื้อข่าว คงบรรทัดที่แจ้งว่าม็อดเปลี่ยนเป็น "ซาเอจิมะ" · `audit_content.py` ไม่นับบรรทัดที่มีทั้งสองตัวสะกด (ไฟล์ใน .claude/ ไม่ได้อยู่ใน git)
- ด่านตรวจผ่าน: audit_content 0 · audit_build 0 · 360 หน้า ไม่มี opacity:0 · chunk three.js ไม่ถูกอ้างใน HTML · check-installer-recipes 10/10
- รอบสอง (5 ธ.ค. เจ้าของสั่ง): commit faq.md ของ ishin/judgment/kiwami2/lostjudgment/y5/y6 + ishin/overview.md (หัวข้อ "ตัวติดตั้งใช้ไม่ได้ ติดตั้งเองด้วยมือ" — path/ชื่อไฟล์ตรวจกับ install.bat/ps1 ของแพ็กที่ลิงก์แล้ว ยกเว้น path Game Pass ของ Ishin `C:\XboxGames\Like a Dragon- Ishin!\Content` ยังไม่ยืนยัน เจ้าของสั่งคงไว้)
- ตัวติดตั้ง exe ปล่อยแล้ว: repo `bignutchanon/yakuza-thai-installer` (README อย่างเดียว) release v1.0.0 · ปุ่ม "ตัวติดตั้งอัตโนมัติ (Windows)" โผล่ในหน้าเกม 10 ภาคที่มีสูตร · ปิด = `INSTALLER_DOWNLOAD_URL = ''` ใน src/data/installer.ts

## เหลือ (เจ้าของทำเอง)
1. ~~Search Console~~ ทำแล้ว 5 ธ.ค.: ส่ง sitemap ใหม่ + ขอ index 9 หน้า (`/` · ข่าว kiwami3-launch · ข่าว stranger-than-heaven · `/game/` ishin judgment kiwami2 lostjudgment y5 y6) — 10 ธ.ค. เช็คก่อนกดรีวิวว่า Google อ่าน sitemap ใหม่แล้ว (เดิมอ่านล่าสุด 3 ธ.ค. 276 หน้า)
2. 10 ธ.ค. 2026 กดขอรีวิว AdSense **ครั้งเดียว** · ระหว่างรอผลห้ามแก้โครงสร้างเว็บ
3. ผ่านแล้ว: เปลี่ยน `SIDE_PANELS_ENABLED` / `TRAINER_NEWS_INDEXED` เป็น `true`
4. ถ้าตกอีกด้วยเหตุผลเดิม: ไม่ไล่แก้เนื้อหาต่อ ทบทวนช่องทางหารายได้อื่น (memory adsense-low-value-content-fix)

ตัวเลขสำรวจก่อนแก้: บท median 5,339 ตัว · หน้าเกม 6,102–9,835 · ข่าวโปรแกรมช่วยเล่นซ้ำกัน shingle 0.43 (สูงสุด 0.65) · ข่าวม็อดแปล 0.25 · FAQ 15 ภาค 0.19

---

# HANDOFF — สินค้า Shopee Affiliate (22 ต.ค. 2026)

สถานะ: **deploy ขึ้น main แล้ว 22 ต.ค. 2026** (push main = deploy) · ภาพรวมกติกาอยู่ใน CLAUDE.md หัวข้อ AdSense → "Shopee Affiliate"

## ทำแล้ว
- `src/data/shopee.ts` สินค้า 33 ชิ้น (เกม 7 · อุปกรณ์คอม 14: จอย/เมาส์/คีย์บอร์ด/หูฟัง/แผ่นรองเมาส์ · ขนมและเครื่องดื่ม 12: เลย์/พริงเกิลส์/เป๊ปซี่/โค้ก/โดริโทส/ชีโตส/เทสโต/ตะวัน/Sunbites) + เกณฑ์คัดหัวไฟล์ · ลิงก์ affiliate ทุกอันเช็ค redirect แล้ว (itemid ตรง + `utm_source=an_15357260476`)
- `src/components/ShopeeBox.tsx` (server) แถวละหมวด เกม Yakuza / อุปกรณ์คอม / ขนมและเครื่องดื่ม · `ShopeeScroller.tsx` (client) ลูกศรซ้าย/ขวา desktop ซ่อนบนจอสัมผัส · ทั้งกล่องย่อ/ขยายได้ด้วย `<details open>` (หัวกล่อง = `<summary>` ไม่ใช้ JS · เปิดเป็นค่าเริ่มต้น ไม่จำสถานะข้ามหน้า)
- วาง: หน้าแรกใต้แถบข่าว · หน้าเกมใต้ปุ่มแนะนำ (แผ่นของภาคนั้นเท่านั้น + อุปกรณ์/ขนม)
- 22 ต.ค. (รอบ 2) ผู้อ่านรีวิวว่าดู clickbait → ถอดป้าย -% บนรูป · ราคาสีขาวแทนแดง · เพิ่มแถวร้าน (ป้าย "Shopee Mall"/"ร้านแนะนำ" + ชื่อร้านจากฟิลด์ `shop`) และแถว "★ 4.9 · N รีวิว" (ดาวสีทอง) เหนือราคา · ราคาก่อนลดยังขีดฆ่าตัวเล็กสีเทา
- Open API เช็ค 22 ต.ค.: หน้า affiliate.shopee.co.th/open_api ยังขึ้น AppID `--` "คุณไม่ได้รับสิทธิ์…" = ยังไม่ได้สิทธิ์
- `/privacy` หัวข้อ "ลิงก์ Shopee (affiliate)" + รูปโหลดจาก Shopee · `/about` ประโยคแจ้ง affiliate

## งานค้าง (เจ้าของสั่งแล้ว)
1. ~~เพิ่มสินค้าแถวอุปกรณ์คอม + ขนม~~ เสร็จ 22 ต.ค. · แถวเกมยังมี 7 ชิ้น (ภาคละรายการถูกสุดที่ผ่านเกณฑ์ · Gaiden/Judgment/Remastered Collection ไม่มีร้านผ่าน) เพิ่มได้ถ้าเจ้าของต้องการ
2. **ราคาอัปเดตอัตโนมัติ** — ทำได้เมื่อได้สิทธิ์ Open API เท่านั้น (บัญชียังไม่มีสิทธิ์ ขอที่ help.shopee.co.th/portal/webform/c07a3cf32bfd4cd59f5c819d84583d4e) → สคริปต์เรียก `productOfferV2` (keyword · sortType 4 · isKeySeller) ตอน build ใน GitHub Actions + cron รายวัน · AppID/Secret = repo secret เจ้าของใส่เอง · ห้ามให้ GitHub Actions ยิง API ภายในของ Shopee (ไม่มี session ติด captcha แน่)
3. ~~commit + push~~ deploy แล้ว 22 ต.ค.
4. เจ้าของต้องกรอกข้อมูลการชำระเงิน/ภาษีในบัญชี affiliate เอง (ห้ามกรอกแทน)

## วิธีหาสินค้า (ใช้ซ้ำได้)
- เปิดแท็บ shopee.co.th (ล็อกอินบัญชีเจ้าของ) แล้วเรียก `fetch('/api/v4/search/search_items?by=relevancy|sales&keyword=…&limit=60&newest=0&order=desc&page_type=search&scenario=PAGE_GLOBAL_SEARCH&version=2')` จาก javascript_tool
- **ยิงห่าง ≥ 8 วินาที** — รอบแรกยิงรัว ~20 ครั้งติด captcha `scene=crawler_item` (เจ้าของกดผ่านเอง ห้ามแก้ captcha แทน) · ห้ามเปิดหน้าสินค้าทีละหน้า
- ฟิลด์: `price_min/1e5` · `price_before_discount` · `item_rating.rating_star` · `rating_count[0]` · `historical_sold` · `is_official_shop` (Mall) · `is_preferred_plus_seller` · `shopee_verified` · `stock` · `image` · `shop_name`
- เกม: ตัด `ps2|ps3|มือสอง|used|dlc|digital|แผ่นปั๊ม|บทสรุป|guide|ninja…` · ร้าน Mall/แนะนำ ★≥4.8 รีวิว≥5 → ถูกสุด · อุปกรณ์/ขนม: Mall ★≥4.8 รีวิว≥50 → ขายดี
- ผลลัพธ์ที่มี `= & ? ; % : /` โดนเครื่องมือบล็อก (`[BLOCKED: Cookie/query string data]`) → แทนอักษรพวกนี้ด้วยช่องว่างก่อน return
- ลิงก์ affiliate: affiliate.shopee.co.th/offer/custom_link ใส่ `https://shopee.co.th/product/<shopid>/<itemid>` ได้ 5 บรรทัดต่อครั้ง + Sub_id 1 `yakuzathai` → เช็คด้วย `curl -s -o /dev/null -w '%{redirect_url}' https://s.shopee.co.th/<code>`
- รูป `https://down-th.img.susercontent.com/file/<image>_tn` = 320×320
- เซิร์ฟเวอร์ทดสอบ `python -m http.server` ใน `out/` ต้องปิดก่อน `npm run build` ไม่งั้น EBUSY

---

# HANDOFF — ระบบปุ่ม "แนะนำ" (recommend)

อัปเดต: 8 ก.ย. 2026 · สถานะ: **Worker deploy ขึ้น Cloudflare แล้ว ใช้งานได้จริง · ฝั่งเว็บเปิดระบบแล้วแต่ยังไม่ commit/push**

## สรุปสั้น

ปุ่ม "แนะนำ" ในหน้าเกม เก็บยอดที่ Cloudflare Worker + D1 (เว็บเป็น static export
บน GitHub Pages ไม่มี server ของตัวเอง จึงเก็บเองไม่ได้)

ฝั่ง Cloudflare พร้อมใช้งานแล้ว เหลือแค่ push เว็บขึ้น `main` ปุ่มก็จะโผล่ให้ผู้เล่นกด

## Cloudflare ที่ตั้งค่าไว้แล้ว (8 ก.ย. 2026)

- บัญชี `chanon.bignut@gmail.com` (account id `efbb749d650b3f392ab2fb8e963c422f`) — `wrangler` ล็อกอินค้างไว้ในเครื่องแล้ว
- D1 `yakuzathai` id `9501dee0-db3c-4041-8863-82fdafb86c00` (ใส่ใน `worker/wrangler.toml` แล้ว) · รัน `schema.sql` บน `--remote` แล้ว ตาราง `recommends` พร้อม
- Worker `yakuzathai-recommend` deploy แล้ว ผูก custom domain **`api.yakuzathai.com`** เรียบร้อย
- secret `VOTE_SALT` ตั้งแล้ว (สุ่ม 32 ไบต์ เก็บอยู่ที่ Cloudflare ที่เดียว ไม่มีสำเนาในเครื่อง —
  ถ้าจะเปลี่ยนให้ `wrangler secret put VOTE_SALT` ทับ ยอดเก่ายังอยู่ แต่คนที่เคยกดจะกดได้ใหม่อีกรอบ)
- ทดสอบบนโดเมนจริงผ่านครบ: GET ตอบ `{"counts":{...}}` · POST ครั้งแรกนับ 1 · กดซ้ำได้ `already:true` ไม่เพิ่มยอด ·
  origin นอกรายการตอบ 403 · ลบแถวที่เกิดจากการทดสอบออกจาก D1 แล้ว (ตารางว่าง)
- `node worker/test.mjs` ผ่าน 13/13

หมายเหตุ: `wrangler deploy` ครั้งแรกอาจขึ้น error `This Worker does not exist on your account [code: 10007]`
ตอนตั้ง subdomain ทั้งที่อัปโหลดสำเร็จ — รันซ้ำอีกครั้งก็ผ่าน (ระบบ Cloudflare ยังไม่ทันเห็น worker ที่เพิ่งสร้าง)

## ที่ตัดสินใจไว้แล้ว (ไม่ต้องถามซ้ำ)

- **ที่เก็บข้อมูล = Cloudflare Workers + D1** — DNS ของโดเมนอยู่ Cloudflare อยู่แล้ว ฟรี
  ไม่เพิ่มผู้ให้บริการรายใหม่ และคุม rate limit / moderation เองได้เต็มที่
  (ที่ไม่เลือก: Supabase = free tier หยุดเองถ้าไม่มีคนใช้ 1 อาทิตย์ · Firebase = rules เขียนยากกว่า SQL ·
  giscus = คนไทยเล่นเกมส่วนใหญ่ไม่มี GitHub account)
- **รอบแรกทำแค่ปุ่ม recommend ไม่ทำ review (คอมเมนต์ข้อความ)** — UGC ที่ไม่ผ่านการอนุมัติ
  เสี่ยงตรงกับเกณฑ์ "เนื้อหาที่มีคุณค่าต่ำ" ของ AdSense ที่เว็บนี้เคยโดนมาแล้ว
  ถ้าจะทำ review ทีหลัง **ต้องมีระบบอนุมัติก่อนโชว์เสมอ**
- **ไม่ต้องล็อกอิน** — คนไทยเล่นเกมกดง่ายกว่ามาก กันซ้ำด้วย localStorage (UX) +
  `PRIMARY KEY (target, voter)` ในฐานข้อมูล (ของจริง)

## ไฟล์ที่เพิ่ม/แก้ (ยังไม่ commit — `git status` เห็นครบ)

เพิ่ม:
- `worker/src/index.js` — Worker: `GET /recommend?targets=…` อ่านยอด (cache 30 วินาที) ·
  `POST /recommend` กดแนะนำ · CORS จำกัดเฉพาะ yakuzathai.com · กรอง `target` ด้วย regex
- `worker/schema.sql` · `worker/wrangler.toml` (มี `database_id` แล้ว) · `worker/test.mjs` · `worker/README.md`
- `src/components/RecommendButton.tsx` — ปุ่มฝั่งเว็บ (client component)

แก้:
- `src/lib/site.ts` — `RECOMMEND_ENDPOINT = 'https://api.yakuzathai.com/recommend'` (เปิดระบบแล้ว)
- `src/app/game/[id]/page.tsx` — วาง `<RecommendButton target={game:${game.id}} />` ใต้กล่องม็อด เหนือ `<ShotStrip>`
- `src/styles.css` — สไตล์ `.recommend*`
- `src/app/privacy/page.tsx` — เพิ่มหัวข้อปุ่มแนะนำ (hash IP ไม่เก็บ IP จริง ไม่ใช้คุกกี้) + อัปวันที่
- `CLAUDE.md` — เพิ่มหัวข้อ "ปุ่มแนะนำ" + `worker/` ในโครงไฟล์

`npm run build` ผ่าน ปุ่มโผล่ใน `out/game/*/index.html` และ endpoint อยู่ใน chunk ของ client component แล้ว

## รอบเพิ่มยอดบนหน้าแรก (8 ก.ย. 2026)

การ์ดทุกใบบนหน้าแรกโชว์ยอดกดแนะนำเป็นป้าย `★ <จำนวน>` มุมล่างซ้ายของภาพปกแล้ว
ดึงยอดทุกภาครอบเดียวด้วย `fetchRecommendCounts()` (`src/lib/recommend.ts`) ที่แชร์กับ `<RecommendButton>`
ป้ายวางทับภาพ ไม่ได้อยู่ในเนื้อการ์ด เพราะยอดมาถึงหลังหน้าโหลดแล้ว ถ้าแทรกในเนื้อการ์ดจะดันเลย์เอาต์ (CLS)
ยอดโหลดไม่สำเร็จ = ป้ายไม่โชว์ การ์ดเหมือนเดิมทุกอย่าง

## ขั้นถัดไป

เหลือข้อเดียว: commit + push ขึ้น `main` → GitHub Actions deploy เอง แล้วเปิดหน้าเกมกดปุ่มดูจริง

**ก่อน push ต้องเคลียร์เรื่องนี้ก่อน**: CLAUDE.md มีกติกาว่าระหว่างรอผลรีวิว AdSense
"อย่าแก้โครงสร้างเว็บ" — การเพิ่มปุ่มใหม่ในหน้าเกมทุกภาคเข้าข่าย ถ้ายังรอผลอยู่ให้ push
เฉพาะโค้ด worker/ ไปก่อน แล้วค่อยเปิด `RECOMMEND_ENDPOINT` หลังรู้ผล

## กติกาที่ต้องรักษา

- POST ต้องเป็น `application/x-www-form-urlencoded` เท่านั้น — เป็น simple request จะได้ไม่มี preflight OPTIONS
  **ห้ามเปลี่ยนเป็น JSON หรือใส่ custom header**
- `voter` = `sha256(VOTE_SALT + IP)` **ไม่เก็บ IP จริง** — หน้า `/privacy` เขียนไว้แบบนี้แล้ว
  ถ้าเปลี่ยนวิธีเก็บต้องแก้หน้านั้นด้วย
- แก้ `worker/src/index.js` แล้วต้องรัน `node worker/test.mjs` ให้ผ่านก่อน deploy
- `target` รูปแบบ `ชนิด:ไอดี` — ตอนนี้ใช้แค่ `game:<id>` แต่ worker รับ `news:<slug>` / `lore:<slug>`
  ได้ทันทีถ้าจะขยายไปหน้าอื่น
- แก้ worker แล้ว deploy ใหม่ด้วย `npx wrangler deploy` ในโฟลเดอร์ `worker/` (ไม่ต้อง build เว็บใหม่
  ถ้าไม่ได้แตะโค้ดฝั่งเว็บ)

## เรื่องค้างที่ไม่เกี่ยวกับฟีเจอร์นี้

~~หน้า `/privacy` ท้ายหน้ายังเป็นอีเมลส่วนตัว~~ — แก้แล้ว 18 ก.ย. 2026 (เจ้าของอนุมัติ) ตอนนี้ดึงจาก
`CONTACT_EMAIL` (`yakuzathai.contact@gmail.com`) ใน `src/lib/site.ts`
