import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactSection, Faq } from '@/components/sections'
import { getDict, href, isLang } from '@/i18n'
import { JsonLd, ORG_ID, abs, breadcrumbLd, faqLd, pageMeta } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/contact', getDict(lang).meta.contact) : {}
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.contact, path: '/contact' }]),
          { '@context': 'https://schema.org', '@type': 'ContactPage', url: abs(href(lang, '/contact')), inLanguage: lang, mainEntity: { '@id': ORG_ID } },
          faqLd(t.faq.items)
        ]}
      />
      <ContactSection lang={lang} t={t} heading="h1" />
      <Faq title={t.faq.title} items={t.faq.items} tone="white" />
    </>
  )
}
