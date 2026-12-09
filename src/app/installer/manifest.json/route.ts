import { GAMES } from '@/data/games'
import { INSTALL_RECIPES, INSTALLER_DOWNLOAD_URL, INSTALLER_LATEST_VERSION, INSTALLER_MIN_VERSION } from '@/data/installer'
import { SITE_URL } from '@/lib/site'

// สิ่งที่ YakuzaThaiInstaller.exe อ่านตอนเปิด — รายชื่อภาค + ลิงก์ซิปรุ่นล่าสุด (จาก games.ts) + สูตรติดตั้ง (จาก installer.ts)
// build เป็นไฟล์ static ครั้งเดียวตอน export เหมือน llms.txt
export const dynamic = 'force-static'

const GITHUB_PREFIX = 'https://github.com/bignutchanon/'

function buildManifest() {
  const games = GAMES.flatMap((g) => {
    const recipe = INSTALL_RECIPES[g.id]
    if (!recipe || g.mod.status !== 'released' || !g.mod.url) return []
    // exe รับเฉพาะลิงก์ GitHub ของเรา — ภาคที่ลิงก์ไม่ใช่ GitHub (เช่นย้ายกลับไป Drive) ให้ build พังดีกว่าส่งลิงก์ที่ exe ปฏิเสธ
    if (!g.mod.url.startsWith(GITHUB_PREFIX) || !g.mod.url.endsWith('.zip')) {
      throw new Error(`installer manifest: ${g.id} mod.url ต้องเป็นลิงก์ไฟล์ .zip บน ${GITHUB_PREFIX}`)
    }
    return [
      {
        id: g.id,
        title: g.shortTitle || g.title,
        version: g.mod.version ?? '',
        updated: g.mod.updated ?? '',
        url: g.mod.url,
        page: `${SITE_URL}/game/${g.id}/`,
        steamAppId: g.steamAppId ?? 0,
        copy: recipe.copy,
        added: recipe.added ?? [],
        remove: recipe.remove ?? [],
        detect: recipe.detect,
        tested: recipe.tested,
        after: recipe.after ?? '',
        par: recipe.par ?? [],
        srmm: recipe.srmm ?? '',
        clone: recipe.clone ?? [],
        notes: g.mod.changes ?? [],
      },
    ]
  })

  // ลายนิ้วมือของสองภาคซ้ำกัน = exe บน Epic/Game Pass จะจับโฟลเดอร์เดียวเป็นสองเกม
  for (const a of games) {
    for (const b of games) {
      if (a !== b && a.detect.every((p) => b.detect.includes(p))) {
        throw new Error(`installer manifest: detect ของ ${a.id} อยู่ในของ ${b.id} ทั้งหมด — แยกเกมไม่ออก`)
      }
    }
  }
  // exe รับ * ได้ตัวเดียว และต้องอยู่ในชื่อไฟล์ (ท่อนสุดท้าย) เท่านั้น
  for (const g of games) {
    for (const p of g.remove) {
      const parts = p.split('/')
      if (parts.slice(0, -1).some((s) => s.includes('*')) || (p.match(/\*/g) ?? []).length > 1 || p.includes('?')) {
        throw new Error(`installer manifest: ${g.id} remove "${p}" — ใส่ * ได้ตัวเดียวในชื่อไฟล์เท่านั้น`)
      }
    }
  }
  // exe รัน ParTool.exe ที่มากับซิปเท่านั้น · add ลงท้าย /* = base/to ต้องมี * ตัวเดียว
  for (const g of games) {
    for (const p of g.par) {
      if (!/(^|\/)ParTool\.exe$/i.test(p.tool)) throw new Error(`installer manifest: ${g.id} par tool "${p.tool}" ต้องเป็นไฟล์ ParTool.exe`)
      const wild = p.add.endsWith('/*')
      const stars = (x: string) => (x.match(/\*/g) ?? []).length
      if (stars(p.add) !== (wild ? 1 : 0) || stars(p.base) !== (wild ? 1 : 0) || stars(p.to) !== (wild ? 1 : 0) || stars(p.tool) !== 0) {
        throw new Error(`installer manifest: ${g.id} par "${p.add}" — ใส่ * ได้เฉพาะ add ที่ลงท้าย /* คู่กับ * ตัวเดียวใน base และ to`)
      }
    }
  }
  // exe 1.0.x ไม่รู้จัก par/srmm จะติดตั้งครึ่งเดียวแล้วบอกว่าเสร็จ → ต้องบังคับให้อัปเดต exe ก่อน
  const [major, minor] = INSTALLER_MIN_VERSION.split('.').map(Number)
  const minOk = major > 1 || (major === 1 && minor >= 1)
  for (const g of games) {
    if ((g.par.length || g.srmm || g.clone.length) && !minOk) {
      throw new Error(`installer manifest: ${g.id} ใช้ par/srmm/clone แต่ INSTALLER_MIN_VERSION = ${INSTALLER_MIN_VERSION} (ต้อง >= 1.1.0)`)
    }
  }
  for (const id of Object.keys(INSTALL_RECIPES)) {
    if (!GAMES.some((g) => g.id === id)) throw new Error(`installer manifest: ไม่มีเกม id ${id} ใน games.ts`)
  }

  return {
    schema: 1,
    latestInstallerVersion: INSTALLER_LATEST_VERSION,
    minInstallerVersion: INSTALLER_MIN_VERSION,
    installerUrl: INSTALLER_DOWNLOAD_URL,
    games,
  }
}

export function GET() {
  return Response.json(buildManifest())
}
