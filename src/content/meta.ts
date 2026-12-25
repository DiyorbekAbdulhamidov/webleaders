import type { Lang } from '@/i18n'

type Page = 'home' | 'services' | 'portfolio' | 'pricing' | 'contact'

/** Google natijalarida chiqadigan sarlavha va tavsiflar, har bir til uchun. */
export const meta: Record<Lang, Record<Page, { title: string; description: string }>> = {
  uz: {
    home: {
      title: 'Sayt yaratish Toshkentda, narxi 1,5 mln so‘mdan | Webleaders',
      description: 'Toshkentda sayt, internet-do‘kon, CRM va mobil ilova yaratamiz. Landing 3–5 ish kunida, narxi 1,5 mln so‘mdan. Muddat shartnomada. +998 20 012 77 07'
    },
    services: {
      title: 'Xizmatlar: sayt, internet-do‘kon, CRM, mobil ilova | Webleaders',
      description: 'Webleaders xizmatlari: sayt yaratish, internet-do‘kon, CRM va ERP, mobil ilova, SEO va texnik yordam. Har birining narxi, muddati va tarkibi.'
    },
    portfolio: {
      title: 'Portfolio: biz yaratgan saytlar va tizimlar | Webleaders',
      description: 'Oloy Meva, Hilal Edu, ToyBron, Lutsente va boshqa loyihalar. Webleaders yaratgan saytlar, internet-do‘konlar va CRM tizimlar.'
    },
    pricing: {
      title: 'Sayt yaratish narxi 2026: 1,5 mln so‘mdan | Webleaders',
      description: 'Landing 1,5 mln, korporativ sayt 4,5 mln, internet-do‘kon va CRM 9 mln so‘mdan. Har bir tarifga nima kirishi va qancha vaqt ketishi.'
    },
    contact: {
      title: 'Aloqa va buyurtma berish | Webleaders',
      description: 'Webleaders bilan bog‘lanish: +998 20 012 77 07, Telegram @webleadersuz. Toshkent, Yashnobod tumani. Dushanbadan shanbagacha, 9:00–19:00.'
    }
  },
  ru: {
    home: {
      title: 'Создание сайтов в Ташкенте от 1,5 млн сум | Webleaders',
      description: 'Создаём сайты, интернет-магазины, CRM и мобильные приложения в Ташкенте. Лендинг за 3–5 рабочих дней, от 1,5 млн сум. Срок в договоре. +998 20 012 77 07'
    },
    services: {
      title: 'Услуги: сайты, интернет-магазины, CRM, приложения | Webleaders',
      description: 'Услуги Webleaders: создание сайтов, интернет-магазины, CRM и ERP, мобильные приложения, SEO и техподдержка. Цена, срок и состав каждой услуги.'
    },
    portfolio: {
      title: 'Портфолио: сайты и системы, которые мы сделали | Webleaders',
      description: 'Oloy Meva, Hilal Edu, ToyBron, Lutsente и другие проекты. Сайты, интернет-магазины и CRM-системы, созданные Webleaders.'
    },
    pricing: {
      title: 'Сколько стоит сайт в Ташкенте в 2026: от 1,5 млн сум | Webleaders',
      description: 'Лендинг от 1,5 млн, корпоративный сайт от 4,5 млн, интернет-магазин и CRM от 9 млн сум. Что входит в каждый тариф и сколько занимает.'
    },
    contact: {
      title: 'Контакты и заказ сайта | Webleaders',
      description: 'Связаться с Webleaders: +998 20 012 77 07, Telegram @webleadersuz. Ташкент, Яшнабадский район. С понедельника по субботу, 9:00–19:00.'
    }
  },
  en: {
    home: {
      title: 'Web development in Tashkent, Uzbekistan | Webleaders',
      description: 'Websites, online stores, CRM systems and mobile apps built in Tashkent. Landing pages in 3–5 working days, from 1.5M UZS. Deadline in the contract.'
    },
    services: {
      title: 'Services: websites, online stores, CRM, apps, SEO | Webleaders',
      description: 'What Webleaders does: websites, online stores, CRM and ERP, mobile apps, SEO and support. Price, timeline and scope for each service.'
    },
    portfolio: {
      title: 'Portfolio: websites and systems we built | Webleaders',
      description: 'Oloy Meva, Hilal Edu, ToyBron, Lutsente and more. Websites, online stores and CRM systems built by Webleaders in Uzbekistan.'
    },
    pricing: {
      title: 'Website cost in Uzbekistan 2026: from 1.5M UZS | Webleaders',
      description: 'Landing pages from 1.5M, company websites from 4.5M, online stores and CRM from 9M UZS. What each plan includes and how long it takes.'
    },
    contact: {
      title: 'Contact and project requests | Webleaders',
      description: 'Reach Webleaders: +998 20 012 77 07, Telegram @webleadersuz. Yashnobod district, Tashkent. Monday to Saturday, 9:00–19:00.'
    }
  }
}
