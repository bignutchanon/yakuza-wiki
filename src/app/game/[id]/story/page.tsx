import type { Metadata } from 'next'
import { Fragment } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GAMES, gameById, gameImage, gameShareImage, STEAM_CAPSULE_SIZE, type Game } from '@/data/games'
import { contentFor, substoryCountForChapter, type Chapter } from '@/lib/content'
import { pageMeta } from '@/lib/site'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import Markdown from '@/components/Markdown'
import Byline from '@/components/Byline'
import JsonLd from '@/components/JsonLd'
import { ChapterArt } from '@/components/Screenshots'

// สรุปเนื้อเรื่องทั้งภาคในหน้าเดียว — รวมจาก src/content/<id>/ch-NN.md ทุกไฟล์ บทที่ N อยู่ที่ #ch-N
// ลิงก์เก่า /game/<id>/ch/<n>/ เด้งมาที่นี่ (ดู ch/[n]/page.tsx)

export function generateStaticParams() {
  return GAMES.filter((g) => contentFor(g.id).chapters.length).map((g) => ({ id: g.id }))
}
export const dynamicParams = false

type Props = { params: Promise<{ id: string }> }

const storyTitle = (game: Game, chapters: Chapter[]) => `สรุปเนื้อเรื่อง ${game.shortTitle ?? game.title} ครบ ${chapters.length} บท`

const storyDescription = (game: Game, chapters: Chapter[]) =>
  `${storyTitle(game, chapters)} ตั้งแต่ "${chapters[0].thai}" ถึง "${chapters[chapters.length - 1].thai}" พร้อมตัวละคร ศึกสำคัญ และเส้นทางภารกิจของแต่ละบท`

// หัวข้อในไฟล์บทเริ่มที่ ## — ในหน้ารวม ชื่อบทเป็น h2 แล้ว จึงลดหัวข้อข้างในลงหนึ่งระดับ
const demoteHeadings = (md: string) => md.replace(/^(#{2,5}) /gm, '#$1 ')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const game = gameById(id)
  const { chapters } = contentFor(id)
  if (!game || !chapters.length) return {}
  return pageMeta({
    title: storyTitle(game, chapters),
    description: storyDescription(game, chapters),
    path: `/game/${id}/story/`,
    image: { url: gameShareImage(game), ...STEAM_CAPSULE_SIZE },
    type: 'article',
  })
}

export default async function StoryPage({ params }: Props) {
  const { id } = await params
  const game = gameById(id)
  const { chapters, substories, guide } = contentFor(id)
  if (!game || !chapters.length) notFound()

  const path = `/game/${id}/story/`
  const startsPart = (i: number) => !!chapters[i].part && chapters[i].part !== chapters[i - 1]?.part

  return (
    <div className="page">
      <JsonLd
        data={[
          articleJsonLd({
            headline: storyTitle(game, chapters),
            description: storyDescription(game, chapters),
            path,
            image: gameImage(game),
            section: game.title,
          }),
          breadcrumbJsonLd([
            { name: game.title, path: `/game/${id}/` },
            { name: 'สรุปเนื้อเรื่อง', path },
          ]),
        ]}
      />

      <div className="ch-head">
        <div className="eyebrow">
          <Link href={`/game/${id}`}>{game.title}</Link>
        </div>
        <h1>สรุปเนื้อเรื่องครบ {chapters.length} บท</h1>
        <div className="en-title">{game.setting}</div>
      </div>

      <Byline note="สรุปจากการเล่นจริงและบทในไฟล์เกม" />

      <div className="spoiler-note">สปอยล์เนื้อเรื่องทั้งภาคจนถึงตอนจบ — กดชื่อบทในสารบัญเพื่อข้ามไปบทที่เล่นถึง</div>

      <nav id="toc" className="story-toc" aria-label="สารบัญบท">
        <ul className="chapter-list">
          {chapters.map((ch, i) => (
            <Fragment key={ch.n}>
              {startsPart(i) && <li className="part-label">{ch.part}</li>}
              <li>
                <a href={`#ch-${ch.n}`}>
                  <span className="n">{ch.n}</span>
                  <span>{ch.thai || ch.title}</span>
                  {ch.thai && <span className="en">{ch.title}</span>}
                </a>
              </li>
            </Fragment>
          ))}
        </ul>
      </nav>

      {chapters.map((ch, i) => {
        const quests = substoryCountForChapter(id, ch.n)
        return (
          <Fragment key={ch.n}>
            {startsPart(i) && <div className="story-part">{ch.part}</div>}
            <section id={`ch-${ch.n}`} className="story-ch">
              <div className="ch-head">
                <div className="ch-n">บทที่ {ch.n}</div>
                <h2>{ch.thai || ch.title}</h2>
                {ch.thai && <div className="en-title">{ch.title}</div>}
              </div>
              <ChapterArt game={game} n={ch.n} />
              <Markdown text={demoteHeadings(ch.body)} />
              <p className="story-foot">
                {quests > 0 && (
                  <Link href={`/game/${id}/substories`}>บทนี้มีเควสเสริมเปิดใหม่ {quests} เควส →</Link>
                )}
                <a href="#toc">↑ สารบัญ</a>
              </p>
            </section>
          </Fragment>
        )
      })}

      <section className="ch-more">
        <h2>อ่านต่อในภาคนี้</h2>
        <ul>
          <li>
            <Link href={`/game/${id}`}>หน้ารวม {game.title}</Link> — ข้อมูลภาคและม็อดแปลไทย
          </li>
          {substories && (
            <li>
              <Link href={`/game/${id}/substories`}>เควสเสริมทั้งหมด</Link> — จุดรับงาน เงื่อนไขปลดล็อก และสรุปแต่ละเควส
            </li>
          )}
          {guide && (
            <li>
              <Link href={`/game/${id}/guide`}>{guide.meta.title || `ไกด์เล่น ${game.title}`}</Link>
            </li>
          )}
        </ul>
      </section>
    </div>
  )
}
