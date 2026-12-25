import type { MetadataRoute } from 'next'
import { EDU_LANGS } from '@/content/edu'
import { services } from '@/content/services'
import { LANGS, href, type Lang } from '@/i18n'
import { getAllProjects } from '@/lib/projects'
import { CONTENT_UPDATED, abs, languageAlternates } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const revalidate = 3600

/** Har bir sahifa uch tilda, tillar bir-biriga hreflang bilan bog'langan. */
function entries(path: string, langs: readonly Lang[] = LANGS, images?: string[]): MetadataRoute.Sitemap {
  return langs.map(lang => ({
    url: abs(href(lang, path)),
    lastModified: CONTENT_UPDATED,
    alternates: { languages: languageAlternates(path, langs) },
    ...(images?.length ? { images: images.map(i => `${SITE.url}${encodeURI(i)}`) } : {})
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects()
  return [
    ...['/', '/services', '/portfolio', '/pricing', '/contact'].flatMap(p => entries(p)),
    ...services.flatMap(s => entries(`/services/${s.slug}`)),
    ...entries('/oquv-markazlar', EDU_LANGS),
    ...projects.flatMap(p => entries(`/portfolio/${p.slug}`, LANGS, p.images))
  ]
}
