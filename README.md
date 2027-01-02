# CalBuddy

เว็บนับแคลอรี น้ำหนัก และการออกกำลังกาย หน้าเว็บอยู่บน GitHub Pages ข้อมูลและบัญชีอยู่บน Firebase แผน Spark (ไม่ต้องผูกบัตร)

## ตั้งค่า Firebase

1. ไปที่ https://console.firebase.google.com สร้างโปรเจกต์ใหม่ และคงแผน Spark ไว้
2. **Authentication** > Get started > เปิดเฉพาะ Google
3. **Authentication** > Settings > Authorized domains > เพิ่ม `<ชื่อผู้ใช้ GitHub>.github.io`
4. **Firestore Database** > Create database > Standard edition, production mode เลือกภูมิภาคใกล้ไทย เช่น asia-southeast3 กรุงเทพ (ย้ายภายหลังไม่ได้)
5. Firestore > **Rules** > วางเนื้อหาของ `firestore.rules` ทั้งไฟล์ > Publish **ห้ามข้ามข้อนี้** เพราะเป็นตัวกันไม่ให้คนอื่นอ่านข้อมูล
6. **Project settings** > Your apps > เพิ่ม Web app > คัดลอกค่า config
7. สร้างคีย์ reCAPTCHA Enterprise ใน Google Cloud Console โปรเจกต์เดียวกัน เลือกแบบ Web, score-based ใส่โดเมน `<ชื่อผู้ใช้>.github.io`
8. Firebase > **Security > App Check** > ลงทะเบียน Web app ด้วยคีย์ข้อ 7 แล้วกด Enforce ให้ Firestore เมื่อทดสอบผ่าน
9. **AI Services > AI Logic** > Get started > เลือก **Gemini Developer API**
10. ใส่ค่าใน `config.js` ให้ครบ รวมถึง `contactEmail`

## เปิดเว็บ

1. สร้าง repository แบบ Public แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้
2. Settings > Pages > Deploy from a branch > `main` และ `/ (root)` > Save
3. เปิด `https://<ชื่อผู้ใช้>.github.io/<ชื่อ repo>/`

## ตรวจก่อนแชร์ลิงก์

- เข้าด้วยบัญชี Google 2 บัญชี บันทึกข้อมูลในบัญชีแรก แล้วดูว่าบัญชีที่สองไม่เห็น
- Firestore > Rules > Rules Playground ลอง get `/users/<uid ของบัญชีแรก>/main/settings` ด้วย uid ของบัญชีที่สอง ต้องถูกปฏิเสธ
- ลองคำนวณจากรูปจริง ดาวน์โหลดข้อมูล และลบบัญชีทดสอบ

## ข้อควรรู้

- ทุกอย่างในโฟลเดอร์นี้เป็นสาธารณะ ห้ามใส่ Gemini API key, service account หรือรหัสผ่าน
- `aiPerDay` เป็นการจำกัดในหน้าเว็บ คนที่มีความรู้เลี่ยงได้ ถ้าไม่ผูกบัตร โควตาที่เต็มจะทำให้ AI หยุดชั่วคราวแทนการเก็บเงิน
- GitHub Pages ไม่อนุญาตให้ใช้เป็นบริการเชิงพาณิชย์ ถ้าจะหารายได้ให้ย้ายโฮสต์
- เงื่อนไขระดับฟรีของ Gemini ห้ามให้บริการผู้ใช้ใน EEA สหราชอาณาจักร และสวิตเซอร์แลนด์ เว็บปิด AI ตามเขตเวลาของเครื่อง ซึ่งเป็นการตรวจแบบคร่าว ๆ

## แหล่งข้อมูลอาหาร

`foods.json` รวมข้อมูลที่แปลงแล้วจาก USDA Standard Reference, Canadian Nutrient File (Health Canada), ANSES CIQUAL (Open Licence), Max Rubner-Institut BLS 4.0 (CC BY 4.0, DOI 10.25826/Data20251217-134202-0) และ 文部科学省「日本食品標準成分表（八訂）増補2023年」 ผ่าน github.com/w918968-sudo/jp-food-and-prefecture-data (CC BY 4.0) รายละเอียดการแปลงอยู่ในเมนู "ดูแหล่งข้อมูลโภชนาการ"

