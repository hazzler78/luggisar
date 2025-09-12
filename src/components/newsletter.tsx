"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Mail, CheckCircle, AlertCircle } from 'lucide-react'
import { Container } from './container'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const t = useTranslations('newsletter')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !consent) {
      setStatus('error')
      setMessage('Please fill in all fields and accept the terms.')
      return
    }

    setStatus('loading')
    
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        setStatus('success')
        setMessage(t('success'))
        setEmail('')
        setConsent(false)
      } else {
        throw new Error('Subscription failed')
      }
    } catch (error) {
      setStatus('error')
      setMessage(t('error'))
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10">
      <Container size="md">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">
              {t('title')}
            </h2>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-surface-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('placeholder')}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="flex items-start space-x-3 text-left">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-surface-300 rounded"
                required
              />
              <label htmlFor="consent" className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
                {t('consent')}
              </label>
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {status === 'loading' ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Subscribing...</span>
                </div>
              ) : (
                t('button')
              )}
            </button>

            {message && (
              <div className={`flex items-center justify-center space-x-2 p-4 rounded-2xl ${
                status === 'success' 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200' 
                  : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
              }`}>
                {status === 'success' ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="text-sm font-medium">{message}</span>
              </div>
            )}
          </form>

          <div className="text-center">
            <p className="text-sm text-surface-500 dark:text-surface-400">
              Join <span className="font-semibold text-purple-600 dark:text-purple-400">10,000+</span> fans who get exclusive content and early access to new characters!
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
