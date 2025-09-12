"use client"

import { useTranslations } from 'next-intl'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Container } from '@/components/container'

const blogPosts = [
  {
    title: 'Behind the Scenes: Creating Luna\'s Magical Forest',
    excerpt: 'Discover the creative process behind Luna\'s latest adventure and the inspiration behind the magical forest design.',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Behind the Scenes',
    image: '/api/placeholder/400/250'
  },
  {
    title: 'The Psychology of Character Design in Animation',
    excerpt: 'Exploring how character design influences audience connection and emotional engagement in animated content.',
    date: '2024-01-10',
    readTime: '8 min read',
    category: 'Animation',
    image: '/api/placeholder/400/250'
  },
  {
    title: 'Building a Global Community: Lessons Learned',
    excerpt: 'How we grew our Luggisar community from zero to millions of fans worldwide and the key strategies that worked.',
    date: '2024-01-05',
    readTime: '6 min read',
    category: 'Community',
    image: '/api/placeholder/400/250'
  }
]

export default function BlogPage() {
  const t = useTranslations('blog')
  
  return (
    <div className="min-h-screen py-8">
      <Container>
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t('title')}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          {/* Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="group bg-white dark:bg-surface-800 rounded-3xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
              >
                {/* Image */}
                <div className="aspect-video bg-gradient-to-br from-purple-400 to-primary-400 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">📝</div>
                    <div className="text-sm opacity-90">{t('blogPost')}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-surface-900 dark:text-surface-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                    {post.title}
                  </h2>

                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <button className="group/btn w-full py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>{t('readMore')}</span>
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-3xl font-bold text-surface-900 dark:text-surface-100 mb-4">
              More Content Coming Soon
            </h2>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
              We're working on exciting new blog posts about animation, community building, and behind-the-scenes content. Stay tuned!
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
