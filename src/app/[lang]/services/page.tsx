import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactSection, Process, ServiceList } from '@/components/sections'
import { services } from '@/content/services'
import { getDict, href, isLang } from '@/i18n'
import { JsonLd, abs, breadcrumbLd, pageMeta } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/services'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/services', getDict(lang).meta.services) : {}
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
            name: t.services.title,
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.text[lang].name,
              url: abs(href(lang, `/services/${s.slug}`))
            }))
          }
        ]}
      />
      <ServiceList lang={lang} t={t} heading="h1" />
      <Process t={t} />
      <ContactSection lang={lang} t={t} />
    </>
  )
}
