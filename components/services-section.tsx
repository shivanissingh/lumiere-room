import Link from 'next/link'
import { Scissors, Sparkles, Heart } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Hair Services',
    description: 'Professional cuts, color, styling, and treatments for all hair types',
    price: 'Starting from ₹2,500',
  },
  {
    icon: Sparkles,
    title: 'Skin Treatments',
    description: 'Facials, peels, and rejuvenation treatments for radiant skin',
    price: 'Starting from ₹3,500',
  },
  {
    icon: Heart,
    title: 'Bridal Packages',
    description: 'Complete bridal transformation with hair, makeup, and skincare',
    price: 'From ₹35,000',
  },
]

export function ServicesSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
            Our Expertise
          </p>
          <h2 className="text-foreground">
            Signature Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-accent font-semibold">{service.price}</p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block px-8 py-3 border-2 border-accent text-accent font-medium hover:bg-accent/5 transition-colors rounded-sm"
          >
            View All Services & Pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
