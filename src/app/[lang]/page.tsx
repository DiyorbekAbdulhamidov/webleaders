import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import HomeClient from '@/components/HomeClient'
import { meta } from '@/content/meta'
import { getDict, isLang } from '@/i18n'
import { getFeaturedProjects } from '@/lib/projects'
import { JsonLd, faqLd, pageMeta } from '@/lib/seo'

export const revalidate = 60

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/', meta[lang].home) : {}
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const projects = await getFeaturedProjects(6)
  return (
    <>
      <JsonLd data={faqLd(getDict(lang).faq.items)} />
      <HomeClient projects={projects} />
    </>
  )
}
