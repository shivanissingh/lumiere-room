import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <HeroSection />

      {/* Services */}
      <ServicesSection />

      {/* Portfolio Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Our Work
            </p>
            <h2 className="text-foreground">
              Portfolio Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group overflow-hidden rounded-lg">
                <div className="relative h-80 bg-muted">
                  <Image
                    src="/styling-1.png"
                    alt={`Portfolio item ${item}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3 border-2 border-accent text-accent font-medium hover:bg-accent/5 transition-colors rounded-sm"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Testimonials
            </p>
            <h2 className="text-foreground">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Bride',
                text: 'The bridal package was absolutely perfect. I felt like a princess on my wedding day!',
              },
              {
                name: 'Anjali Verma',
                role: 'Regular Client',
                text: 'Best salon experience in Mumbai. The team is so professional and caring.',
              },
              {
                name: 'Neha Chopra',
                role: 'Style Enthusiast',
                text: 'Finally found a salon that understands high-end quality. Highly recommend!',
              },
            ].map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  &quot;{review.text}&quot;
                </p>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-primary-foreground mb-6">Ready to Transform?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
            Book your appointment at The Lumière Room and experience premium salon services in the heart of Bandra.
          </p>
          <Link
            href="/book"
            className="inline-block px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors rounded-sm"
          >
            Book Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
