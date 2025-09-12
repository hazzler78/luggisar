"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { Menu, X, Sun, Moon, Globe } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const { theme, setTheme } = useTheme()
  const t = useTranslations('navigation')
  const localeFromHook = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  
  // Extract locale from pathname as fallback
  const localeFromPath = pathname.split('/')[1] || 'en'
  const locale = ['en', 'sv'].includes(localeFromPath) ? localeFromPath : localeFromHook

  useEffect(() => {
    setMounted(true)
  }, [])
  
  
  const navigation = [
    { name: t('home'), href: `/${locale}` },
    { name: t('videos'), href: `/${locale}/videos` },
    { name: t('characters'), href: `/${locale}/characters` },
    { name: t('blog'), href: `/${locale}/blog` },
    { name: t('community'), href: `/${locale}/community` },
    { name: t('store'), href: `/${locale}/store` },
    { name: t('press'), href: `/${locale}/press` },
    { name: t('events'), href: `/${locale}/events` },
    { name: t('about'), href: `/${locale}/about` },
    { name: t('contact'), href: `/${locale}/contact` },
  ]

  const toggleLanguage = () => {
    // Prevent multiple rapid clicks
    if (isSwitching) return
    
    setIsSwitching(true)
    
    const newLocale = locale === 'en' ? 'sv' : 'en'
    
    // More robust path handling - split by '/' and reconstruct
    const pathSegments = pathname.split('/').filter(Boolean)
    
    // Remove ALL locale segments from the beginning to handle edge cases
    while (pathSegments.length > 0 && (pathSegments[0] === 'en' || pathSegments[0] === 'sv')) {
      pathSegments.shift() // Remove the locale segment
    }
    
    // Reconstruct the path
    const pathWithoutLocale = pathSegments.length > 0 ? `/${pathSegments.join('/')}` : ''
    const newPath = `/${newLocale}${pathWithoutLocale}`
    
    // Use window.location.assign for a full page reload to ensure proper locale switching
    window.location.assign(newPath)
    
    // Reset switching state after a timeout in case the navigation fails
    setTimeout(() => {
      setIsSwitching(false)
    }, 3000)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-200/50 bg-white/80 backdrop-blur-md dark:border-surface-700/50 dark:bg-surface-900/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-xl font-bold gradient-text">Luggisar</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-surface-600 hover:text-purple-600 dark:text-surface-300 dark:hover:text-purple-400 transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              disabled={isSwitching}
              className="p-2 rounded-lg bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Toggle language"
              title={`Switch to ${locale === 'en' ? 'Swedish' : 'English'}`}
            >
              <Globe className={`h-4 w-4 ${isSwitching ? 'animate-spin' : ''}`} />
            </button>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700 transition-colors duration-200"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-2xl mt-2 border border-surface-200/50 dark:bg-surface-900/95 dark:border-surface-700/50">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 rounded-lg text-surface-600 hover:text-purple-600 hover:bg-surface-100 dark:text-surface-300 dark:hover:text-purple-400 dark:hover:bg-surface-800 transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Actions */}
              <div className="flex items-center justify-between px-3 py-2 border-t border-surface-200 dark:border-surface-700">
                <button
                  onClick={toggleLanguage}
                  disabled={isSwitching}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  title={`Switch to ${locale === 'en' ? 'Swedish' : 'English'}`}
                >
                  <Globe className={`h-4 w-4 ${isSwitching ? 'animate-spin' : ''}`} />
                  <span className="text-sm font-medium">{locale === 'en' ? 'SV' : 'EN'}</span>
                </button>

                {mounted && (
                  <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700 transition-colors duration-200"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                    <span className="text-sm font-medium">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
