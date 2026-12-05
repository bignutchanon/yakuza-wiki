// สูตรติดตั้งของตัวติดตั้งอัตโนมัติ (YakuzaThaiInstaller.exe) — เว็บ build เป็น /installer/manifest.json
// ตัว exe ไม่รู้จักเกมไหนเลย ทุกอย่างมาจากไฟล์นี้ + mod.url/version ใน games.ts → ออกม็อดเวอร์ชันใหม่ไม่ต้องทำ exe ใหม่
//
// มีเฉพาะภาคที่ติดตั้งได้ด้วยการก๊อปไฟล์ทับ ภาคที่ต้องอัด par ด้วย ParTool หรือลง Shin Ryu Mod Manager
// (kiwami2 · y6 · judgment · lostjudgment) ยังไม่มีสูตร
//
// แก้ไฟล์นี้หรือออกม็อดที่เปลี่ยนโครงซิป → รัน `python -X utf8 scripts/check-installer-recipes.py`
// (อ่านสารบัญไฟล์ในซิปจริงบน GitHub แล้วเช็คว่าทุกกฎ copy เจอไฟล์ และไฟล์ใน added อยู่ในซิป)

// ลิงก์ไฟล์ตรงของตัวติดตั้งรุ่นล่าสุด (asset ชื่อคงที่ใน repo ที่มีแค่ README) — ว่าง = ซ่อนปุ่มบนเว็บ (manifest ยัง build ตามปกติ)
export const INSTALLER_DOWNLOAD_URL = 'https://github.com/bignutchanon/yakuza-thai-installer/releases/latest/download/YakuzaThaiInstaller.zip'
// เวอร์ชันล่าสุดของตัวติดตั้ง — exe ที่เก่ากว่านี้ขึ้นแถบ "มีตัวติดตั้งเวอร์ชันใหม่" (ยังใช้ต่อได้) · ออก exe ใหม่ต้องแก้ค่านี้ด้วย
export const INSTALLER_LATEST_VERSION = '1.0.0'
// exe ที่เก่ากว่านี้ใช้ไม่ได้เลย ต้องโหลดตัวใหม่ — ขยับเฉพาะตอน manifest เปลี่ยนแบบที่ exe รุ่นเก่าอ่านผิด
export const INSTALLER_MIN_VERSION = '1.0.0'

export type Store = 'steam' | 'epic' | 'xbox'

export interface InstallRecipe {
  // ไฟล์/โฟลเดอร์ในซิป → ปลายทางในโฟลเดอร์เกม (path คั่นด้วย / · '' = รากโฟลเดอร์เกม)
  // exe จับ from ที่รากซิปก่อน ถ้าไม่เจอและทุกไฟล์อยู่ในโฟลเดอร์ห่อชั้นเดียว (ชื่อเปลี่ยนตามเวอร์ชัน เช่น K3Thai_v1.3.5/) จะจับใต้โฟลเดอร์นั้น
  // กฎไหนจับไม่ได้สักไฟล์ = exe หยุดก่อนแตะไฟล์เกม
  copy: { from: string; to: string }[]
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
  y5: {
    copy: [{ from: 'main', to: 'main' }],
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
