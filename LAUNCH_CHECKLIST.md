# The Lumière Room Website - Launch Checklist

## Website Complete! 🎉

Your premium salon website is ready for launch. This checklist guides you through final setup and deployment.

## Pre-Launch Checklist

### 1. Business Information
- [ ] Verify salon name: "The Lumière Room"
- [ ] Update phone number: +91 98765 43210
- [ ] Update email: hello@lumiere.com
- [ ] Confirm address: Bandra, Mumbai 400050
- [ ] Review business hours

### 2. Content Updates
- [ ] Replace hero image with actual salon photo
- [ ] Add 6+ real portfolio images (styling work)
- [ ] Replace bridal package image with real bridal photo
- [ ] Update all service descriptions with your actual services
- [ ] Update pricing to match your rates
- [ ] Add real client testimonials (get written permission)
- [ ] Update staff names/bios if needed
- [ ] Add Instagram handle for "Follow Us" link

### 3. Third-Party Integrations

#### Calendly Setup
- [ ] Create Calendly account (calendly.com)
- [ ] Create event types:
  - [ ] Hair Services (30 min)
  - [ ] Skin Treatments (45 min)
  - [ ] Bridal Consultation (60 min)
  - [ ] Consultation (30 min)
- [ ] Set your availability/working hours
- [ ] Get your Calendly embed URL
- [ ] Update `/app/book/page.tsx` with your URL
- [ ] Test booking flow

#### Contact Form Setup
- [ ] Create Formspree account (formspree.io)
- [ ] Create new form
- [ ] Get form ID
- [ ] Update `/app/contact/page.tsx` with form ID
- [ ] Test contact form submission
- [ ] Verify emails received

#### WhatsApp Business
- [ ] Update phone number in all pages
- [ ] Test WhatsApp links on mobile
- [ ] Create WhatsApp Business account (optional, for business stats)

#### Google Maps
- [ ] Find your salon on Google Maps
- [ ] Get embed code for location
- [ ] Update `/app/contact/page.tsx` map iframe
- [ ] Test map loads and shows correct location

#### Social Media Embeds (Optional but Recommended)
- [ ] Set up Instagram: Use SnapWidget or Elfsight
  - Sign up at snapwidget.com
  - Connect Instagram account
  - Get embed code
  - Add to portfolio page
- [ ] Set up Google Reviews: Use Elfsight
  - Sign up at elfsight.com
  - Create Google Reviews widget
  - Get embed code
  - Add to homepage

#### Razorpay Setup (For Advance Payments)
- [ ] Create Razorpay account (razorpay.com)
- [ ] Create payment link for bridal advance
- [ ] Test payment flow
- [ ] Update payment button on `/app/book/page.tsx`

### 4. Technical Setup

#### Domain & Hosting
- [ ] Purchase domain (e.g., lumiere-room.com)
- [ ] Decide on hosting: Deploy to Vercel (recommended)
- [ ] Connect GitHub repository
- [ ] Deploy to Vercel
- [ ] Point domain to Vercel
- [ ] Verify domain works

#### SSL Certificate
- [ ] Vercel provides free SSL automatically

#### SEO
- [ ] Update metadata in `/app/layout.tsx`:
  - [ ] Title: "The Lumière Room | Premium Hair & Beauty Salon Mumbai"
  - [ ] Description: Your salon's unique value proposition
- [ ] Set up Google Search Console
- [ ] Set up Google My Business
- [ ] Add schema markup for local business
- [ ] Submit sitemap to Google

#### Analytics
- [ ] Set up Google Analytics
- [ ] Add tracking code to layout.tsx
- [ ] Track key events:
  - [ ] Portfolio views
  - [ ] Booking clicks
  - [ ] Contact form submissions
  - [ ] Package inquiries

#### Email
- [ ] Set up email for hello@lumiere.com
- [ ] Configure email responses for forms
- [ ] Create welcome email template
- [ ] Set up autoresponder for Formspree

### 5. Testing

#### Functionality Testing
- [ ] Test navigation on all pages
- [ ] Test mobile menu opens/closes
- [ ] Click all links (ensure they work)
- [ ] Test Calendly booking widget
- [ ] Submit test contact form
- [ ] Verify contact form email received
- [ ] Test WhatsApp links
- [ ] Test call links
- [ ] Test email links

#### Mobile Testing
- [ ] Check on iPhone (various sizes)
- [ ] Check on Android phones
- [ ] Verify images load correctly
- [ ] Test touch interactions
- [ ] Verify text is readable
- [ ] Test forms on mobile

#### Browser Testing
- [ ] Test on Chrome
- [ ] Test on Safari
- [ ] Test on Firefox
- [ ] Test on Edge

#### Performance
- [ ] Check page load speed (Google PageSpeed Insights)
- [ ] Verify images are optimized
- [ ] Check Core Web Vitals
- [ ] Ensure no console errors

#### Accessibility
- [ ] Run accessibility audit (WAVE tool)
- [ ] Verify color contrast
- [ ] Test keyboard navigation
- [ ] Verify form labels
- [ ] Check alt text on images

### 6. Content Verification

#### Homepage
- [ ] Hero message is clear
- [ ] CTAs are prominent
- [ ] Images display correctly
- [ ] Services preview is accurate
- [ ] Testimonials are compelling

