import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { projectColor } from '@/components/ProjectTile'
import { ContactSection, Crumbs, Work } from '@/components/sections'
import { staticProjects } from '@/data/projects'
import { dataLang, getDict, href, isLang } from '@/i18n'
import { getAllProjects, getProjectBySlug } from '@/lib/projects'
import { JsonLd, ORG_ID, abs, breadcrumbLd, pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const revalidate = 60
export const generateStaticParams = () => staticProjects.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/portfolio/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params
  const project = await getProjectBySlug(slug)
  if (!isLang(lang) || !project) return {}
  const l = dataLang(lang)
  return pageMeta(
    lang,
    `/portfolio/${slug}`,
    { title: `${project.name}: ${project.category[l]} | Webleaders`, description: project.desc[l] },
    { image: project.images[0], type: 'article' }
  )
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/portfolio/[slug]'>) {
  const { lang, slug } = await params
  const project = await getProjectBySlug(slug)
  if (!isLang(lang) || !project) notFound()

  const t = getDict(lang)
  const l = dataLang(lang)
  const { bg, fg } = projectColor(project)
  const [first, ...rest] = project.images

  // Ro'yxatdagi keyingi ikkita loyiha: har sahifada boshqacha chiqadi
  const all = await getAllProjects()
  const at = all.findIndex(p => p.slug === slug)
  const others = [1, 2].map(n => all[(at + n) % all.length]).filter(p => p && p.slug !== slug)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, t.nav.home, [
            { name: t.nav.work, path: '/portfolio' },
            { name: project.name, path: `/portfolio/${slug}` }
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.name,
            description: project.longDesc[l],
            inLanguage: lang,
            url: abs(href(lang, `/portfolio/${slug}`)),
            image: project.images.map(img => `${SITE.url}${img}`),
            dateCreated: String(project.year),
            creator: { '@id': ORG_ID },
            keywords: project.tech.join(', '),
            ...(project.url ? { sameAs: project.url } : {})
          }
        ]}
      />

      <section style={{ backgroundColor: bg, color: fg }} className="pt-8 md:pt-12">
        <div className="wrap">
          <Crumbs lang={lang} home={t.nav.home} trail={[{ name: t.nav.work, path: '/portfolio' }, { name: project.name }]} />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="h-xl break-words">{project.name}</h1>
              <p className="lead mt-6 font-medium">{project.desc[l]}</p>
            </div>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener" className="btn shrink-0 self-start lg:self-auto" style={{ backgroundColor: fg, color: bg }}>
                {t.work.open} <ArrowUpRight size={20} />
              </a>
            )}
          </div>
          {first && (
            <ViewTransition name={`shot-${slug}`}>
              <div className="relative mt-12 aspect-[2/1] overflow-hidden rounded-t-xl shadow-[0_0_0_1px_rgba(0,0,0,0.08)] md:mt-16">
                <Image src={first} alt={`${project.name}, ${t.work.screen} 1`} fill priority sizes="(max-width: 1520px) 92vw, 1400px" className="shot object-cover object-top" />
              </div>
            </ViewTransition>
          )}
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <h2 className="h-md mb-6">{t.work.about}</h2>
            <p className="lead">{project.longDesc[l]}</p>
            <Link href={href(lang, `/contact?ref=${encodeURIComponent(project.name)}`)} className="btn btn-green mt-9">{t.work.order}</Link>
          </div>
          <dl className="self-start border-t-2 border-ink">
            {[
              [t.work.type, project.category[l]],
              [t.work.year, String(project.year)],
              ...(project.tech.length ? [[t.work.stack, project.tech.join(', ')]] : [])
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-line py-4">
                <dt className="text-mute">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {rest.length > 0 && (
          <div className="wrap mt-16 grid items-start gap-4 md:mt-24 md:grid-cols-2 md:gap-6">
            {rest.map((img, i) => (
              <div key={img} className={`flex justify-center overflow-hidden rounded-xl bg-mist ${rest.length % 2 === 1 && i === 0 ? 'md:col-span-2' : ''}`}>
                <Image
                  src={img}
                  alt={`${project.name}, ${t.work.screen} ${i + 2}`}
                  width={1600}
                  height={808}
                  sizes="(max-width: 768px) 92vw, (max-width: 1520px) 92vw, 1400px"
                  className="h-auto max-h-[56rem] w-auto max-w-full"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="border-t border-line">
        <Work lang={lang} t={t} projects={others} title={t.work.others} />
      </div>
      <ContactSection lang={lang} t={t} />
    </>
  )
}
