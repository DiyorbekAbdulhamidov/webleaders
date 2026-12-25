import Link from 'next/link'
import { href, type Dict, type Lang } from '@/i18n'
import { services } from '@/content/services'
import { SITE } from '@/lib/site'
import Logo from './Logo'

export default function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const pages = [
    { to: '/portfolio', label: t.nav.work },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/contact', label: t.nav.contact },
    ...(lang === 'en' ? [] : [{ to: '/oquv-markazlar', label: t.footer.edu }])
  ]
  const link = 'inline-block py-1.5 text-white/75 transition-colors hover:text-green'

  return (
    <footer className="on-dark bg-ink pb-24 pt-16 text-white lg:pb-12 lg:pt-20">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Logo markClass="text-green" />
          <p className="mt-5 max-w-xs text-white/75">{t.footer.desc}</p>
        </div>
        <nav aria-label={t.nav.services}>
          <h2 className="mb-3 font-sans text-base font-bold leading-normal tracking-normal">{t.nav.services}</h2>
          <ul>
            {services.map(s => (
              <li key={s.slug}>
                <Link href={href(lang, `/services/${s.slug}`)} className={link}>{s.text[lang].name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.pages}>
          <h2 className="mb-3 font-sans text-base font-bold leading-normal tracking-normal">{t.footer.pages}</h2>
          <ul>
            {pages.map(p => (
              <li key={p.to}>
                <Link href={href(lang, p.to)} className={link}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-sans text-base font-bold leading-normal tracking-normal">{t.footer.contact}</h2>
          <ul>
            <li><a href={`tel:${SITE.phone}`} className={link}>{SITE.phoneLabel}</a></li>
            <li><a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className={link}>Telegram</a></li>
            <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
            <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
            <li className="py-1.5 text-white/75">{t.contact.address}</li>
          </ul>
        </div>
      </div>
      <p className="wrap mt-14 text-[0.9375rem] text-white/60">© {new Date().getFullYear()} Webleaders</p>
    </footer>
  )
}