#### Services Page
- [ ] All services listed
- [ ] Pricing is accurate
- [ ] Descriptions match reality
- [ ] Formatting looks good

#### Portfolio
- [ ] Images load properly
- [ ] Instagram embed works (if added)
- [ ] Hover effects work
- [ ] Gallery looks professional

#### Bridal Page
- [ ] All 3 packages listed correctly
- [ ] Pricing is accurate
- [ ] Features are listed clearly
- [ ] Process flow is easy to follow

#### Book Page
- [ ] Calendly widget loads
- [ ] Contact info is correct
- [ ] Hours are accurate
- [ ] FAQ content is helpful
- [ ] Razorpay button works (if set up)

#### Contact Page
- [ ] Form validates correctly
- [ ] Map shows correct location
- [ ] Contact info is accurate
- [ ] All links work

### 7. Security

- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] No sensitive data in code
- [ ] Contact form doesn't store data locally
- [ ] Payment links are secure
- [ ] No API keys exposed

### 8. Analytics & Monitoring

- [ ] Google Analytics is tracking
- [ ] Set up key metrics to monitor
- [ ] Create custom events for important actions
- [ ] Set up alerts for downtime
- [ ] Monitor website speed regularly

### 9. Marketing Setup

- [ ] Create Google My Business listing
- [ ] Add salon to Google Maps
- [ ] Verify phone number is correct
- [ ] Add hours to Google Business
- [ ] Request Google reviews
- [ ] Add social media links to website
- [ ] Create social media posts about new website
- [ ] Email existing clients about booking online
- [ ] Add QR code to salon linking to booking page

### 10. Post-Launch

- [ ] Monitor traffic and user behavior
- [ ] Check for and fix any bugs
- [ ] Respond to contact form submissions promptly
- [ ] Gather client feedback
- [ ] Update content regularly (portfolio, testimonials)
- [ ] Plan additional features (client gallery, loyalty program)
- [ ] Monitor website analytics monthly
- [ ] Update prices/services as they change

## Deployment Instructions

### Option 1: Deploy to Vercel (Recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial Lumière Room salon website"
git branch -M main
git remote add origin https://github.com/your-username/lumiere-room.git
git push -u origin main

# 2. Go to vercel.com
# 3. Click "New Project"
# 4. Select your GitHub repository
# 5. Click "Deploy"
# 6. Wait for deployment to complete
# 7. Go to Project Settings → Domains
# 8. Add your custom domain
# 9. Update DNS records at your domain registrar
```

### Option 2: Local Testing Before Deployment

```bash
# Start development server
pnpm dev

# Open http://localhost:3000 in browser

# Build for production
pnpm build

# Test production build
pnpm start
```

## Key Files for Customization

| File | Purpose |
|------|---------|
| `/app/layout.tsx` | Site metadata, fonts, global settings |
| `/app/globals.css` | Design tokens, colors, typography |
| `/app/page.tsx` | Homepage content |
| `/app/services/page.tsx` | Services & pricing |
| `/app/portfolio/page.tsx` | Gallery/portfolio |
| `/app/bridal/page.tsx` | Bridal packages |
| `/app/book/page.tsx` | Booking/Calendly page |
| `/app/contact/page.tsx` | Contact form & location |
| `/components/` | Reusable components |

## Support & Troubleshooting

### Common Issues

**Q: Calendly widget not showing**
- A: Verify `data-url` is correct in `/app/book/page.tsx`
- A: Check that Calendly account is active
- A: Clear browser cache and reload

**Q: Contact form not sending emails**
- A: Verify Formspree form ID is correct
- A: Check spam folder for emails
- A: Test with Formspree dashboard

**Q: Images not loading**
- A: Ensure images are in `/public` folder
- A: Check image filenames match src paths
- A: Verify images are not too large (optimize first)

**Q: Maps not loading**
- A: Verify iframe src is correct
- A: Check that location is valid on Google Maps
- A: Allow 3rd party content in browser settings

**Q: Website slow on mobile**
- A: Optimize images (compress to <200KB)
- A: Check for large scripts
- A: Use Google PageSpeed Insights to identify issues

**Q: Form validation not working**
- A: Check browser console for errors
- A: Verify input field names match form fields
- A: Test in different browser

## Next Steps After Launch

1. **Month 1**: Monitor traffic, collect user feedback
2. **Month 2**: Add more portfolio images, request Google reviews
3. **Month 3**: Analyze analytics, optimize based on user behavior
4. **Quarter 2**: Consider adding:
   - Client photo gallery
   - Video testimonials
   - Loyalty program
   - Blog for styling tips
5. **Ongoing**: Keep portfolio fresh, update testimonials, respond to inquiries

## Contact Developer

For questions about customization:
- Review `SETUP_GUIDE.md` for integration help
- Review `COMPONENT_GUIDE.md` for code structure
- Check Next.js docs: https://nextjs.org
- Check Tailwind docs: https://tailwindcss.com

---

## Final Checklist Item
- [ ] **Read through this entire checklist**
- [ ] **Start with integrations (Calendly, Formspree, etc.)**
- [ ] **Test all functionality**
- [ ] **Deploy to Vercel**
- [ ] **Verify custom domain works**
- [ ] **Launch! 🚀**

**Estimated time to full launch: 2-3 hours**

---

Your premium salon website is now ready to wow clients and increase online bookings!
