'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { href as langHref, stripLang } from '@/i18n/paths'
import type { Lang } from '@/i18n'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Phone } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'

const langOptions: { lang: Lang; code: string; label: string }[] = [
  { lang: 'uz', code: 'UZ', label: "O'zbekcha" },
  { lang: 'ru', code: 'RU', label: 'Русский' },
  { lang: 'en', code: 'EN', label: 'English' }
]

/** Faqat o'zbekcha sahifalar: boshqa tilga o'tilsa bosh sahifa ochiladi. */
const UZ_ONLY = ['/oquv-markazlar']

export default function Header() {
  const { language, t, href } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
  const [imageError, setImageError] = useState(false)
  // Serverda o'zbekcha sahifa ichki `/uz/...` manzilida render bo'ladi
  const pathname = stripLang(usePathname())
  const [prevPathname, setPrevPathname] = useState(pathname)

  // Sahifa almashganda menyuni yopamiz (render paytida — effekt kaskadisiz)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setIsOpen(false)
  }

  // `window.scrollY` o'qish arzon, React esa qiymat o'zgarmasa qayta render
  // qilmaydi — ya'ni bu ishlovchi 30px chegarasidan o'tgandagina ish bajaradi.
  // (rAF ichida o'rash sinab ko'rildi: brauzer rAF'ni to'xtatgan holatlarda
  //  holat yangilanmay qolar ekan, shuning uchun to'g'ridan-to'g'ri o'qiymiz.)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Til menyusidan tashqariga bosilsa yopiladi
  useEffect(() => {
    if (!isLangMenuOpen) return
    const close = () => setIsLangMenuOpen(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [isLangMenuOpen])

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/pricing', label: t.nav.pricing },
    { href: '/contact', label: t.nav.contact },
  ]

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  const langLink = (lang: Lang) =>
    langHref(lang, lang !== 'uz' && UZ_ONLY.includes(pathname) ? '/' : pathname)

  return (
    <>
      {/* Animatsiya CSS orqali — header JS kelmasidan ko'rinadi */}
      <header
        className={`wl-reveal-down fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled || isOpen
          ? 'wl-solid-mobile bg-page/70 backdrop-blur-xl border-b border-white/[0.05] py-3'
          : 'bg-transparent border-b border-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8">

          {/* LOGO */}
          <Link href={href('/')} className="relative z-[101] flex items-center" aria-label="Webleaders — Bosh sahifa">
            <div className="relative w-[150px] h-[38px] flex items-center">
              {!imageError ? (
                <>
                  <Image
                    src="/logo.png"
                    alt="Webleaders logo"
                    width={150}
                    height={32}
                    className="object-contain transition-opacity duration-300 hover:opacity-80 light:hidden"
                    priority
                    onError={() => setImageError(true)}
                  />
                  <Image
                    src="/logo-light.png"
                    alt="Webleaders logo"
                    width={150}
                    height={32}
                    className="hidden object-contain transition-opacity duration-300 hover:opacity-80 light:block"
                    priority
                  />
                </>
              ) : (
                <span className="text-lg font-bold uppercase tracking-[0.25em] text-white">
                  WEB<span className="text-green-500">LEADERS</span>
                </span>
              )}
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-10 whitespace-nowrap" aria-label="Asosiy navigatsiya">
            <div className="flex items-center gap-4 xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={href(link.href)}
                  className={`relative text-[11px] font-semibold tracking-[0.1em] xl:tracking-[0.2em] uppercase transition-colors duration-300 py-1 group ${isActive(link.href) ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 h-[2px] bg-green-500 transition-all duration-300 -translate-x-1/2 rounded-full ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full opacity-60'
                    }`} />
                </Link>
              ))}
            </div>

            <div className="w-[1px] h-3 bg-white/10" />

            {/* LANG SWITCHER */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="text-[10px] font-bold tracking-[0.2em] text-gray-400 hover:text-white uppercase transition-colors py-1 flex items-center gap-1 cursor-pointer"
                aria-label="Tilni tanlash"
                aria-expanded={isLangMenuOpen}
              >
                {language}
                <span className="text-[8px] opacity-40 transition-transform duration-300" style={{ transform: isLangMenuOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
              </button>

              <div
                data-open={isLangMenuOpen}
                onMouseLeave={() => setIsLangMenuOpen(false)}
                className="wl-pop absolute top-full right-0 mt-4 w-32 bg-[#09090b] light:bg-raised border border-white/[0.08] rounded-xl shadow-2xl p-1 z-50 overflow-hidden"
              >
                {langOptions.map((langOpt) => (
                  <Link
                    key={langOpt.code}
                    href={langLink(langOpt.lang)}
                    hrefLang={langOpt.lang}
                    onClick={() => setIsLangMenuOpen(false)}
                    tabIndex={isLangMenuOpen ? 0 : -1}
                    className={`block w-full px-3 py-2 text-left text-[10px] tracking-widest font-medium uppercase rounded-lg transition-all cursor-pointer ${language === langOpt.code
                      ? 'text-white bg-white/5 font-bold'
                      : 'text-gray-500 hover:text-white hover:bg-white/[0.02]'
                      }`}
                  >
                    {langOpt.label}
                  </Link>
                ))}
              </div>
            </div>

            <ThemeToggle className="xl:-mx-3" />

            {/* CTA */}
            <Link
              href={href('/contact')}
              className="group px-5 xl:px-6 py-2.5 bg-green-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-green-400 hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] transition-all duration-300 flex items-center gap-1.5"
            >
              {t.nav.btn}
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </nav>

          {/* HAMBURGER */}
          <div className="lg:hidden relative z-[101] flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 gap-[6px] cursor-pointer"
              aria-label={isOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={isOpen}
            >
              <span className={`w-6 h-[2px] bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
              <span className={`w-6 h-[2px] bg-white rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU — CSS transform bilan, JS animatsiyasiz */}
      <div
        data-open={isOpen}
        className="wl-sheet fixed inset-0 z-[99] bg-[#060607] light:bg-page px-7 pt-28 pb-10 lg:hidden flex flex-col justify-between overflow-y-auto"
      >
        {/* Nozik gradient fon */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="wl-glow-soft absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full" />
          <div className="wl-glow-deep absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full" />
        </div>

        <nav className="relative z-10 flex flex-col gap-2 w-full" aria-label="Mobil navigatsiya">
          {navLinks.map((link, i) => (
            <div
              key={link.href}
              className="wl-stagger overflow-hidden"
              style={{ ['--wl-i' as string]: i }}
            >
              <Link
                href={href(link.href)}
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                className={`w-full text-left text-4xl font-bold tracking-tight py-3 flex items-baseline gap-4 group ${isActive(link.href) ? 'text-green-400' : 'text-gray-300 active:text-white'
                  }`}
              >
                <span className="text-[11px] font-mono tracking-normal text-gray-600">0{i + 1}</span>
                <span className="transition-transform duration-300 group-active:translate-x-2">{link.label}</span>
              </Link>
            </div>
          ))}
        </nav>

        <div className="relative z-10 mt-12 pt-8 border-t border-white/[0.06] flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-[10px] tracking-widest uppercase font-semibold">Til / Язык</span>
            <div className="flex gap-5">
              {langOptions.map((langOpt) => (
                <Link
                  key={langOpt.code}
                  href={langLink(langOpt.lang)}
                  hrefLang={langOpt.lang}
                  onClick={() => setIsOpen(false)}
                  tabIndex={isOpen ? 0 : -1}
                  className={`text-xs font-bold tracking-widest uppercase transition-all cursor-pointer ${language === langOpt.code ? 'text-green-400' : 'text-gray-600'
                    }`}
                >
                  {langOpt.code}
                </Link>
              ))}
            </div>
          </div>

          <a
            href="tel:+998200127707"
            tabIndex={isOpen ? 0 : -1}
            className="flex items-center justify-center gap-2 w-full py-4 border border-white/10 text-white font-semibold text-sm rounded-2xl active:scale-[0.98] transition-transform"
          >
            <Phone size={16} className="text-green-400" /> +998 20 012 77 07
          </a>

          <Link
            href={href('/contact')}
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
            className="w-full py-4 bg-green-500 text-black font-bold text-xs tracking-[0.2em] uppercase text-center rounded-2xl active:scale-[0.98] transition-transform shadow-[0_0_30px_rgba(34,197,94,0.25)]"
          >
            {t.nav.btn}
          </Link>
        </div>
      </div>
    </>
  )
}
