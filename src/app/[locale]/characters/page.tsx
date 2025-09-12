"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Heart, Star, Eye, Play, Sparkles, Moon, Sun, Zap, Cloud } from 'lucide-react'
import { Container } from '@/components/container'

const characters = [
  {
    id: 'blue',
    name: 'Blue',
    nameSv: 'Blå',
    image: '/characters/bla/bla-main.png',
    avatar: '/characters/bla/bla-avatar.png',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'from-blue-500/20 to-blue-600/20',
    personality: 'Calm, Thoughtful, Helpful',
    personalitySv: 'Lugn, Tankfull, Hjälpsam',
    description: 'The calm and thoughtful blue Luggisar who loves peaceful moments and helping others. Blue is known for their wisdom and ability to bring peace to any situation.',
    descriptionSv: 'Den lugna och tankfulla blå Luggisar som älskar fredliga stunder och att hjälpa andra. Blå är känd för sin visdom och förmåga att bringa frid till alla situationer.',
    backstory: 'Blue was born on a serene blue morning when the sky was perfectly clear. They have always been drawn to peaceful moments and helping others find their inner calm.',
    backstorySv: 'Blå föddes en lugn blå morgon när himlen var perfekt klar. De har alltid dragits till fredliga stunder och att hjälpa andra hitta sin inre ro.',
    likes: ['Peaceful mornings', 'Helping others', 'Reading', 'Nature walks', 'Meditation'],
    likesSv: ['Fredliga morgnar', 'Hjälpa andra', 'Läsa', 'Naturpromenader', 'Meditation'],
    stats: {
      adventures: 22,
      friends: 189,
      favoriteQuote: '"In calmness, we find our greatest strength."'
    },
    icon: Moon,
    featured: true
  },
  {
    id: 'yellow',
    name: 'Yellow',
    nameSv: 'Gul',
    image: '/characters/gul/gul-main.png',
    avatar: '/characters/gul/gul-avatar.png',
    color: 'from-yellow-400 to-yellow-600',
    bgColor: 'from-yellow-500/20 to-yellow-600/20',
    personality: 'Cheerful, Energetic, Optimistic',
    personalitySv: 'Glad, Energisk, Optimistisk',
    description: 'The cheerful and energetic yellow Luggisar who brings sunshine and joy to everyone. Yellow\'s positive energy is contagious and lights up any room.',
    descriptionSv: 'Den glada och energiska gula Luggisar som sprider solsken och glädje till alla. Guls positiva energi är smittsam och lyser upp alla rum.',
    backstory: 'Yellow was born on the brightest day of summer when the sun was at its peak. Their infectious laughter and boundless energy make them the perfect companion for any adventure.',
    backstorySv: 'Gul föddes på den ljusaste dagen på sommaren när solen var på sitt högsta. Deras smittsamma skratt och gränslösa energi gör dem till den perfekta följeslagaren för alla äventyr.',
    likes: ['Sunny days', 'Making friends', 'Bright colors', 'Morning routines', 'Spreading joy'],
    likesSv: ['Solfyllda dagar', 'Skapa vänner', 'Ljusa färger', 'Morgonrutiner', 'Sprida glädje'],
    stats: {
      adventures: 28,
      friends: 215,
      favoriteQuote: '"Every day is a new opportunity to spread sunshine!"'
    },
    icon: Sun,
    featured: true
  },
  {
    id: 'violet',
    name: 'Violet',
    nameSv: 'Lila',
    image: '/characters/lila/lila-main.png',
    avatar: '/characters/lila/lila-avatar.png',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'from-purple-500/20 to-purple-600/20',
    personality: 'Creative, Mystical, Wise',
    personalitySv: 'Kreativ, Mystisk, Vis',
    description: 'The creative and mystical purple Luggisar who loves magic and storytelling. Violet is known for their wisdom and ability to see beauty in the mysterious.',
    descriptionSv: 'Den kreativa och mystiska lila Luggisar som älskar magi och berättande. Lila är känd för sin visdom och förmåga att se skönhet i det mystiska.',
    backstory: 'Violet was born under a purple twilight sky when the stars first began to appear. They have always been drawn to the mysteries of creativity and the magic of storytelling.',
    backstorySv: 'Lila föddes under en lila skymningshimmel när stjärnorna först började synas. De har alltid dragits till kreativitetens mysterier och berättandets magi.',
    likes: ['Stargazing', 'Storytelling', 'Magic', 'Creative arts', 'Helping others dream'],
    likesSv: ['Stjärnskådning', 'Berättande', 'Magi', 'Kreativa konstformer', 'Hjälpa andra drömma'],
    stats: {
      adventures: 25,
      friends: 167,
      favoriteQuote: '"Every story has magic, and every dream has power."'
    },
    icon: Sparkles,
    featured: true
  }
]

