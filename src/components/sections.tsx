import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Plus, Send } from 'lucide-react'
import type { Project } from '@/data/projects'
import { dataLang, href, type Dict, type Lang } from '@/i18n'
import { services, type Service } from '@/content/services'
import { SITE } from '@/lib/site'
import LeadForm, { type LeadFormProps } from './LeadForm'
import ProjectTile from './ProjectTile'

/* ---------- Sahifa boshi ---------- */

export function Crumbs({ lang, home, trail }: { lang: Lang; home: string; trail: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-[0.9375rem] font-semibold">
      <ol className="flex flex-wrap gap-x-2">
        {[{ name: home, path: '/' }, ...trail].map((c, i, all) => (
          <li key={c.name} className="flex gap-2">
            {i > 0 && <span aria-hidden="true" className="opacity-50">/</span>}
            {c.path && i < all.length - 1
              ? <Link href={href(lang, c.path)} className="underline-offset-4 hover:underline">{c.name}</Link>
              : <span aria-current="page" className="opacity-75">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ---------- Bosh sahifa: birinchi ekran ---------- */

/** Sarlavha qatorni to'ldirsin: telefon (sm) va kompyuter (lg) uchun ekran eniga nisbatan foiz.
    Sarlavha matni o'zgarsa, shu sonlarni ham moslang. Ruschada Ё va Й uchun qator oralig'i kengroq. */
const HERO_SIZE: Record<Lang, { sm: number; lg: number; lh: number }> = {
  uz: { sm: 25, lg: 17.9, lh: 0.83 },
  ru: { sm: 23, lg: 14.6, lh: 0.93 },
  en: { sm: 25, lg: 14.6, lh: 0.83 }
}

function StripItems({ projects, lang, copy = false }: { projects: Project[]; lang: Lang; copy?: boolean }) {
  return (
    <ul className={`flex gap-4 pr-4 md:gap-6 md:pr-6 ${copy ? 'strip-copy' : ''}`} aria-hidden={copy || undefined}>
      {projects.map((p, i) => (
        <li key={p.slug} className="strip-item w-[78vw] max-w-[560px] shrink-0 md:w-[38vw]">
          <Link href={href(lang, `/portfolio/${p.slug}`)} tabIndex={copy ? -1 : undefined} className="group block">
            <span className="relative block aspect-[2/1] overflow-hidden rounded-lg bg-mist shadow-[0_0_0_1px_rgba(6,20,13,0.12)]">
              <Image
                src={p.images[0]}
                alt={`${p.name}, ${p.category[dataLang(lang)]}`}
                fill
                sizes="(max-width: 768px) 78vw, 560px"
                className="shot object-cover object-top"
                priority={!copy && i < 2}
              />
            </span>
            <span className="mt-3 flex items-baseline gap-3">
              <span className="shrink-0 font-bold group-hover:underline group-hover:underline-offset-4">{p.name}</span>
              <span className="truncate text-mute">{p.category[dataLang(lang)]}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Hero({ lang, t, projects }: { lang: Lang; t: Dict; projects: Project[] }) {
  const size = HERO_SIZE[lang]
  const strip = projects.filter(p => p.images[0])
  return (
    <section className="relative overflow-x-clip">
      <div className="bg-green">
        <div className="wrap pb-10 pt-8 md:pb-12 md:pt-10">
          <h1 className="hero-title rise" style={{ ['--hero-sm' as string]: size.sm, ['--hero-lg' as string]: size.lg, ['--hero-lh' as string]: size.lh }}>
            {t.hero.title}
          </h1>
          <div className="mt-7 flex flex-col gap-7 md:mt-9 lg:flex-row lg:items-end lg:justify-between">
            <p className="lead font-medium">{t.hero.lead}</p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href={href(lang, '/contact')} className="btn btn-ink">{t.hero.cta}</Link>
              <a href={`tel:${SITE.phone}`} className="btn btn-line tabular-nums">{SITE.phoneLabel}</a>
            </div>
          </div>
        </div>
      </div>
      {/* Lenta yashil maydon bilan oq fon chegarasida turadi */}
      <div className="bg-[linear-gradient(var(--color-green)_0_calc((100%-2.4rem)*0.55),#fff_calc((100%-2.4rem)*0.55)_100%)]">
        <div className="strip" role="region" aria-label={t.hero.strip} tabIndex={0}>
          <div className="strip-track pl-4 md:pl-6">
            <StripItems projects={strip} lang={lang} />
            <StripItems projects={strip} lang={lang} copy />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Ishlar ---------- */

export function Work({ lang, t, projects, title, more = true }: { lang: Lang; t: Dict; projects: Project[]; title?: string; more?: boolean }) {
  const lone = projects.length % 2 === 1
  return (
    <section className="band">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <h2 className={title ? 'h-md' : 'h-lg'}>{title ?? t.work.title}</h2>
          {!title && <p className="lead lg:max-w-[24em]">{t.work.lead}</p>}
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {projects.map((p, i) => {
            const wide = lone && i === 0
            return (
              <div key={p.slug} className={wide ? 'md:col-span-2' : ''}>
                <ProjectTile project={p} to={href(lang, `/portfolio/${p.slug}`)} lang={dataLang(lang)} wide={wide} />
              </div>
            )
          })}
        </div>
        {more && (
          <Link href={href(lang, '/portfolio')} className="btn btn-line mt-10">
            {t.work.all} <ArrowRight size={20} />
          </Link>
        )}
      </div>
    </section>
  )
}

/* ---------- Xizmatlar ro'yxati ---------- */

export function ServiceList({ lang, t, items = services, heading = 'h2', title }: { lang: Lang; t: Dict; items?: Service[]; heading?: 'h1' | 'h2'; title?: string }) {
  const Heading = heading
  const Item = heading === 'h1' ? 'h2' : 'h3'
  return (
    <section className={`bg-mist ${heading === 'h1' ? 'pb-20 pt-12 md:pb-32 md:pt-20' : 'band'}`}>
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <Heading className={heading === 'h1' ? 'h-xl' : title ? 'h-md' : 'h-lg'}>{title ?? t.services.title}</Heading>
          {!title && <p className="lead lg:max-w-[26em]">{t.services.lead}</p>}
        </div>
        <ul className="border-t-2 border-ink">
          {items.map(s => {
            const text = s.text[lang]
            return (
              <li key={s.slug} className="border-b-2 border-ink">
                <Link
                  href={href(lang, `/services/${s.slug}`)}
                  className="group grid gap-x-10 gap-y-3 py-6 transition-[background-color,padding] duration-300 md:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,2.4fr)_auto] lg:items-center lg:hover:bg-green lg:hover:px-6"
                >
                  <Item className="h-md">{text.name}</Item>
                  <p className="max-w-[34em]">{text.short}</p>
                  <p>
                    <span className="block text-lg font-bold leading-tight">{text.price}</span>
                    {text.term !== text.price && <span className="text-mute group-hover:text-ink">{text.term}</span>}
                  </p>
                  <ArrowRight aria-hidden="true" className="hidden size-9 transition-transform duration-300 group-hover:translate-x-1 lg:block" />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Jarayon va kafolat ---------- */

export function Process({ t }: { t: Dict }) {
  return (
    <section className="band on-dark bg-deep text-white">
      <div className="wrap">
        <h2 className="h-lg max-w-[14em]">{t.process.title}</h2>
        <p className="lead mt-7 text-white/85">{t.process.lead}</p>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {t.process.steps.map((s, i) => (
            <li key={s.t} className="border-t-4 border-green pt-5">
              <h3 className="h-sm"><span className="mr-2 text-green">{i + 1}</span>{s.t}</h3>
              <p className="mt-3 text-white/85">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Tariflar ---------- */

type Plan = Dict['pricing']['plans'][number]

export function Plans({ lang, t, plans, heading = 'h2', title, lead, to }: {
  lang: Lang
  t: Dict
  plans?: Plan[]
  heading?: 'h1' | 'h2'
  title?: string
  lead?: string
  /** Tanlash tugmasi qayerga olib boradi */
  to?: (plan: Plan) => string
}) {
  const Heading = heading
  const Item = heading === 'h1' ? 'h2' : 'h3'
  const list = plans ?? t.pricing.plans
  const link = to ?? ((p: Plan) => href(lang, `/contact?plan=${p.id}`))
  return (
    <section id="narxlar" className={heading === 'h1' ? 'pb-20 pt-12 md:pb-32 md:pt-20' : 'band'}>
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <Heading className={heading === 'h1' ? 'h-xl' : 'h-lg'}>{title ?? t.pricing.title}</Heading>
          <p className="lead lg:max-w-[26em]">{lead ?? t.pricing.lead}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {list.map((p, i) => {
            const popular = i === 1
            return (
              <div key={p.id} className={`flex flex-col rounded-xl p-7 md:p-9 ${popular ? 'bg-green' : 'bg-mist'}`}>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <Item className="h-sm">{p.name}</Item>
                  {popular && <span className="rounded-md bg-ink px-3 py-1 text-[0.9375rem] font-bold text-white">{t.pricing.popular}</span>}
                </div>
                <p className="mt-6">
                  <span className="font-display text-[clamp(4rem,6vw,6rem)] font-extrabold leading-[0.85] tracking-tight">{p.price}</span>{' '}
                  <span className="whitespace-nowrap font-bold">{p.unit}</span>
                </p>
                <p className="mt-3 font-bold">{p.term}</p>
                <p className="mt-1">{p.desc}</p>
                <ul className="mb-9 mt-7 grid gap-3">
                  {p.features.map(f => (
                    <li key={f} className="flex gap-3">
                      <Check aria-hidden="true" size={20} strokeWidth={3} className="mt-1 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={link(p)} className={`btn mt-auto ${popular ? 'btn-ink' : 'btn-line'}`}>
                  {t.pricing.choose}
                  <span className="sr-only">: {p.name}</span>
                </Link>
              </div>
            )
          })}
        </div>
        <p className="mt-8 max-w-[52em] text-mute">{t.pricing.note}</p>
      </div>
    </section>
  )
}

/* ---------- Savol-javob ---------- */

export function Faq({ title, items, tone = 'mist' }: { title: string; items: { q: string; a: string }[]; tone?: 'mist' | 'white' }) {
  return (
    <section className={`band ${tone === 'mist' ? 'bg-mist' : ''}`}>
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <h2 className="h-lg">{title}</h2>
        <div className="border-t-2 border-ink">
          {items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="border-b-2 border-ink">
              <summary className="flex items-start justify-between gap-6 py-6 text-xl font-bold leading-snug">
                {item.q}
                <Plus aria-hidden="true" size={26} strokeWidth={2.5} className="plus shrink-0" />
              </summary>
              <p className="max-w-[44em] pb-7 pr-10">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Aloqa ---------- */

export function ContactSection({ lang, t, heading = 'h2', title, lead, form, id = 'ariza' }: {
  lang: Lang
  t: Dict
  heading?: 'h1' | 'h2'
  title?: string
  lead?: string
  form?: Partial<Omit<LeadFormProps, 't'>>
  id?: string
}) {
  const Heading = heading
  return (
    <section id={id} className={`bg-green ${heading === 'h1' ? 'pb-20 pt-12 md:pb-32 md:pt-20' : 'band'}`}>
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div className="flex flex-col">
          <Heading className={heading === 'h1' ? 'h-xl' : 'h-lg'}>{title ?? t.contact.title}</Heading>
          <p className="lead mt-7 font-medium">{lead ?? t.contact.lead}</p>
          <div className="mt-10 lg:mt-auto lg:pt-14">
            <a href={`tel:${SITE.phone}`} className="font-display text-[clamp(2.75rem,5.6vw,5.5rem)] font-extrabold leading-none tabular-nums decoration-4 underline-offset-8 hover:underline">
              {SITE.phoneLabel}
            </a>
            <p className="mt-4 font-medium">{t.contact.hours}. {t.contact.address}</p>
            <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6">
              <Send size={20} /> {SITE.telegramLabel}
            </a>
          </div>
        </div>
        <LeadForm
          t={t.contact}
          options={services.map(s => ({ id: s.slug, label: s.text[lang].name }))}
          plans={t.pricing.plans.map(p => ({ id: p.id, name: p.name }))}
          {...form}
        />
      </div>
    </section>
  )
}
