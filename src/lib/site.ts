import type { Metadata } from 'next'

// ค่าคงที่ + ตัวช่วยสร้าง metadata ของเว็บ — ใช้ร่วมกันทุกหน้า

export const SITE_URL = 'https://yakuzathai.com'
export const SITE_NAME = 'Yakuza Wiki ภาษาไทย'
// <title> ของหน้าแรก — ชื่อเว็บอย่างเดียวสั้นเกิน (19 ตัว) และไม่มีคำที่คนค้นจริง ("ม็อดแปลไทย") ทีม SEO ขอให้ใช้ช่อง ~60 ตัวให้เต็ม
// หน้าอื่นยังเป็น "<ชื่อหน้า> — SITE_NAME" เหมือนเดิม · SITE_NAME ยังเป็นชื่อเว็บใน og:site_name และ JSON-LD
export const HOME_TITLE = `${SITE_NAME} — ม็อดแปลไทย + สรุปเนื้อเรื่องทุกภาค`
// รูป OG/Twitter card ค่าเริ่มต้น (หน้าแรก + หน้าที่ไม่ระบุ image เอง) — public/og.jpg 1200×630
export const DEFAULT_OG_IMAGE = '/og.jpg'
// ผู้จัดทำเว็บ + ช่องทางติดต่อ — โชว์ในหน้า /about, footer และ JSON-LD (Person)
// AdSense/E-E-A-T ต้องการให้ผู้อ่านตรวจสอบได้ว่าใครเขียน และติดต่อกลับได้จริง
// ใช้นามปากกาเท่านั้น — ห้ามใส่ชื่อ-นามสกุลจริงลงหน้าเว็บ
export const AUTHOR_NAME = 'BigNut'
export const CONTACT_EMAIL = 'yakuzathai.contact@gmail.com'
export const GITHUB_URL = 'https://github.com/bignutchanon'
/** หน้า GitHub Sponsors — ว่างไว้ = ซ่อนปุ่มในหน้า /support (ใส่ 'https://github.com/sponsors/bignutchanon' หลังโปรไฟล์ผ่านรีวิว) */
export const GITHUB_SPONSORS_URL = ''
/**
 * แผงลอย Shopee affiliate (ขวา) + QR สนับสนุนผู้แปล (ซ้าย) ในหน้าแรก/หน้าเกม — false = ซ่อนทั้งคู่
 * และหัวข้อ Shopee ใน /privacy + ประโยคใน /about ซ่อนตาม (SHOPEE_LIVE ใน src/data/shopee.ts)
 * รวมถึงลิงก์ "เลี้ยงกาแฟ" ใน footer (layout.tsx) และเมนู "♥ สนับสนุน" (Navbar)
 * ซ่อนไว้ 5–27 ธ.ค. 2026 ระหว่างรีวิว AdSense รอบ 5 แล้วยังไม่ผ่าน → เจ้าของสั่งเปิดกลับ · หน้า /support เปิดได้เสมอไม่ว่าค่าไหน
 */
export const SIDE_PANELS_ENABLED = true
/**
 * ข่าวโปรแกรมช่วยเล่น (tag โปรแกรมช่วยเล่น) — false = noindex + ไม่ลง sitemap/llms.txt + ไม่ขึ้นแถบ "ข่าวล่าสุด" หน้าแรก
 * ข่าวยังอยู่ในหน้า /news/ และเปิดอ่านได้ · ปุ่มโปรแกรมช่วยเล่นในหน้าเกมไม่เกี่ยว
 * ปิดตั้งแต่ 5 ธ.ค. 2026 เพราะข่าวกลุ่มนี้สั้นและซ้ำกันสูง · รีวิว AdSense รอบ 5 ไม่ผ่าน (23 ธ.ค.) → คงปิดไว้ ผ่านแล้วค่อยเปลี่ยนเป็น true
 */
export const TRAINER_NEWS_INDEXED = false
/** Google Tag Manager container — สคริปต์ใน layout.tsx อ่านค่านี้ ว่างไว้ = ไม่โหลด GTM */
export const GTM_ID = 'GTM-TF6NW7LG'
export const DEFAULT_OG_SIZE = { width: 1200, height: 630 }
// ปลายทางฟอร์มแจ้งบั๊กในหน้า /report/ = Google Apps Script Web App (ดูวิธีติดตั้งใน scripts/report-form.gs)
// ว่าง = ยังไม่ได้ deploy → ฟอร์มจะขึ้นข้อความว่ายังไม่เปิดใช้งานและกดส่งไม่ได้
export const REPORT_ENDPOINT: string =
  'https://script.google.com/macros/s/AKfycbw_zzD9w1-R_hR5DAvvW3J2Q6aSUXdeSSqfDNunFpopNKlyHSbK9HFIJ_Tu37WdJG_6fQ/exec'

