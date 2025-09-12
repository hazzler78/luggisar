"use client"

import { useTranslations } from 'next-intl'
import { Download, FileText, Image, Globe } from 'lucide-react'
import { Container } from '@/components/container'

export default function PressPage() {
  const t = useTranslations('press')
  
  return (
    <div className="min-h-screen py-8">
      <Container>
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t('title')}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          {/* Press Kit Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Logo Assets */}
            <div className="bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-primary-400 rounded-2xl flex items-center justify-center mb-4">
                <Image className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                {t('logoAssets')}
              </h3>
              <p className="text-surface-600 dark:text-surface-400 mb-4">
                High-resolution logos in various formats and color variations.
              </p>
              <button className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>{t('downloadPack')}</span>
              </button>
            </div>

            {/* Character Images */}
            <div className="bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-2xl flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                Character Images
              </h3>
              <p className="text-surface-600 dark:text-surface-400 mb-4">
                Official character artwork and promotional images.
              </p>
              <button className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>{t('downloadPack')}</span>
              </button>
            </div>

            {/* Media Kit */}
            <div className="bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-purple-400 rounded-2xl flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                {t('mediaKit')}
              </h3>
              <p className="text-surface-600 dark:text-surface-400 mb-4">
                Complete media kit with brand guidelines and usage terms.
              </p>
              <button className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>{t('downloadKit')}</span>
              </button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8 text-center">
            <h2 className="text-3xl font-bold text-surface-900 dark:text-surface-100 mb-4">
              Media Contact
            </h2>
            <p className="text-lg text-surface-600 dark:text-surface-300 mb-6">
              For press inquiries, interviews, or media partnerships, please contact:
            </p>
            <div className="space-y-2">
              <p className="text-surface-900 dark:text-surface-100 font-semibold">press@luggisar.com</p>
              <p className="text-surface-600 dark:text-surface-400">+46 (0) 123 456 789</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
