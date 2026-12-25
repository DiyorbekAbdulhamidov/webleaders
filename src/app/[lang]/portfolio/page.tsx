import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PortfolioGrid from '@/components/PortfolioGrid'
import CTASection from '@/components/CTASection'
import { meta } from '@/content/meta'
import { getDict, href, isLang } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { JsonLd, abs, breadcrumbLd, pageMeta } from '@/lib/seo'

export const revalidate = 60

export async function generateMetadata({ params }: PageProps<'/[lang]/portfolio'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? pageMeta(lang, '/portfolio', meta[lang].portfolio) : {}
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
          breadcrumbLd(lang, t.nav.home, [{ name: t.nav.portfolio, path: '/portfolio' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: t.nav.portfolio,
            itemListElement: projects.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: abs(href(lang, `/portfolio/${p.slug}`))
            }))
          }
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <PortfolioGrid projects={projects} />
        <CTASection />
      </div>
    </>
  )
}
