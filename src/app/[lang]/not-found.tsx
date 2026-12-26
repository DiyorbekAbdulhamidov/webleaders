'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const TEXT = {
  UZ: {
    title: 'Sahifa topilmadi',
    text: 'Siz izlagan sahifa mavjud emas yoki ko‘chirilgan. Bosh sahifaga qaytib, kerakli bo‘limni toping.',
    btn: 'Bosh sahifaga qaytish'
  },
  RU: {
    title: 'Страница не найдена',
    text: 'Такой страницы нет или она переехала. Вернитесь на главную и найдите нужный раздел.',
    btn: 'Вернуться на главную'
  },
  EN: {
    title: 'Page not found',
    text: 'This page does not exist or has moved. Go back to the home page to find what you need.',
    btn: 'Back to the home page'
  }
}

export default function NotFound() {
  const { language, href } = useLanguage()
  const t = TEXT[language]

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="wl-aurora" />
      <span className="relative text-[120px] md:text-[180px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-green-500/60 to-green-500/5 select-none">
        404
      </span>
      <h1 className="relative text-2xl md:text-3xl font-bold mb-3">{t.title}</h1>
      <p className="relative text-gray-400 text-sm md:text-base mb-8 max-w-md">{t.text}</p>
      <Link
        href={href('/')}
        className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-green-500 text-black font-bold text-sm hover:bg-green-400 transition-all duration-300 shadow-[0_4px_25px_rgba(34,197,94,0.3)]"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        {t.btn}
      </Link>
    </div>
  )
}
