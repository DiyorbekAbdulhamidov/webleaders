'use client'

import { useState } from 'react'
import type { Project } from '@/data/projects'
import type { Dict, Lang } from '@/i18n'
import { href } from '@/i18n/paths'
import ProjectTile from './ProjectTile'

type Filter = keyof Dict['work']['filters']

/** Inglizcha yo'nalish nomidan guruh aniqlanadi: u hamma loyihada bor. */
function groupOf(p: Project): Exclude<Filter, 'all'> {
  const en = p.category.EN.toLowerCase()
  if (/e-?commerce|store|market/.test(en) && !/crm/.test(en)) return 'ecommerce'
  if (/crm|erp|booking/.test(en)) return 'crm'
  if (/educational|lms|school/.test(en)) return 'education'
  return 'web'
}

export default function PortfolioGrid({ projects, lang, filters }: { projects: Project[]; lang: Lang; filters: Dict['work']['filters'] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const present = new Set(projects.map(groupOf))
  const options = (Object.keys(filters) as Filter[]).filter(f => f === 'all' || present.has(f))
  const shown = filter === 'all' ? projects : projects.filter(p => groupOf(p) === filter)

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {options.map(f => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-12 rounded-md px-5 font-bold transition-colors ${filter === f ? 'bg-ink text-white' : 'bg-mist hover:bg-line'}`}
          >
            {filters[f]}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {shown.map((p, i) => {
          const wide = i % 5 === 0 && shown.length > 2
          return (
            <div key={p.slug} className={wide ? 'md:col-span-2' : ''}>
              <ProjectTile project={p} to={href(lang, `/portfolio/${p.slug}`)} lang={lang.toUpperCase() as 'UZ'} wide={wide} heading="h2" />
            </div>
          )
        })}
      </div>
    </>
  )
}
