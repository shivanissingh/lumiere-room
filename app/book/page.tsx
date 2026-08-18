'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'

export default function Book() {
  useEffect(() => {
    // Load Calendly widget
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <>
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Book Now
            </p>
            <h1 className="text-foreground mb-6">
              Schedule Your Appointment
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Choose a time that works for you. We offer flexible scheduling for all services.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Calendly Widget */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-border overflow-hidden h-[800px]">
                <div
                  className="calendly-inline-widget h-full"
                  data-url="https://calendly.com/example"
                />
              </div>
            </div>

            {/* Contact & Info */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <div className="bg-secondary/30 p-8 rounded-lg">
                <h3 className="font-semibold text-foreground mb-6">Get In Touch</h3>

                <div className="space-y-6">
                  <a
                    href="tel:+919876543210"
                    className="flex items-start gap-4 p-4 hover:bg-secondary/50 rounded-lg transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Call Us</p>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        +91 98765 43210
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:hello@lumiere.com"
                    className="flex items-start gap-4 p-4 hover:bg-secondary/50 rounded-lg transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email Us</p>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        hello@lumiere.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 hover:bg-secondary/50 rounded-lg transition-colors group"
                  >
                    <MessageCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        Quick Inquiry
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Location & Hours */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-border">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="font-semibold text-foreground">
                        Bandra, Mumbai 400050
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        In the heart of Bandra
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent text-sm font-medium hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>

                <div className="bg-white p-6 rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-3">Hours</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="font-medium text-foreground">Mon - Sat</span>
                          <span className="text-muted-foreground">10 AM - 8 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-foreground">Sun</span>
                          <span className="text-muted-foreground">12 PM - 6 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-foreground">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'How do I book an appointment?',
                a: 'You can book directly through our Calendly widget on this page, call us, or WhatsApp us. We typically confirm within a few hours.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'Free cancellation up to 24 hours before your appointment. Cancellations within 24 hours may incur a 50% charge.',
              },
              {
                q: 'Do you offer bridal consultations?',
                a: 'Yes! We offer free bridal consultations. Book a consultation slot to discuss your wedding day requirements.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept cash, card, and digital payments (UPI, Google Pay, Razorpay). Payments are due at the time of service.',
              },
              {
                q: 'How long do services typically take?',
                a: 'Service times vary: haircuts 45-60 min, facials 60-90 min, bridal packages 3-4 hours. We&apos;ll confirm timing when booking.',
              },
              {
                q: 'Do you have parking available?',
                a: 'Yes, we have convenient parking nearby. Please mention if you need parking assistance when booking.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="bg-white border border-border rounded-lg p-6 group"
              >
                <summary className="font-semibold text-foreground cursor-pointer flex items-center justify-between">
                  {faq.q}
                  <span className="text-accent group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Razorpay for Advance Payment */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/10 border-2 border-accent rounded-lg p-8 text-center">
            <h3 className="font-semibold text-foreground mb-3">
              Need to Pay in Advance?
            </h3>
            <p className="text-muted-foreground mb-6">
              For bridal packages and special services, you can make advance payments through Razorpay.
            </p>
            <button className="px-8 py-3 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors rounded-sm cursor-pointer">
              Pay Now
            </button>
            <p className="text-xs text-muted-foreground mt-4">
              This will redirect to secure payment gateway
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
