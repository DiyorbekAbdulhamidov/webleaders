import { createHmac } from 'crypto'
import { NextResponse } from 'next/server'
import { readPortfolio, writePortfolio, saveImage, diagnostics, type DraftProject } from '@/lib/portfolio-store'
import { createCounter, escapeHtml as esc, oneLine, safeEqual } from '@/lib/security'
import type { Project } from '@/data/projects'

/** Kim yozgani — begona xabarni adminga uzatishda kerak */
interface TelegramFrom {
  id?: number
  first_name?: string
  last_name?: string
  username?: string
}

/** Hujjat/video/ovozli xabar obyektining biz ishlatadigan qismi */
interface TelegramFile {
  file_id: string
  file_name?: string
}

/** Telegram webhook'dan keladigan ma'lumotning biz ishlatadigan qismi */
interface TelegramUpdate {
  message?: {
    message_id?: number
    chat?: { id?: number }
    from?: TelegramFrom
    text?: string
    caption?: string
    photo?: { file_id: string }[]
    document?: TelegramFile
    video?: TelegramFile
    video_note?: TelegramFile
    voice?: TelegramFile
    audio?: TelegramFile
  }
}

type TelegramMessage = NonNullable<TelegramUpdate['message']>

/**
 * TELEGRAM PORTFOLIO BOT WEBHOOK
 *
 * Admin Telegram orqali portfolio boshqaradi:
 *   /yangi    — yangi loyiha qoralamasini boshlash
 *   Nomi: ... — maydonlarni to'ldirish (Nomi, Kategoriya, Tavsif, Stack, URL, Yil)
 *   [rasm]    — rasm yuborish (bir nechta mumkin)
 *   /korish   — qoralamani ko'rish
 *   /saqlash  — saytga chiqarish
 *   /bekor    — qoralamani bekor qilish
 *   /royxat   — bot orqali qo'shilgan loyihalar
 *   /ochirish slug — loyihani o'chirish
 *
 * Xavfsizlik: buyruqlar faqat TELEGRAM_ADMIN_IDS (yoki TELEGRAM_CHAT_ID) dagi
 * chatlardan va faqat so'rov TELEGRAM_WEBHOOK_SECRET bilan tasdiqlanganda
 * bajariladi.
 */

const TOKEN = process.env.TELEGRAM_BOT_TOKEN
const API = `https://api.telegram.org/bot${TOKEN}`

function adminIds(): string[] {
  const ids = process.env.TELEGRAM_ADMIN_IDS || process.env.TELEGRAM_CHAT_ID || ''
  return ids.split(',').map(s => s.trim()).filter(Boolean)
}

/**
 * Qoralama kaliti. data/portfolio.json ochiq repoda turadi, shuning uchun u
 * yerga admin chat raqamining o'zi emas, undan olingan iz yoziladi.
 */
function draftKeyFor(chatKey: string): string {
  return createHmac('sha256', TOKEN ?? '').update(chatKey).digest('hex').slice(0, 16)
}

interface TelegramResult {
  ok?: boolean
  result?: { message_id?: number }
}

