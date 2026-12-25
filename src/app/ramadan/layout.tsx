import type { Metadata } from 'next'
import './ramadan.css'

/**
 * Mavsumiy reklama sahifasi. Asosiy saytdan alohida: o'z <html> qobig'i bor.
 * Faqat reklama havolasi orqali ochiladi, shuning uchun qidiruvdan yopilgan.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://webleaders.uz'),
  title: 'O‘quv markazlari uchun Ramazon aksiyasi | Webleaders',
  description: 'O‘quv markazlari uchun sayt va boshqaruv tizimi: Ramazon oyi uchun maxsus shartlar.',
  robots: { index: false, follow: true }
}

export default function RamadanLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="bg-[#020202]">{children}</body>
    </html>
  )
}
