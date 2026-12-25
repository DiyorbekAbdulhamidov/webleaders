import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { ContactSection, Crumbs, Faq, ServiceList, Work } from '@/components/sections'
import { getService, services } from '@/content/services'
import { getDict, isLang } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { JsonLd, breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const revalidate = 60
export const generateStaticParams = () => services.map(s => ({ slug: s.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/services/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params
  const service = getService(slug)
  return isLang(lang) && service ? pageMeta(lang, `/services/${slug}`, service.text[lang].meta) : {}
}

export default async function ServicePage({ params }: PageProps<'/[lang]/services/[slug]'>) {
  const { lang, slug } = await params
  const service = getService(slug)
  if (!isLang(lang) || !service) notFound()

  const t = getDict(lang)
  const text = service.text[lang]
  const path = `/services/${slug}`
  const all = await getAllProjects()
  const cases = service.cases.flatMap(c => all.find(p => p.slug === c) ?? [])

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.services, path: '/services' }, { name: text.name, path }]),
          serviceLd(lang, {
            name: text.title,
            description: text.lead,
            path,
            offers: service.priceFrom ? [{ name: text.name, price: service.priceFrom }] : undefined
          }),
          faqLd(text.faq)
        ]}
      />

      <section className="bg-green pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="wrap">
          <Crumbs lang={lang} home={t.nav.home} trail={[{ name: t.nav.services, path: '/services' }, { name: text.name }]} />
          <h1 className="h-xl max-w-[9em] break-words">{text.title}</h1>
          <p className="lead mt-8 font-medium">{text.lead}</p>
          <div className="mt-10 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
            <dl className="flex flex-wrap gap-x-14 gap-y-6">
              {(text.price === text.term
                ? [[`${t.services.price}, ${t.services.term.toLowerCase()}`, text.price]]
                : [[t.services.price, text.price], [t.services.term, text.term]]
              ).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-semibold">{k}</dt>
                  <dd className="h-md font-display font-extrabold leading-none">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="#ariza" className="btn btn-ink">{t.hero.cta}</Link>
              <a href={`tel:${SITE.phone}`} className="btn btn-line tabular-nums">{SITE.phoneLabel}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <h2 className="h-md mb-7">{t.services.includes}</h2>
            <ul className="border-t-2 border-ink">
              {text.includes.map(item => (
                <li key={item} className="flex gap-4 border-b border-line py-4 text-lg font-semibold leading-snug">
                  <Check aria-hidden="true" size={24} strokeWidth={3} className="mt-0.5 shrink-0 text-[#12a85a]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-md mb-7">{t.services.forWho}</h2>
            <p className="lead">{text.forWho}</p>
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <div className="-mt-10 md:-mt-20">
          <Work lang={lang} t={t} projects={cases} title={t.services.cases} />
        </div>
      )}
      <Faq title={t.faq.title} items={text.faq} />
      <ContactSection lang={lang} t={t} form={{ selected: slug }} />
      <ServiceList lang={lang} t={t} items={services.filter(s => s.slug !== slug)} title={t.services.other} />
    </>
  )
}
