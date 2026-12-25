import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjectDetail from '@/components/ProjectDetail'
import CTASection from '@/components/CTASection'
import { staticProjects } from '@/data/projects'
import { dataLang, getDict, href, isLang } from '@/i18n'
import { getAllProjects, getProjectBySlug } from '@/lib/projects'
import { JsonLd, ORG_ID, abs, breadcrumbLd, pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const revalidate = 60
export const dynamicParams = true
export const generateStaticParams = () => staticProjects.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/portfolio/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params
  const project = await getProjectBySlug(slug)
  if (!isLang(lang) || !project) return {}
  const l = dataLang(lang)
  return pageMeta(
    lang,
    `/portfolio/${slug}`,
    { title: `${project.name}: ${project.category[l]} | ${SITE.name}`, description: project.desc[l] },
    { image: project.images[0], type: 'article' }
  )
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/portfolio/[slug]'>) {
  const { lang, slug } = await params
  const project = await getProjectBySlug(slug)
  if (!isLang(lang) || !project) notFound()

  const t = getDict(lang)
  const l = dataLang(lang)
  const path = `/portfolio/${slug}`

  // Ro'yxatdagi keyingi loyihalar: har sahifada boshqacha chiqadi
  const all = await getAllProjects()
  const at = all.findIndex(p => p.slug === slug)
  const others = [...all.slice(at + 1), ...all.slice(0, at)]

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [
            { name: t.nav.portfolio, path: '/portfolio' },
            { name: project.name, path }
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.name,
            description: project.longDesc[l],
            inLanguage: lang,
            url: abs(href(lang, path)),
            image: project.images.map(img => `${SITE.url}${encodeURI(img)}`),
            dateCreated: String(project.year),
            creator: { '@id': ORG_ID },
            keywords: project.tech.join(', '),
            ...(project.url ? { sameAs: project.url } : {})
          }
        ]}
      />
      <div className="bg-black min-h-screen text-white">
        <ProjectDetail project={project} others={others} />
        <CTASection />
      </div>
    </>
  )
}
