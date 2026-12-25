import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServicesSection from '@/components/ServiceSection'
import ProcessSection from '@/components/ProcessSection'
import WhyChooseUs from '@/components/MyChooseUs'
import CTASection from '@/components/CTASection'
import { meta } from '@/content/meta'
import { services } from '@/content/services'
import { getDict, href, isLang } from '@/i18n'
import { JsonLd, abs, breadcrumbLd, pageMeta } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/services'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/services', meta[lang].services) : {}
}

export default async function ServicesPage({ params }: PageProps<'/[lang]/services'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.services, path: '/services' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: t.nav.services,
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.text[lang].name,
              url: abs(href(lang, `/services/${s.slug}`))
            }))
          }
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <ServicesSection asPage />
        <ProcessSection />
        <WhyChooseUs />
        <CTASection />
      </div>
    </>
  )
}
