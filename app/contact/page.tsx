'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export default function Contact() {
  return (
    <>
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Get In Touch
            </p>
            <h1 className="text-foreground mb-6">
              Contact & Location
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Visit us in Bandra or reach out to schedule your appointment
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-foreground mb-8">Send Us a Message</h2>

              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="space-y-6"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service of Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="hair">Hair Services</option>
                    <option value="skin">Skin Treatments</option>
                    <option value="bridal">Bridal Package</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors rounded-sm"
                >
                  Send Message
                </button>

                <p className="text-xs text-muted-foreground">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-foreground font-semibold mb-6">Contact Information</h3>

                <div className="space-y-6">
                  <a
                    href="https://maps.google.com/maps?q=Bandra,+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
                  >
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        Bandra, Mumbai 400050
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Located in the heart of Bandra
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+919876543210"
                    className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        +91 98765 43210
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Call for appointments
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:hello@lumiere.com"
                    className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        hello@lumiere.com
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Email us anytime
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
                  >
                    <MessageCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        WhatsApp Us
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Quick inquiries and booking
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="text-foreground font-semibold mb-6">Hours of Operation</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Monday - Saturday</p>
                      <p className="text-muted-foreground">10:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Sunday</p>
                      <p className="text-muted-foreground">12:00 PM - 6:00 PM</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Extended hours available for bridal consultations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.8269474628684!2d72.82843892346051!3d19.060235552149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8c8c8c8c8c9%3A0x8c8c8c8c8c8c8c8c!2sBandra%2C%20Mumbai%2C%20Maharashtra%20400050!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lumière Room Location"
            />
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-foreground mb-6">Ready to Book?</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Choose your preferred way to get in touch and schedule your appointment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="px-8 py-4 bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors text-center rounded-sm"
            >
              Book Online
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-accent text-accent font-medium hover:bg-accent/5 transition-colors text-center rounded-sm"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
