import { gameById } from '@/data/games'
import { TRAINER_NEWS_INDEXED } from '@/lib/site'

// ข่าวม็อดตั้งชื่อไฟล์ YYYY-MM-DD-<เกม>-thai-mod-v<เลข> — <เกม> ตรงกับ id ใน games.ts ยกเว้นสามตัวนี้
const NEWS_GAME_ALIAS: Record<string, string> = {
  'lost-judgment': 'lostjudgment',
  kiwami3: 'y3',
  'y3-remastered': 'y3r',
}

// ข่าวแพตช์เก่ายังติดอันดับค้นหา (เช่น "yakuza 0 mod" ไปเจอข่าว v1.8.1) — ถ้าม็อดภาคนั้นออกรุ่นใหม่หลังวันที่ข่าว
// ให้คืนเกมไว้ทำกล่องชี้ไปรุ่นล่าสุดในหน้าเกม แทนการลบข่าวเก่า (ลบ = URL ที่ติดอันดับกลายเป็น 404)
// ข่าวที่มีรุ่นใหม่แทนแล้วเป็นหน้าบาง (changelog รุ่นเก่า) → noindex + ไม่ลง sitemap/llms.txt (19 ต.ค. 2026 รอบแก้ AdSense)
// ข่าวโปรแกรมช่วยเล่น (YYYY-MM-DD-<เกม>-trainer-plus<เลข>) ใช้กติกาเดียวกัน แต่เทียบเลข Plus แทนวันที่
// เพราะออกหลายรุ่นในวันเดียวได้ (kiwami2 Plus 48 กับ Plus 50 วันที่ 20 พ.ย. 2026)
// รุ่นแก้ใช้ตัวอักษรต่อท้ายเลข (Plus 50 → 50d · 55b → 55d) จึงเทียบเลขก่อนแล้วค่อยเทียบตัวอักษร
export function newerModFor(slug: string, postDate: string) {
  const t = slug.match(/^\d{4}-\d{2}-\d{2}-(.+)-trainer-plus(\d+)([a-z]?)$/)
  if (t) {
    const game = gameById(NEWS_GAME_ALIAS[t[1]] ?? t[1])
    const { version, updated } = game?.mod.trainer ?? {}
    const latest = version?.match(/(\d+)([a-z]?)/)
    const newer = !!latest && (Number(latest[1]) > Number(t[2]) || (Number(latest[1]) === Number(t[2]) && latest[2] > t[3]))
    if (!game || !version || !updated || !newer) return undefined
    return { id: game.id, name: game.shortTitle ?? game.title, version, updated, label: 'โปรแกรมช่วยเล่น' }
  }
  const m = slug.match(/^\d{4}-\d{2}-\d{2}-(.+)-thai-mod-v\d+$/)
  if (!m) return undefined
  const game = gameById(NEWS_GAME_ALIAS[m[1]] ?? m[1])
  const { version, updated } = game?.mod ?? {}
  if (!game || !version || !updated || updated <= postDate) return undefined
  return { id: game.id, name: game.shortTitle ?? game.title, version, updated, label: 'ม็อดแปลไทย' }
}

export const TRAINER_NEWS_TAG = 'โปรแกรมช่วยเล่น'

// ข่าวที่ไม่ให้ index (robots noindex + ไม่ลง sitemap/llms.txt): ข่าวรุ่นเก่าที่มีรุ่นใหม่แทนแล้ว
// และข่าวโปรแกรมช่วยเล่นทั้งหมดขณะ TRAINER_NEWS_INDEXED = false (ดู src/lib/site.ts) — ข่าวยังเปิดอ่านได้ปกติ
export function newsNoindex(post: { slug: string; date: string; tag: string }) {
  return !!newerModFor(post.slug, post.date) || (!TRAINER_NEWS_INDEXED && post.tag === TRAINER_NEWS_TAG)
}
