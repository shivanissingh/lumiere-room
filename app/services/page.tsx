import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Check } from 'lucide-react'

const serviceCategories = [
  {
    name: 'Hair Services',
    description: 'Professional styling and treatments for all hair types',
    services: [
      { name: 'Premium Haircut', price: '₹2,500 - ₹4,500' },
      { name: 'Hair Coloring', price: '₹5,000 - ₹12,000' },
      { name: 'Hair Treatment', price: '₹3,500 - ₹8,000' },
      { name: 'Blow Dry Styling', price: '₹1,500 - ₹2,500' },
      { name: 'Hair Extensions', price: '₹8,000 - ₹20,000' },
      { name: 'Keratin Treatment', price: '₹6,000 - ₹10,000' },
    ],
  },
  {
    name: 'Skin Treatments',
    description: 'Rejuvenating facials and skincare services',
    services: [
      { name: 'Facial Treatment', price: '₹3,500 - ₹7,000' },
      { name: 'Chemical Peel', price: '₹4,000 - ₹8,000' },
      { name: 'Microdermabrasion', price: '₹5,000 - ₹9,000' },
      { name: 'Hydrating Facial', price: '₹3,500 - ₹6,000' },
      { name: 'Anti-Aging Treatment', price: '₹6,000 - ₹10,000' },
      { name: 'Gold Facial', price: '₹7,000 - ₹12,000' },
    ],
  },
  {
    name: 'Specialized Services',
    description: 'Premium and specialized beauty services',
    services: [
      { name: 'Threading & Shaping', price: '₹300 - ₹800' },
      { name: 'Eyebrow Design', price: '₹500 - ₹1,500' },
      { name: 'Makeup Application', price: '₹2,500 - ₹5,000' },
      { name: 'Lash Extension', price: '₹2,000 - ₹4,500' },
      { name: 'Body Spa', price: '₹4,500 - ₹8,000' },
      { name: 'Consultation', price: 'Free' },
    ],
  },
]

export default function Services() {
  return (
    <>
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Our Services
            </p>
            <h1 className="text-foreground mb-6">
              Services & Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive range of premium hair, skin, and beauty services tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {serviceCategories.map((category, idx) => (
              <div key={idx}>
                <div className="mb-12">
                  <h2 className="text-foreground mb-3">{category.name}</h2>
                  <p className="text-muted-foreground text-lg">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.services.map((service, serviceIdx) => (
                    <div
                      key={serviceIdx}
                      className="flex items-center justify-between p-6 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
                    >
                      <div className="flex items-start gap-4">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-foreground">{service.name}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-accent">{service.price}</p>
                    </div>
                  ))}
                </div>

                {idx < serviceCategories.length - 1 && (
                  <div className="mt-12 pt-12 border-t border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-6">Why Choose Lumière Room?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Expert Stylists', desc: '10+ years experience' },
              { title: 'Premium Products', desc: 'International quality' },
              { title: 'Luxury Experience', desc: 'Comfort & elegance' },
              { title: 'Custom Services', desc: 'Personalized approach' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-foreground mb-6">Book Your Service Today</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Ready for your next transformation? Schedule an appointment with our expert team.
          </p>
          <Link
            href="/book"
            className="inline-block px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors rounded-sm"
          >
            Reserve Your Slot
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
