"use client"

import { useTranslations } from 'next-intl'
import { Container } from './container'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'New York, USA',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    text: 'My kids absolutely love the Luggisar characters! Luna is their favorite and they watch her adventures every day. The content is wholesome and educational.',
    platform: 'YouTube'
  },
  {
    name: 'Erik Andersson',
    location: 'Stockholm, Sweden',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    text: 'Fantastiska karaktärer! Mina barn älskar att följa äventyren och de har lärt sig så mycket från Luggisar-världen. Rekommenderar starkt!',
    platform: 'TikTok'
  },
  {
    name: 'Maria Garcia',
    location: 'Barcelona, Spain',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    text: 'The Luggisar characters are so adorable! Sunny brings so much joy to our family. The animations are beautiful and the stories are engaging.',
    platform: 'Instagram'
  },
  {
    name: 'David Chen',
    location: 'Tokyo, Japan',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    text: 'Storm is my son\'s hero! The adventures are exciting and the characters teach valuable life lessons. Great content for children.',
    platform: 'YouTube'
  }
]

export function Testimonials() {
  const t = useTranslations('common')

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">
          What Our Fans Say
        </h2>
        <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
          Join thousands of families who love the Luggisar characters and their magical adventures!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="relative bg-white dark:bg-surface-800 rounded-3xl p-6 shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-surface-200 dark:border-surface-700"
          >
            {/* Quote Icon */}
            <div className="absolute top-4 right-4 text-purple-200 dark:text-purple-800">
              <Quote className="h-8 w-8" />
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-surface-700 dark:text-surface-300 leading-relaxed mb-6">
              "{testimonial.text}"
            </p>

            {/* Author Info */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-primary-400 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <div className="font-semibold text-surface-900 dark:text-surface-100">
                  {testimonial.name}
                </div>
                <div className="text-sm text-surface-500 dark:text-surface-400">
                  {testimonial.location}
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                  {testimonial.platform} Fan
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center space-x-2 px-6 py-3 bg-surface-100 dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
            ))}
          </div>
          <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
            <span className="font-bold text-purple-600 dark:text-purple-400">4.9/5</span> average rating from <span className="font-bold text-purple-600 dark:text-purple-400">10,000+</span> reviews
          </span>
        </div>
      </div>
    </div>
  )
}
