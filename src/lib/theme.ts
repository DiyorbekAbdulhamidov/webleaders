/**
 * Yorug' va tungi rejim.
 *
 * Standart holatda sayt qurilma sozlamasiga ergashadi. Odam tugmani bossa
 * tanlovi saqlanadi, tanlovi qurilmanikiga teng bo'lsa esa o'chiriladi va
 * sayt yana qurilmaga ergashadi.
 */
export type Theme = 'light' | 'dark'

const KEY = 'wl-theme'
const LIGHT = '(prefers-color-scheme: light)'
const PAGE: Record<Theme, string> = { light: '#f6f9f6', dark: '#050505' }

/** Sahifa chizilishidan oldin ishlaydi, aks holda ekran bir lahza qora yonadi. */
export const themeScript = `try{var s=localStorage.getItem('${KEY}')}catch(_){}document.documentElement.dataset.theme=s==='light'||s==='dark'?s:matchMedia('${LIGHT}').matches?'light':'dark';`

// localStorage yopiq bo'lsa ham tanlov shu sahifada ishlab tursin
let picked: Theme | null = null
const listeners = new Set<() => void>()

const device = (): Theme => (window.matchMedia(LIGHT).matches ? 'light' : 'dark')

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return picked
  }
}

export function applyTheme() {
  const theme = saved() ?? device()
  document.documentElement.dataset.theme = theme
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(m => {
    m.content = PAGE[theme]
  })
  listeners.forEach(fn => fn())
}

export function chooseTheme(theme: Theme) {
  picked = theme === device() ? null : theme
  try {
    if (picked) localStorage.setItem(KEY, picked)
    else localStorage.removeItem(KEY)
  } catch {
    // tanlov `picked` da qoladi
  }
  applyTheme()
}

export const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

export function subscribeTheme(onChange: () => void) {
  if (!listeners.size) {
    window.matchMedia(LIGHT).addEventListener('change', applyTheme)
    window.addEventListener('storage', applyTheme)
  }
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
    if (!listeners.size) {
      window.matchMedia(LIGHT).removeEventListener('change', applyTheme)
      window.removeEventListener('storage', applyTheme)
    }
  }
}
