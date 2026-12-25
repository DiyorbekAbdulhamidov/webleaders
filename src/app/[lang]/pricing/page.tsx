import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactSection, Faq, Plans, Process } from '@/components/sections'
import { getDict, isLang } from '@/i18n'
import { JsonLd, breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo'

const MIN_PRICE: Record<string, number> = { start: 1500000, growth: 4500000, enterprise: 9000000 }

export async function generateMetadata({ params }: PageProps<'/[lang]/pricing'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/pricing', getDict(lang).meta.pricing) : {}
}

export default async function PricingPage({ params }: PageProps<'/[lang]/pricing'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.pricing, path: '/pricing' }]),
          serviceLd(lang, {
            name: t.meta.pricing.title.split(' | ')[0],
            description: t.meta.pricing.description,
            path: '/pricing',
            offers: t.pricing.plans.map(p => ({ name: p.name, price: MIN_PRICE[p.id] }))
          }),
          faqLd(t.faq.items)
        ]}
      />
      <Plans lang={lang} t={t} heading="h1" />
      <Process t={t} />
      <Faq title={t.faq.title} items={t.faq.items} />
      <ContactSection lang={lang} t={t} />
    </>
  )
}
