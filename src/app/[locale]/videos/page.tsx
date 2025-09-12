"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Search, Filter, Play, Clock, Eye, Grid, List } from 'lucide-react'
import { Container } from '@/components/container'

const videos = [
  {
    id: '1',
    title: 'Violet\'s Magical Forest Adventure',
    titleSv: 'Lilas Magiska Skogsäventyr',
    thumbnail: '/images/videos/video-1-thumbnail.jpg',
    duration: '5:32',
    views: '2.3M',
    publishedAt: '2024-01-15',
    description: 'Join Violet as she discovers a magical forest and meets new friends!',
    descriptionSv: 'Följ med Lila när hon upptäcker en magisk skog och träffar nya vänner!',
    tags: ['Adventure', 'Magic', 'Violet'],
    tagsSv: ['Äventyr', 'Magi', 'Lila'],
    playlist: 'Violet Adventures',
    playlistSv: 'Lilas Äventyr'
  },
  {
    id: '2',
    title: 'Yellow\'s Beach Day Fun',
    titleSv: 'Guls Stranddag',
    thumbnail: '/images/videos/video-2-thumbnail.jpg',
    duration: '7:15',
    views: '1.8M',
    publishedAt: '2024-01-10',
    description: 'Yellow has the best day ever at the beach with water games and sandcastles!',
    descriptionSv: 'Gul har den bästa dagen någonsin på stranden med vattenlekar och sandslott!',
    tags: ['Beach', 'Fun', 'Yellow'],
    tagsSv: ['Strand', 'Kul', 'Gul'],
    playlist: 'Yellow Adventures',
    playlistSv: 'Guls Äventyr'
  },
  {
    id: '3',
    title: 'Blue\'s Thunder Adventure',
    titleSv: 'Blås Åskäventyr',
    thumbnail: '/images/videos/video-3-thumbnail.jpg',
    duration: '6:45',
    views: '3.1M',
    publishedAt: '2024-01-05',
    description: 'Blue faces their fears during an epic thunderstorm and learns to be brave!',
    descriptionSv: 'Blå möter sina rädslor under ett episkt åskväder och lär sig att vara modig!',
    tags: ['Adventure', 'Bravery', 'Blue'],
    tagsSv: ['Äventyr', 'Mod', 'Blå'],
    playlist: 'Blue Adventures',
    playlistSv: 'Blås Äventyr'
  },
  {
    id: '4',
    title: 'Violet\'s Peaceful Morning',
    titleSv: 'Lilas Fredliga Morgon',
    thumbnail: '/images/videos/video-4-thumbnail.jpg',
    duration: '4:20',
    views: '1.2M',
    publishedAt: '2024-01-01',
    description: 'Join Violet for a calm and peaceful morning in the magical forest.',
    descriptionSv: 'Följ med Lila för en lugn och fredlig morgon i den magiska skogen.',
    tags: ['Peaceful', 'Morning', 'Violet'],
    tagsSv: ['Fredlig', 'Morgon', 'Lila'],
    playlist: 'Violet Adventures',
    playlistSv: 'Lilas Äventyr'
  },
  {
    id: '5',
    title: 'Violet and Yellow\'s Friendship',
    titleSv: 'Lilas och Guls Vänskap',
    thumbnail: '/images/videos/video-5-thumbnail.jpg',
    duration: '8:30',
    views: '2.8M',
    publishedAt: '2023-12-25',
    description: 'Watch as Violet and Yellow discover the power of friendship and teamwork.',
    descriptionSv: 'Se hur Lila och Gul upptäcker kraften i vänskap och samarbete.',
    tags: ['Friendship', 'Teamwork', 'Violet', 'Yellow'],
    tagsSv: ['Vänskap', 'Samarbete', 'Lila', 'Gul'],
    playlist: 'Friendship Stories',
    playlistSv: 'Vänskapsberättelser'
  },
  {
    id: '6',
    title: 'Blue and Violet\'s Adventure',
    titleSv: 'Blås och Lilas Äventyr',
    thumbnail: '/images/videos/video-6-thumbnail.jpg',
    duration: '9:15',
    views: '1.5M',
    publishedAt: '2023-12-20',
    description: 'An unlikely duo embarks on an adventure that changes everything.',
    descriptionSv: 'Ett osannolikt par ger sig ut på ett äventyr som förändrar allt.',
    tags: ['Adventure', 'Partnership', 'Blue', 'Violet'],
    tagsSv: ['Äventyr', 'Partnerskap', 'Blå', 'Lila'],
    playlist: 'Blue Adventures',
    playlistSv: 'Blås Äventyr'
  }
]

const playlists = ['All', 'Violet Adventures', 'Yellow Adventures', 'Blue Adventures', 'Friendship Stories']
const tags = ['Adventure', 'Magic', 'Violet', 'Yellow', 'Blue', 'Beach', 'Fun', 'Bravery', 'Peaceful', 'Morning', 'Friendship', 'Teamwork', 'Partnership']

export default function VideosPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPlaylist, setSelectedPlaylist] = useState('All')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const t = useTranslations('videos')
  const locale = useTranslations('locale')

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
            {filteredVideos.map((video) => {
              const currentLocale = locale('current') || 'en'
              const displayTitle = currentLocale === 'sv' ? video.titleSv : video.title
              const displayDescription = currentLocale === 'sv' ? video.descriptionSv : video.description
              const displayTags = currentLocale === 'sv' ? video.tagsSv : video.tags
              const displayPlaylist = currentLocale === 'sv' ? video.playlistSv : video.playlist
              
              return (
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
                    <img
                      src={video.thumbnail}
                      alt={displayTitle}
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
                  <div className={`p-6 space-y-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <div>
                      <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                        {displayTitle}
                      </h3>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mt-2 leading-relaxed">
                        {displayDescription}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {displayTags.map(tag => (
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
                        <span>{displayPlaylist}</span>
                      </div>
                      <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )
            })}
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
