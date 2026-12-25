'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Phone, X } from 'lucide-react'
import type { Dict, Lang } from '@/i18n'
import { href, stripLang } from '@/i18n/paths'
import { SITE } from '@/lib/site'
import Logo from './Logo'

const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'uz', label: 'UZ', name: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' }
]

function LangLinks({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  return (
    <nav aria-label={label} className="flex items-center gap-1 text-[0.9375rem] font-bold">
      {LANGS.map(l => {
        // O'quv markazlari sahifasining inglizchasi yo'q
        const target = l.code === 'en' && path === '/oquv-markazlar' ? '/' : path
        return (
          <Link
            key={l.code}
            href={href(l.code, target)}
            hrefLang={l.code}
            lang={l.code}
            title={l.name}
            aria-current={l.code === lang ? 'true' : undefined}
            className={`flex h-11 min-w-10 items-center justify-center rounded-md px-2 ${l.code === lang ? 'bg-mist' : 'text-mute hover:text-ink'}`}
          >
            {l.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function Header({ lang, t }: { lang: Lang; t: Dict['nav'] }) {
  const path = stripLang(usePathname())
  const [open, setOpen] = useState(false)
  const [lastPath, setLastPath] = useState(path)

  if (lastPath !== path) {
    setLastPath(path)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const links = [
    { to: '/portfolio', label: t.work },
    { to: '/services', label: t.services },
    { to: '/pricing', label: t.pricing },
    { to: '/contact', label: t.contact }
  ]
  const active = (to: string) => path === to || path.startsWith(`${to}/`)

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link href={href(lang)} aria-label={`Webleaders, ${t.home}`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={t.menu} className="hidden items-center gap-8 font-semibold lg:flex">
          {links.map(l => (
            <Link
              key={l.to}
              href={href(lang, l.to)}
              aria-current={active(l.to) ? 'page' : undefined}
              className={`border-b-[3px] py-1 transition-colors ${active(l.to) ? 'border-green' : 'border-transparent hover:border-line'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LangLinks lang={lang} path={path} label={t.lang} />
          <a href={`tel:${SITE.phone}`} className="hidden font-bold tabular-nums hover:underline xl:block">
            {SITE.phoneLabel}
          </a>
          <Link href={href(lang, '/contact')} className="btn btn-green !min-h-11 !px-5 !py-2">
            {t.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.close : t.menu}
          className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[68px] z-50 flex flex-col justify-between overflow-y-auto bg-green lg:hidden">
          <nav aria-label={t.menu} className="wrap pt-6">
            {links.map(l => (
              <Link
                key={l.to}
                href={href(lang, l.to)}
                onClick={() => setOpen(false)}
                aria-current={active(l.to) ? 'page' : undefined}
                className="block py-2 font-display text-[3.75rem] font-extrabold uppercase leading-[0.95] aria-[current=page]:underline aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="wrap flex flex-col gap-4 pb-8 pt-10">
            <div className="self-start rounded-lg bg-white p-1">
              <LangLinks lang={lang} path={path} label={t.lang} />
            </div>
            <a href={`tel:${SITE.phone}`} className="btn btn-ink">
              <Phone size={20} /> {SITE.phoneLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
