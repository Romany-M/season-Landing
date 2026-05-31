import type { Metadata } from 'next'
import { Tajawal, Inter } from 'next/font/google'
import './globals.css'

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'سيزون — تطبيق السفر الذكي',
  description: 'تطبيق سيزون يوفر لك أفضل تجربة سفر داخل المملكة',
  openGraph: {
    title: 'سيزون — تطبيق السفر الذكي',
    images: ['/images/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${tajawal.variable} ${inter.variable} font-arabic bg-brand-navy text-white antialiased`}
      >
        {children}
      </body>
    </html>
  )
}