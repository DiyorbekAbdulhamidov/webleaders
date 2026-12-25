'use client'

import { createContext, useContext, ReactNode, useLayoutEffect, useMemo } from 'react'
import { href as langHref } from '@/i18n/paths'
import type { Lang, LangType, Translations } from '@/i18n'

/**
 * Til manzildan olinadi: `/services` o'zbekcha, `/ru/services` ruscha.
 *
 * Ilgari til faqat brauzerda almashardi va qidiruv tizimlari ruscha va
 * inglizcha matnni umuman ko'rmasdi. Endi server to'g'ri tilda render qiladi,
 * bu kontekst faqat tayyor matnlarni komponentlarga yetkazadi.
 */
interface LanguageContextType {
  language: LangType
  t: Translations
  /** Ichki havolani joriy tilga moslaydi: `/contact` -> `/ru/contact` */
  href: (path: string) => string
}

let hydrated = false

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({ lang, t, children }: { lang: Lang; t: Translations; children: ReactNode }) => {
  useLayoutEffect(() => {
    // Hydration yakunlandi — layout'dagi "3 soniyalik himoya" taymeri
    // scroll-reveal klassini olib tashlamasin.
    document.documentElement.setAttribute('data-wl-ready', '')
    // Til almashganda React <html> ni yangidan quradi va inline skript qo'ygan
    // klass yo'qoladi. Usiz scroll animatsiyalari ishlamay qolardi.
    if (hydrated) document.documentElement.classList.add('wl-js')
    hydrated = true
  }, [lang])

  const value = useMemo(
    () => ({
      language: lang.toUpperCase() as LangType,
      t,
      href: (path: string) => langHref(lang, path)
    }),
    [lang, t]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