/** Bot API chaqiruvi. Xato bo'lsa null qaytadi — webhook hech qachon yiqilmaydi */
async function tg(method: string, payload: Record<string, unknown>): Promise<TelegramResult | null> {
  try {
    const res = await fetch(`${API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    return (await res.json()) as TelegramResult
  } catch {
    return null
  }
}

async function reply(chatId: number | string, text: string, extra?: Record<string, unknown>) {
  await tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...extra })
}

/* ============================================================
   BEGONA XABARNI ADMINGA UZATISH
   ------------------------------------------------------------
   Nega kerak: bu bot `moslik.uz` ning ommaviy ofertasida ham,
   to'lov sahifasida ham RASMIY aloqa manzili sifatida yozilgan
   (`src/lib/legal.ts`, `src/lib/payment.ts` — boshqa loyiha).
   Ilgari admin bo'lmagan odamning xabari JIMGINA tashlanardi:
   yozgan odamga javob yo'q, adminga xabar yo'q. Ya'ni pul
   to'lamoqchi bo'lgan mijoz hech kimga yeta olmasdi.

   HTML QOCHIRISH SHART: `reply()` `parse_mode: 'HTML'` bilan
   yuboradi. Begona matnda `<` yoki `&` bo'lsa Telegram butun
   xabarni RAD ETADI (400) va uzatish jimgina yo'qoladi.

   FAYLLAR: buxgalter bank ko'chirmasini (Excel/PDF) izohsiz
   yuborishi mumkin — unda matn yo'q. Ilgari bunday xabar ham
   jimgina tashlanardi. Endi fayl/rasm/video/ovozli xabarning
   O'ZI `copyMessage` bilan adminga ko'chiriladi: Telegram
   `file_id` ni server tomonida qayta ishlatadi, yuklab olish
   ham, hajm chegarasi ham yo'q.
   ============================================================ */

/* Bitta chatdan 10 daqiqada shuncha xabar uzatiladi. Bot sayt arizalarini ham
   shu token bilan yuboradi: toshqin bo'lsa Telegram arizalarni ham to'xtatadi. */
const FORWARD_LIMIT = 20
const countForwards = createCounter(10 * 60 * 1000)

/** Uzun xabar Telegram chegarasiga urilmasligi uchun qisqartiriladi */
const MAX_FORWARD = 1500

/** Matnsiz kelishi mumkin bo'lgan media turlari va admin uchun yorlig'i */
const MEDIA_KINDS = [
  ['document', 'файл'],
  ['video', 'видео'],
  ['video_note', 'видео хабар'],
  ['voice', 'овозли хабар'],
  ['audio', 'аудио'],
] as const

/** Xabarda media bo'lsa uning yorlig'i (fayl nomi bilan), aks holda null. QochirilMAGAN matn */
function describeMedia(message: TelegramMessage): string | null {
  if (Array.isArray(message.photo) && message.photo.length > 0) return 'расм'
  for (const [key, label] of MEDIA_KINDS) {
    const file = message[key]
    if (file?.file_id) return file.file_name ? `${label}: ${file.file_name}` : label
  }
  return null
}

async function forwardToAdmins(
  from: TelegramFrom | undefined,
  chatKey: string,
  messageId: number | undefined,
  text: string,
  media: string | null
) {
  const admins = adminIds()
  if (admins.length === 0) return

  const name = [from?.first_name, from?.last_name].filter(Boolean).join(' ').trim()
  const who = [
    name ? esc(name) : null,
    from?.username ? `@${esc(from.username)}` : null,
  ].filter(Boolean).join(' · ') || 'номаълум'

  const cut = text.length > MAX_FORWARD ? '\n\n<i>…қисқартирилди</i>' : ''
  const body = [
    media ? `<i>(${esc(media)})</i>` : null,
    text ? esc(text.slice(0, MAX_FORWARD)) + cut : null,
  ].filter(Boolean).join('\n') || '<i>(бўш хабар)</i>'

  const head =
    `📨 <b>Ботга хабар келди</b>\n\n` +
    `<b>Кимдан:</b> ${who}\n` +
    `<b>Chat ID:</b> <code>${esc(chatKey)}</code>\n\n` +
    `${body}\n\n`
  const tail = `<i>Жавоб бериш учун унга Telegram'да ёзинг.</i>`

  for (const admin of admins) {
    // Avval faylning o'zi, keyin izoh unga javob (reply) sifatida —
    // admin chatida qaysi fayl kimdan kelgani bir qarashda ko'rinadi.
    // copyMessage asl caption'ni o'z formatlashi bilan ko'chiradi
    // (parse_mode yo'q), shuning uchun u yerda esc() kerak emas.
    let copiedId: number | undefined
    if (media && messageId !== undefined) {
      const res = await tg('copyMessage', { chat_id: admin, from_chat_id: chatKey, message_id: messageId })
      if (res?.ok) copiedId = res.result?.message_id
    }

    const warn = media && copiedId === undefined
      ? `⚠️ <i>Иловани нусхалаб бўлмади — юборувчидан қайта юборишни сўранг.</i>\n\n`
      : ''

    await reply(
      admin,
      head + warn + tail,
      copiedId !== undefined
        ? { reply_parameters: { message_id: copiedId, allow_sending_without_reply: true } }
        : undefined
    )
  }
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/o['’ʻʼ]/g, 'o')
    .replace(/g['’ʻʼ]/g, 'g')
    .replace(/['’ʻʼ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50) || `loyiha-${Date.now()}`
}

const HELP_TEXT = `<b>🤖 WEBLEADERS PORTFOLIO BOT</b>

Yangi loyiha qo'shish tartibi:

1️⃣ /yangi — qoralama boshlash
2️⃣ Maydonlarni yuboring (har birini alohida xabarda yoki bitta xabarda, har biri yangi qatordan):

<code>Nomi: Loyiha nomi</code>
<code>Kategoriya: E-commerce</code>
<code>Tavsif: Loyiha haqida qisqacha</code>
<code>Stack: Next.js, Tailwind, CRM</code>
<code>URL: https://sayt.uz</code>
<code>Yil: 2026</code>

3️⃣ Rasmlarni yuboring (1-6 ta, oddiy rasm sifatida)
4️⃣ /korish — tekshirish
5️⃣ /saqlash — saytga chiqarish ✅

Boshqa buyruqlar:
/royxat — qo'shilgan loyihalar
/ochirish slug — loyihani o'chirish
/bekor — qoralamani bekor qilish`

/** Faqat http(s) havola qabul qilinadi, boshqasi null */
function parseUrl(value: string): string | null {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return url.href.length <= 300 ? url.href : null
  } catch {
    return null
  }
}

/** Xabar matnidan maydonlarni ajratib olish. Uzunlik cheklangan: aks holda
    qoralama ko'rinishi Telegram'ning 4096 belgilik chegarasiga sig'maydi */
function parseFields(text: string, draft: DraftProject): { updated: string[]; draft: DraftProject } {
  const updated: string[] = []
  const lines = text.split('\n')
  for (const line of lines) {
    const m = line.match(/^\s*(Nomi|Kategoriya|Tavsif|Stack|URL|Yil)\s*:\s*(.+)$/i)
    if (!m) continue
    const key = m[1].toLowerCase()
    const value = oneLine(m[2])
    if (!value) continue
    if (key === 'nomi') { draft.name = value.slice(0, 100); updated.push('Nomi') }
    else if (key === 'kategoriya') { draft.category = value.slice(0, 60); updated.push('Kategoriya') }
    else if (key === 'tavsif') { draft.desc = value.slice(0, 1000); updated.push('Tavsif') }
    else if (key === 'stack') { draft.tech = value.split(',').map(s => s.trim().slice(0, 40)).filter(Boolean).slice(0, 15); updated.push('Stack') }
    else if (key === 'url') { const url = parseUrl(value); if (url) { draft.url = url; updated.push('URL') } }
    else if (key === 'yil') { const y = parseInt(value); if (y > 2000) { draft.year = y; updated.push('Yil') } }
  }
  return { updated, draft }
}

function draftPreview(d: DraftProject): string {
  return `<b>📋 QORALAMA HOLATI</b>

<b>Nomi:</b> ${esc(d.name || '—')}
<b>Kategoriya:</b> ${esc(d.category || '—')}
<b>Tavsif:</b> ${esc(d.desc || '—')}
<b>Stack:</b> ${esc(d.tech?.join(', ') || '—')}
<b>URL:</b> ${esc(d.url || '—')}
<b>Yil:</b> ${d.year || new Date().getFullYear()}
<b>Rasmlar:</b> ${d.images.length} ta

${d.name && d.desc && d.images.length > 0
  ? '✅ Saqlashga tayyor — /saqlash'
  : '⚠️ Kamida Nomi, Tavsif va 1 ta rasm kerak'}`
}

/** Telegramdan rasmni yuklab olish */
async function downloadPhoto(fileId: string): Promise<Buffer | null> {
  try {
    const fileRes = await fetch(`${API}/getFile?file_id=${encodeURIComponent(fileId)}`)
    const fileJson = await fileRes.json()
    if (!fileJson.ok) return null
    const filePath = fileJson.result.file_path
    const imgRes = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${filePath}`)
    if (!imgRes.ok) return null
    return Buffer.from(await imgRes.arrayBuffer())
  } catch {
    return null
  }
}

export async function POST(req: Request) {
  if (!TOKEN) {
    return NextResponse.json({ ok: true })
  }

  // So'rov Telegram'dan kelganini faqat webhook kaliti tasdiqlaydi
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET
  if (secret && !safeEqual(req.headers.get('x-telegram-bot-api-secret-token'), secret)) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  let update: TelegramUpdate
  try {
    update = await req.json()
  } catch {
    return NextResponse.json({ ok: true })
  }

  const message = update?.message
  if (!message) return NextResponse.json({ ok: true })

  const chatId = message.chat?.id
  if (chatId === undefined) return NextResponse.json({ ok: true })
  const chatKey = String(chatId)

  // Portfolio BUYRUQLARI faqat adminlarga. Lekin begona odamning
  // xabari endi TASHLANMAYDI: u adminga uzatiladi va yozgan odam
  // xabari yetganini biladi. Sabab funksiya izohida.
  const admins = adminIds()
  if (!admins.includes(chatKey)) {
    const incoming: string = (message.text || message.caption || '').trim()
    const media = describeMedia(message)

    // Bo'sh xabarga (stiker, joylashuv va h.k.) javob ham, uzatish ham kerak emas
    if (incoming || media) {
      const count = countForwards(chatKey)
      if (count > FORWARD_LIMIT) {
        // Bir marta ogohlantiriladi, keyingi xabarlarga javob ham ketmaydi
        if (count === FORWARD_LIMIT + 1) {
          await reply(chatId, 'Хабарлар жуда кўп. Илтимос, 10 дақиқадан кейин қайта ёзинг.')
        }
        return NextResponse.json({ ok: true })
      }
      await forwardToAdmins(message.from, chatKey, message.message_id, incoming, media)
      await reply(
        chatId,
        'Раҳмат! Хабарингиз қабул қилинди ва жамоага юборилди.\n\n' +
          'Саволингиз <b>Moslik</b> ёки тўлов бўйича бўлса — шу ерга ёзаверинг, ' +
          'жавоб шу чатга келади.'
      )
    }
    return NextResponse.json({ ok: true })
  }

  // Kalit sozlanmagan bo'lsa buyruqlar yopiq, mijoz xabarlari esa uzatilaveradi
  if (!secret) {
    if (countForwards(chatKey) === 1) {
      await reply(chatId, '⚠️ Buyruqlar o\'chirilgan: Vercel\'da <code>TELEGRAM_WEBHOOK_SECRET</code> sozlanmagan. Tartibi README faylida.')
    }
    return NextResponse.json({ ok: true })
  }

  const text: string = (message.text || message.caption || '').trim()
  const draftKey = draftKeyFor(chatKey)

  try {
    // --- BUYRUQLAR ---
    if (text === '/start' || text === '/help') {
      await reply(chatId, HELP_TEXT)
      return NextResponse.json({ ok: true })
    }

    if (text === '/yangi') {
      const data = await readPortfolio(true)
      data.drafts[draftKey] = { images: [] }
      await writePortfolio(data, 'chore: portfolio draft start')
      await reply(chatId, `🆕 Yangi loyiha qoralamasi ochildi!\n\nEndi maydonlarni yuboring:\n\n<code>Nomi: Loyiha nomi\nKategoriya: E-commerce\nTavsif: Qisqacha tavsif\nStack: Next.js, Tailwind\nURL: https://sayt.uz</code>\n\nKeyin rasmlarni yuboring 📸`)
      return NextResponse.json({ ok: true })
    }

    if (text === '/bekor') {
      const data = await readPortfolio(true)
      delete data.drafts[draftKey]
      await writePortfolio(data, 'chore: portfolio draft cancel')
      await reply(chatId, '❌ Qoralama bekor qilindi.')
      return NextResponse.json({ ok: true })
    }

    if (text === '/korish') {
      const data = await readPortfolio(true)
      const draft = data.drafts[draftKey]
      if (!draft) {
        await reply(chatId, '⚠️ Aktiv qoralama yo\'q. /yangi bilan boshlang.')
      } else {
        await reply(chatId, draftPreview(draft))
      }
      return NextResponse.json({ ok: true })
    }

    if (text === '/royxat') {
      const data = await readPortfolio(true)
      if (data.projects.length === 0) {
        await reply(chatId, '📭 Bot orqali qo\'shilgan loyihalar hali yo\'q.')
      } else {
        const list = data.projects
          .map((p, i) => `${i + 1}. <b>${esc(p.name)}</b> — <code>${esc(p.slug)}</code>`)
          .join('\n')
        await reply(chatId, `<b>📚 BOT ORQALI QO'SHILGAN LOYIHALAR:</b>\n\n${list}\n\nO'chirish: <code>/ochirish slug</code>`)
      }
      return NextResponse.json({ ok: true })
    }

    if (text.startsWith('/ochirish')) {
      const slug = text.replace('/ochirish', '').trim()
      if (!slug) {
        await reply(chatId, '⚠️ Slug kiriting: <code>/ochirish loyiha-slug</code>')
        return NextResponse.json({ ok: true })
      }
      const data = await readPortfolio(true)
      const before = data.projects.length
      data.projects = data.projects.filter(p => p.slug !== slug)
      if (data.projects.length === before) {
        await reply(chatId, `⚠️ <code>${esc(slug.slice(0, 60))}</code> topilmadi. /royxat bilan tekshiring.`)
      } else {
        await writePortfolio(data, `chore: remove portfolio project ${slug}`)
        await reply(chatId, `🗑 <b>${esc(slug)}</b> o'chirildi. Sayt bir daqiqa ichida yangilanadi.`)
      }
      return NextResponse.json({ ok: true })
    }

    if (text === '/saqlash') {
      const data = await readPortfolio(true)
      const draft = data.drafts[draftKey]
      if (!draft || !draft.name || !draft.desc || draft.images.length === 0) {
        await reply(chatId, '⚠️ Qoralama to\'liq emas. Kamida <b>Nomi</b>, <b>Tavsif</b> va <b>1 ta rasm</b> bo\'lishi kerak.\n\n/korish bilan holatni tekshiring.')
        return NextResponse.json({ ok: true })
      }

      const slug = slugify(draft.name)
      const desc = draft.desc || ''
      const project: Project = {
        slug,
        name: draft.name,
        category: { UZ: draft.category || 'Web Loyiha', RU: draft.category || 'Web Loyiha', EN: draft.category || 'Web Loyiha' },
        desc: { UZ: desc, RU: desc, EN: desc },
        longDesc: { UZ: desc, RU: desc, EN: desc },
        tech: draft.tech || [],
        images: draft.images,
        url: draft.url,
        year: draft.year || new Date().getFullYear(),
        featured: true
      }

      data.projects = [project, ...data.projects.filter(p => p.slug !== slug)]
      delete data.drafts[draftKey]
      const saved = await writePortfolio(data, `feat: add portfolio project ${slug} via telegram bot`)

      if (!saved) {
        await reply(chatId, `❌ Saqlashda xatolik: ma'lumotlar omboriga yozib bo'lmadi.\n\nVercel'da <code>GITHUB_TOKEN</code> (Contents: write huquqi bilan) va <code>GITHUB_REPO</code> to'g'ri sozlanganini tekshiring.`)
        return NextResponse.json({ ok: true })
      }

      await reply(chatId, `🎉 <b>${esc(project.name)}</b> saytga qo'shildi!\n\n🔗 https://webleaders.uz/portfolio/${slug}\n\nSayt 1-2 daqiqa ichida yangilanadi.`)
      return NextResponse.json({ ok: true })
    }

    // --- RASM QABUL QILISH ---
    if (message.photo && Array.isArray(message.photo) && message.photo.length > 0) {
      const data = await readPortfolio(true)
      const draft = data.drafts[draftKey]
      if (!draft) {
        await reply(chatId, '⚠️ Avval /yangi bilan qoralama boshlang.')
        return NextResponse.json({ ok: true })
      }
      if (draft.images.length >= 6) {
        await reply(chatId, '⚠️ Maksimum 6 ta rasm. /saqlash bilan yakunlang.')
        return NextResponse.json({ ok: true })
      }

      // Eng katta o'lchamdagi rasmni olamiz
      const photo = message.photo[message.photo.length - 1]
      const buffer = await downloadPhoto(photo.file_id)
      if (!buffer) {
        await reply(chatId, '❌ Rasmni yuklab bo\'lmadi. Qayta urinib ko\'ring.')
        return NextResponse.json({ ok: true })
      }

      const fileName = `tg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`
      const publicPath = await saveImage(fileName, buffer)
      if (!publicPath) {
        await reply(chatId, '❌ Rasmni saqlab bo\'lmadi. Sozlamalarni tekshiring.')
        return NextResponse.json({ ok: true })
      }

      draft.images.push(publicPath)

      // Rasm bilan birga caption'da maydonlar bo'lsa, ularni ham o'qiymiz
      if (text) parseFields(text, draft)

      await writePortfolio(data, 'chore: portfolio draft image')
      await reply(chatId, `📸 Rasm qabul qilindi (${draft.images.length}/6).\n\n${draft.name && draft.desc ? '✅ /saqlash bilan yakunlashingiz mumkin' : 'Maydonlarni to\'ldirishni unutmang — /korish'}`)
      return NextResponse.json({ ok: true })
    }

    // --- MAYDONLARNI QABUL QILISH ---
    if (text) {
      const data = await readPortfolio(true)
      const draft = data.drafts[draftKey]
      if (!draft) {
        await reply(chatId, '⚠️ Aktiv qoralama yo\'q.\n\n/yangi — yangi loyiha boshlash\n/help — yordam')
        return NextResponse.json({ ok: true })
      }

      const { updated } = parseFields(text, draft)
      if (updated.length === 0) {
        await reply(chatId, '⚠️ Maydon topilmadi. Format:\n\n<code>Nomi: Loyiha nomi</code>\n\n/help — to\'liq yordam')
        return NextResponse.json({ ok: true })
      }

      await writePortfolio(data, 'chore: portfolio draft fields')
      await reply(chatId, `✅ Yangilandi: <b>${updated.join(', ')}</b>\n\n${draftPreview(draft)}`)
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[TELEGRAM BOT ERROR]:', err)
    await reply(chatId, '❌ Texnik xatolik yuz berdi. Qayta urinib ko\'ring.')
    return NextResponse.json({ ok: true })
  }
}

// Health check + diagnostika (?diag=1). Kalit faqat `x-diag-key` sarlavhasida
// qabul qilinadi: manzilga yozilgan kalit server loglari va brauzer tarixida qoladi.
export async function GET(req: Request) {
  const url = new URL(req.url)
  if (url.searchParams.get('diag') === '1') {
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET
    // Diagnostika repoga commit yozadi. Kalit sozlanmagan bo'lsa ham hamma uchun yopiq.
    if (!safeEqual(req.headers.get('x-diag-key'), secret)) {
      return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
    }
    const diag = await diagnostics()
    return NextResponse.json({ ok: true, ...diag })
  }
  return NextResponse.json({ ok: true, service: 'webleaders-telegram-portfolio-bot' })
}
