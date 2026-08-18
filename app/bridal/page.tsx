import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'

const bridalPackages = [
  {
    name: 'Bride',
    price: '₹35,000',
    includes: [
      'Bridal hair styling',
      'Professional makeup',
      'Pre-bridal skincare (3 sessions)',
      'Engagement party look',
      'Day-of coordination',
      'Touch-up kit',
    ],
  },
  {
    name: 'Bride + Family',
    price: '₹65,000',
    includes: [
      'Everything in Bride package',
      'Mother of bride styling',
      'Sister/Close family styling',
      'Group makeup session',
      'Rehearsal look',
      'Reception styling',
    ],
    featured: true,
  },
  {
    name: 'Complete Bridal',
    price: '₹95,000',
    includes: [
      'Everything in Bride + Family',
      'Groom grooming',
      'Extended family styling',
      'Multi-event coordination',
      '5 pre-bridal treatments',
      'Premium product trial',
    ],
  },
]

export default function Bridal() {
  return (
    <>
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Special Occasions
            </p>
            <h1 className="text-foreground mb-6">
              Bridal Packages
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Complete bridal transformation packages designed for your special day
            </p>
          </div>
        </div>
      </section>

      {/* Bridal Image */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden">
            <Image
              src="/bridal-package.png"
              alt="Bridal styling"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-4">Choose Your Package</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Customizable packages to fit your needs. All packages include pre-bridal consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bridalPackages.map((pkg, index) => (
              <div
                key={index}
                className={`rounded-lg overflow-hidden transition-all ${
                  pkg.featured
                    ? 'ring-2 ring-accent shadow-lg scale-105'
                    : 'border border-border'
                } ${pkg.featured ? 'bg-accent/5' : 'bg-white'}`}
              >
                {pkg.featured && (
                  <div className="bg-accent text-accent-foreground py-2 text-center font-semibold text-sm">
                    MOST POPULAR
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-playfair font-semibold text-foreground mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-3xl font-playfair text-accent font-semibold mb-8">
                    {pkg.price}
                  </p>

                  <ul className="space-y-4 mb-8">
                    {pkg.includes.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/book"
                    className={`block w-full py-3 rounded-sm font-medium text-center transition-colors ${
                      pkg.featured
                        ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                        : 'border-2 border-accent text-accent hover:bg-accent/5'
                    }`}
                  >
                    Book Package
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-6">Our Bridal Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Consultation',
                desc: 'Discuss your vision and wedding plans',
              },
              {
                step: '2',
                title: 'Trial Session',
                desc: 'Complete makeup and hair trial',
              },
              {
                step: '3',
                title: 'Pre-Bridal',
                desc: 'Skincare and treatment sessions',
              },
              {
                step: '4',
                title: 'Wedding Day',
                desc: 'Perfect execution and touch-ups',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-playfair font-bold text-2xl">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-6">Happy Brides</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Priya Sharma',
                text: 'The entire team made me feel like a princess. Every detail was perfect and I felt beautiful throughout my wedding.',
              },
              {
                name: 'Anjali Desai',
                text: 'Booking with Lumière Room was the best decision. They understood exactly what I wanted and delivered beyond expectations.',
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-secondary/30 p-8 rounded-lg">
                <p className="text-muted-foreground italic mb-4 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">Happy Bride</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-primary-foreground mb-6">Ready for Your Big Day?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
            Let our expert bridal team create the perfect look for your special day. Book your consultation today.
          </p>
          <Link
            href="/book"
            className="inline-block px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors rounded-sm"
          >
            Book Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
