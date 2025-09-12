"use client"

import { useTranslations } from 'next-intl'
import { Container } from './container'
import { Instagram, Youtube, Heart, MessageCircle, Share2 } from 'lucide-react'

const socialPosts = [
  {
    platform: 'Instagram',
    icon: Instagram,
    content: 'Behind the scenes of Luna\'s magical forest adventure! 🌙✨',
    image: '/api/placeholder/400/400',
    likes: '12.5K',
    comments: '234',
    color: 'from-pink-500 to-purple-500'
  },
  {
    platform: 'TikTok',
    icon: Youtube,
    content: 'POV: You\'re Sunny having the best day at the beach! ☀️🏖️',
    image: '/api/placeholder/400/400',
    likes: '45.2K',
    comments: '1.2K',
    color: 'from-black to-gray-800'
  },
  {
    platform: 'Instagram',
    icon: Instagram,
    content: 'Storm\'s thunder adventure was EPIC! ⚡️🌩️',
    image: '/api/placeholder/400/400',
    likes: '8.7K',
    comments: '156',
    color: 'from-blue-500 to-cyan-500'
  }
]

export function SocialHighlights() {
  const t = useTranslations('social')

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">
          Social Highlights
        </h2>
        <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
          Follow our adventures on social media and be part of the Luggisar community!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {socialPosts.map((post, index) => (
          <div
            key={index}
            className="group bg-white dark:bg-surface-800 rounded-3xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
          >
            {/* Platform Header */}
            <div className={`p-4 bg-gradient-to-r ${post.color} text-white`}>
              <div className="flex items-center space-x-2">
                <post.icon className="h-5 w-5" />
                <span className="font-semibold">{post.platform}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-surface-900 dark:text-surface-100 mb-4 leading-relaxed">
                {post.content}
              </p>

              {/* Image Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-purple-400 to-primary-400 rounded-2xl mb-4 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-4xl mb-2">📱</div>
                  <div className="text-sm opacity-90">Social Post</div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-surface-600 dark:text-surface-400">
                    <Heart className="h-4 w-4" />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-surface-600 dark:text-surface-400">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </div>
                </div>
                <Share2 className="h-4 w-4 text-surface-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center space-y-4">
        <div className="flex justify-center space-x-6">
          <a
            href="https://instagram.com/luggisar"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
          >
            <Instagram className="h-5 w-5" />
            <span>Follow on Instagram</span>
          </a>
          
          <a
            href="https://tiktok.com/@luggisar"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-black to-gray-800 text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
          >
            <Youtube className="h-5 w-5" />
            <span>Follow on TikTok</span>
          </a>
        </div>
        
        <p className="text-sm text-surface-500 dark:text-surface-400">
          Join <span className="font-semibold text-purple-600 dark:text-purple-400">850K+</span> followers across all platforms!
        </p>
      </div>
    </div>
  )
}
