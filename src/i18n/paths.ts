import type { Lang } from './index'

/** `/services` + ru -> `/ru/services`. O'zbekcha manzil prefikssiz. */
export function href(lang: Lang, path = '/'): string {
  if (lang === 'uz') return path
  return path === '/' ? `/${lang}` : `/${lang}${path}`
}

/** `/ru/services` -> `/services`. Serverda `/uz/...` ham kelishi mumkin. */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/(uz|ru|en)(?=\/|$)/, '') || '/'
}
