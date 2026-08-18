# Component Guide - The Lumière Room Website

## Directory Structure

```
/app
  ├── layout.tsx              # Root layout with fonts & metadata
  ├── globals.css             # Design tokens & global styles
  ├── page.tsx                # Homepage
  ├── /services
  │   └── page.tsx            # Services & pricing page
  ├── /portfolio
  │   └── page.tsx            # Gallery/portfolio page
  ├── /bridal
  │   └── page.tsx            # Bridal packages page
  ├── /book
  │   └── page.tsx            # Booking/calendar page
  └── /contact
      └── page.tsx            # Contact & location page

/components
  ├── navigation.tsx          # Top navigation bar
  ├── hero-section.tsx        # Homepage hero
  ├── services-section.tsx    # Homepage services preview
  └── footer.tsx              # Footer on all pages

/public
  ├── hero-salon.png          # Hero image
  ├── styling-1.png           # Portfolio/styling image
  └── bridal-package.png      # Bridal image
```

## Reusable Components

### Navigation (`components/navigation.tsx`)
**Used on**: All pages via layout
**Props**: None
**Features**:
- Fixed sticky header
- Desktop and mobile menu
- Logo + brand name
- CTA button for booking
- Active page highlighting

**To customize**:
- Change logo color: Update `bg-accent` class
- Adjust menu items: Modify `links` array
- Change button text: Update link labels

### Hero Section (`components/hero-section.tsx`)
**Used on**: Homepage only
**Props**: None
**Features**:
- Large hero image
- Headline with color accent
- Description text
- Dual CTA buttons
- Stats section (years, clients, rating)

**To customize**:
- Change headline: Update h1 text
- Modify stats: Update numbers in grid
- Adjust image: Change `src="/hero-salon.png"`

### Services Section (`components/services-section.tsx`)
**Used on**: Homepage only
**Props**: None
**Features**:
- Three service cards
- Icons (Scissors, Sparkles, Heart)
- Service descriptions and pricing
- Link to full services page

**To customize**:
- Add/remove services: Edit `services` array
- Update pricing: Modify `price` values
- Change descriptions: Edit `description` field

### Footer (`components/footer.tsx`)
**Used on**: All pages via imports
**Props**: None
**Features**:
- Brand section
- Quick links
- Contact information
- Hours of operation
- Copyright notice

**To customize**:
- Add social links: Add `<a>` tags with icons
- Update hours: Modify time values
- Change contact info: Update phone, email, address

## Page Templates

### Homepage (`app/page.tsx`)
**Route**: `/`
**Sections**:
1. Navigation
2. Hero Section
3. Services Section
4. Portfolio Preview (3-item grid)
5. Reviews/Testimonials
6. CTA Section
7. Footer

**To customize**:
- Add more testimonials: Extend testimonial array (lines 60-85)
- Change portfolio grid: Modify grid layout class
- Add new sections: Create component and import

### Services Page (`app/services/page.tsx`)
**Route**: `/services`
**Sections**:
1. Page header
2. Service categories grid (3 categories)
3. Why us section
4. CTA section
5. Footer

**Data structure**:
```typescript
serviceCategories = [
  {
    name: 'Category Name',
    description: 'Category description',
    services: [
      { name: 'Service Name', price: 'Price range' },
    ]
  }
]
```

**To customize**:
- Add service: Add to `services` array in relevant category
- Change category: Modify category object
- Update pricing: Edit `price` field

### Portfolio Page (`app/portfolio/page.tsx`)
**Route**: `/portfolio`
**Sections**:
1. Page header
2. Portfolio grid (3x3)
3. Instagram follow section
4. CTA section
5. Footer

**To customize**:
- Change grid layout: Modify `grid-cols` classes
- Add portfolio items: Extend `portfolioItems` array
- Add Instagram widget: Replace placeholder div with embed code

### Bridal Page (`app/bridal/page.tsx`)
**Route**: `/bridal`
**Sections**:
1. Page header
2. Bridal image
3. Package cards (3 packages)
4. Process steps (4 steps)
5. Testimonials
6. CTA section
7. Footer

**Package data structure**:
```typescript
{
  name: 'Package Name',
  price: 'Price',
  includes: ['Feature 1', 'Feature 2'],
  featured?: true  // Makes it highlighted
}
```

**To customize**:
- Add package: Add to `bridalPackages` array
- Change features: Edit `includes` array
- Modify pricing: Change `price` field
- Highlight package: Add `featured: true`

