// ข้อมูลหลักของแต่ละภาค — รูป hero/cover ดึงจาก Steam CDN (ลิงก์เสถียร ไม่ต้องเก็บรูปใน repo)
// เครดิตภาพ: © SEGA — แสดงใต้รูปทุกจุดผ่านคอมโพเนนต์ <Credit>

export type ModStatus = 'released' | 'wip' | 'none'

export interface ModInfo {
  status: ModStatus
  url?: string
  note?: string
  nexus?: string
  // เวอร์ชันล่าสุด + วันที่ปล่อย (ISO) — ใช้ทำป้าย "อัปเดตใหม่" บนแบนเนอร์ ต้องแก้คู่กับ note ทุกครั้งที่ออกแพตช์
  version?: string
  updated?: string
  // สิ่งที่เปลี่ยนในเวอร์ชันล่าสุด ข้อละบรรทัดสั้นๆ — ตัวติดตั้งอัตโนมัติโชว์ใต้หัว "มีอะไรใหม่ใน <version>" (แก้คู่กับ version ทุกครั้งที่ออกแพตช์
  // ไม่ใส่ = ไม่โชว์หัวข้อนี้) · ช่องแสดงผลกว้างราว 40 ตัวอักษรต่อบรรทัด ข้อที่ล้นที่ว่างจะถูกตัดเป็น "ดูทั้งหมดที่หน้าเว็บ"
  changes?: string[]
  // รุ่นทดสอบ (beta) ที่แจกคู่กับตัวจริง — ปุ่มรองในหน้าเกม ใช้ตอนอยากให้ผู้เล่นช่วยเทสต์ก่อนออกตัวจริง
  beta?: { url: string; note?: string; version?: string; updated?: string }
  // แพ็กก็อปไฟล์เอง (ไม่มีไฟล์ .bat/.ps1) ของม็อดตัวเดียวกัน — ปุ่มรองในหน้าเกม
  // ไว้ให้คนที่โปรแกรมสแกนไวรัสลบตัวติดตั้งทิ้ง เนื้อไฟล์เกมเหมือนแพ็กปกติทุกอย่าง
  manual?: { url: string; note?: string }
  // เสียงพากย์ไทย (แพ็กแยกจากม็อดแปลข้อความ ติดตั้งคู่หรือแยกก็ได้) — ปุ่มรองในหน้าเกม
  dub?: { url: string; note?: string; version?: string; updated?: string }
  // โปรแกรมช่วยเล่น (trainer) ของภาคนั้น แยกจากม็อดแปล — ปุ่มรองในหน้าเกม (เจ้าของสั่งใช้คำว่า "โปรแกรมช่วยเล่น" ไม่ใช่ "โปรแกรมโกง")
  trainer?: { url: string; note?: string; version?: string; updated?: string }
}

export interface Game {
  id: string
  title: string
  subtitle: string
  year: number
  releaseYear: number
  steamAppId?: number
  image?: string
  trailer?: string
  maps?: string[]
  protagonists: string[]
  setting: string
  blurb: string
  mod: ModInfo
  // ชื่อบนหน้าร้าน Steam เมื่อต่างจาก title (เช่น "Yakuza 4 Remastered") — ใช้ใน meta description + alternateName ของ JSON-LD
  // คนค้นด้วยชื่อฉบับที่ตัวเองซื้อ ต้องเจอหน้านี้ · คัดลอกจากหน้าร้าน Steam ตรง ๆ ห้ามเดา
  storeName?: string
  // ชื่อสั้นสำหรับ <title> ของหน้าเกม เมื่อชื่อเต็มยาวจนคำค้นหลัก ("แปลไทย") หลุดท้ายผลค้นหา
  shortTitle?: string
  // รูปการ์ดแชร์ (og:image) — ใส่เฉพาะเกมที่ Steam เก็บ capsule_616x353 แบบ URL hashed (ไม่ใส่ = ประกอบจาก steamAppId)
  ogImage?: string
  // เขียน <title> / meta description ของหน้าเกมเองแทนค่าที่ประกอบอัตโนมัติ (ไว้ให้ทีม SEO ปรับรายภาค)
  seo?: { title?: string; description?: string }
}

export const steamHeader = (appId?: number): string =>
  `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`

// ขนาดจริงของภาพจาก Steam — header.jpg เป็น 460×215 และสกรีนช็อตหน้าร้านเป็น 1920×1080 เสมอ
// ใช้เป็นแอตทริบิวต์ width/height ของ <img> เพื่อจองพื้นที่ก่อนรูปโหลดเสร็จ (กัน layout shift / CLS)
export const STEAM_HEADER_SIZE = { width: 460, height: 215 } as const
export const STEAM_SHOT_SIZE = { width: 1920, height: 1080 } as const

// เกมที่ระบุ image เอง (เกมใหม่ ๆ Steam ใช้ URL แบบ hashed) ให้ใช้ก่อน fallback เป็น steamHeader
export const gameImage = (g: Game): string => g.image || steamHeader(g.steamAppId)

// รูปการ์ดแชร์ของหน้าเกม = capsule 616×353 ของ Steam — กว้างเกิน 600×315 ที่ Facebook ใช้ตัดสินให้เป็นการ์ดรูปใหญ่
// (header.jpg 460×215 เล็กกว่าเกณฑ์ ลิงก์ที่แชร์จึงได้รูปย่อเล็ก ๆ ข้างข้อความ)
export const STEAM_CAPSULE_SIZE = { width: 616, height: 353 } as const
export const gameShareImage = (g: Game): string =>
  g.ogImage || `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.steamAppId}/capsule_616x353.jpg`

