// สูตรติดตั้งของตัวติดตั้งอัตโนมัติ (YakuzaThaiInstaller.exe) — เว็บ build เป็น /installer/manifest.json
// ตัว exe ไม่รู้จักเกมไหนเลย ทุกอย่างมาจากไฟล์นี้ + mod.url/version ใน games.ts → ออกม็อดเวอร์ชันใหม่ไม่ต้องทำ exe ใหม่
//
// ภาคที่ต้องอัด par ด้วย ParTool (kiwami2 · y6) ใช้ `par` · ภาคที่ลงผ่าน Shin Ryu Mod Manager (judgment · lostjudgment) ใช้ `srmm`
// สองช่องนี้มีตั้งแต่ exe 1.1.0 — exe 1.0.x ไม่รู้จัก จะก๊อปแค่ส่วน copy แล้วบอกว่าติดตั้งเสร็จ
// → สูตรที่มี par/srmm ต้องไปพร้อม INSTALLER_MIN_VERSION >= 1.1.0 เสมอ (route ของ manifest สั่ง build พังถ้าไม่ตรง)
//
// แก้ไฟล์นี้หรือออกม็อดที่เปลี่ยนโครงซิป → รัน `python -X utf8 scripts/check-installer-recipes.py`
// (อ่านสารบัญไฟล์ในซิปจริงบน GitHub แล้วเช็คว่าทุกกฎ copy เจอไฟล์ และไฟล์ใน added อยู่ในซิป)

// ลิงก์ไฟล์ตรงของตัวติดตั้งรุ่นล่าสุด (asset ชื่อคงที่ใน repo ที่มีแค่ README) — ว่าง = ซ่อนปุ่มบนเว็บ (manifest ยัง build ตามปกติ)
export const INSTALLER_DOWNLOAD_URL = 'https://github.com/bignutchanon/yakuza-thai-installer/releases/latest/download/YakuzaThaiInstaller.zip'
// เวอร์ชันล่าสุดของตัวติดตั้ง — exe ที่เก่ากว่านี้ขึ้นแถบ "มีตัวติดตั้งเวอร์ชันใหม่" (ยังใช้ต่อได้) · ออก exe ใหม่ต้องแก้ค่านี้ด้วย
export const INSTALLER_LATEST_VERSION = '1.1.1'
// exe ที่เก่ากว่านี้ใช้ไม่ได้เลย ต้องโหลดตัวใหม่ — ขยับเฉพาะตอน manifest เปลี่ยนแบบที่ exe รุ่นเก่าอ่านผิด
// (1.1.0: สูตร par/srmm ที่ exe 1.0.x ไม่รู้จัก)
export const INSTALLER_MIN_VERSION = '1.1.0'

export type Store = 'steam' | 'epic' | 'xbox'

