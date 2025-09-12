"use client"

import { useTranslations } from 'next-intl'
import { Calendar, Clock, MapPin, Users, ExternalLink } from 'lucide-react'
import { Container } from '@/components/container'

const events = [
  {
    title: 'Luna\'s Birthday Celebration',
    date: '2024-02-15',
    time: '18:00 UTC',
    platform: 'Discord',
    description: 'Join us for Luna\'s birthday party with exclusive content, giveaways, and special announcements!',
    attendees: 1250,
    status: 'upcoming'
  },
  {
    title: 'Fan Art Contest Live Judging',
    date: '2024-02-20',
    time: '19:00 UTC',
    platform: 'YouTube Live',
    description: 'Watch our team judge the amazing fan art submissions and announce the winners live!',
    attendees: 2100,
    status: 'upcoming'
  },
  {
    title: 'Character Q&A Session',
    date: '2024-02-25',
    time: '20:00 UTC',
    platform: 'Instagram Live',
    description: 'Ask your burning questions to the Luggisar team and get exclusive behind-the-scenes insights!',
    attendees: 850,
    status: 'upcoming'
  },
  {
    title: 'Storm\'s Adventure Premiere',
    date: '2024-01-20',
    time: '17:00 UTC',
    platform: 'YouTube',
    description: 'Premiere of Storm\'s latest adventure - be the first to watch this epic new episode!',
    attendees: 3200,
    status: 'completed'
  }
]

export default function EventsPage() {
  const t = useTranslations('events')
  const upcomingEvents = events.filter(event => event.status === 'upcoming')
  const pastEvents = events.filter(event => event.status === 'completed')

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

          {/* Upcoming Events */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                {t('upcoming')}
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                {t('upcomingSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
                >
                  {/* Event Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm rounded-full font-medium">
                      {t('upcomingStatus')}
                    </div>
                    <div className="flex items-center space-x-1 text-surface-500 dark:text-surface-400">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{event.attendees}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                    {event.title}
                  </h3>

                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-purple-500" />
                      <span className="text-surface-700 dark:text-surface-300">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary-500" />
                      <span className="text-surface-700 dark:text-surface-300">{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-secondary-500" />
                      <span className="text-surface-700 dark:text-surface-300">{event.platform}</span>
                    </div>
                  </div>

                  <button className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>{t('joinEvent')}</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Past Events */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                {t('past')}
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                {t('pastSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-surface-50 dark:bg-surface-900/50 rounded-3xl p-6 border border-surface-200 dark:border-surface-700"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-sm rounded-full font-medium">
                      {t('completedStatus')}
                    </div>
                    <div className="flex items-center space-x-1 text-surface-500 dark:text-surface-400">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{event.attendees}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                    {event.title}
                  </h3>

                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                    <span>{event.platform}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Event Calendar */}
          <section className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100">
                {t('stayUpdated')}
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
                {t('stayUpdatedSubtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300">
                  {t('subscribeNewsletter')}
                </button>
                <button className="px-6 py-3 bg-surface-100 dark:bg-surface-800 text-surface-900 dark:text-surface-100 font-semibold rounded-2xl hover:shadow-soft hover:scale-105 transition-all duration-300 border border-surface-200 dark:border-surface-700">
                  {t('followSocial')}
                </button>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