// ป้าย "อัปเดตใหม่" บนแบนเนอร์ — โชว์เมื่อแพตช์ล่าสุดออกไม่เกิน UPDATE_FRESH_DAYS วัน
// หมายเหตุ: เว็บเป็น static export → วันที่ถูกคำนวณตอน build ป้ายจึงหายก็ต่อเมื่อมี build/deploy ครั้งถัดไป
export const UPDATE_FRESH_DAYS = 30

export const modUpdateBadge = (mod: ModInfo, now: Date = new Date()): string | null => {
  if (mod.status !== 'released') return null
  const fresh = (iso?: string): boolean => {
    if (!iso) return false
    const [y, m, d] = iso.split('-').map(Number)
    const days = (now.getTime() - new Date(y, m - 1, d).getTime()) / 86_400_000
    // เผื่อ -1 วัน เพราะ GitHub Actions build ด้วยเวลา UTC ซึ่งช้ากว่าไทย 7 ชม. (แพตช์ที่ปล่อย "วันนี้" ตามเวลาไทยจะยังไม่ถึงกำหนดในสายตา runner)
    return days >= -1 && days <= UPDATE_FRESH_DAYS
  }
  if (fresh(mod.updated)) return `อัปเดต ${mod.version ?? 'ใหม่'}`
  if (mod.beta && fresh(mod.beta.updated)) return `${mod.beta.version ?? 'beta'} ให้ลอง`
  if (mod.dub && fresh(mod.dub.updated)) return 'พากย์ไทยให้ลอง'
  if (mod.trainer && fresh(mod.trainer.updated)) return 'มีโปรแกรมช่วยเล่น'
  return null
}

export const steamStore = (appId?: number): string =>
  `https://store.steampowered.com/app/${appId}/`

// แผนที่เมือง — เก็บไฟล์เองใน public/maps/ (คัดไฟล์คมสุดที่หาได้จากทั้งเว็บแล้ว)
// ต้นทาง Yakuza Wiki (Fandom) © SEGA — เครดิตแสดงใต้รูปในหน้าเกม
// key ใช้อ้างจาก games[].maps (Onomichi/Honolulu ไม่มีไฟล์แผนที่เผยแพร่ที่ไหนเลย)
// width/height = ขนาดจริงของไฟล์ ต้องใส่ในแท็ก <img> เพื่อจองพื้นที่ล่วงหน้า (กัน layout shift / CLS)
export const CITY_MAPS: Record<string, { label: string; img: string; width: number; height: number }> = {
  kamurocho: { label: 'คามุโรโจ (โตเกียว)', img: '/maps/kamurocho.png', width: 3500, height: 1568 },
  sotenbori: { label: 'โซเท็นโบริ (โอซาก้า)', img: '/maps/sotenbori.png', width: 1920, height: 1080 },
  ijincho: { label: 'อิเซซากิ อิจินโจ (โยโกฮาม่า)', img: '/maps/ijincho.png', width: 1330, height: 874 },
  ryukyu: { label: 'ดาวน์ทาวน์ริวกิว (โอกินาว่า)', img: '/maps/ryukyu.png', width: 1683, height: 1487 },
}

