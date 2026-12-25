import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Contact from '@/components/Contact'
import FAQSection from '@/components/FAQSection'
import { meta } from '@/content/meta'
import { getDict, href, isLang } from '@/i18n'
import { JsonLd, ORG_ID, abs, breadcrumbLd, pageMeta } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/contact', meta[lang].contact) : {}
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: meta[lang].contact.title,
            url: abs(href(lang, '/contact')),
            mainEntity: { '@id': ORG_ID }
          },
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.contact, path: '/contact' }])
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <Contact asPage />
        <FAQSection />
      </div>
    </>
  )
}
