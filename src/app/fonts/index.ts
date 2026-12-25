import localFont from 'next/font/local'

/*
  Shriftlar saytning o'zida: Inter, Space Grotesk, Montserrat (SIL Open Font License).
  `next/font/google` toza yig'ishda ba'zan yiqilardi va deploy to'xtab qolardi.
*/
export const inter = localFont({
  src: './inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }]
})

/** Kirill harflari: faqat ruscha matn bor sahifada yuklanadi. */
export const interCyrillic = localFont({
  src: './inter-cyrillic.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter-cyrillic',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }]
})

export const grotesk = localFont({
  src: './space-grotesk-latin.woff2',
  weight: '300 700',
  display: 'swap',
  variable: '--font-grotesk',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }]
})
