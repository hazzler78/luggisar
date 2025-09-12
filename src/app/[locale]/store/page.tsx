"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ShoppingBag, Heart, Star, ExternalLink, Truck, Shield, RotateCcw } from 'lucide-react'
import { Container } from '@/components/container'

const products = [
  {
    id: '1',
    name: 'Luna Plushie',
    description: 'Soft and cuddly Luna plushie - perfect for bedtime stories and adventures!',
    price: 29.99,
    originalPrice: 39.99,
    image: '/api/placeholder/300/300',
    rating: 4.9,
    reviews: 156,
    badge: 'Bestseller',
    badgeColor: 'bg-red-500',
    inStock: true,
    category: 'Plushies'
  },
  {
    id: '2',
    name: 'Sunny T-Shirt',
    description: 'Comfortable cotton t-shirt featuring Sunny\'s cheerful design.',
    price: 24.99,
    originalPrice: null,
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 89,
    badge: 'New',
    badgeColor: 'bg-green-500',
    inStock: true,
    category: 'Clothing'
  },
  {
    id: '3',
    name: 'Storm Hoodie',
    description: 'Cozy hoodie with Storm\'s adventurous spirit - perfect for outdoor adventures!',
    price: 49.99,
    originalPrice: 59.99,
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 67,
    badge: 'Sale',
    badgeColor: 'bg-purple-500',
    inStock: true,
    category: 'Clothing'
  },
  {
    id: '4',
    name: 'Misty Mug',
    description: 'Beautiful ceramic mug featuring Misty\'s peaceful design - perfect for morning coffee.',
    price: 19.99,
    originalPrice: null,
    image: '/api/placeholder/300/300',
    rating: 4.9,
    reviews: 123,
    badge: null,
    badgeColor: '',
    inStock: false,
    category: 'Accessories'
  },
  {
    id: '5',
    name: 'Character Sticker Pack',
    description: 'Set of 24 waterproof stickers featuring all Luggisar characters.',
    price: 12.99,
    originalPrice: 15.99,
    image: '/api/placeholder/300/300',
    rating: 4.6,
    reviews: 234,
    badge: 'Popular',
    badgeColor: 'bg-blue-500',
    inStock: true,
    category: 'Accessories'
  },
  {
    id: '6',
    name: 'Adventure Backpack',
    description: 'Durable backpack perfect for adventures - fits laptop and all your essentials!',
    price: 79.99,
    originalPrice: 99.99,
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 45,
    badge: 'Limited',
    badgeColor: 'bg-orange-500',
    inStock: true,
    category: 'Bags'
  }
]

const categories = ['All', 'Plushies', 'Clothing', 'Accessories', 'Bags']

export default function StorePage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const t = useTranslations('store')

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'newest':
        return b.reviews - a.reviews
      default:
        return b.reviews - a.reviews
    }
  })

  return (
    <div className="min-h-screen py-8">
      <Container>
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t('title')}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </div>

          {/* Store Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center space-x-4 p-4 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-400 rounded-2xl flex items-center justify-center">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-surface-900 dark:text-surface-100">{t('freeShipping')}</h3>
                <p className="text-sm text-surface-600 dark:text-surface-400">On orders over $50</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-surface-900 dark:text-surface-100">{t('securePayment')}</h3>
                <p className="text-sm text-surface-600 dark:text-surface-400">100% safe checkout</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center">
                <RotateCcw className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-surface-900 dark:text-surface-100">Easy Returns</h3>
                <p className="text-sm text-surface-600 dark:text-surface-400">30-day return policy</p>
              </div>
            </div>
          </div>

          {/* Filters and Sorting */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-2xl font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort and View Options */}
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="popular">{t('mostPopular')}</option>
                <option value="price-low">{t('priceLowToHigh')}</option>
                <option value="price-high">{t('priceHighToLow')}</option>
                <option value="rating">{t('highestRated')}</option>
                <option value="newest">{t('newest')}</option>
              </select>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-2xl transition-colors duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                  }`}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM16 13h2v2h-2zM16 17h2v2h-2zM20 13h2v2h-2zM20 17h2v2h-2z"/>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-2xl transition-colors duration-200 ${
                    viewMode === 'list'
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                  }`}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
              : 'space-y-6'
          }>
            {sortedProducts.map((product) => (
              <div
                key={product.id}
                className={`group bg-white dark:bg-surface-800 rounded-3xl overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-2 transition-all duration-300 border border-surface-200 dark:border-surface-700 ${
                  viewMode === 'list' ? 'flex' : ''
                } ${!product.inStock ? 'opacity-75' : ''}`}
              >
                {/* Product Image */}
                <div className={`relative ${viewMode === 'list' ? 'w-64 flex-shrink-0' : ''}`}>
                  <div className="aspect-square bg-gradient-to-br from-purple-400 to-primary-400 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🛍️</div>
                      <div className="text-sm opacity-90">Product</div>
                    </div>
                  </div>

                  {/* Badge */}
                  {product.badge && (
                    <div className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs px-2 py-1 rounded-full font-medium`}>
                      {product.badge}
                    </div>
                  )}

                  {/* Out of Stock Overlay */}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {t('outOfStock')}
                      </span>
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-surface-800/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-surface-800 transition-colors duration-200">
                    <Heart className="h-4 w-4 text-surface-600 dark:text-surface-400" />
                  </button>
                </div>

                {/* Product Info */}
                <div className={`p-6 space-y-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div>
                    <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                      {product.name}
                    </h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400 mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-surface-300 dark:text-surface-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-surface-500 dark:text-surface-400">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-surface-900 dark:text-surface-100">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-surface-500 dark:text-surface-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    disabled={!product.inStock}
                    className={`w-full py-3 px-4 font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 ${
                      product.inStock
                        ? 'bg-gradient-to-r from-purple-500 to-primary-500 text-white hover:shadow-glow hover:scale-105'
                        : 'bg-surface-200 dark:bg-surface-700 text-surface-500 dark:text-surface-400 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{product.inStock ? t('addToCart') : t('outOfStock')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <section className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8 text-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">
                Stay Updated on New Products
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
                Be the first to know about new Luggisar merchandise, exclusive releases, and special offers!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                />
                <button className="px-6 py-3 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </section>

          {/* Shipping Info */}
          <section className="bg-surface-50 dark:bg-surface-900/50 rounded-3xl p-8">
            <div className="text-center space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-surface-900 dark:text-surface-100">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Truck className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">Free Shipping</h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400">Free worldwide shipping on orders over $50</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">Secure Payment</h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400">Your payment information is always secure</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <RotateCcw className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">Easy Returns</h3>
                  <p className="text-sm text-surface-600 dark:text-surface-400">30-day hassle-free return policy</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
