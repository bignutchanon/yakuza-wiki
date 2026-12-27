import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GAMES, gameById, gameShareImage, STEAM_CAPSULE_SIZE } from '@/data/games'
import { contentFor } from '@/lib/content'
import { pageMeta } from '@/lib/site'

// หน้าเด้งของลิงก์เก่า: /game/<id>/ch/<n>/ → /game/<id>/story/#ch-<n> (รวมทุกบทเป็นหน้าเดียว 27 ธ.ค. 2026)
// GitHub Pages ตอบ 301 ไม่ได้ และ permanentRedirect() ไม่เขียนแท็กเด้งลง HTML ของ static export จึงใช้ meta refresh 0 วินาที
// ซึ่ง Google นับเป็นการย้ายถาวร และทำงานได้โดยไม่ต้องมี JS — ห้ามลบก่อน ธ.ค. 2027 (Google ให้คงหน้าเด้งไว้อย่างน้อย 1 ปี)

export async function generateStaticParams() {
  return GAMES.flatMap((g) => contentFor(g.id).chapters.map((ch) => ({ id: g.id, n: String(ch.n) })))
}
export const dynamicParams = false

type Props = { params: Promise<{ id: string; n: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, n } = await params
  const game = gameById(id)
  if (!game) return {}
  return pageMeta({
    title: `${game.title} บทที่ ${n}`,
    path: `/game/${id}/story/`,
    image: { url: gameShareImage(game), ...STEAM_CAPSULE_SIZE },
    type: 'article',
  })
}

export default async function ChapterRedirect({ params }: Props) {
  const { id, n } = await params
  const game = gameById(id)
  if (!game) notFound()

  const target = `/game/${id}/story/#ch-${n}`
  return (
    <div className="page">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <p>
        หน้านี้ย้ายไปรวมที่ <a href={target}>{game.title} บทที่ {n}</a>
      </p>
    </div>
  )
}
