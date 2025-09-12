"use client"

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Youtube, Instagram, Twitter, Mail, Heart } from 'lucide-react'

export function Footer() {
  const t = useTranslations('navigation')
  const locale = useLocale()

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

  const socialLinks = [
    { name: 'YouTube', href: 'https://youtube.com/@luggisar', icon: Youtube },
    { name: 'Instagram', href: 'https://instagram.com/luggisar', icon: Instagram },
    { name: 'TikTok', href: 'https://tiktok.com/@luggisar', icon: Twitter },
    { name: 'Email', href: 'mailto:hello@luggisar.com', icon: Mail },
  ]

  return (
    <footer className="bg-gradient-to-br from-surface-900 via-surface-800 to-surface-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href={`/${locale}`} className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold">Luggisar</span>
            </Link>
            <p className="text-surface-300 text-sm leading-relaxed">
              Meet the adorable Luggisar characters! Join our community and discover the magic of our 3D cartoon world.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-surface-300 hover:text-primary-400 transition-colors duration-200 text-sm py-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="space-y-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-surface-300 hover:text-primary-400 transition-colors duration-200 group"
                >
                  <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-sm">{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-surface-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-1 text-surface-400 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>by the Luggisar team</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link href={`/${locale}/privacy`} className="text-surface-400 hover:text-primary-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href={`/${locale}/terms`} className="text-surface-400 hover:text-primary-400 transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href={`/${locale}/imprint`} className="text-surface-400 hover:text-primary-400 transition-colors duration-200">
                Imprint
              </Link>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-surface-500 text-xs">
              © 2024 Luggisar. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
