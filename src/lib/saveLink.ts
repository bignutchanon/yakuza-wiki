// ตรวจช่อง "ลิงก์ไฟล์เซฟ" ของฟอร์มแจ้งบั๊ก — <input type="url"> ปล่อยข้อความอย่าง "https://..." ผ่าน
// (มีคนส่งแบบนั้นมาจริง 21 ธ.ค. 2026) จึงรับเฉพาะลิงก์แชร์ของเว็บฝากไฟล์
//
// ตรวจฝั่งเว็บเท่านั้น ห้ามย้ายไป scripts/report-form.gs: ตัวติดตั้ง exe ส่ง saveLink เป็นข้อความ
// "อยู่ในไฟล์แนบ (zip …)" เข้าปลายทางเดียวกัน
//
// ไม่รับลิงก์ไฟล์แนบ Discord โดยตั้งใจ เพราะหมดอายุเองก่อนได้เปิดดู

const FILE_HOSTS = [
  'mediafire.com',
  'mega.nz',
  'dropbox.com',
  '1drv.ms',
  'onedrive.live.com',
  'gofile.io',
  'pixeldrain.com',
  'wetransfer.com',
  'we.tl',
  'box.com',
  'icloud.com',
  'drive.proton.me',
  'terabox.com',
  '1024terabox.com',
]

export const SAVE_LINK_ERROR =
  'ลิงก์นี้ไม่ใช่ลิงก์ของไฟล์ที่ฝากไว้ — อัปไฟล์เซฟขึ้น Google Drive, MediaFire, MEGA, Dropbox, OneDrive หรือ Gofile แล้วก๊อปลิงก์แชร์ของไฟล์นั้นมาวาง'

export function isSaveLink(value: string): boolean {
  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    return false
  }
  const rest = url.pathname + url.search + url.hash

  // Drive ต้องมีไอดีไฟล์/โฟลเดอร์ — หน้า "ไดรฟ์ของฉัน" (/drive/my-drive) คนอื่นเปิดไม่ได้
  if (url.hostname === 'drive.google.com') return /(\/d\/|\/folders\/|[?&]id=)[\w-]{20,}/.test(rest)

  // เว็บอื่นขอแค่ไม่ใช่หน้าแรกของเว็บ (ลิงก์แชร์สั้นสุดคือ gofile.io/d/xxxxxx)
  return rest.length >= 9 && FILE_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h))
}
