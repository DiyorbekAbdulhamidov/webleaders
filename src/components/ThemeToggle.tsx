'use client'

import { useLanguage } from '@/context/LanguageContext'
import { chooseTheme, currentTheme } from '@/lib/theme'

/** Yorug' va tungi rejim tugmasi. Yangi rejim tugmadan doira bo'lib ochiladi. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { t } = useLanguage()

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const next = currentTheme() === 'light' ? 'dark' : 'light'
    const swap = () => chooseTheme(next)

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap()
      return
    }

    const box = e.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.style.setProperty('--wl-vt-x', `${x}px`)
    root.style.setProperty('--wl-vt-y', `${y}px`)
    root.style.setProperty('--wl-vt-r', `${radius}px`)
    root.classList.add('wl-switching')
    document.startViewTransition(swap).finished.finally(() => root.classList.remove('wl-switching'))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.nav.theme}
      title={t.nav.theme}
      className={`flex items-center justify-center w-9 h-9 rounded-full border border-white/10 text-gray-300 hover:text-green-400 hover:border-green-500/40 transition-colors cursor-pointer ${className}`}
    >
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* Tungi rejimda quyosh ko'rinadi: bosilsa yorug' bo'ladi */}
        <g className="light:hidden">
          <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity=".25" />
          <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M18.4 5.6l-1.2 1.2M6.8 17.2l-1.2 1.2" />
        </g>
        <path className="hidden light:block" fill="currentColor" fillOpacity=".2" d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z" />
      </svg>
    </button>
  )
}
