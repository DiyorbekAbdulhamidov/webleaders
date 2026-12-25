import uz, { type Translations } from './uz'
import ru from './ru'
import en from './en'

export const LANGS = ['uz', 'ru', 'en'] as const
export type Lang = (typeof LANGS)[number]
/** Komponentlar va loyihalar ma'lumotida til kaliti katta harfda. */
export type LangType = 'UZ' | 'RU' | 'EN'
export type { Translations }

const dicts: Record<Lang, Translations> = { uz, ru, en }

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value)
export const getDict = (lang: Lang): Translations => dicts[lang]
export const dataLang = (lang: Lang) => lang.toUpperCase() as LangType

export { href, stripLang } from './paths'
