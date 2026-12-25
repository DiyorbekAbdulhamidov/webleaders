import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'
import ServiceDetail from '@/components/ServiceDetail'
import { getService, services } from '@/content/services'
import { getDict, isLang } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { JsonLd, breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo'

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
  const others = services
    .filter(s => s.slug !== slug)
    .map(s => ({ slug: s.slug, name: s.text[lang].name, short: s.text[lang].short }))

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [
            { name: t.nav.services, path: '/services' },
            { name: text.name, path }
          ]),
          serviceLd(lang, {
            name: text.title,
            description: text.lead,
            path,
            offers: service.priceFrom ? [{ name: text.name, price: service.priceFrom }] : undefined
          }),
          faqLd(text.faq)
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <ServiceDetail text={text} cases={cases} others={others} />
        <FAQSection items={text.faq} />
        <CTASection />
      </div>
    </>
  )
}
