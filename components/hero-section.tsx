import Image from 'next/image'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="pt-20 min-h-screen flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
                Welcome to
              </p>
              <h1 className="text-foreground">
                The Lumière<br />
                <span className="text-accent">Room</span>
              </h1>
              <p className="text-xl text-muted-foreground mt-6 leading-relaxed max-w-md">
                Premium hair, skin, and bridal services in Bandra. Experience luxury styling with our expert team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book"
                className="px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors text-center rounded-sm"
              >
                Book Appointment
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-accent text-accent font-medium hover:bg-accent/5 transition-colors text-center rounded-sm"
              >
                View Portfolio
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-playfair font-semibold text-accent">10+</p>
                <p className="text-muted-foreground text-sm mt-2">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-playfair font-semibold text-accent">500+</p>
                <p className="text-muted-foreground text-sm mt-2">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-playfair font-semibold text-accent">5★</p>
                <p className="text-muted-foreground text-sm mt-2">Rating</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 md:h-[500px] lg:h-full min-h-96">
            <Image
              src="/hero-salon.png"
              alt="Lumière Room salon interior"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
