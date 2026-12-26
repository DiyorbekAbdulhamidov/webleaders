import 'server-only'
import { createHash, timingSafeEqual } from 'crypto'

/** Telegram HTML xabariga qo'yiladigan har qanday begona matn shundan o'tadi. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Matnni bitta qatorga keltiradi: satr ko'chirish va ko'rinmas belgilar olib tashlanadi. */
export function oneLine(text: string): string {
  return text.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\s]+/gu, ' ').trim()
}

/** Ikki maxfiy satrni solishtiradi. Javob vaqti farq qaysi belgida ekanini bildirmaydi. */
export function safeEqual(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false
  const digest = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(a), digest(b))
}

/**
 * So'rov yuborgan manzil. Vercel'da bu sarlavhalarni platformaning o'zi yozadi.
 * IPv6'da bitta mijozga butun /64 tarmoq beriladi, shuning uchun u bitta kalit.
 */
export function clientKey(headers: Headers): string {
  const ip = headers.get('x-real-ip')?.trim() || headers.get('x-forwarded-for')?.split(',')[0].trim()
  if (!ip) return 'local'

  const v4 = ip.match(/(?:\d{1,3}\.){3}\d{1,3}$/)
  if (v4) return v4[0]

  const [head, tail] = ip.toLowerCase().split('::')
  const groups = head ? head.split(':') : []
  if (tail !== undefined) {
    const rest = tail ? tail.split(':') : []
    while (groups.length + rest.length < 8) groups.push('0')
    groups.push(...rest)
  }
  return groups.slice(0, 4).map(g => g.replace(/^0+(?=.)/, '')).join(':')
}

/**
 * Hisoblagich: kalit bo'yicha oyna ichidagi nechanchi urinish ekanini qaytaradi.
 * Xotira har server nusxasida alohida va `maxKeys` bilan cheklangan.
 */
export function createCounter(windowMs: number, maxKeys = 5000) {
  const entries = new Map<string, { count: number; until: number }>()

  return (key: string): number => {
    const now = Date.now()
    const current = entries.get(key)
    if (current && current.until > now) return ++current.count

    // Qayta qo'shilganda kalit oxiriga o'tadi: Map boshida doim eng eskisi turadi
    entries.delete(key)
    entries.set(key, { count: 1, until: now + windowMs })
    if (entries.size > maxKeys) entries.delete(entries.keys().next().value as string)
    return 1
  }
}
