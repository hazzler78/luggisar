"use client"

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Container } from './container'

const characters = [
  {
    name: 'Blå',
    image: '/characters/bla/bla-main.png',
    color: 'from-blue-400 to-blue-600',
    description: 'The calm and thoughtful blue Luggisar who loves peaceful moments and helping others.',
    personality: 'Calm, Thoughtful, Helpful'
  },
  {
    name: 'Gul',
    image: '/characters/gul/gul-main.png',
    color: 'from-yellow-400 to-yellow-600',
    description: 'The cheerful and energetic yellow Luggisar who brings sunshine and joy to everyone.',
    personality: 'Cheerful, Energetic, Optimistic'
  },
  {
    name: 'Lila',
    image: '/characters/lila/lila-main.png',
    color: 'from-purple-400 to-purple-600',
    description: 'The creative and mystical purple Luggisar who loves magic and storytelling.',
    personality: 'Creative, Mystical, Wise'
  }
]

export function CharacterShowcase() {
  const t = useTranslations('common')

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">
          Meet the Luggisar Characters
        </h2>
        <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
          Each character has their own unique personality and story. Discover their world and join their adventures!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {characters.map((character, index) => (
          <div
            key={character.name}
            className="group bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700"
          >
            <div className="space-y-4">
              {/* Character Avatar */}
              <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Image
                  src={character.image}
                  alt={character.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Character Info */}
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100">
                  {character.name}
                </h3>
                <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
                  {character.description}
                </p>
                <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                  {character.personality}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a
          href="/characters"
          className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
        >
          Meet All Characters
          <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  )
}
