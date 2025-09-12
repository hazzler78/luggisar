"use client"

import { useTranslations } from 'next-intl'
import { Heart, Users, Target, Award, Star, Globe } from 'lucide-react'
import { Container } from '@/components/container'

const teamMembers = [
  {
    name: 'Sarah Chen',
    role: 'Creative Director',
    image: '/api/placeholder/200/200',
    bio: 'Sarah brings over 10 years of experience in character design and animation. She\'s passionate about creating characters that inspire and bring joy to people of all ages.',
    expertise: ['Character Design', 'Animation', 'Storytelling']
  },
  {
    name: 'Marcus Johnson',
    role: 'Technical Lead',
    image: '/api/placeholder/200/200',
    bio: 'Marcus is our technical wizard, ensuring that every animation runs smoothly and our digital experiences are seamless across all platforms.',
    expertise: ['3D Animation', 'Technical Direction', 'Platform Development']
  },
  {
    name: 'Elena Rodriguez',
    role: 'Community Manager',
    image: '/api/placeholder/200/200',
    bio: 'Elena is the heart of our community, connecting with fans worldwide and creating meaningful experiences that bring our characters to life.',
    expertise: ['Community Building', 'Social Media', 'Fan Engagement']
  }
]

const milestones = [
  {
    year: '2020',
    title: 'Luggisar Born',
    description: 'The first Luggisar character, Luna, was created during a creative brainstorming session.'
  },
  {
    year: '2021',
    title: 'First Video Release',
    description: 'Our debut YouTube video featuring Luna\'s magical adventure reached 100K views in the first week.'
  },
  {
    year: '2022',
    title: 'Character Expansion',
    description: 'Sunny, Storm, and Misty joined the Luggisar family, creating a complete ensemble of characters.'
  },
  {
    year: '2023',
    title: 'Community Growth',
    description: 'Reached 1 million subscribers across all platforms and launched our merchandise line.'
  },
  {
    year: '2024',
    title: 'Global Recognition',
    description: 'Luggisar characters featured in international animation festivals and won multiple awards.'
  }
]

const values = [
  {
    icon: Heart,
    title: 'Creativity',
    description: 'We believe in the power of imagination and creativity to inspire and bring joy to people of all ages.'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Our community is at the heart of everything we do. We value every fan and their unique contribution.'
  },
  {
    icon: Target,
    title: 'Quality',
    description: 'We are committed to creating high-quality content that meets the highest standards of animation and storytelling.'
  },
  {
    icon: Globe,
    title: 'Inclusivity',
    description: 'Luggisar is for everyone. We create content that celebrates diversity and brings people together.'
  }
]

export default function AboutPage() {
  const t = useTranslations('about')
  
  return (
    <div className="min-h-screen py-8">
      <Container>
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t('title')}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl mx-auto leading-relaxed">
              {t('subtitle')}
            </p>
          </div>

          {/* Mission Section */}
          <section className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8">
            <div className="text-center space-y-6">
              <div className="text-6xl mb-4">🌟</div>
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100">
                {t('ourMission')}
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300 max-w-4xl mx-auto leading-relaxed">
                To create beloved characters and stories that inspire creativity, foster connection, 
                and spread joy across the globe. We believe that every person has a story worth telling, 
                and through our characters, we help bring those stories to life.
              </p>
            </div>
          </section>

          {/* Values */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Our Values
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-primary-400 rounded-3xl flex items-center justify-center mx-auto">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100">
                    {value.title}
                  </h3>
                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Our Story */}
          <section className="bg-surface-50 dark:bg-surface-900/50 rounded-3xl p-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                  {t('ourStory')}
                </h2>
                <p className="text-lg text-surface-600 dark:text-surface-300">
                  How Luggisar came to be
                </p>
              </div>

              <div className="prose prose-lg max-w-none dark:prose-invert">
                <p className="text-surface-700 dark:text-surface-300 leading-relaxed">
                  Luggisar began as a simple idea: what if we could create characters that truly connect 
                  with people on a deep, emotional level? Our founder, Sarah Chen, was inspired by her 
                  own childhood love of animated characters and wanted to create something that would 
                  inspire the next generation.
                </p>
                
                <p className="text-surface-700 dark:text-surface-300 leading-relaxed">
                  Starting with Luna, the dreamy night owl, we carefully crafted each character to 
                  represent different aspects of the human experience. Sunny brings joy and optimism, 
                  Storm teaches us about courage and adventure, and Misty reminds us of the importance 
                  of peace and reflection.
                </p>

                <p className="text-surface-700 dark:text-surface-300 leading-relaxed">
                  Today, Luggisar has grown into a global phenomenon, touching the lives of millions 
                  of people worldwide. But our mission remains the same: to create content that inspires, 
                  entertains, and brings people together through the universal language of storytelling.
                </p>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                Key milestones in the Luggisar story
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-400 to-primary-400 rounded-full"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 shadow-soft border border-surface-200 dark:border-surface-700">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-surface-600 dark:text-surface-400">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="w-4 h-4 bg-gradient-to-br from-purple-400 to-primary-400 rounded-full border-4 border-white dark:border-surface-900 z-10"></div>

                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Team */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Meet Our Team
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                The creative minds behind Luggisar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="text-center space-y-6"
                >
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-primary-400 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-4xl text-white font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-secondary-400 rounded-full flex items-center justify-center">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-surface-600 dark:text-surface-400 leading-relaxed mb-4">
                      {member.bio}
                    </p>

                    <div className="flex flex-wrap justify-center gap-2">
                      {member.expertise.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stats */}
          <section className="bg-gradient-to-br from-purple-500/10 via-primary-500/10 to-secondary-500/10 rounded-3xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
                Our Impact
              </h2>
              <p className="text-lg text-surface-600 dark:text-surface-300">
                Numbers that tell our story
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">2.5M+</div>
                <div className="text-surface-600 dark:text-surface-400">Total Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">150+</div>
                <div className="text-surface-600 dark:text-surface-400">Videos Created</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">50+</div>
                <div className="text-surface-600 dark:text-surface-400">Countries Reached</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">25K+</div>
                <div className="text-surface-600 dark:text-surface-400">Community Members</div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">
              Join Our Journey
            </h2>
            <p className="text-lg text-surface-600 dark:text-surface-300 max-w-2xl mx-auto">
              Be part of the Luggisar family and help us create more magical stories that inspire the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/community"
                className="inline-flex items-center px-8 py-4 bg-gradient-primary text-white font-semibold rounded-2xl hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                <Users className="mr-2 h-5 w-5" />
                Join Our Community
              </a>
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-surface-100 dark:bg-surface-800 text-surface-900 dark:text-surface-100 font-semibold rounded-2xl hover:shadow-soft hover:scale-105 transition-all duration-300 border border-surface-200 dark:border-surface-700"
              >
                Get In Touch
              </a>
            </div>
          </section>
        </div>
      </Container>
    </div>
  )
}