export interface InstallRecipe {
  // ไฟล์/โฟลเดอร์ในซิป → ปลายทางในโฟลเดอร์เกม (path คั่นด้วย / · '' = รากโฟลเดอร์เกม)
  // exe จับ from ที่รากซิปก่อน ถ้าไม่เจอและทุกไฟล์อยู่ในโฟลเดอร์ห่อชั้นเดียว (ชื่อเปลี่ยนตามเวอร์ชัน เช่น K3Thai_v1.3.5/) จะจับใต้โฟลเดอร์นั้น
  // กฎไหนจับไม่ได้สักไฟล์ = exe หยุดก่อนแตะไฟล์เกม
  // ifMissing = ปลายทางมีไฟล์ของผู้เล่นอยู่แล้ว (ไม่ใช่ที่โปรแกรมนี้วาง) ก็ข้ามไฟล์นั้น — ใช้กับตัวโหลดม็อด (SRMM) ที่ผู้เล่นอาจมีรุ่นของตัวเอง
  copy: { from: string; to: string; ifMissing?: boolean }[]
  // อัดไฟล์จากโฟลเดอร์ add (ในซิป) ลง par ของผู้เล่นด้วย ParTool.exe ที่มากับซิป: ParTool add <base> <add> <to>
  // base = to → exe ใช้ไฟล์สำรองต้นฉบับเป็นฐานเมื่อไฟล์ในเกมเป็นของรอบก่อน · add ลงท้าย /* = หนึ่งขั้นต่อโฟลเดอร์ย่อย
  // (base/to ต้องมี * ตัวเดียว แทนด้วยชื่อโฟลเดอร์) · optional = ข้ามเมื่อไม่มี base ในเกม
  par?: { tool: string; add: string; base: string; to: string; optional?: boolean }[]
  // โฟลเดอร์ในเกมที่มี ShinRyuModManager.exe (หลังก๊อป) — exe รัน `ShinRyuModManager.exe -s` สร้าง YakuzaParless.mlo ใหม่
  srmm?: string
  // ก๊อปไฟล์เกมของผู้เล่นเองเป็นชื่อที่เกมเรียกหาแต่ Steam ไม่ได้แจกมา (path ในโฟลเดอร์เกมทั้งคู่) — ทำเฉพาะเมื่อปลายทางยังไม่มี
  // หรือเป็นสำเนาที่ exe วางเองรอบก่อน · ไม่มีต้นทาง = ข้ามข้อนั้น · ถอนการติดตั้ง = ลบสำเนา (มีตั้งแต่ exe 1.1.0)
  clone?: { from: string; to: string }[]
  // ไฟล์ที่ม็อดเพิ่มเอง ไม่มีในเกมต้นฉบับ (ปลายทางในโฟลเดอร์เกม) — ไม่สำรอง เพราะของที่อยู่ตรงนั้นก่อนติดตั้งคือม็อดรุ่นเก่า ถอนการติดตั้ง = ลบทิ้ง
  added?: string[]
  // ไฟล์ม็อดรุ่นเก่าที่ต้องลบก่อนติดตั้ง (ใส่ * ได้เฉพาะในชื่อไฟล์ส่วนท้าย)
  remove?: string[]
  // path ในโฟลเดอร์เกมที่ต้องมีครบ ใช้ยืนยันว่าโฟลเดอร์นี้คือเกมนี้ — Epic/Game Pass จับเกมด้วยค่านี้อย่างเดียว (Steam ใช้ steamAppId)
  // ใช้โฟลเดอร์/ไฟล์ db ตามชื่อรหัสของแต่ละภาค ห้ามซ้ำกับภาคอื่น (build พังถ้าซ้ำ)
  detect: string[]
  // ร้านที่มีคนลงจริงแล้วเล่นได้ — ร้านอื่น exe ยังติดตั้งให้ แต่ขึ้นคำเตือนก่อน
  tested: Store[]
  // สิ่งที่ผู้เล่นต้องทำเองหลังติดตั้ง (มาจาก faq.md ของภาคนั้น)
  after?: string
}

const SET_ENGLISH = 'เข้าเกมแล้วตั้งภาษาข้อความเป็น English'

