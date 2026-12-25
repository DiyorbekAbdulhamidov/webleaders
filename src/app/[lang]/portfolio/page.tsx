import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PortfolioGrid from '@/components/PortfolioGrid'
import { ContactSection } from '@/components/sections'
import { getDict, href, isLang } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { JsonLd, abs, breadcrumbLd, pageMeta } from '@/lib/seo'

export const revalidate = 60

export async function generateMetadata({ params }: PageProps<'/[lang]/portfolio'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/portfolio', getDict(lang).meta.work) : {}
}

export default async function PortfolioPage({ params }: PageProps<'/[lang]/portfolio'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)
  const projects = await getAllProjects()

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.work, path: '/portfolio' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: t.work.title,
            itemListElement: projects.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: abs(href(lang, `/portfolio/${p.slug}`))
            }))
          }
        ]}
      />
      <section className="pb-20 pt-12 md:pb-32 md:pt-20">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="h-xl">{t.work.title}</h1>
            <p className="lead lg:max-w-[24em]">{t.work.lead}</p>
          </div>
          <PortfolioGrid projects={projects} lang={lang} filters={t.work.filters} />
        </div>
      </section>
      <ContactSection lang={lang} t={t} />
    </>
  )
}