### Book Page (`app/book/page.tsx`)
**Route**: `/book`
**Sections**:
1. Page header
2. Calendly widget + contact info
3. Contact methods (phone, email, WhatsApp)
4. Location & hours
5. FAQ section
6. Razorpay payment button
7. Footer

**To update**:
- Calendly URL: Change `data-url` attribute (line 33)
- Contact methods: Update phone, email
- FAQ: Modify `faq` array with new questions/answers
- Hours: Update time information

### Contact Page (`app/contact/page.tsx`)
**Route**: `/contact`
**Sections**:
1. Page header
2. Contact form + info sidebar
3. Google Maps embed
4. Quick CTA buttons
5. Footer

**Form fields**:
- Name (required)
- Email (required)
- Phone (optional)
- Service interest (dropdown)
- Message (required)

**To customize**:
- Change form action: Update Formspree URL
- Add form fields: Add new `<input>` or `<select>` elements
- Modify map: Update iframe `src` with your location

## Styling System

### Design Tokens (in `app/globals.css`)

**Colors**:
- `--background`: #f5f0ed (warm cream)
- `--foreground`: #2c2c2c (charcoal)
- `--accent`: #d4a574 (gold)
- `--secondary`: #e8ddd6 (light blush)
- `--muted`: #d4ccc5 (gray-beige)

**Usage**:
```jsx
<div className="bg-background text-foreground border border-border">
  <h2 className="text-accent">Heading</h2>
</div>
```

### Typography

**Fonts**:
- Headings: `font-playfair` (Playfair Display)
- Body: `font-lora` (Lora)

**Font sizes** (set in globals.css):
- h1: text-4xl (mobile) → text-6xl (lg)
- h2: text-3xl (mobile) → text-4xl (lg)
- h3: text-2xl (mobile) → text-3xl (lg)

### Spacing

Uses Tailwind's spacing scale:
- `p-4` = 1rem padding
- `gap-8` = 2rem gap
- `mb-6` = 1.5rem bottom margin

**Common patterns**:
```jsx
<section className="py-24">              {/* vertical padding */}
  <div className="max-w-7xl mx-auto">   {/* max width container */}
    <div className="space-y-8">         {/* vertical spacing */}
```

### Responsive Design

Breakpoints (Tailwind default):
- `md:` = 768px
- `lg:` = 1024px

**Common patterns**:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
<h1 className="text-3xl md:text-4xl lg:text-6xl">
<p className="hidden md:block">Only show on medium+ screens</p>
```

## Icon Library

Using Lucide React icons. Common icons used:
- `Menu`, `X` - Mobile menu
- `MapPin`, `Phone`, `Mail`, `Clock` - Contact info
- `Scissors`, `Sparkles`, `Heart` - Services
- `Check` - Checkmarks
- `Star` - Ratings
- `MessageCircle` - WhatsApp

**To add icons**:
```jsx
import { IconName } from 'lucide-react'

<IconName className="w-5 h-5 text-accent" />
```

## Forms

### Contact Form (Formspree)
```jsx
<form action="https://formspree.io/f/ID" method="POST">
  <input type="email" name="email" required />
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

No backend needed - Formspree handles email delivery.

## External Integrations

### Calendly
- Add embed script in useEffect
- Set `data-url` to your calendar
- Responsive iframe automatically adjusts

### Google Maps
- Use embed iframe from Google Maps
- Set width/height to 100% for responsiveness
- Add title for accessibility

### Formspree
- No setup code needed
- Update form action URL only

### WhatsApp
- Use `https://wa.me/PHONENUMBER` links
- Opens WhatsApp web or app

### Razorpay
- Create payment link in Razorpay dashboard
- Link button to payment URL
- Handles payments securely

## Common Customizations

### Change Colors
Edit `app/globals.css` `:root` section:
```css
--accent: #d4a574;           /* Gold */
--background: #f5f0ed;       /* Cream */
--primary: #2c2c2c;          /* Charcoal */
```

### Change Fonts
Edit `app/layout.tsx`:
```jsx
import { YourFont } from 'next/font/google'
const font = YourFont({ ... })
```

### Add New Page
1. Create `/app/new-page/page.tsx`
2. Import Navigation and Footer
3. Add content sections
4. Update Navigation links if needed

### Add New Section
1. Create `components/new-section.tsx`
2. Export as function component
3. Import in page.tsx
4. Add to layout

### Update Service List
Edit the `serviceCategories` array in `/app/services/page.tsx`

### Update Pricing
Search for price values and update throughout pages

### Add More Portfolio Items
Extend `portfolioItems` array in `/app/portfolio/page.tsx`

---

**All components are fully customizable with Next.js, Tailwind CSS, and React patterns.**
