import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Lang as DataLang, Project } from '@/data/projects'

/** Bot orqali qo'shilgan loyihada rang bo'lmaydi: brend yashili ishlatiladi. */
export const projectColor = (p: Project) => p.color ?? { bg: '#25d36e', fg: '#06140d' }

export default function ProjectTile({
  project,
  to,
  lang,
  wide = false,
  heading: Heading = 'h3'
}: {
  project: Project
  to: string
  lang: DataLang
  wide?: boolean
  heading?: 'h2' | 'h3'
}) {
  const { bg, fg } = projectColor(project)
  const [first, second] = project.images
  const sizes = wide ? '(max-width: 900px) 92vw, 62vw' : '(max-width: 900px) 92vw, 46vw'

  return (
    <Link
      href={to}
      style={{ backgroundColor: bg, color: fg }}
      className={`tile group relative flex h-full flex-col overflow-hidden rounded-xl ${wide ? 'lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' : ''}`}
    >
      <div className={`flex gap-4 p-6 md:p-8 ${wide ? 'lg:flex-col lg:justify-between lg:p-12' : ''} items-start justify-between`}>
        <div>
          <Heading className={wide ? 'h-lg' : 'h-md'}>{project.name}</Heading>
          <p className="mt-2 font-semibold opacity-90">{project.category[lang]}</p>
          {wide && <p className="mt-6 hidden max-w-[26em] text-lg leading-snug opacity-90 lg:block">{project.desc[lang]}</p>}
        </div>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={2.25}
          className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${wide ? 'size-9 lg:size-16' : 'size-9'}`}
        />
      </div>

      <div className={`mt-auto px-6 md:px-8 ${wide ? 'lg:pl-0 lg:pr-12 lg:pt-12' : ''}`}>
        {first && (
          <ViewTransition name={`shot-${project.slug}`}>
            <div className="tile-shot relative -mb-3 aspect-[2/1] overflow-hidden rounded-t-lg bg-white/20 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
              <Image src={first} alt="" fill sizes={sizes} className="shot object-cover object-top" />
              {second && <Image src={second} alt="" fill sizes={sizes} className="alt shot object-cover object-top" />}
            </div>
          </ViewTransition>
        )}
      </div>
    </Link>
  )
}
