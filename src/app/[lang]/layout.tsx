import '../fonts.css'
import '../globals.css'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import MobileBar from '@/components/MobileBar'
import { LANGS, getDict, isLang } from '@/i18n'
import { JsonLd, organizationLd, websiteLd } from '@/lib/seo'
import { SITE } from '@/lib/site'

// Birinchi ekranga kerak shriftlar oldindan yuklanadi. Kirill faqat ruscha sahifaga kerak.
const preload = (lang: string) => ['latin', ...(lang === 'ru' ? ['cyrillic'] : [])].flatMap(s => [`sofia-sans-condensed-800-${s}`, `sofia-sans-${s}`])

export const generateStaticParams = () => LANGS.map(lang => ({ lang }))

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name, // faqat 404 sahifada ko'rinadi, qolganlari o'zinikini beradi
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest',
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }
}

export const viewport: Viewport = { themeColor: '#25d36e', width: 'device-width', initialScale: 1 }

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <head>
        {preload(lang).map(f => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        <JsonLd data={[organizationLd(lang, t.meta.home.description), websiteLd()]} />
        <a href="#main" className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]">{t.nav.skip}</a>
        <Header lang={lang} t={t.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
        <MobileBar t={t.nav} />
        <Analytics />
      </body>
    </html>
  )
}
