import { NextResponse } from 'next/server'
import { clientKey, createCounter, escapeHtml, oneLine } from '@/lib/security'

/* Bitta manzildan 10 daqiqada 5 tadan ortiq ariza qabul qilinmaydi. */
const LIMIT = 5
const countRequests = createCounter(10 * 60 * 1000)

/** Eng uzun to'g'ri ariza ham bundan ancha kichik */
const MAX_BODY = 16 * 1024

export async function POST(req: Request) {
  try {
    // 1. Protokol va format xavfsizligini tekshirish
    // Turi aynan JSON bo'lishi shart: shunda boshqa saytdagi sahifa bu yerga
    // brauzer ruxsatisiz (CORS) so'rov yubora olmaydi.
    const contentType = req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
    if (contentType !== 'application/json') {
      return NextResponse.json(
        { success: false, message: "So'rov formati qabul qilinmas darajada" },
        { status: 415 }
      )
    }

    if (Number(req.headers.get('content-length')) > MAX_BODY) {
      return NextResponse.json(
        { success: false, message: "Axborot hajmi o'rnatilgan limitdan yuqori" },
        { status: 413 }
      )
    }

    const body: unknown = await req.json().catch(() => null)
    const { name, phone, plan } = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>

    // 2. Korporativ ma'lumotlar yaxlitligini tekshirish (matn bo'lmagan qiymat ham rad etiladi)
    if (
      typeof name !== 'string' || typeof phone !== 'string' || typeof plan !== 'string' ||
      !oneLine(name) || !oneLine(plan) || phone.replace(/\D/g, '').length < 9
    ) {
      return NextResponse.json(
        { success: false, message: "Tashabbus ma'lumotlari to'liq emas" },
        { status: 400 }
      )
    }

    // 3. Ma'lumot hajmi cheklovlari
    if (name.length > 100 || phone.length > 30 || plan.length > 1000) {
      return NextResponse.json(
        { success: false, message: "Axborot hajmi o'rnatilgan limitdan yuqori" },
        { status: 400 }
      )
    }

    if (countRequests(clientKey(req.headers)) > LIMIT) {
      return NextResponse.json(
        { success: false, message: "Juda ko'p so'rov. Birozdan keyin urinib ko'ring" },
        { status: 429 }
      )
    }

    // 4. Infratuzilma o'zgaruvchilari auditi
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!token || !chatId) {
      console.error("[CRITICAL] Tizim integratsiyasi xatoligi: Atrof-muhit tokenlari topilmadi.")
      return NextResponse.json(
        { success: false, message: "Server konfiguratsiyasida uzilish" },
        { status: 500 }
      )
    }

    // 5. Ma'lumotlarni xavfsiz shaklga keltirish
    const safeName = escapeHtml(oneLine(name))
    const safePhone = escapeHtml(oneLine(phone))
    const safePlan = escapeHtml(plan.trim())

    // Tashkent vaqti bo'yicha rasmiy formatlash
    const currentDate = new Date().toLocaleString("uz-UZ", {
      timeZone: "Asia/Tashkent",
      dateStyle: "medium",
      timeStyle: "short"
    })

    // 6. Yuqori darajadagi institutsional hisobot shablonini shakllantirish
    const text = `
💼 <b>STRATEGIK HAMKORLIK SO‘ROVI [WEBLEADERS]</b>
───────────────────────────
👤 <b>Tashabbuskor (F.I.O):</b> ${safeName}
📞 <b>Aloqa kanali:</b> <code>${safePhone}</code>
📊 <b>Muhandislik modeli:</b> ${safePlan}
───────────────────────────
⏱ <b>Tizimli vaqt (Tashkent):</b> <i>${currentDate}</i>
    `.trim()

    // 7. Telegram Gateway API orqali uzatish
    const telegramRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      }),
    })

    // 8. Gateway javobini tahlil qilish va qayta ishlash
    if (!telegramRes.ok) {
      const errorLog = await telegramRes.json().catch(() => ({}))
      console.error("[GATEWAY ERROR] Telegram infratuzilmasi rad etdi:", errorLog)
      return NextResponse.json(
        { success: false, message: "Tashqi shlyuzga uzatishda xatolik yuz berdi" },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Ekspertiza so'rovi tizimda muvaffaqiyatli ro'yxatdan o'tkazildi"
    })

  } catch (err) {
    console.error("[SERVER FATAL ERROR]:", err)
    return NextResponse.json(
      { success: false, message: "Ichki arxitekturada kutilmagan texnik uzilish" },
      { status: 500 }
    )
  }
}