// ปลายทางปุ่ม "แนะนำ" = Cloudflare Worker + D1 (ดูโค้ดและวิธี deploy ใน worker/README.md)
// เว็บเป็น static export จึงเก็บยอดเองไม่ได้ ต้องยิงข้ามโดเมนจากเบราว์เซอร์
// ว่าง = ปิดระบบ → <RecommendButton> ไม่ถูก render ทั้งหมด
export const RECOMMEND_ENDPOINT: string = 'https://api.yakuzathai.com/recommend'

export const DEFAULT_DESCRIPTION =
  'ม็อดแปลไทย Yakuza / Like a Dragon แจกฟรีครบ 15 ภาค ตั้งแต่ Yakuza 0 ถึง Infinite Wealth พร้อมวิธีติดตั้ง สรุปเนื้อเรื่องรายบท ไกด์เควสเสริม และข่าวอัปเดตม็อด'

// ความยาว meta description ที่เครื่องมือค้นหาตัดทิ้ง — ใช้เป็นเพดานของ clip()
export const DESCRIPTION_MAX = 160

// แปลง path ภายในเป็น URL เต็ม (JSON-LD ต้องใช้ absolute เสมอ ต่างจาก metadata ที่ Next เติม metadataBase ให้)
export const absUrl = (pagePath: string): string =>
  pagePath.startsWith('http') ? pagePath : `${SITE_URL}${pagePath}`

// ตัดข้อความให้พอดี meta description โดยไม่ตัดกลางคำ
// ภาษาไทยไม่เว้นวรรคระหว่างคำ แต่เว้นระหว่างวลี — จึงถอยไปหาช่องว่าง/เครื่องหมายคั่นตัวสุดท้าย
// ถ้าถอยไกลเกิน 25% ของเพดานแล้วยังไม่เจอ ให้ตัดตรง ๆ (ดีกว่าได้ข้อความสั้นกุด)
export function clip(text: string, max: number = DESCRIPTION_MAX): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= max) return flat

  const head = flat.slice(0, max - 1)
  const cut = Math.max(head.lastIndexOf(' '), head.lastIndexOf('—'), head.lastIndexOf('·'), head.lastIndexOf(','))
  const body = cut > max * 0.75 ? head.slice(0, cut) : head
  return `${body.replace(/[\s—·,]+$/, '')}…`
}

// รูป OG ที่รู้ขนาดจริง — ใส่ og:image:width/height ให้ตัวอ่านการ์ดไม่ต้องโหลดรูปก่อนจัดเลย์เอาต์
export interface OgImage {
  url: string
  width: number
  height: number
}

export interface PageMetaOptions {
  title: string
  description?: string
  path: string
  image?: string | OgImage
  /** 'article' สำหรับหน้าที่เป็นบทความจริง (ข่าว/lore/บท) — ค่าเริ่มต้น 'website' */
  type?: 'website' | 'article'
  /** ISO date ของบทความ (เฉพาะ type 'article') */
  publishedTime?: string
  modifiedTime?: string
}

// สร้าง Metadata object สำหรับ generateMetadata/export const metadata ของแต่ละหน้า
// title ว่าง → HOME_TITLE (หน้าแรก)
export function pageMeta({
  title,
  description,
  path: pagePath,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetaOptions): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : HOME_TITLE
  const desc = description ? clip(description) : undefined

  // ส่ง image เป็น string = รู้แค่ URL → ไม่ประกาศขนาด (ประกาศผิดแย่กว่าไม่ประกาศ)
  const ogImage: OgImage | { url: string } =
    typeof image === 'string' ? { url: image } : (image ?? { url: DEFAULT_OG_IMAGE, ...DEFAULT_OG_SIZE })

  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: pagePath,
      types: { 'application/rss+xml': `${SITE_URL}/feed.xml` },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: pagePath,
      siteName: SITE_NAME,
      locale: 'th_TH',
      ...(type === 'article'
        ? { type: 'article' as const, publishedTime, modifiedTime }
        : { type: 'website' as const }),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}
