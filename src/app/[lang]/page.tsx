import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactSection, Faq, Hero, Plans, Process, ServiceList, Work } from '@/components/sections'
import { getDict, isLang } from '@/i18n'
import { getAllProjects, getFeaturedProjects } from '@/lib/projects'
import { JsonLd, faqLd, pageMeta } from '@/lib/seo'

export const revalidate = 60

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/', getDict(lang).meta.home) : {}
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)
  const [all, featured] = await Promise.all([getAllProjects(), getFeaturedProjects(5)])

  return (
    <>
      <JsonLd data={faqLd(t.faq.items)} />
      <Hero lang={lang} t={t} projects={all} />
      <Work lang={lang} t={t} projects={featured} />
      <ServiceList lang={lang} t={t} />
      <Process t={t} />
      <Plans lang={lang} t={t} />
      <Faq title={t.faq.title} items={t.faq.items} />
      <ContactSection lang={lang} t={t} />
    </>
  )
}