export const INSTALL_RECIPES: Record<string, InstallRecipe> = {
  y0: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    added: ['runtime/media/dinput8.dll', 'runtime/media/y0dc_thai.ini'],
    detect: ['runtime/media/data/db.gld'],
    tested: ['steam'],
  },
  kiwami: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    added: ['runtime/media/dinput8.dll', 'runtime/media/kr_thai_narrow.asi', 'runtime/media/kr_thai_narrow.ini'],
    detect: ['runtime/media/data/db.nex'],
    tested: ['steam'],
  },
  y3: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    detect: ['runtime/media/data/db.bis.en.par'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  y3r: {
    copy: [{ from: 'Yakuza 3', to: '' }],
    added: ['dinput8.dll'],
    detect: ['data/db.ogre3'],
    tested: ['steam'],
  },
  y4: {
    copy: [{ from: 'Yakuza 4', to: '' }],
    added: ['dinput8.dll'],
    detect: ['data/db.soul'],
    tested: ['steam'],
  },
  // ตาม install.ps1 ในแพ็ก (v2.2+): เกมเรียกท่าฮีท h2630_gswing_car_fl.par ที่ไม่มีอยู่จริงแล้วค้าง → เติมจากท่า H2620 ของผู้เล่นเอง
  y5: {
    copy: [{ from: 'main', to: 'main' }],
    clone: [{ from: 'main/data/hact/H2620_Gswing_pole.par', to: 'main/data/hact/h2630_gswing_car_fl.par' }],
    added: ['main/dinput8.dll'],
    detect: ['main/data/db.devil'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  y7: {
    copy: [{ from: 'data', to: 'runtime/media/data' }],
    detect: ['runtime/media/data/db.yazawa.en.par'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  y8: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    detect: ['runtime/media/data/db.elvis.en.par'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  pirate: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    detect: ['runtime/media/data/db.spr.en.par'],
    tested: ['steam'],
  },
  gaiden: {
    copy: [{ from: 'runtime', to: 'runtime' }],
    detect: ['runtime/media/data/db.aston.en.par'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  // ตาม install.ps1 ในแพ็ก: ฟอนต์ทับไฟล์เกม · ข้อความเป็นม็อดใน mods\ ให้ Parless โหลด · ตัวโหลดใส่เฉพาะที่ยังไม่มี · รัน SRMM -s
  judgment: {
    copy: [
      { from: 'files/font', to: 'runtime/media/data/font.judge/en' },
      { from: 'files/JudgmentThai', to: 'runtime/media/mods/JudgmentThai' },
      { from: 'files/loader', to: 'runtime/media', ifMissing: true },
    ],
    added: ['runtime/media/mods/JudgmentThai/mod-meta.yaml'],
    srmm: 'runtime/media',
    detect: ['runtime/media/Judgment.exe', 'runtime/media/data/font.judge/en'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  lostjudgment: {
    copy: [
      { from: 'files/font/font.coyote.par', to: 'runtime/media/data/font.coyote.par' },
      { from: 'files/LostJudgmentThai', to: 'runtime/media/mods/LostJudgmentThai' },
      { from: 'files/loader', to: 'runtime/media', ifMissing: true },
    ],
    added: ['runtime/media/mods/LostJudgmentThai/mod-meta.yaml'],
    srmm: 'runtime/media',
    detect: ['runtime/media/LostJudgment.exe', 'runtime/media/data/font.coyote.par'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  // ตาม install.bat ในแพ็ก: db/font/ป้ายคัตซีน/hact ทับตรง · ui.par กับ talk.par อัดภาพ/ซับไทยลงไฟล์ของผู้เล่นด้วย ParTool
  kiwami2: {
    copy: [
      { from: 'K2RThai/db.par', to: 'runtime/media/data/db.par' },
      { from: 'K2RThai/font.par', to: 'runtime/media/data/font.par' },
      { from: 'K2RThai/auth', to: 'runtime/media/data/auth' },
      { from: 'K2RThai/hact_lexus2', to: 'runtime/media/data/hact_lexus2' },
    ],
    par: [
      { tool: 'K2RThai/ParTool.exe', add: 'K2RThai/ui', base: 'runtime/media/data/ui.par', to: 'runtime/media/data/ui.par' },
      { tool: 'K2RThai/ParTool.exe', add: 'K2RThai/talk', base: 'runtime/media/data/talk.par', to: 'runtime/media/data/talk.par' },
    ],
    detect: ['runtime/media/data/puid.lexus2', 'runtime/media/data/hact_lexus2'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
  // ตาม _install.ps1 ในแพ็ก: ฟอนต์/ข้อความ db\ja/dinput8.dll ทับตรง · ui.par/talk.par อัดรูป/ข้อความลงไฟล์ของผู้เล่น
  // · ป้ายคัตซีน (_auth_th มีตั้งแต่ v1.5) ประกอบจาก auth\e\<ฉาก>.par ของเกม → auth\<ฉาก>.par ฉากที่เกมไม่มีให้ข้าม
  y6: {
    copy: [
      { from: 'data/font.par', to: 'data/font.par' },
      { from: 'data/db/ja', to: 'data/db/ja' },
      { from: 'dinput8.dll', to: 'dinput8.dll' },
    ],
    added: ['dinput8.dll'],
    par: [
      { tool: '_ui_en/ParTool.exe', add: '_ui_en/overlay', base: 'data/ui.par', to: 'data/ui.par' },
      { tool: '_ui_en/ParTool.exe', add: '_talk_th/overlay', base: 'data/talk.par', to: 'data/talk.par' },
      { tool: '_ui_en/ParTool.exe', add: '_auth_th/*', base: 'data/auth/e/*.par', to: 'data/auth/*.par', optional: true },
    ],
    // ตั้งแต่ v1.5 dinput8.dll สั่งเกมโหลดชุดข้อความไทยเอง ภาษาใน Steam เป็น English หรือ 日本語 ก็ได้ จึงไม่มี after
    detect: ['Yakuza6.exe', 'data/db/ja'],
    tested: ['steam'],
  },
  ishin: {
    copy: [{ from: 'files/IshinThai_P.pak', to: 'LikeaDragonIshin/Content/Paks/~mods/IshinThai_P.pak' }],
    added: ['LikeaDragonIshin/Content/Paks/~mods/IshinThai_P.pak'],
    // ชื่อไฟล์ของรุ่นก่อน ๆ — ลบตามที่ install.ps1 ของแพ็กทำ ไม่งั้น .pak สองตัวทับกัน
    remove: ['LikeaDragonIshin/Content/Paks/~mods/IshinThai*_P.pak', 'LikeaDragonIshin/Content/Paks/~mods/LikeADragonIshinThai_P.pak'],
    detect: ['LikeaDragonIshin/Content/Paks'],
    tested: ['steam'],
    after: SET_ENGLISH,
  },
}
