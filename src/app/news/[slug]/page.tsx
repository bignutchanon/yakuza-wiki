import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { newsPosts, newsBySlug, thaiDate } from '@/lib/content'
import { pageMeta } from '@/lib/site'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import { newerModFor, newsNoindex } from '@/lib/news'
import Markdown from '@/components/Markdown'
import Byline from '@/components/Byline'
import JsonLd from '@/components/JsonLd'

// โพสต์ทั้งหมดรู้ล่วงหน้าตอน build จาก newsPosts — slug นอกลิสต์นี้ = 404
export const dynamicParams = false

export function generateStaticParams() {
  return newsPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = newsBySlug(slug)
  if (!post) return {}

  const meta = pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/news/${slug}/`,
    type: 'article',
    // frontmatter เก็บแค่วันที่ — เติมเวลา 00:00 เขตไทยให้เป็น ISO 8601 เต็มรูปแบบตามที่ Open Graph กำหนด
    publishedTime: `${post.date}T00:00:00+07:00`,
  })
  // ข่าวม็อดรุ่นเก่าที่มีรุ่นใหม่แทนแล้ว + ข่าวโปรแกรมช่วยเล่นขณะปิด index → noindex (ดู lib/news.ts) — follow ไว้ให้บอตตามลิงก์ไปหน้าเกมต่อ
  return newsNoindex(post) ? { ...meta, robots: { index: false, follow: true } } : meta
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const idx = newsPosts.findIndex((p) => p.slug === slug)
  const post = newsPosts[idx]
  if (!post) notFound()

  // newsPosts เรียงใหม่ → เก่า ดังนั้น index ที่น้อยกว่า = โพสต์ที่ใหม่กว่า
  const newer = newsPosts[idx - 1]
  const older = newsPosts[idx + 1]
  const path = `/news/${slug}/`
  const newerMod = newerModFor(slug, post.date)

  return (
    <div className="page">
      <JsonLd
        data={[
          articleJsonLd({
            type: 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            path,
            datePublished: post.date,
            section: post.tag || 'ข่าวสาร',
          }),
          breadcrumbJsonLd([
            { name: 'ข่าวสาร', path: '/news/' },
            { name: post.title, path },
          ]),
        ]}
      />

      <div className="eyebrow">
        <Link href="/news">ข่าวสาร</Link>
      </div>
      <div className="news-post-head">
        {post.tag && <span className="badge">{post.tag}</span>}
        <span className="news-post-date">{thaiDate(post.date)}</span>
      </div>
      <h1 className="game-title">{post.title}</h1>
      <Byline date={post.date} />

      {newerMod && (
        <Link href={`/game/${newerMod.id}/`} className="news-strip">
          <span className="news-strip-tag">มีรุ่นใหม่แล้ว</span>
          <span className="news-strip-title">
            ข่าวนี้เป็นของรุ่นเก่า — {newerMod.label} {newerMod.name} รุ่นล่าสุดคือ{' '}
            <strong>{newerMod.version}</strong> ({thaiDate(newerMod.updated)}) โหลดได้ที่หน้าเกม →
          </span>
        </Link>
      )}

      <Markdown text={post.body} />

      <div className="pager">
        <span>
          {older && (
            <Link href={`/news/${older.slug}`}>← {older.title}</Link>
          )}
        </span>
        <span>
          {newer && (
            <Link href={`/news/${newer.slug}`}>{newer.title} →</Link>
          )}
        </span>
      </div>
    </div>
  )
}
