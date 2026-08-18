import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'

const portfolioItems = [
  {
    title: 'Modern Bob Transformation',
    category: 'Hair Styling',
  },
  {
    title: 'Balayage Color Treatment',
    category: 'Hair Color',
  },
  {
    title: 'Bridal Hair & Makeup',
    category: 'Bridal',
  },
  {
    title: 'Long Hair Extensions',
    category: 'Hair Extensions',
  },
  {
    title: 'Luxury Facial Treatment',
    category: 'Skincare',
  },
  {
    title: 'Wedding Day Look',
    category: 'Bridal',
  },
]

export default function Portfolio() {
  return (
    <>
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Gallery
            </p>
            <h1 className="text-foreground mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Browse our collection of stunning transformations and styling work
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div key={index} className="group overflow-hidden rounded-lg">
                <div className="relative h-80 bg-muted overflow-hidden">
                  <Image
                    src="/styling-1.png"
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                    <div className="p-6 w-full bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-accent text-sm font-semibold uppercase tracking-widest">
                        {item.category}
                      </p>
                      <h3 className="text-white font-playfair text-lg mt-2">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-6">Follow Our Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with our latest work and styling tips on Instagram
            </p>
          </div>

          {/* Placeholder for Instagram embed */}
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-muted-foreground mb-4">
              Follow @lumiere.room on Instagram for daily styling inspiration
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 border-2 border-accent text-accent font-medium hover:bg-accent/5 transition-colors rounded-sm"
            >
              Follow Us
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-foreground mb-6">Get Your Transformation</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Inspired by our portfolio? Let our expert team create your perfect look.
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
