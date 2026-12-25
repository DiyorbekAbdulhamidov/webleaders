import { NextResponse } from 'next/server'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Matn bo'lmagan qiymat (son, obyekt) kelsa, bo'sh deb olinadi. */
const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

/* Bitta manzildan 10 daqiqada 5 tadan ortiq ariza qabul qilinmaydi.
   Xotira har server nusxasida alohida, lekin oddiy spamni to'xtatishga yetadi. */
const WINDOW = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map<string, number[]>()

function tooMany(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(time => now - time < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 1000) for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW) hits.delete(key)
  return recent.length > LIMIT
}

const fail = (status: number, message: string) => NextResponse.json({ success: false, message }, { status })

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return fail(400, 'So‘rov noto‘g‘ri')
  const data = body as Record<string, unknown>

  // Yashirin maydonni faqat bot to'ldiradi. Bot buni bilmasligi uchun "qabul qilindi" deymiz.
  if (text(data.website, 200)) return NextResponse.json({ success: true })

  const name = text(data.name, 100)
  const phone = text(data.phone, 30)
  const plan = text(data.plan, 200)
  const message = text(data.message, 1000)
  const page = text(data.page, 120)

  if (!name || phone.replace(/\D/g, '').length < 9) return fail(400, 'Ism va telefon raqami kerak')

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  if (tooMany(ip)) return fail(429, 'Juda ko‘p so‘rov. Birozdan keyin urinib ko‘ring')

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('[contact] TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID berilmagan')
    return fail(500, 'Server sozlanmagan')
  }

  const time = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent', dateStyle: 'medium', timeStyle: 'short' })
  const lines: string[] = [
    '<b>Yangi ariza</b>\n',
    `<b>Ism:</b> ${escapeHtml(name)}`,
    `<b>Telefon:</b> ${escapeHtml(phone)}`,
    plan && `<b>Kerak:</b> ${escapeHtml(plan)}`,
    message && `<b>Izoh:</b> ${escapeHtml(message)}`,
    page && `<b>Sahifa:</b> ${escapeHtml(page)}`,
    `\n<i>${time}</i>`
  ].filter(Boolean)

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: lines.join('\n'), parse_mode: 'HTML', disable_web_page_preview: true })
    })
    if (!res.ok) {
      console.error('[contact] Telegram rad etdi:', res.status, await res.text().catch(() => ''))
      return fail(502, 'Ariza yetib bormadi')
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[contact] Telegram bilan aloqa yo‘q:', error instanceof Error ? error.message : error)
    return fail(502, 'Ariza yetib bormadi')
  }
}