## menu.json

เมนูในช่องค้นหา 578 รายการ: `[ชื่อ, ชื่ออื่น, หน่วยบริโภค, [[ส่วนประกอบ, รหัสใน foods.json, กรัม], …]]` ปริมาณเป็นค่าประมาณที่จัดทำเอง สารอาหารคำนวณจาก `foods.json` เมื่อแก้ไฟล์นี้ให้เพิ่มเลข `?v=` ใน `index.html`

## photos.json

รูปตัวอย่างจาก Wikimedia Commons: `[[ชื่อเมนู,…], ที่อยู่ไฟล์, สัญญาอนุญาต?, ผู้ถ่าย?]` (ถ้าไม่มีสองช่องท้าย เว็บจะอ่านจาก Commons ตอนเปิดรูปใหญ่) โหลดจากเซิร์ฟเวอร์ของ Wikimedia โดยตรง เมนูที่ไม่มีในแอปใช้ Gemini ร่วมกับวิกิพีเดีย (CC BY-SA 4.0) และ Open Food Facts (ODbL)

## avatar.js

หมาปอม 3 มิติ 6 ร่าง สร้างจาก `src/avatar.src.js` รวมกับ three.js 0.170.0 (MIT): `npx esbuild src/avatar.src.js --bundle --minify --format=esm --outfile=avatar.js` ร่างมาจาก BMI (ร่างหุ่นดีใช้เวลาออกกำลังกาย 14 วันด้วย) ภาพใน `mochi/` เรนเดอร์จากโมเดลเดียวกัน (`pose`) ใช้ในหน้าเริ่มต้นและเป็นภาพสำรอง ระดับและของแต่งตัวอยู่ใน `users/<uid>/main/game`

หน้าออกกำลังกายใช้โมเดลเดียวกันกับ `set({act, full})`: `act` คือรหัสกิจกรรมใน `WT` หรือ `ready`, `doze`, `sleep`


แท็บแรกคือ Dashboard โมจิใช้ `act` เพิ่มอีกสี่ท่า `cheer`, `hungry`, `full`, `eat` ตามผลของ `daJ()` ใน index.html


ฉากหลังอยู่ใน `ROOMS` ของ `src/avatar.src.js` และรายชื่อใน `SCENES` ของ index.html เพิ่มฉากใหม่โดยเพิ่มทั้งสองที่ ฉากที่เลือกเก็บใน `main/game.bg`


เหรียญและร้านค้า: กติกาอยู่ใน `PAY`, `earn()`, `visit()` ราคาอยู่ใน `SCENES` ข้อมูลอยู่ใน `main/game` (`coin`, `cg`, `own`, `bg`) ภาพตัวอย่างอยู่ใน `scene/` เอกสาร game มีได้ไม่เกิน 20 ช่องตามกฎฐานข้อมูล ตอนนี้ใช้ 16

## Admin tab
`admin.js` loads only for the owner (`contactEmail` in `config.js`, enforced by `isAdmin()` in `firestore.rules`). Added or corrected menus live in `menus/all` (`m.<key>`; a key equal to a `menu.json` menu replaces it), photos in `menus/ph-<id>`. Bump `admin.js?v=` in `index.html` when it changes. Photos sent by users are never published.

## Mochi's outfits
Ten outfits are defined in `FITS` in `src/avatar.src.js` (shape) and `FITS` in `index.html` (name, price). They are cut from the body surface, so they fit all six shapes and every pose. Thumbnails are in `fit/`. Owned and worn outfits are stored in `users/<uid>/main/closet`.

## Coat colours and other animals
`users/<uid>/main/closet` holds `kind` (`pom`) and `coat`. Colours are `COATS` in `src/avatar.src.js` (fur) and in `index.html` (name, swatch). Still pictures per colour are in `mochi/<coat>/` and `fit/<coat>/`; white is the folder root.