export default function CharactersPage() {
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null)
  const [showBackstory, setShowBackstory] = useState<string | null>(null)
  const t = useTranslations('characters')
  const locale = useTranslations('locale')

  const featuredCharacters = characters.filter(char => char.featured)
  const otherCharacters = characters.filter(char => !char.featured)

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

          {/* Featured Characters */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-surface-900 dark:text-surface-100 mb-2">
                {t('featuredCharacters')}
              </h2>
              <p className="text-surface-600 dark:text-surface-300">
                {t('featuredSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCharacters.map((character) => (
                <div
                  key={character.id}
                  className={`group bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700 ${
                    selectedCharacter === character.id ? 'ring-2 ring-purple-500' : ''
                  }`}
                >
                  {/* Character Avatar */}
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 mx-auto rounded-3xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4">
                      <Image
                        src={character.image}
                        alt={character.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-2">
                      {character.name}
                    </h3>
                    
                    <div className="flex items-center justify-center space-x-1 mb-3">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-surface-600 dark:text-surface-400">
                        {t('featuredCharacter')}
                      </span>
                    </div>
                  </div>

                  {/* Personality */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                      {t('personality')}
                    </h4>
                    <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                      {character.personality}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                    {character.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-surface-50 dark:bg-surface-700 rounded-2xl">
                      <div className="text-lg font-bold text-surface-900 dark:text-surface-100">
                        {character.stats.adventures}
                      </div>
                      <div className="text-xs text-surface-500 dark:text-surface-400">
                        {t('adventures')}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-surface-50 dark:bg-surface-700 rounded-2xl">
                      <div className="text-lg font-bold text-surface-900 dark:text-surface-100">
                        {character.stats.friends}
                      </div>
                      <div className="text-xs text-surface-500 dark:text-surface-400">
                        {t('friends')}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <button
                      onClick={() => setShowBackstory(showBackstory === character.id ? null : character.id)}
                      className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-primary-500 text-white font-medium rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 text-sm"
                    >
                      {showBackstory === character.id ? t('hideBackstory') : t('readBackstory')}
                    </button>
                    
                    <button
                      onClick={() => setSelectedCharacter(selectedCharacter === character.id ? null : character.id)}
                      className="w-full py-2 px-4 bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 font-medium rounded-2xl hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors duration-200 text-sm"
                    >
                      {selectedCharacter === character.id ? 'Hide' : 'Show'} Details
                    </button>
                  </div>

                  {/* Expanded Details */}
                  {selectedCharacter === character.id && (
                    <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700 space-y-4">
                      {/* Likes */}
                      <div>
                        <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                          {t('likes')}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {character.likes.map((like, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded-full"
                            >
                              {like}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Favorite Quote */}
                      <div>
                        <h4 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                          Favorite Quote
                        </h4>
                        <p className="text-sm text-surface-600 dark:text-surface-400 italic">
                          "{character.stats.favoriteQuote}"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Backstory Modal */}
                  {showBackstory === character.id && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                      <div className="bg-white dark:bg-surface-800 rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100">
                            {character.name}'s Story
                          </h3>
                          <button
                            onClick={() => setShowBackstory(null)}
                            className="text-surface-400 hover:text-surface-600 dark:hover:text-surface-200"
                          >
                            ✕
                          </button>
                        </div>
                        <p className="text-surface-600 dark:text-surface-400 leading-relaxed">
                          {character.backstory}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Other Characters */}
          {otherCharacters.length > 0 && (
            <section>
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-surface-900 dark:text-surface-100 mb-2">
                  Supporting Characters
                </h2>
                <p className="text-surface-600 dark:text-surface-300">
                  Meet the other wonderful characters in the Luggisar world
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherCharacters.map((character) => (
                  <div
                    key={character.id}
                    className="group bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
                  >
                    {/* Character Avatar */}
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300 mb-3">
                        <Image
                          src={character.avatar}
                          alt={character.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-1">
                        {character.name}
                      </h3>
                      
                      <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                        {character.personality}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                      {character.description}
                    </p>

                    {/* Stats */}
                    <div className="flex justify-between text-center">
                      <div>
                        <div className="text-sm font-bold text-surface-900 dark:text-surface-100">
                          {character.stats.adventures}
                        </div>
                        <div className="text-xs text-surface-500 dark:text-surface-400">
                          {t('adventures')}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-surface-900 dark:text-surface-100">
                          {character.stats.friends}
                        </div>
                        <div className="text-xs text-surface-500 dark:text-surface-400">
                          {t('friends')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Character Quiz CTA */}
          <section className="text-center py-12 bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl">
            <div className="space-y-6">
              <div className="text-6xl mb-4">🎭</div>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">
                Which Luggisar Character Are You?
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
                Take our fun personality quiz to discover which Luggisar character matches your personality!
              </p>
              <button className="inline-flex items-center px-8 py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300">
                <Sparkles className="mr-2 h-5 w-5" />
                Take the Quiz
              </button>
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
