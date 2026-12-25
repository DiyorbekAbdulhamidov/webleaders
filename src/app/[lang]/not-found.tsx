'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { href } from '@/i18n/paths'

// not-found sahifasiga til parametri berilmaydi, shuning uchun manzildan olamiz
const TEXT = {
  uz: { title: 'Bunday sahifa yo‘q', text: 'Havola eskirgan yoki manzil noto‘g‘ri yozilgan.', cta: 'Bosh sahifaga o‘tish', work: 'Ishlarimizni ko‘rish' },
  ru: { title: 'Такой страницы нет', text: 'Ссылка устарела или адрес введён с ошибкой.', cta: 'На главную', work: 'Посмотреть работы' },
  en: { title: 'This page does not exist', text: 'The link is out of date or the address is mistyped.', cta: 'Go to the home page', work: 'See our work' }
}

export default function NotFound() {
  const first = usePathname().split('/')[1]
  const lang = first === 'ru' || first === 'en' ? first : 'uz'
  const t = TEXT[lang]
  return (
    <section className="flex min-h-[calc(100svh-68px)] items-center bg-green py-20">
      <div className="wrap">
        <h1 className="h-xl max-w-[8em]">{t.title}</h1>
        <p className="lead mt-8 font-medium">{t.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={href(lang)} className="btn btn-ink">{t.cta}</Link>
          <Link href={href(lang, '/portfolio')} className="btn btn-line">{t.work}</Link>
        </div>
      </div>
    </section>
  )
}
