"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Search, Filter, Play, Clock, Eye, Grid, List } from 'lucide-react'
import { Container } from '@/components/container'

const videos = [
  {
    id: '1',
    title: 'Luna\'s Magical Forest Adventure',
    thumbnail: '/api/placeholder/400/225',
    duration: '5:32',
    views: '2.3M',
    publishedAt: '2024-01-15',
    description: 'Join Luna as she discovers a magical forest and meets new friends!',
    tags: ['Adventure', 'Magic', 'Luna'],
    playlist: 'Luna Adventures'
  },
  {
    id: '2',
    title: 'Sunny\'s Beach Day Fun',
    thumbnail: '/api/placeholder/400/225',
    duration: '7:15',
    views: '1.8M',
    publishedAt: '2024-01-10',
    description: 'Sunny has the best day ever at the beach with water games and sandcastles!',
    tags: ['Beach', 'Fun', 'Sunny'],
    playlist: 'Sunny Adventures'
  },
  {
    id: '3',
    title: 'Storm\'s Thunder Adventure',
    thumbnail: '/api/placeholder/400/225',
    duration: '6:45',
    views: '3.1M',
    publishedAt: '2024-01-05',
    description: 'Storm faces his fears during an epic thunderstorm and learns to be brave!',
    tags: ['Adventure', 'Bravery', 'Storm'],
    playlist: 'Storm Adventures'
  },
  {
    id: '4',
    title: 'Misty\'s Peaceful Morning',
    thumbnail: '/api/placeholder/400/225',
    duration: '4:20',
    views: '1.2M',
    publishedAt: '2024-01-01',
    description: 'Join Misty for a calm and peaceful morning in the foggy forest.',
    tags: ['Peaceful', 'Morning', 'Misty'],
    playlist: 'Misty Adventures'
  },
  {
    id: '5',
    title: 'Luna and Sunny\'s Friendship',
    thumbnail: '/api/placeholder/400/225',
    duration: '8:30',
    views: '2.8M',
    publishedAt: '2023-12-25',
    description: 'Watch as Luna and Sunny discover the power of friendship and teamwork.',
    tags: ['Friendship', 'Teamwork', 'Luna', 'Sunny'],
    playlist: 'Friendship Stories'
  },
  {
    id: '6',
    title: 'Storm and Misty\'s Adventure',
    thumbnail: '/api/placeholder/400/225',
    duration: '9:15',
    views: '1.5M',
    publishedAt: '2023-12-20',
    description: 'An unlikely duo embarks on an adventure that changes everything.',
    tags: ['Adventure', 'Partnership', 'Storm', 'Misty'],
    playlist: 'Storm Adventures'
  }
]

const playlists = ['All', 'Luna Adventures', 'Sunny Adventures', 'Storm Adventures', 'Misty Adventures', 'Friendship Stories']
const tags = ['Adventure', 'Magic', 'Luna', 'Sunny', 'Storm', 'Misty', 'Beach', 'Fun', 'Bravery', 'Peaceful', 'Morning', 'Friendship', 'Teamwork', 'Partnership']

export default function VideosPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPlaylist, setSelectedPlaylist] = useState('All')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const t = useTranslations('videos')

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPlaylist = selectedPlaylist === 'All' || video.playlist === selectedPlaylist
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => video.tags.includes(tag))
    
    return matchesSearch && matchesPlaylist && matchesTags
  })

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  return (
    <div className="min-h-screen py-8">
      <Container>
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t('title')}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          {/* Search and Filters */}
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-surface-400" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Playlist Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-surface-400" />
                <select
                  value={selectedPlaylist}
                  onChange={(e) => setSelectedPlaylist(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                >
                  {playlists.map(playlist => (
                    <option key={playlist} value={playlist}>{playlist}</option>
                  ))}
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' 
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' 
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tags Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedTags.includes(tag)
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center">
            <p className="text-surface-600 dark:text-surface-400">
              Showing {filteredVideos.length} of {videos.length} videos
            </p>
          </div>

          {/* Videos Grid/List */}
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
              : 'space-y-6'
          }>
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className={`group bg-white dark:bg-surface-800 rounded-3xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700 ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Thumbnail */}
                <div className={`relative aspect-video bg-gradient-to-br from-purple-400 to-primary-400 ${
                  viewMode === 'list' ? 'w-80 flex-shrink-0' : ''
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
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
                <div className={`p-6 space-y-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div>
                    <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                      {video.title}
                    </h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400 mt-2 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-surface-500 dark:text-surface-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{video.views} {t('views')}</span>
                      </div>
                      <span>{video.playlist}</span>
                    </div>
                    <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredVideos.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-2">
                {t('noResults')}
              </h3>
              <p className="text-surface-600 dark:text-surface-400">
                {t('noResultsSubtitle')}
              </p>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
