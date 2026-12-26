'use client'

import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { ArrowLeft, ArrowUpRight, Check, Layers, Phone } from 'lucide-react'
import type { ServiceText } from '@/content/services'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/context/LanguageContext'
import ProjectCard from './ProjectCard'

const LABELS = {
  UZ: { back: 'Barcha xizmatlar', price: 'Narxi', term: 'Muddati', includes: 'Nimalar kiradi', forWho: 'Kimga kerak', cases: 'Shu yo‘nalishdagi ishlar', other: 'Boshqa xizmatlar' },
  RU: { back: 'Все услуги', price: 'Цена', term: 'Срок', includes: 'Что входит', forWho: 'Кому подойдёт', cases: 'Работы по этому направлению', other: 'Другие услуги' },
  EN: { back: 'All services', price: 'Price', term: 'Timeline', includes: 'What is included', forWho: 'Who it is for', cases: 'Related work', other: 'Other services' }
}

interface Props {
  text: ServiceText
  cases: Project[]
  others: { slug: string; name: string; short: string }[]
}

export default function ServiceDetail({ text, cases, others }: Props) {
  const { t, language, href } = useLanguage()
  const l = LABELS[language]

  return (
    <article className="relative pt-32 pb-24 bg-black text-white overflow-hidden">
      <div className="wl-aurora" />
      <div className="wl-glow-faint absolute top-0 left-1/3 w-[600px] h-[500px] max-w-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Link
          href={href('/services')}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-green-400 text-sm font-medium transition-colors mb-10 group"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          {l.back}
        </Link>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Chap: sarlavha, tarkib */}
          <div className="wl-reveal lg:col-span-3">
            <div className="flex items-center gap-2 text-green-400 mb-4">
              <Layers size={14} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">{t.services.badge}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{text.title}</h1>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light mb-12 max-w-2xl">{text.lead}</p>

            <h2 className="text-2xl font-bold mb-6">{l.includes}</h2>
            <ul className="space-y-4 mb-12">
              {text.includes.map(item => (
                <li key={item} className="flex items-start gap-4 text-gray-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 bg-green-500/20 text-green-400">
                    <Check size={10} strokeWidth={4} />
                  </span>
                  <span className="leading-snug font-light">{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold mb-4">{l.forWho}</h2>
            <p className="text-gray-400 leading-relaxed font-light max-w-2xl">{text.forWho}</p>
          </div>

          {/* O'ng: narx va buyurtma */}
          <div className="lg:col-span-2">
            <div className="wl-card lg:sticky lg:top-28 rounded-3xl border border-green-500/20 bg-white/[0.02] p-8">
              <dl className="space-y-6 mb-8">
                {[[l.price, text.price], [l.term, text.term]].map(([label, value]) => (
                  <div key={label} className="border-b border-white/[0.06] pb-6">
                    <dt className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-2">{label}</dt>
                    <dd className="text-2xl md:text-3xl font-bold tracking-tight">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-3">
                <Link
                  href={href(`/contact?service=${encodeURIComponent(text.name)}`)}
                  className="group w-full py-4 rounded-xl bg-green-500 text-black font-bold text-sm hover:bg-green-400 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(34,197,94,0.3)]"
                >
                  {t.cta.btn}
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href="tel:+998200127707"
                  className="w-full py-4 rounded-xl border border-white/10 text-white font-semibold text-sm hover:border-green-500/40 hover:bg-white/[0.03] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={15} className="text-green-400" />
                  +998 20 012 77 07
                </a>
              </div>
            </div>
          </div>
        </div>

        {cases.length > 0 && (
          <div className="border-t border-white/[0.06] pt-16 mt-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-10">{l.cases}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cases.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-white/[0.06] pt-16 mt-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">{l.other}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((s, i) => (
              <Reveal
                key={s.slug}
                delay={i * 0.05}
                className="wl-card rounded-2xl border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-green-500/40 transition-colors duration-500"
              >
                <Link href={href(`/services/${s.slug}`)} className="group block p-6">
                  <h3 className="flex items-center justify-between gap-4 text-lg font-semibold mb-2 group-hover:text-green-400 transition-colors">
                    {s.name}
                    <ArrowUpRight size={18} className="text-gray-500 group-hover:text-green-400 flex-shrink-0" />
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
