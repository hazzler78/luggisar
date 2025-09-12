import { useTranslations } from 'next-intl'
import { Hero } from '@/components/hero'
import { Newsletter } from '@/components/newsletter'
import { Container } from '@/components/container'
import { FeaturedVideos } from '@/components/featured-videos'
import { SocialHighlights } from '@/components/social-highlights'
import { CharacterShowcase } from '@/components/character-showcase'
import { Testimonials } from '@/components/testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      
      <section className="py-16">
        <Container>
          <CharacterShowcase />
        </Container>
      </section>

      <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
        <Container>
          <FeaturedVideos />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SocialHighlights />
        </Container>
      </section>

      <section className="py-16 bg-surface-50 dark:bg-surface-900/50">
        <Container>
          <Testimonials />
        </Container>
      </section>

      <Newsletter />
    </>
  )
}
