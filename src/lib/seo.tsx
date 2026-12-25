import type { Metadata } from 'next'
import { LANGS, href, type Lang } from '@/i18n'
import { SITE } from './site'

/** Matnlar oxirgi marta jiddiy o'zgargan sana (sitemap uchun). */
export const CONTENT_UPDATED = '2026-12-25'

const OG_LOCALE: Record<Lang, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' }

export const abs = (path: string) => `${SITE.url}${path === '/' ? '' : path}`

/** hreflang juftliklari: Google har bir odamga o'z tilidagi sahifani ko'rsatadi. */
export function languageAlternates(path: string, langs: readonly Lang[] = LANGS) {
  return {
    ...Object.fromEntries(langs.map(l => [l, abs(href(l, path))])),
    'x-default': abs(path)
  }
}

export function pageMeta(
  lang: Lang,
  path: string,
  meta: { title: string; description: string },
  options: { image?: string; langs?: readonly Lang[]; type?: 'website' | 'article' } = {}
): Metadata {
  const image = options.image
    ? { url: options.image }
    : { url: `/og-${lang}.png`, width: 1200, height: 630, alt: meta.title }

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: abs(href(lang, path)),
      languages: languageAlternates(path, options.langs)
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: abs(href(lang, path)),
      siteName: SITE.name,
      locale: OG_LOCALE[lang],
      type: options.type ?? 'website',
      images: [image]
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [image.url] }
  }
}

/* ---------- JSON-LD ---------- */

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // `<` qochiriladi: bot orqali kiritilgan matn skriptni yopib qo'ya olmaydi
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export const ORG_ID = `${SITE.url}/#organization`

export const organizationLd = (lang: Lang, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE.name,
  description,
  url: SITE.url,
  logo: `${SITE.url}/web-app-manifest-512x512.png`,
  image: `${SITE.url}/og-${lang}.png`,
  telephone: SITE.phone,
  priceRange: '1 500 000 UZS+',
  sameAs: [SITE.instagram, SITE.linkedin, SITE.telegram],
  areaServed: { '@type': 'Country', name: 'Uzbekistan' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Yashnobod tumani',
    addressLocality: 'Toshkent',
    addressCountry: 'UZ'
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00'
  }
})

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: [...LANGS],
  publisher: { '@id': ORG_ID }
})

export const breadcrumbLd = (lang: Lang, home: string, trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: home, path: '/' }, ...trail].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(href(lang, item.path))
  }))
})

export const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
})

export const serviceLd = (
  lang: Lang,
  service: { name: string; description: string; path: string; offers?: { name: string; price: number }[] }
) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.description,
  url: abs(href(lang, service.path)),
  areaServed: { '@type': 'Country', name: 'Uzbekistan' },
  provider: { '@id': ORG_ID },
  ...(service.offers?.length
    ? {
        offers: service.offers.map(o => ({
          '@type': 'Offer',
          name: o.name,
          priceCurrency: 'UZS',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: o.price, priceCurrency: 'UZS' }
        }))
      }
    : {})
})
