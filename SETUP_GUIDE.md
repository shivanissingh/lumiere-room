# The Lumière Room - Website Setup Guide

## Overview
This is a fully functional Next.js website for The Lumière Room, a premium hair and beauty salon in Bandra, Mumbai. The site is a static website with no backend database, perfect for a salon business.

## Features Implemented

### Pages
1. **Home** (`/`) - Hero section, signature services, portfolio preview, testimonials, CTA
2. **Services & Pricing** (`/services`) - Comprehensive service catalog with pricing
3. **Portfolio** (`/portfolio`) - Gallery of styling work
4. **Bridal** (`/bridal`) - Dedicated bridal packages page with process and testimonials
5. **Book Appointment** (`/book`) - Calendly embed, contact info, WhatsApp link, FAQ
6. **Contact** (`/contact`) - Contact form, location, hours, Google Maps embed

### Design
- **Color Palette**: Premium salon aesthetic with charcoal (#2c2c2c), cream/beige (#f5f0ed), blush (#e8ddd6), and gold accent (#d4a574)
- **Typography**: Playfair Display (serif headlines), Lora (body text) for an editorial, magazine-like feel
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Semantic HTML, ARIA labels, proper color contrast

## Integration Setup Required

### 1. Calendly Integration
Currently, the book page has a placeholder Calendly widget. To activate:

1. Go to your Calendly account and create event types for:
   - Haircut Consultation
   - Hair Color Consultation
   - Bridal Consultation
   - Facial/Skin Treatment
   - General Consultation

2. Get your Calendly embed URL (format: `https://calendly.com/your-username`)

3. Update `/app/book/page.tsx` line 33:
   ```jsx
   data-url="https://calendly.com/your-actual-calendly-url"
   ```

### 2. Contact Form Integration
The contact form on `/contact/page.tsx` uses Formspree. To activate:

1. Go to [Formspree.io](https://formspree.io) and sign up
2. Create a new form and get your form ID
3. Update `/app/contact/page.tsx` line 55:
   ```jsx
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

### 3. WhatsApp Business Integration
WhatsApp links are already functional. They redirect to:
- +91 98765 43210 (Update this number with actual salon number)

Update all occurrences of the phone number in:
- `/components/navigation.tsx`
- `/components/footer.tsx`
- `/app/book/page.tsx`
- `/app/contact/page.tsx`

### 4. Google Maps Embed
The contact page includes an embedded Google Maps. To customize:

1. Go to [Google Maps](https://maps.google.com)
2. Find your salon location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Update `/app/contact/page.tsx` line 242 with your map iframe

### 5. Social Media Integrations
Several sections have placeholders for social media:

**Instagram Feed** (`/portfolio/page.tsx` around line 92):
- Replace with SnapWidget or Elfsight embed code for Instagram feed
- Instructions: Sign up at SnapWidget.com or Elfsight.com, connect your Instagram, get embed code

**Google Reviews** (can be added to homepage):
- Use Elfsight or EmbedSocial for Google Reviews widget
- Get embed code from their platforms

### 6. Razorpay Payment Integration
The book page has a placeholder for Razorpay payments. To activate:

1. Sign up at [Razorpay.com](https://razorpay.com)
2. Create a payment link for advance bridal package payments
3. Update `/app/book/page.tsx` line 197 button to redirect to your payment link:
   ```jsx
   onClick={() => window.location.href = 'your-razorpay-link'}
   ```

## Email Configuration
Update contact information throughout the site:
- Email: `hello@lumiere.com` → Your salon email
- Phone: `+91 98765 43210` → Your salon phone
- Location: `Bandra, Mumbai 400050` → Your actual address
- Hours: Update salon hours in Footer and Contact pages

## Images
Generated placeholder images are located in `/public/`:
- `/public/hero-salon.png` - Hero section background
- `/public/styling-1.png` - Portfolio images
- `/public/bridal-package.png` - Bridal page image

**Replace these with actual salon photos** for a professional look.

## Deployment

### Deploy to Vercel (Recommended)
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial salon website"
git branch -M main
git remote add origin https://github.com/yourusername/lumiere-room.git
git push -u origin main

# Connect to Vercel from dashboard
# Select the repository and deploy
```

### Environment Variables
No environment variables required for this static site.

### Custom Domain
After deploying to Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., lumiere-room.com)
3. Update DNS records as instructed by Vercel

## SEO Optimization
- Metadata is already configured in `/app/layout.tsx`
- Update title, description, and OG tags with your actual information
- Consider adding structured data for local business

## Security Headers
No additional configuration needed - Vercel handles security by default.

## Analytics
Add your preferred analytics:
- Google Analytics (recommended)
- Vercel Analytics (already partially set up)

## Mobile App
This is a web-only solution. To add a mobile app:
- Use the web URL as a PWA
- Or build native iOS/Android apps pointing to this site

## Maintenance
- Update portfolio images regularly
- Update pricing when services change
- Keep testimonials fresh
- Update hours if they change seasonally

## Support & Customization
Current tech stack:
- **Framework**: Next.js 16 (latest)
- **Styling**: Tailwind CSS v4
- **Fonts**: Google Fonts (Playfair Display, Lora)
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel

For additional customization (e.g., staff profiles, online payments, booking system), consider upgrading to a full-stack solution with a database.

## Quick Checklist
- [ ] Update salon contact information
- [ ] Set up Calendly and update embed URL
- [ ] Set up Formspree and update form ID
- [ ] Configure WhatsApp Business number
- [ ] Add Google Maps for location
- [ ] Set up Instagram feed embed
- [ ] Replace placeholder images with actual photos
- [ ] Deploy to Vercel with custom domain
- [ ] Test all forms and integrations
- [ ] Set up Google Analytics
- [ ] Review on mobile devices

---

**Website built with v0** - Ready for launch!
