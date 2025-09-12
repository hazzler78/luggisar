import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Luggisar - Cute 3D Cartoon Characters',
  description: 'Meet the adorable Luggisar characters! Watch our YouTube videos, follow us on TikTok and Instagram, and join our community.',
  keywords: ['Luggisar', '3D characters', 'cartoon', 'YouTube', 'TikTok', 'Instagram', 'cute mascots'],
  authors: [{ name: 'Luggisar Team' }],
  openGraph: {
    title: 'Luggisar - Cute 3D Cartoon Characters',
    description: 'Meet the adorable Luggisar characters! Watch our YouTube videos, follow us on TikTok and Instagram.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Luggisar',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luggisar - Cute 3D Cartoon Characters',
    description: 'Meet the adorable Luggisar characters! Watch our YouTube videos, follow us on TikTok and Instagram.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
