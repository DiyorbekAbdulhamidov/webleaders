import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactSection, Crumbs, Faq, Plans, Work } from '@/components/sections'
import { EDU_LANGS, edu, type EduLang } from '@/content/edu'
import { getDict } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { JsonLd, breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo'
import { SITE } from '@/lib/site'

/** Nisha sahifasi: o'quv markazlari. Faqat o'zbekcha va ruscha. */
const PATH = '/oquv-markazlar'
const MIN_PRICE: Record<string, number> = { vizitka: 2500000, markaz: 6500000, avto: 14000000 }
const isEduLang = (v: string): v is EduLang => (EDU_LANGS as readonly string[]).includes(v)

export const revalidate = 60

export async function generateMetadata({ params }: PageProps<'/[lang]/oquv-markazlar'>): Promise<Metadata> {
  const { lang } = await params
  return isEduLang(lang) ? pageMeta(lang, PATH, edu[lang].meta, { langs: EDU_LANGS }) : {}
}

function Points({ title, items, dark = false }: { title: string; items: { t: string; d: string }[]; dark?: boolean }) {
  return (
    <section className={`band ${dark ? 'on-dark bg-deep text-white' : ''}`}>
      <div className="wrap">
        <h2 className="h-lg max-w-[13em]">{title}</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-2">
          {items.map(i => (
            <div key={i.t} className={`border-t-4 pt-5 ${dark ? 'border-green' : 'border-ink'}`}>
              <h3 className="h-sm">{i.t}</h3>
              <p className={`mt-3 max-w-[36em] ${dark ? 'text-white/85' : ''}`}>{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function EduPage({ params }: PageProps<'/[lang]/oquv-markazlar'>) {
  const { lang } = await params
  if (!isEduLang(lang)) notFound()
  const t = getDict(lang)
  const e = edu[lang]
  const all = await getAllProjects()
  const cases = ['hilaledu', 'adizone'].flatMap(slug => all.find(p => p.slug === slug) ?? [])

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: e.crumb, path: PATH }]),
          serviceLd(lang, {
            name: e.meta.title.split(' | ')[0],
            description: e.meta.description,
            path: PATH,
            offers: e.plans.map(p => ({ name: p.name, price: MIN_PRICE[p.id] }))
          }),
          faqLd(e.faq)
        ]}
      />
      <section className="bg-green pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="wrap">
          <Crumbs lang={lang} home={t.nav.home} trail={[{ name: e.crumb }]} />
          <h1 className="h-xl max-w-[10em]">{e.title}</h1>
          <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="lead font-medium">{e.lead}</p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href="#ariza" className="btn btn-ink">{e.cta}</a>
              <a href={`tel:${SITE.phone}`} className="btn btn-line tabular-nums">{SITE.phoneLabel}</a>
            </div>
          </div>
        </div>
      </section>
      <Points title={e.painsTitle} items={e.pains} />
      <Points title={e.solutionTitle} items={e.solutions} dark />
      <Plans lang={lang} t={t} plans={e.plans} title={e.plansTitle} to={() => '#ariza'} />
      <div className="-mt-10 md:-mt-20">
        <Work lang={lang} t={t} projects={cases} title={e.casesTitle} more={false} />
      </div>
      <Faq title={e.faqTitle} items={e.faq} />
      <ContactSection
        lang={lang}
        t={t}
        title={e.formTitle}
        lead={e.formLead}
        form={{ options: e.plans.map(p => ({ id: p.id, label: p.name })), plans: undefined, extraLabel: e.center, needLabel: e.need }}
      />
    </>
  )
}
