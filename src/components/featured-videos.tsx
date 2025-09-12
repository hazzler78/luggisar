"use client"

import { useTranslations } from 'next-intl'
import { Play, Clock, Eye } from 'lucide-react'
import { Container } from './container'

const featuredVideos = [
  {
    id: '1',
    title: 'Violet\'s Magical Forest Adventure',
    thumbnail: '/images/videos/video-1-thumbnail.jpeg',
    duration: '5:32',
    views: '2.3M',
    publishedAt: '2024-01-15',
    description: 'Join Violet as she discovers a magical forest and meets new friends!'
  },
  {
    id: '2',
    title: 'Yellow\'s Beach Day Fun',
    thumbnail: '/images/videos/video-2-thumbnail.jpeg',
    duration: '7:15',
    views: '1.8M',
    publishedAt: '2024-01-10',
    description: 'Yellow has the best day ever at the beach with water games and sandcastles!'
  },
  {
    id: '3',
    title: 'Blue\'s Thunder Adventure',
    thumbnail: '/images/videos/video-3-thumbnail.jpeg',
    duration: '6:45',
    views: '3.1M',
    publishedAt: '2024-01-05',
    description: 'Blue faces their fears during an epic thunderstorm and learns to be brave!'
  }
]

export function FeaturedVideos() {
  const t = useTranslations('common')

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">
          Featured Videos
        </h2>
        <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
          Watch our most popular adventures and discover the magic of the Luggisar world!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredVideos.map((video) => (
          <div
            key={video.id}
            className="group bg-white dark:bg-surface-800 rounded-3xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play className="h-8 w-8 text-white ml-1" />
                </div>
              </div>
              
              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-lg flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{video.duration}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                  {video.title}
                </h3>
                <p className="text-sm text-surface-600 dark:text-surface-400 mt-2 leading-relaxed">
                  {video.description}
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>{video.views} views</span>
                </div>
                <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a
          href="/videos"
          className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
        >
          Watch All Videos
          <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  )
}
