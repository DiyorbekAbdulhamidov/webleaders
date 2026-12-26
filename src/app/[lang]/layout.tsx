import '../globals.css'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { grotesk, inter, interCyrillic } from '../fonts'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingContact from '@/components/FloatingContact'
import Toaster from '@/components/Toaster'
import { Analytics } from '@vercel/analytics/react'
import { LanguageProvider } from '@/context/LanguageContext'
import { meta } from '@/content/meta'
import { LANGS, getDict, isLang } from '@/i18n'
import { JsonLd, organizationLd, websiteLd } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { themeScript } from '@/lib/theme'

export const generateStaticParams = () => LANGS.map(lang => ({ lang }))

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name, // faqat 404 sahifada ko'rinadi, qolganlari o'zinikini beradi
  applicationName: SITE.name,
  authors: [{ name: 'Webleaders Team', url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-96x96.png',
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest',
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  referrer: 'strict-origin-when-cross-origin',
  other: {
    'geo.region': 'UZ-TO',
    'geo.placename': 'Tashkent',
    'geo.position': '41.2995;69.2401',
    ICBM: '41.2995, 69.2401'
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' }
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`scroll-smooth ${inter.variable} ${interCyrillic.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <body className="bg-page text-white antialiased selection:bg-green-500 selection:text-black">

        {/*
          Scroll-reveal animatsiyalari faqat `.wl-js` bo'lganda kontentni
          yashiradi (globals.css). Ya'ni JS o'chirilgan yoki bloklangan bo'lsa
          hech narsa yashirilmaydi — sahifa hech qachon qora qolmaydi.

          Ikkinchi himoya: 3 soniyada hydration bo'lmasa klass o'zi olib
          tashlanadi. Sekin mobil internetda ham matn ko'rinib turadi.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              themeScript +
              "var e=document.documentElement;e.classList.add('wl-js');setTimeout(function(){if(!e.hasAttribute('data-wl-ready'))e.classList.remove('wl-js')},3000)"
          }}
        />

        <JsonLd data={[organizationLd(meta[lang].home.description), websiteLd()]} />

        <LanguageProvider lang={lang} t={getDict(lang)}>
          <Header />
          <main className="min-h-screen relative z-10 overflow-x-hidden">
            {children}
          </main>
          <Footer />
          <FloatingContact />
          <Toaster />
          <Analytics />
        </LanguageProvider>

      </body>
    </html>
  )
}
