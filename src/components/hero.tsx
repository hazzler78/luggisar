"use client"

import { useTranslations } from 'next-intl'
import { Play, Users, Mail, ArrowRight } from 'lucide-react'
import { Container } from './container'

export function Hero() {
  const t = useTranslations('hero')
  const tCommon = useTranslations('common')

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">{t('title')}</span>
              </h1>
              <p className="text-lg md:text-xl text-surface-600 dark:text-surface-300 leading-relaxed">
                {t('subtitle')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://youtube.com/@luggisar"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                <Play className="mr-2 h-5 w-5" />
                {t('cta.watchYouTube')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              
              <a
                href="https://tiktok.com/@luggisar"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-surface-100 dark:bg-surface-800 text-surface-900 dark:text-surface-100 font-semibold rounded-2xl hover:shadow-soft hover:scale-105 transition-all duration-300 border border-surface-200 dark:border-surface-700"
              >
                <Users className="mr-2 h-5 w-5" />
                {t('cta.followTikTok')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="text-center p-4 bg-white/50 dark:bg-surface-800/50 backdrop-blur-sm rounded-2xl border border-surface-200/50 dark:border-surface-700/50">
                <div className="text-2xl font-bold gradient-text">1.2M+</div>
                <div className="text-sm text-surface-600 dark:text-surface-400">YouTube Subscribers</div>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-surface-800/50 backdrop-blur-sm rounded-2xl border border-surface-200/50 dark:border-surface-700/50">
                <div className="text-2xl font-bold gradient-text">850K+</div>
                <div className="text-sm text-surface-600 dark:text-surface-400">TikTok Followers</div>
              </div>
            </div>
          </div>

          {/* Character Showcase */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Character - Placeholder */}
              <div className="w-full max-w-md mx-auto">
                <div className="aspect-square bg-gradient-to-br from-purple-400 via-primary-400 to-secondary-400 rounded-3xl p-8 flex items-center justify-center shadow-2xl hover:shadow-glow transition-all duration-500 animate-float">
                  <div className="text-center text-white">
                    <div className="text-8xl mb-4">🎭</div>
                    <div className="text-2xl font-bold">Luggisar</div>
                    <div className="text-lg opacity-90">3D Character</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary-400 rounded-2xl shadow-lg animate-bounce-slow flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-purple-400 rounded-2xl shadow-lg animate-bounce-slow flex items-center justify-center" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">🎪</span>
              </div>
              <div className="absolute top-1/2 -left-8 w-12 h-12 bg-primary-400 rounded-full shadow-lg animate-bounce-slow flex items-center justify-center" style={{ animationDelay: '2s' }}>
                <span className="text-xl">🎨</span>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-primary-500/20 rounded-3xl blur-2xl -z-10" />
          </div>
        </div>
      </Container>
    </section>
  )
}
