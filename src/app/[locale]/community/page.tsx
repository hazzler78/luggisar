"use client"

import { useTranslations } from 'next-intl'
import { MessageCircle, Users, Calendar, Heart, Award, ExternalLink } from 'lucide-react'
import { Container } from '@/components/container'

const communityPlatforms = [
  {
    name: 'Discord',
    description: 'Join our Discord server for real-time chat, voice channels, and exclusive events!',
    members: '12,500',
    icon: MessageCircle,
    color: 'from-indigo-500 to-purple-500',
    link: 'https://discord.gg/luggisar',
    features: ['Voice channels', 'Role assignments', 'Exclusive events', 'Fan art sharing']
  },
  {
    name: 'Telegram',
    description: 'Get instant updates and join our global community discussions.',
    members: '8,200',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    link: 'https://t.me/luggisar',
    features: ['Instant updates', 'Global discussions', 'Sticker packs', 'Daily polls']
  },
  {
    name: 'Reddit',
    description: 'Share fan content, theories, and connect with fellow Luggisar enthusiasts.',
    members: '5,800',
    icon: Heart,
    color: 'from-orange-500 to-red-500',
    link: 'https://reddit.com/r/luggisar',
    features: ['Fan theories', 'Fan art', 'Discussion threads', 'Community events']
  }
]

const fanContent = [
  {
    title: 'Luna Fan Art by @artist_sarah',
    image: '/api/placeholder/300/200',
    type: 'Fan Art',
    likes: 234,
    comments: 18
  },
  {
    title: 'Sunny Cosplay by @cosplay_mike',
    image: '/api/placeholder/300/200',
    type: 'Cosplay',
    likes: 567,
    comments: 45
  },
  {
    title: 'Storm Theory Discussion',
    image: '/api/placeholder/300/200',
    type: 'Theory',
    likes: 123,
    comments: 32
  },
  {
    title: 'Misty Fan Animation',
    image: '/api/placeholder/300/200',
    type: 'Animation',
    likes: 890,
    comments: 67
  }
]

const events = [
  {
    title: 'Luna\'s Birthday Celebration',
    date: '2024-02-15',
    time: '18:00 UTC',
    platform: 'Discord',
    description: 'Join us for Luna\'s birthday party with exclusive content and giveaways!'
  },
  {
    title: 'Fan Art Contest',
    date: '2024-02-20',
    time: 'All Day',
    platform: 'All Platforms',
    description: 'Showcase your artistic skills and win amazing prizes!'
  },
  {
    title: 'Character Q&A Session',
    date: '2024-02-25',
    time: '19:00 UTC',
    platform: 'YouTube Live',
    description: 'Ask your burning questions to the Luggisar team!'
  }
]

export default function CommunityPage() {
  const t = useTranslations('community')
  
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

          {/* Community Platforms */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Choose Your Platform
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                Join our community on your favorite platform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {communityPlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className="group bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
                >
                  {/* Platform Header */}
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${platform.color} text-white mb-6`}>
                    <div className="flex items-center justify-between">
                      <platform.icon className="h-8 w-8" />
                      <span className="text-sm font-medium">{platform.members} {t('members')}</span>
                    </div>
                    <h3 className="text-xl font-bold mt-2">{platform.name}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed mb-6">
                    {platform.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-surface-900 dark:text-surface-100">
                      Features:
                    </h4>
                    <ul className="space-y-1">
                      {platform.features.map((feature, index) => (
                        <li key={index} className="text-sm text-surface-600 dark:text-surface-400 flex items-center">
                          <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Join Button */}
                  <a
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn w-full py-3 bg-gradient-to-r from-purple-500 to-primary-500 text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Join {platform.name}</span>
                    <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Fan Content Showcase */}
          <section className="bg-surface-50 dark:bg-surface-900/50 rounded-3xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Fan Content Spotlight
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                Amazing creations from our talented community members
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {fanContent.map((content, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-surface-800 rounded-2xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-surface-200 dark:border-surface-700"
                >
                  {/* Image */}
                  <div className="aspect-video bg-gradient-to-br from-purple-400 to-primary-400 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-3xl mb-2">🎨</div>
                      <div className="text-sm opacity-90">Fan Content</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded-full">
                        {content.type}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-surface-900 dark:text-surface-100 text-sm mb-3 line-clamp-2">
                      {content.title}
                    </h3>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span>{content.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{content.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Events */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Upcoming Events
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                Don't miss out on our community events and celebrations!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-surface-800 rounded-2xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-surface-200 dark:border-surface-700"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-primary-400 rounded-2xl flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-surface-900 dark:text-surface-100">
                        {event.date}
                      </div>
                      <div className="text-sm text-surface-500 dark:text-surface-400">
                        {event.time}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-2">
                    {event.title}
                  </h3>
                  
                  <p className="text-surface-600 dark:text-surface-400 text-sm leading-relaxed mb-4">
                    {event.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded-full">
                      {event.platform}
                    </span>
                    <Award className="h-4 w-4 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Community Guidelines */}
          <section className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">
                Community Guidelines
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
                To ensure everyone has a positive experience, please follow our community guidelines:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100">
                    ✅ Do's
                  </h3>
                  <ul className="space-y-2 text-left">
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Be respectful and kind to everyone</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Share your creativity and fan content</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Help newcomers feel welcome</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Follow platform-specific rules</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100">
                    ❌ Don'ts
                  </h3>
                  <ul className="space-y-2 text-left">
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Spam or post irrelevant content</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Harass or bully other members</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Share inappropriate or harmful content</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-surface-600 dark:text-surface-400">Impersonate team members or characters</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
