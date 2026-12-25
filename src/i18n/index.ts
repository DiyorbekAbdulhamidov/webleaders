import type { Lang as DataLang } from '@/data/projects'
import uz, { type Dict } from './uz'
import ru from './ru'
import en from './en'

export const LANGS = ['uz', 'ru', 'en'] as const
export type Lang = (typeof LANGS)[number]
export type { Dict }

const dicts: Record<Lang, Dict> = { uz, ru, en }

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value)

export const getDict = (lang: Lang): Dict => dicts[lang]

/** Loyihalar ma'lumotida til kaliti katta harfda: UZ, RU, EN */
export const dataLang = (lang: Lang) => lang.toUpperCase() as DataLang

export { href, stripLang } from './paths'
