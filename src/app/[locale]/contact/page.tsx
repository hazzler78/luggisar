"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Mail, MessageCircle, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Container } from '@/components/container'

export default function ContactPage() {
  const t = useTranslations('contact')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Simulate form submission
    setTimeout(() => {
      setStatus('success')
      setMessage(t('successMessage'))
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-surface-800 rounded-3xl p-8 shadow-soft border border-surface-200 dark:border-surface-700">
                <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-6">
                  {t('sendMessage')}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {t('name')} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-surface-700 border border-surface-200 dark:border-surface-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder={t('namePlaceholder')}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {t('email')} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-surface-700 border border-surface-200 dark:border-surface-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder={t('emailPlaceholder')}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                      {t('subject')} *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white dark:bg-surface-700 border border-surface-200 dark:border-surface-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">{t('selectSubject')}</option>
                      <option value="general">{t('generalInquiry')}</option>
                      <option value="business">{t('businessPartnership')}</option>
                      <option value="media">{t('mediaPress')}</option>
                      <option value="technical">{t('technicalSupport')}</option>
                      <option value="collaboration">{t('collaboration')}</option>
                      <option value="other">{t('other')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                      {t('message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white dark:bg-surface-700 border border-surface-200 dark:border-surface-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder={t('messagePlaceholder')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>{t('sending')}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>{t('send')}</span>
                      </>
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
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft border border-surface-200 dark:border-surface-700">
                <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-6">
                  {t('contactInfo')}
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-primary-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-surface-100">{t('email')}</h4>
                      <p className="text-surface-600 dark:text-surface-400">hello@luggisar.com</p>
                      <p className="text-surface-600 dark:text-surface-400">support@luggisar.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-surface-100">{t('socialMedia')}</h4>
                      <p className="text-surface-600 dark:text-surface-400">@luggisar on all platforms</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-purple-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-surface-100">{t('location')}</h4>
                      <p className="text-surface-600 dark:text-surface-400">{t('stockholmSweden')}</p>
                      <p className="text-surface-600 dark:text-surface-400">{t('globalTeam')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-secondary-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-surface-900 dark:text-surface-100">{t('responseTime')}</h4>
                      <p className="text-surface-600 dark:text-surface-400">{t('within24Hours')}</p>
                      <p className="text-surface-600 dark:text-surface-400">{t('mondayFriday')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-surface-50 dark:bg-surface-900/50 rounded-3xl p-6">
                <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-6">
                  Frequently Asked Questions
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                      How can I collaborate with Luggisar?
                    </h4>
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      We're always open to creative partnerships! Send us a message with your collaboration idea.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                      Can I use Luggisar characters in my content?
                    </h4>
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      Please contact us for licensing inquiries and usage guidelines.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                      How do I report a technical issue?
                    </h4>
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      Use the "Technical Support" subject in your message for faster assistance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-6">
                <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                  Connect With Us
                </h3>
                <p className="text-surface-600 dark:text-surface-400 mb-4">
                  Follow us on social media for the latest updates and behind-the-scenes content!
                </p>
                <div className="flex space-x-3">
                  <a
                    href="https://youtube.com/@luggisar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-red-500 rounded-2xl flex items-center justify-center text-white hover:bg-red-600 transition-colors duration-200"
                  >
                    <span className="text-sm font-bold">YT</span>
                  </a>
                  <a
                    href="https://instagram.com/luggisar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white hover:scale-105 transition-transform duration-200"
                  >
                    <span className="text-sm font-bold">IG</span>
                  </a>
                  <a
                    href="https://tiktok.com/@luggisar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-200"
                  >
                    <span className="text-sm font-bold">TT</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
