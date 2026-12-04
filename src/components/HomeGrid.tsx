'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { STEAM_HEADER_SIZE } from '@/data/games'
import { fetchRecommendCounts } from '@/lib/recommend'
import { isFirstPaint } from '@/lib/firstPaint'
import Credit from './Credit'

const MotionLink = motion.create(Link)

// การ์ดโผล่ไล่จังหวะทีละใบเมื่อเลื่อนมาถึง + เด้งรับเมาส์ (โหลดหน้าแรกการ์ดขึ้นทันที ดู lib/firstPaint.ts)
// as const กัน TS ขยาย 'easeOut' เป็น string เฉย ๆ (framer-motion ต้องการ literal union ของ Easing)
const cardMotion = (i: number) =>
  ({
    initial: isFirstPaint() ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.4, delay: (i % 4) * 0.07, ease: 'easeOut' },
    whileHover: { y: -6, transition: { duration: 0.18 } },
  }) as const

// บทความ lore หน้าแรก — ข้อมูลคงที่ ไม่ได้มาจาก markdown จึงไม่ต้องส่งผ่าน props จาก server
const LORE_LINKS = [
  { slug: 'timeline', icon: '龍', title: 'ไทม์ไลน์ซีรีส์', desc: 'เหตุการณ์ 35+ ปี เรียงตามปีในเกม พร้อมลำดับที่แนะนำให้เล่น' },
  { slug: 'characters', icon: '侠', title: 'ตัวละครหลัก', desc: 'โปรไฟล์คิริว มาจิม่า อิจิบัง และตัวละครสำคัญข้ามภาค' },
  { slug: 'organizations', icon: '組', title: 'องค์กร & ตระกูล', desc: 'ตระกูลโทโจ พันธมิตรโอมิ และกลุ่มอิทธิพลทั้งซีรีส์' },
  { slug: 'places', icon: '街', title: 'สถานที่ในเกม', desc: 'คามุโรโจ โซเท็นโบริ อิจินโจ และเมืองอื่น ๆ พร้อมต้นแบบจริง' },
  { slug: 'tattoos', icon: '彫', title: 'รอยสัก (อิเรซึมิ)', desc: 'ความหมายลายสักของคิริว มาจิม่า และตัวละครหลัก พร้อมภาพเต็ม' },
]

// ข้อมูลภาคที่ serialize ได้ล้วน ๆ ส่งมาจาก server component (คำนวณ gameImage ไว้แล้ว)
export interface HomeGridGame {
  id: string
  title: string
  year: number
  releaseYear: number
  image: string
  /** คำโปรยภาคจาก games.ts — ข้อความเต็มอยู่ใน HTML ส่วนการ์ดตัดโชว์ 3 บรรทัดด้วย CSS */
  blurb: string
  modReleased: boolean
  // ข้อความป้ายมุมแบนเนอร์ ("อัปเดต v1.0.4") — null เมื่อไม่มีแพตช์ใหม่ (คำนวณจาก modUpdateBadge ฝั่ง server)
  updateBadge: string | null
}

interface HomeGridProps {
  games: HomeGridGame[]
}

// การ์ดที่มีอนิเมชัน (framer-motion) ของหน้าแรก — แยกเป็น client component เพราะ motion ต้องใช้ hook ฝั่ง browser
export default function HomeGrid({ games }: HomeGridProps) {
  // ยอดกดแนะนำของทุกภาค ดึงรอบเดียวหลังหน้าโหลด (static export ไม่มียอดตอน build)
  // ว่าง = ยังไม่โหลด/โหลดไม่สำเร็จ → ป้ายยอดไม่โชว์ การ์ดยังเหมือนเดิม
  const [counts, setCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    const ac = new AbortController()
    fetchRecommendCounts(
      games.map((g) => `game:${g.id}`),
      ac.signal
    ).then(setCounts)
    return () => ac.abort()
  }, [games])

  return (
    <>
      <h2 className="section-h">ทุกภาคในซีรีส์ (เรียงตามไทม์ไลน์เนื้อเรื่อง)</h2>
      <div className="game-grid">
        {games.map((g, i) => (
          <MotionLink key={g.id} href={`/game/${g.id}`} className="game-card" {...cardMotion(i)}>
            <div className="card-media">
              <img src={g.image} alt={g.title} loading="lazy" {...STEAM_HEADER_SIZE} />
              {g.updateBadge && <span className="update-flag">{g.updateBadge}</span>}
              {/* ป้ายวางทับบนภาพ ไม่ใช่ในเนื้อการ์ด — ยอดมาถึงหลังหน้าโหลดแล้ว จะได้ไม่ดันเลย์เอาต์ (CLS) */}
              {counts[`game:${g.id}`] !== undefined && (
                <span
                  className="card-score"
                  aria-label={`${counts[`game:${g.id}`].toLocaleString('th-TH')} คนกดแนะนำภาคนี้`}
                >
                  <span aria-hidden="true">★ {counts[`game:${g.id}`].toLocaleString('th-TH')}</span>
                </span>
              )}
            </div>
            <div className="body">
              <h3>{g.title}</h3>
              <div className="meta">
                เหตุการณ์ปี {g.year} · วางจำหน่าย {g.releaseYear}
              </div>
              <p className="card-blurb">{g.blurb}</p>
              {g.modReleased && <span className="badge">มีม็อดแปลไทย</span>}
            </div>
          </MotionLink>
        ))}
      </div>
      <Credit href="https://store.steampowered.com/" label="ภาพปกทั้งหมด: © SEGA — จากหน้าร้าน Steam" />

      <h2 className="section-h">ทำความรู้จักจักรวาล Yakuza</h2>
      <div className="lore-grid">
        {LORE_LINKS.map((l, i) => (
          <MotionLink key={l.slug} href={`/lore/${l.slug}`} className="lore-card" {...cardMotion(i)}>
            <span className="lore-icon">{l.icon}</span>
            <div>
              <h3>{l.title}</h3>
              <p>{l.desc}</p>
            </div>
          </MotionLink>
        ))}
      </div>
    </>
  )
}
