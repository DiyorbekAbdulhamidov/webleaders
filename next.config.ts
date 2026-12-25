import type { NextConfig } from 'next'

/**
 * Til manzillari:
 *   /services      -> o'zbekcha (ichkarida /uz/services)
 *   /ru/services   -> ruscha
 *   /en/services   -> inglizcha
 *
 * O'zbekcha manzillar prefikssiz qoladi, shuning uchun Google'dagi eski
 * havolalar va o'rinlar saqlanadi.
 */
const UNPREFIXED =
  '/:path((?!uz(?:/|$)|ru(?:/|$)|en(?:/|$)|api(?:/|$)|ramadan(?:/|$)|_next/|_vercel/|.*\\.).+)'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400, // 31 kun — portfolio rasmlari kam o'zgaradi
    // Portfolio kartalari eng kattasi ~840px bo'lib chiqadi. Keraksiz katta
    // o'lchamlarni ro'yxatdan olib tashlasak, Next har bir rasmni kamroq
    // variantda qayta ishlaydi va birinchi so'rov tezroq javob qaytaradi.
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600],
    imageSizes: [64, 96, 128, 256, 384]
  },

  experimental: {
    // Ushbu paketlardan faqat ishlatilgan ikonka/funksiyalar bundle'ga tushadi
    optimizePackageImports: ['lucide-react']
  },

  async redirects() {
    return [
      {
        // www va www'siz manzil bir xil sahifa berardi: Google uchun dublikat
        source: '/:path*',
        has: [{ type: 'host', value: 'www.webleaders.uz' }],
        destination: 'https://webleaders.uz/:path*',
        permanent: true
      },
      { source: '/uz', destination: '/', permanent: true },
      { source: '/uz/:path*', destination: '/:path*', permanent: true }
    ]
  },

  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/uz' },
        { source: UNPREFIXED, destination: '/uz/:path' }
      ],
      afterFiles: [],
      fallback: []
    }
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      },
      {
        // public/ ichidagi statik rasmlar odatda `cache-control: max-age=0` bilan
        // beriladi — ya'ni har bir tashrifda qaytadan so'raladi. Bu fayllar
        // deyarli o'zgarmaydi, shuning uchun uzoq muddatli kesh qo'yamiz.
        source: '/:dir(projects|discounts|uploads)/:file*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
        ]
      },
      {
        source: '/:file(logo.png|og-image.png|favicon.ico|favicon-96x96.png|apple-touch-icon.png|web-app-manifest-192x192.png|web-app-manifest-512x512.png)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }
        ]
      }
    ]
  }
}

export default nextConfig
