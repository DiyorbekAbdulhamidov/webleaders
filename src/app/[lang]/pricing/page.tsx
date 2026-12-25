import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PricingPage from '@/components/PricingPage'
import FAQSection from '@/components/FAQSection'
import CTASection from '@/components/CTASection'
import { meta } from '@/content/meta'
import { getDict, isLang } from '@/i18n'
import { JsonLd, breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo'

/** Tariflar narxi so'mda, i18n: pricing.plans tartibida */
const PRICES = [1500000, 4500000, 9000000]

export async function generateMetadata({ params }: PageProps<'/[lang]/pricing'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/pricing', meta[lang].pricing) : {}
}

export default async function Pricing({ params }: PageProps<'/[lang]/pricing'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.pricing, path: '/pricing' }]),
          serviceLd(lang, {
            name: t.services.list[0].title,
            description: meta[lang].pricing.description,
            path: '/pricing',
            offers: t.pricing.plans.map((p, i) => ({ name: p.title, price: PRICES[i] }))
          }),
          faqLd(t.faq.items)
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <PricingPage asPage />
        <FAQSection />
        <CTASection />
      </div>
    </>
  )
}
