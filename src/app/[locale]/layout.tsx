import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const locales = ['en', 'sv']

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  if (!locales.includes(locale as any)) {
    notFound()
  }

  // Load messages directly from the locale file
  const messages = (await import(`../../../locales/${locale}.json`)).default

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <div className="min-h-screen bg-gradient-to-br from-surface-light via-white to-primary-50 dark:from-surface-dark dark:via-surface-900 dark:to-surface-800">
          <Header />
          <main className="relative">
            {children}
          </main>
          <Footer />
        </div>
      </ThemeProvider>
      <Analytics />
    </NextIntlClientProvider>
  )
}