// mod.status: 'released' | 'wip' | 'none'
export const GAMES: Game[] = [
  {
    id: 'ishin',
    title: 'Like a Dragon: Ishin!',
    subtitle: 'ซามูไรยุคบาคุมัตสึ — สปินออฟย้อนยุคที่ไกลจากคามุโรโจที่สุด',
    year: 1866,
    releaseYear: 2023,
    steamAppId: 1805480,
    trailer: 'kyIbxAUH9VU',
    protagonists: ['ริวมะ ซากาโมโตะ'],
    setting: 'โทสะ / เกียว (เกียวโต) — ยุคบาคุมัตสึ ค.ศ. 1860',
    blurb:
      'ญี่ปุ่นปลายยุคเอโดะกำลังจะแตกเป็นสองฝ่ายหลังเรือรบตะวันตกมาถึง ริวมะ ซากาโมโตะถูกใส่ร้ายว่าฆ่าพ่อบุญธรรมของตัวเอง จึงหนีไปเกียวโตแล้วแฝงตัวเข้ากลุ่มชินเซ็นงุมิในชื่อ "ไซโต ฮาจิเมะ" เพื่อล่าฆาตกรตัวจริง — สปินออฟที่ยกนักแสดงทั้งซีรีส์มาสวมบทบุคคลจริงในประวัติศาสตร์ (ฉบับรีเมค Kiwami วางขายทั่วโลกปี 2023 ต้นฉบับปี 2014 มีแต่ในญี่ปุ่น)',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/like-a-dragon-ishin-thai-mod/releases/download/v1.8/LikeADragonIshinThai-v1.8.zip',
      nexus: 'https://www.nexusmods.com/likeadragonishin/mods/87',
      note: 'v1.8 (20 ก.ย. 2026) — แก้กล้องค้างผิดที่ในฉากเข้านอนกับฮารุกะ (กล่องบทพูดว่าง) ติดตั้งทับได้เลย · ตั้งภาษาข้อความในเกมเป็น English',
      version: 'v1.8',
      updated: '2026-09-20',
    },
  },
  {
    id: 'y0',
    title: 'Yakuza 0',
    subtitle: 'จุดเริ่มต้นของตำนาน',
    storeName: "Yakuza 0 Director's Cut",
    year: 1988,
    releaseYear: 2015,
    steamAppId: 2988580,
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2988580/aaceda0f5c16fce191e63f7342d07323e86a1156/header.jpg',
    ogImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2988580/cd4801db60e667d95798120cc4e6e513695beeef/capsule_616x353.jpg',
    trailer: 'eeKcgXuewvg',
    maps: ['kamurocho', 'sotenbori'],
    protagonists: ['คาซึมะ คิริว', 'โกโร่ มาจิม่า'],
    setting: 'คามุโรโจ (โตเกียว) / โซเท็นโบริ (โอซาก้า) — ค.ศ. 1988',
    blurb:
      'ยุคฟองสบู่ญี่ปุ่นกำลังเดือด คิริวหนุ่มถูกใส่ร้ายคดีฆาตกรรมบนที่ดินผืนเดียวที่ทั้งคามุโรโจต้องการ ส่วนมาจิม่าถูกเนรเทศไปคุมคาบาเรต์ในโอซาก้า รอวันกลับเข้าตระกูล — สองเส้นเรื่องค่อย ๆ บรรจบกันเป็นจุดเริ่มต้นของทุกสิ่ง',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza0-dc-thai-mod/releases/download/v2.4.1/Yakuza0DC_Thai_v2.4.1.zip',
      note: "v2.4.1 (24 ต.ค. 2026) — แก้เกมเด้งตอนเล่นทัวร์นาเมนต์ \"ไล่ล่าไม่สิ้นสุด\" (Endless Rout) ในโคลีเซียม · v2.4: มินิเกมบริหารคาบาเร่ต์เป็นไทยเพิ่ม (แจ้งเตือนระหว่างเปิดร้าน คำขอของสาว ๆ ตัวเลือกบริการ ความชอบลูกค้า สรุปรายได้ เมนูเปลี่ยนโฉม) + แก้ป้ายไทยแหว่ง/ล้นกรอบในคาบาเร่ต์ + แก้ป้าย \"Ability Acquired\" ตอนซื้อสกิลที่ตัวอักษรแตก · v2.3.1: แก้เกมค้างตอนบทเรียนพูลขึ้น · v2.3: แก้ร้านแลก CP ที่ศาลเจ้าหมวด Business ว่างเปล่า + Telephone Club และ Pocket Circuit เป็นไทย (ตัวเลือก คำตอบของสาว ๆ คำพากย์ เมนู ชื่ออะไหล่/รถ) + คำทั่วไปในเมนู (ใช่/ไม่ใช่/ตกลง/ซื้อ) เป็นไทย · รองรับ Yakuza 0 Director's Cut · ติดตั้ง: ปิดเกม แตกไฟล์ zip แล้วลากโฟลเดอร์ runtime ไปวางทับในโฟลเดอร์เกม (Steam → Manage → Browse local files) ตอบ Merge/Replace แล้วเปิดเกมได้เลย · ติดตั้งทับ v2.4 ได้ เซฟเดิมใช้ต่อได้",
      version: 'v2.4.1',
      updated: '2026-10-24',
      nexus: 'https://www.nexusmods.com/yakuza0directorscut/mods/40',
      dub: {
        url: 'https://github.com/bignutchanon/yakuza0-dc-thai-mod/releases/download/dub-beta-0.4/Y0DC-ThaiDub-beta-0.4.zip',
        note: 'รุ่นทดสอบ beta 0.4 (4 พ.ย. 2026) — เสียงพากย์ไทยด้วย AI บท 1–2 (คัตซีน + ฉากคุยในเกม) · แตก zip แล้วรัน install.bat (ปิดเกมก่อน) · ตั้งเสียงพากย์ในเกมเป็นญี่ปุ่น · ถอนด้วย uninstall.bat · ใช้คู่กับม็อดแปลไทยได้',
        version: 'beta 0.4',
        updated: '2026-11-04',
      },
    },
  },
  {
    id: 'kiwami',
    title: 'Yakuza Kiwami',
    subtitle: 'รีเมคภาคแรก — มังกรกลับคืนสู่คามุโรโจ',
    year: 2005,
    releaseYear: 2016,
    steamAppId: 3717330,
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3717330/07bf98df23eb154febbf878a79ff02b915b6cc43/header.jpg',
    ogImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3717330/afcac448bb5f508b7e75b8eff7cb8b9431dd721a/capsule_616x353.jpg',
    trailer: 'fuBRHFl_LiM',
    maps: ['kamurocho'],
    protagonists: ['คาซึมะ คิริว'],
    setting: 'คามุโรโจ — ค.ศ. 1995 / 2005',
    blurb:
      'คิริวรับผิดแทนเพื่อนรักในคดีฆ่าหัวหน้าตระกูล ติดคุกสิบปี ออกมาพบว่าเงินหนึ่งหมื่นล้านเยนของตระกูลโทโจหายไป และเด็กหญิงชื่อฮารุกะคือกุญแจของทุกอย่าง',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza-kiwami-thai-mod/releases/download/v1.5.6/YakuzaKiwamiR_Thai_v1.5.6.zip',
      nexus: 'https://www.nexusmods.com/yakuzakiwami2025/mods/31',
      note: 'v1.5.6 (14 พ.ย. 2026) — รองรับ Yakuza Kiwami (Remaster 2025) · แก้เกมเด้งตอนแข่ง Pocket Circuit กับไฟท์เตอร์ · สรรพนามในเรื่องราวย่อย Pocket Circuit ตรงตัวละคร · ตัว ฐ ฎ ฏ ขนาดปกติ ติดตั้งทับได้เลย',
      version: 'v1.5.6',
      updated: '2026-11-14',
      trainer: {
        url: 'https://github.com/bignutchanon/yakuza-kiwami-r-trainer/releases/download/plus39/YakuzaKiwamiR_Trainer_Plus39.zip',
        note: 'รุ่นทดสอบ Plus 39 (16 พ.ย. 2026) — ใหม่: ท่า Time for ในโหมด Climax Heat ไม่หมดเวลา · แต้มต่อสู้โคลอสเซียมไม่ลด/ตั้งแต้มได้ · กุญแจตู้ล็อกเกอร์ครบ 50 ดอก (ตัวใหม่ยังไม่ได้ลองในเกม) · ลองในเกมแล้ว: เลือดไม่ลด · ต่อยทีเดียวล้ม · คูณดาเมจ · เร่ง/ชะลอเวลา · ตั้งเงิน/CP · ไอเทมไม่หมด · โชกิชนะเสมอ · ตัวช่วยมินิเกมส่วนใหญ่ยังไม่ได้ลองในเกม · ต้องมี .NET 8 Desktop Runtime · ใช้คู่กับม็อดแปลไทยได้',
        version: 'Plus 39',
        updated: '2026-11-16',
      },
    },
  },
  {
    id: 'kiwami2',
    title: 'Yakuza Kiwami 2',
    subtitle: 'มังกรสองตัวจะอยู่ฟ้าเดียวกันไม่ได้',
    year: 2006,
    releaseYear: 2017,
    steamAppId: 3717340,
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3717340/894621031b664c828e8114c42934a098e38d182b/header.jpg',
    ogImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3717340/e92c1041d8697ea3eec7a3aafe60246bce742e7d/capsule_616x353.jpg',
    trailer: 'JSTKk_pvjl4',
    maps: ['kamurocho', 'sotenbori'],
    protagonists: ['คาซึมะ คิริว'],
    setting: 'คามุโรโจ / โซเท็นโบริ — ค.ศ. 2006',
    blurb:
      'สงครามระหว่างตระกูลโทโจกับพันธมิตรโอมิปะทุ คิริวต้องเผชิญหน้ากับ "มังกรแห่งคันไซ" เรียว โกดะ ในศึกที่แฟน ๆ ยกให้เป็นคู่ปรับที่ดีที่สุดของซีรีส์',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza-kiwami2-thai-mod/releases/download/v1.3.3/YakuzaKiwami2R-Thai-v1.3.3.zip',
      nexus: 'https://www.nexusmods.com/yakuzakiwami2025/mods/32',
      note: 'v1.3.3 (22 พ.ย. 2026) — รองรับ Yakuza Kiwami 2 (Remaster 2025) · ป้ายชื่อตอนดาเตะพูดขึ้น "ดาเตะ" แล้ว (รุ่นก่อนขึ้น "วันที่") + แก้ป้ายชื่อผู้พูดอีก 4 ชื่อ · ซับฉากนั่งดื่มในบาร์เป็นไทยตั้งแต่ v1.3.2 · อัปจาก v1.3 ขึ้นไป แตก zip ทับแล้วรัน install.bat ซ้ำ · ต้องมีที่ว่างในไดรฟ์เกม ~3 GB',
      version: 'v1.3.3',
      updated: '2026-11-22',
      trainer: {
        url: 'https://github.com/bignutchanon/yakuza-kiwami2-r-trainer/releases/download/plus50d/YakuzaKiwami2R_Trainer_Plus50d.zip',
        note: 'Plus 50d (28 พ.ย. 2026) — แก้: กระสุนไม่ลดกับปืนด้วย · มินิเกมถ่ายกราเวีย วิดีโอหยุดรอจนเลือกคำครบ · ไอคอนโปรแกรมใหม่ · มีตัวช่วยต่อสู้ เงิน/EXP ไอเทม สกิล คาบาเรต์ และมินิเกมอื่น ๆ · ต้องมี .NET 8 Desktop Runtime · ใช้คู่กับม็อดแปลไทยได้',
        version: 'Plus 50d',
        updated: '2026-11-28',
      },
    },
  },
  {
    id: 'y3',
    title: 'Yakuza Kiwami 3',
    subtitle: 'รีเมคภาค 3 — จากคามุโรโจสู่ชายหาดโอกินาว่า',
    storeName: 'Yakuza Kiwami 3 & Dark Ties',
    year: 2009,
    releaseYear: 2026,
    steamAppId: 3937550,
    image:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3937550/a90df0d7be6d8f1dd5d8eceb796840ff522d002a/header.jpg',
    ogImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3937550/2a9851eada96c190d00c135a94320020653ae0ec/capsule_616x353.jpg',
    trailer: 'nKeeJzadLUE',
    maps: ['ryukyu', 'kamurocho'],
    protagonists: ['คาซึมะ คิริว'],
    setting: 'โอกินาว่า / คามุโรโจ — ค.ศ. 2009',
    blurb:
      'คิริววางมือไปเปิดสถานเลี้ยงเด็กกำพร้าริมทะเล แต่โครงการรีสอร์ตทหารลากเขากลับเข้าสู่เกมการเมืองและเงาของชายที่หน้าเหมือนคนที่ตายไปแล้ว — รีเมคเต็มรูปแบบของ Yakuza 3 (2009) วางจำหน่ายคู่กับแคมเปญใหม่ Dark Ties',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza-kiwami3-thai-mod/releases/download/v1.3.5/YakuzaKiwami3-Thai-v1.3.5.zip',
      nexus: 'https://www.nexusmods.com/yakuzakiwami3/mods/372',
      note: 'v1.3.5 (30 พ.ย. 2026) — แก้ตัวหนังสือไทยเรียงเป็นแนวตั้ง ~385 ข้อความ (กล่องบทพูด · หน้า Tips · หน้าประวัติตัวละคร ฯลฯ) · สึบาสะพูดกับคิริวสุภาพขึ้นตั้งแต่ v1.3.4 · ชุดม็อด 4 ไฟล์ (~730 MB) ติดตั้งทับได้เลย เซฟเดิมใช้ต่อได้',
      version: 'v1.3.5',
      updated: '2026-11-30',
      trainer: {
        url: 'https://github.com/bignutchanon/yakuza-kiwami3-trainer/releases/download/plus60/YakuzaKiwami3_Trainer_Plus60.zip',
        note: 'Plus 60 (1 ธ.ค. 2026) — ใหม่: เวลาทำอาหารไม่ลด เกจคำสั่ง Bad Boy Dragon เต็มตลอด ตั้ง Haisai Points สายสัมพันธ์เด็กเต็มทั้ง 8 คน แก้เกมเด้งตอนเปิดความเร็วเกม · โชงิและพูลชนะเสมอ · ตัวช่วยต่อสู้ (ไม่โดนตี เลือดไม่ลด ฮีท Dragon Boost Dark Awakening ตีทีเดียวตาย) เงิน ไอเทม แต้มฝึก มอร์นิ่งกลอรี่ มินิเกม Bad Boy Dragon · ปลดสกิลทั้งหมด กุญแจตู้ล็อกเกอร์ครบ ไอเทมไม่ลด เงินไม่ลด EXP เต็ม · ต้องมี .NET 8 Desktop Runtime',
        version: 'Plus 60',
        updated: '2026-12-01',
      },
    },
  },
  {
    id: 'y3r',
    title: 'Yakuza 3 Remastered',
    subtitle: 'ภาค 3 ฉบับรีมาสเตอร์ — ต้นฉบับปี 2009 ก่อนถูกรีเมคเป็น Kiwami 3',
    year: 2009,
    releaseYear: 2019,
    steamAppId: 1088710,
    maps: ['ryukyu', 'kamurocho'],
    protagonists: ['คาซึมะ คิริว'],
    setting: 'โอกินาว่า / คามุโรโจ — ค.ศ. 2009',
    blurb:
      'คิริววางมือจากวงการมาเปิดสถานเลี้ยงเด็กกำพร้าริมทะเลที่โอกินาว่า ก่อนโครงการรีสอร์ตและกระสุนนัดหนึ่งกลางคามุโรโจจะลากเขากลับเข้าสู่ศึกของตระกูลโทโจอีกครั้ง — ฉบับรีมาสเตอร์ของเกมต้นฉบับปี 2009 เนื้อเรื่องเดียวกับ Yakuza Kiwami 3',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza3-thai-mod/releases/download/v2.0/Yakuza3-Thai-Mod-v2.0.zip',
      nexus: 'https://www.nexusmods.com/yakuza3remastered/mods/273',
      note: 'v2.0 (29 พ.ย. 2026) — อีเมลในโทรศัพท์ครบ 161 ฉบับ · ชื่อถนน/ย่านบนแผนที่ · ฟอนต์ไทยชุดใหม่ · ชื่อผู้พูดเป็นไทย · ทบทวนคำแปลตามบริบทฉาก · แก้เกมเด้งตอนเปิดหน้า Upgrade · ลากโฟลเดอร์ทับ ต้องแทนที่ครบ 9 ไฟล์ เซฟเดิมใช้ต่อได้',
      version: 'v2.0',
      updated: '2026-11-29',
      trainer: {
        url: 'https://github.com/bignutchanon/yakuza3-remastered-trainer/releases/download/plus34/Yakuza3Remastered_Trainer_Plus34.zip',
        note: 'Plus 34 (29 พ.ย. 2026) — รุ่นแรก · ตัวช่วยต่อสู้ (ไม่โดนตี เลือดไม่ลด ฮีทเต็ม ตีทีเดียวตาย) เงิน ชิป EXP ไอเทม · ปลดสกิลทั้งหมด กุญแจตู้ล็อกเกอร์ครบ ไอเทมไม่ลด · มินิเกม 10 อย่าง (ปาเป้า โบว์ลิ่ง คาราโอเกะ ตีเบสบอล กอล์ฟ พูล ตกปลา ตู้คีบ Boxcelios) · ใช้คู่ม็อดแปลไทยได้ · ต้องมี .NET 8 Desktop Runtime',
        version: 'Plus 34',
        updated: '2026-11-29',
      },
    },
  },
  {
    id: 'y4',
    title: 'Yakuza 4',
    subtitle: 'สี่ชีวิต หนึ่งคดี',
    storeName: 'Yakuza 4 Remastered',
    year: 2010,
    releaseYear: 2010,
    steamAppId: 1105500,
    trailer: 'SdM55hOwXFQ',
    maps: ['kamurocho'],
    protagonists: ['ชุน อากิยามะ', 'ไทกะ ซาเอะจิมะ', 'มาซาโยชิ ทานิมูระ', 'คาซึมะ คิริว'],
    setting: 'คามุโรโจ — ค.ศ. 2010',
    blurb:
      'ครั้งแรกที่ซีรีส์เล่าผ่านตัวเอกสี่คน — เจ้าหนี้ใจดี นักโทษแหกคุก ตำรวจนอกคอก และมังกรในตำนาน — สี่มุมมองที่พันกันรอบคดีเดียวกลางคามุโรโจ',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza4-thai-mod/releases/download/v3.0.1/Yakuza4-Thai-Mod-v3.0.1.zip',
      nexus: 'https://www.nexusmods.com/yakuza4remastered/mods/233',
      note: 'v3.0.1 (25 พ.ย. 2026) — แก้เกมเด้งตอนเปิดประวัติตัวละครบางคน (เช่น ไดโกะ) · แก้หน้า Revelations รูปปั้นของซาเอจิมะค้าง · แก้ชื่อท่าฮีตซ้อนใน Completion List · สะกด "ซาเอจิมะ" ทั้งเกม · ลากโฟลเดอร์เดียวทับ เซฟเดิมใช้ต่อได้ · ซิป ~236 MB',
      version: 'v3.0.1',
      updated: '2026-11-25',
    },
  },
  {
    id: 'y5',
    title: 'Yakuza 5',
    subtitle: 'ความฝัน ห้าเมือง ห้าชีวิต',
    storeName: 'Yakuza 5 Remastered',
    year: 2012,
    releaseYear: 2012,
    steamAppId: 1105510,
    trailer: '5k60CPJm2ss',
    maps: ['kamurocho', 'sotenbori'],
    protagonists: ['คาซึมะ คิริว', 'ไทกะ ซาเอะจิมะ', 'ฮารุกะ ซาวามูระ', 'ชุน อากิยามะ', 'ทัตสึโอะ ชินาดะ'],
    setting: 'ฟุกุโอกะ / ซัปโปโร / โอซาก้า / นาโกย่า / โตเกียว — ค.ศ. 2012',
    blurb:
      'ภาคที่ใหญ่ที่สุดของยุค PS3 — คิริวขับแท็กซี่ในฟุกุโอกะ ฮารุกะไล่ตามฝันไอดอล และสงครามครั้งใหม่กำลังก่อตัวเหนือทั้งห้าเมือง',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza5-thai-mod/releases/download/v2.10/Yakuza5-Thai-v2.10.zip',
      nexus: 'https://www.nexusmods.com/yakuza5remastered/mods/329',
      note: 'v2.10 (22 ธ.ค. 2026) — แก้จอดำตอนเริ่มคุย ปุ่ม E ไม่ขึ้น และเกมเด้งกลางบทคุย ใน substory "Truth and Lies" (ซาเอะจิมะ) "The Cursed PrintCircle" (อากิยามะ) และ "Next!" (ชินาดะ) · ต้นเหตุคือตารางตำแหน่งกล้องและจุดยืนของตัวละครเพี้ยนในบทคุย 28 ชุด เป็นบั๊กของม็อดเอง · ทางแก้ของ v2.4–v2.9 ยังอยู่ครบ (ฮีทแอ็กชันค้าง ป้าย CHECK ขึ้นซ้ำ เกมเด้งตอนเดินในเมือง บทพูดค้างไม่ขึ้นปุ่มกดต่อ เกมเด้งแถว Mach Bowl) · ไฟล์ราว 480 MB · ติดตั้งทับได้เลย เซฟเดิมใช้ต่อได้',
      version: 'v2.10',
      updated: '2026-12-22',
      changes: ['แก้จอดำตอนเริ่มคุย ปุ่ม E ไม่ขึ้น และเกมเด้งกลางบทคุย (substory Truth and Lies, The Cursed PrintCircle และ Next!)', 'ทางแก้เกมเด้งแถว Mach Bowl ของ v2.8 และบทพูดค้างของ v2.7 ยังอยู่ครบ'],
    },
  },
  {
    id: 'y6',
    title: 'Yakuza 6: The Song of Life',
    subtitle: 'บทเพลงสุดท้ายของมังกร',
    year: 2016,
    releaseYear: 2016,
    steamAppId: 1388590,
    trailer: 'd2uaH7muVmw',
    maps: ['kamurocho'],
    protagonists: ['คาซึมะ คิริว'],
    setting: 'คามุโรโจ / โอโนมิจิ (ฮิโรชิม่า) — ค.ศ. 2016',
    blurb:
      'ฮารุกะหายตัวไปและตื่นขึ้นมาพร้อมลูกน้อยปริศนา คิริวออกตามหาความจริงถึงเมืองท่าเล็ก ๆ ในฮิโรชิม่า — บทสรุปมหากาพย์ของคาซึมะ คิริวบนเอนจินใหม่ Dragon Engine',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza6-thai-mod/releases/download/v1.5.1/Yakuza6-Thai-v1.5.1.zip',
      note: 'v1.5.1 (26 ธ.ค. 2026) — ตัวติดตั้งหยุดและบอกวิธีแก้เมื่อแอนตี้ไวรัสลบไฟล์ในชุดม็อด (เดิมขึ้นว่าติดตั้งเสร็จทั้งที่รูปเมนูและป้ายคัตซีนไม่ครบ) · แก้ตัวอักษรที่ไม่คมและข้อความที่ตกหล่น · ติดตั้งทับได้เลย เซฟเดิมใช้ต่อได้',
      version: 'v1.5.1',
      updated: '2026-12-26',
      changes: ['ตัวอักษร ฮั้ ตื้ ณู ในซับบท 6, 7, 12, 13 คมเท่าตัวอื่นแล้ว', 'แก้คำลงท้ายผิดเพศ 1 ประโยค และแปลข้อความญี่ปุ่นที่ค้างในบาร์สแน็ค', 'เลขอินนิงในเบสบอลเป็นภาษาไทย'],
    },
  },
  {
    id: 'judgment',
    title: 'Judgment',
    subtitle: 'ทนายที่ตกอับ กับคดีฆาตกรรมต่อเนื่องในคามุโรโจ',
    year: 2018,
    releaseYear: 2019,
    steamAppId: 2058180,
    trailer: 'AKrZgO-bqB4',
    maps: ['kamurocho'],
    protagonists: ['ทาคายูกิ ยากามิ', 'มาซาฮารุ ไคโตะ'],
    setting: 'คามุโรโจ (โตเกียว) — ค.ศ. 2018',
    blurb:
      'ทาคายูกิ ยากามิ ทนายที่ชื่อเสียงพังทั้งวงการหลังคดีหนึ่ง ผันตัวมาเปิดสำนักงานนักสืบเล็ก ๆ ในคามุโรโจ แล้วถูกลากเข้าคดีฆาตกรรมต่อเนื่องที่เหยื่อทุกรายถูกควักลูกตา — สปินออฟแนวสืบสวนที่เอาการต่อสู้แบบซีรีส์มาผสมกับงานสะกดรอย ตามหาเบาะแส และการว่าความในศาล',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/judgment-thai/releases/download/v1.3.0/JudgmentThai-th-v1.3.0.zip',
      nexus: 'https://www.nexusmods.com/judgment/mods/365',
      note: 'v1.3.0 (29 ก.ย. 2026) — เกลาซับเนื้อเรื่องครบ 13 บท · แก้ศัพท์ที่อ่านแปลก (ตำรวจกังฉิน · ความแตก) · ป้ายโป๊กเกอร์ไม่ตกกรอบ · ติดตั้งทับได้เลย เซฟเดิมใช้ต่อได้',
      version: 'v1.3.0',
      updated: '2026-09-29',
    },
  },
  {
    id: 'y7',
    title: 'Yakuza: Like a Dragon',
    // คนค้นด้วยเลขภาคด้วย ("yakuza 7 mod ไทย") — 25 พ.ย. 2026 ใส่เลขภาคใน title หน้าเกม
    seo: { title: 'Yakuza: Like a Dragon (Yakuza 7) แปลไทย: ม็อดภาษาไทย + สรุปเนื้อเรื่องรายบท' },
    subtitle: 'มังกรตัวใหม่ อิจิบัง คาซึกะ',
    year: 2019,
    releaseYear: 2020,
    steamAppId: 1235140,
    trailer: 'dNmM9pivqQ0',
    maps: ['ijincho'],
    protagonists: ['อิจิบัง คาซึกะ'],
    setting: 'อิเซซากิ อิจินโจ (โยโกฮาม่า) — ค.ศ. 2019',
    blurb:
      'อิจิบังติดคุก 18 ปีแทนตระกูล ออกมาพบว่าถูกหักหลังและถูกยิงทิ้ง — เขาลุกขึ้นจากกองขยะในโยโกฮาม่าพร้อมเปลี่ยนซีรีส์เป็น RPG เต็มตัวครั้งแรก',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza7-thai-mod/releases/download/v1.2.0/LikeADragon7-Thai-v1.2.0.zip',
      nexus: 'https://www.nexusmods.com/yakuzalikeadragon/mods/336',
      note: 'v1.2.0 (14 ต.ค. 2026) — ฟอนต์ไทยชุดใหม่ + เกลาบทพูดทั้งเกม (อัปจาก v1.0.4 ต้องวางทั้ง 2 ไฟล์)',
      version: 'v1.2.0',
      updated: '2026-10-14',
    },
  },
  {
    id: 'gaiden',
    title: 'Like a Dragon Gaiden: The Man Who Erased His Name',
    subtitle: 'ชายผู้ลบชื่อตัวเอง',
    shortTitle: 'Like a Dragon Gaiden',
    year: 2019,
    releaseYear: 2023,
    steamAppId: 2375550,
    trailer: 'm8gvTDCJb0E',
    maps: ['sotenbori'],
    protagonists: ['คาซึมะ คิริว (โจริว)'],
    setting: 'โซเท็นโบริ / ปราสาทโอซาก้า — ค.ศ. 2019–2020',
    blurb:
      'คิริวแกล้งตายและกลายเป็นสายลับนาม "โจริว" — เรื่องราวที่เกิดขึ้นคู่ขนานกับภาค 7 และปูทางสู่ Infinite Wealth',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/like-a-dragon-gaiden-thai-mod/releases/download/v1.1.0/LikeADragonGaiden-Thai-v1.1.0.zip',
      nexus: 'https://www.nexusmods.com/likeadragongaiden/mods/533',
      note: 'v1.1.0 (30 ธ.ค. 2026) — โลโก้ การ์ดชื่อบท และป้ายในมินิเกมเป็นไทย + เกลาบทใหม่กว่า 10,000 ข้อความ · มีไฟล์เพิ่มเป็น 3 ไฟล์ สำรอง ui.aston.en.par ของเดิมก่อนวางทับ',
      version: 'v1.1.0',
      updated: '2026-12-30',
      changes: ['โลโก้หน้าเข้าเกม การ์ดชื่อบท การ์ดชื่อตัวละคร และป้ายในมินิเกมเป็นไทย รวม 115 รูป', 'ข้อความบอกสถานที่/เวลา และป้ายชื่อศัตรูบนจอเป็นไทย', 'เกลาบทใหม่กว่า 10,000 ข้อความ และแก้สรรพนามกับคำลงท้ายให้ตรงกับคนพูด', 'เขียนเป้าหมายภารกิจและเรื่องย่อประจำบทใหม่'],
    },
  },
  {
    id: 'lostjudgment',
    title: 'Lost Judgment',
    subtitle: 'ความยุติธรรมที่กฎหมายเอื้อมไม่ถึง',
    year: 2021,
    releaseYear: 2021,
    steamAppId: 2058190,
    trailer: 'FJy96Wve7yo',
    maps: ['kamurocho', 'ijincho'],
    protagonists: ['ทาคายูกิ ยากามิ', 'มาซาฮารุ ไคโตะ'],
    setting: 'คามุโรโจ (โตเกียว) / อิเซซากิ อิจินโจ (โยโกฮาม่า) — ค.ศ. 2021',
    blurb:
      'ตำรวจคนหนึ่งสารภาพกลางศาลว่าเขาฆ่าคน ทั้งที่ตอนเกิดเหตุเขานั่งอยู่ในห้องพิจารณาคดีอีกเมืองหนึ่ง — คำสารภาพนั้นลากยากามิเข้าไปในคดีกลั่นแกล้งของโรงเรียนมัธยมในโยโกฮาม่าที่จบลงด้วยการฆ่าตัวตาย และคำถามว่าถ้ากฎหมายเอาผิดคนผิดไม่ได้ ใครควรเป็นคนลงมือ',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/lost-judgment-thai/releases/download/v1.1.0/LostJudgmentThai-th-v1.1.0.zip',
      nexus: 'https://www.nexusmods.com/lostjudgment/mods/800',
      note: 'v1.1.0 (7 ต.ค. 2026) — เกลาบทพูดทั้งเกม (เนื้อเรื่องหลัก · แฟ้มคดีไคโตะ · ไซด์เคส · School Stories) + วรรณยุกต์ไม่ลอยสูง สระ/วรรณยุกต์อยู่ตรงตัวอักษร + โลโก้หน้าเข้าเกมและตัวหนังสือในรูปมินิเกมเป็นไทย · ฟอนต์เปลี่ยน รัน install.bat ทับของเดิมได้เลย',
      version: 'v1.1.0',
      updated: '2026-10-07',
    },
  },
  {
    id: 'y8',
    title: 'Like a Dragon: Infinite Wealth',
    // "yakuza 8 mod ไทย" หน้าเกมไม่ติด 8 อันดับแรก (คู่แข่งใส่เลข 8 ใน title) — 25 พ.ย. 2026 ใส่เลขภาคใน title หน้าเกม
    seo: { title: 'Like a Dragon: Infinite Wealth (Yakuza 8) แปลไทย: ม็อดภาษาไทย + สรุปเนื้อเรื่องรายบท' },
    subtitle: 'สองมังกร ข้ามมหาสมุทร',
    year: 2024,
    releaseYear: 2024,
    steamAppId: 2072450,
    trailer: '7WIpJ-ZZBUQ',
    maps: ['ijincho'],
    protagonists: ['อิจิบัง คาซึกะ', 'คาซึมะ คิริว'],
    setting: 'โฮโนลูลู (ฮาวาย) / โยโกฮาม่า — ค.ศ. 2024',
    blurb:
      'อิจิบังบินข้ามมหาสมุทรไปตามหาแม่ที่ฮาวาย ส่วนคิริวผู้ป่วยมะเร็งออกเดินทางครั้งสุดท้าย — ภาคที่ใหญ่ที่สุดของซีรีส์ และครั้งแรกที่สองมังกรลุยด้วยกันเต็มภาค',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/yakuza8-thai-mod/releases/download/v1.2.0/LikeADragon8-Thai-v1.2.0.zip',
      nexus: 'https://www.nexusmods.com/likeadragoninfinitewealth/mods/494',
      note: 'v1.2.0 (12 ต.ค. 2026) — ภาพบนจอเป็นไทย: โลโก้ การ์ดหัวบท การ์ดท่าไม้ตาย เมนู มินิเกม + เกลาเนื้อเรื่องทุกบท ชุดม็อดมี 3 ไฟล์แล้ว สำรองของเดิมก่อนวางทับ',
      version: 'v1.2.0',
      updated: '2026-10-12',
    },
  },
  {
    id: 'pirate',
    title: 'Like a Dragon: Pirate Yakuza in Hawaii',
    subtitle: 'มาจิม่ากัปตันโจรสลัด',
    year: 2025,
    releaseYear: 2025,
    steamAppId: 3061810,
    ogImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3061810/7028c5abc388a2376e0a19aca1e2362821b2ef62/capsule_616x353.jpg',
    trailer: '4UW7G-fAvOM',
    protagonists: ['โกโร่ มาจิม่า'],
    setting: 'ฮาวาย / มาดแลนติส — ค.ศ. 2025',
    blurb:
      'มาจิม่าตื่นบนเกาะร้างพร้อมความจำที่หายไป — คว้าดาบคู่ ยึดเรือ แล้วกลายเป็นกัปตันโจรสลัดแห่งแปซิฟิกในภาคสปินออฟสุดเหวี่ยง',
    mod: {
      status: 'released',
      url: 'https://github.com/bignutchanon/pirate-yakuza-hawaii-thai-mod/releases/download/v2.0.1/PirateYakuzaThai-Thai-v2.0.1.zip',
      nexus: 'https://www.nexusmods.com/likeadragonpirateyakuzainhawaii/mods/237',
      note: 'v2.0.1 (7 พ.ย. 2026) — แก้ป้ายไทยเพี้ยนเป็นตัวอังกฤษมีขีด/หมวกในมินิเกมทำอาหารและตอนเข้าเกาะ · คำแปลเท่า v2.0 (ลง v2.0 อยู่แล้วก๊อปแค่ font.spr.par ทับก็พอ) · ติดตั้ง: สำรอง db.spr.en.par กับ font.spr.par ในโฟลเดอร์ data ของเกมก่อน แล้วแตก zip ลากโฟลเดอร์ runtime ไปวางทับในโฟลเดอร์เกม (Steam → Manage → Browse local files) ตอบ Replace',
      version: 'v2.0.1',
      updated: '2026-11-07',
    },
  },
]

export const gameById = (id: string): Game | undefined => GAMES.find((g) => g.id === id)
