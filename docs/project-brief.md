# Project Brief: Proactive Therapy

## Business Overview
- **Business**: Proactive Therapy — physiotherapy practice
- **Brand color**: Purple
- **Tagline**: "Move Better. Feel Better. Live Better."

## Pages to Build

### Home Page (`app/page.tsx`)
- HeroSection — hero with strong headline, purple CTA button, Unsplash physio image
- FeaturedServices — 3 featured services (Manual Therapy, Exercise Rehab, Sports Physio)
- AboutPreview — brief intro to the practice
- FeaturesSection — "Why Choose Proactive Therapy" (5-star care, evidence-based, personalised)
- TestimonialsSection — patient reviews carousel
- CTASection — "Book Your Appointment" CTA banner
- LocationSection — address, hours, map
- FAQSection — 6 physiotherapy FAQs

### About Page (`app/about/page.tsx`)
- ServicesHero (adapted as AboutHero) — page header
- AboutFullSection — full about text with image
- AboutFeatures — team values/approach
- TestimonialsSection — reviews
- CTASection — book appointment CTA

### Services Page (`app/services/page.tsx`)
- ServicesHero — page header
- ServicesGrid — all 6 services in grid
- CTASection — bottom CTA

### Service Detail Page (`app/services/[slug]/page.tsx`)
- ServiceDetailSection — individual service detail (already exists, likely needs minor update)

## Existing Sections to Use

| Section | Component |
|---------|-----------|
| Hero | `components/sections/hero/HeroSection.tsx` |
| Featured Services | `components/sections/services/FeaturedServices.tsx` |
| About Preview | `components/sections/about/AboutPreview.tsx` |
| About Full | `components/sections/about/AboutFullSection.tsx` |
| Features | `components/sections/features/FeaturesSection.tsx` |
| About Features | `components/sections/features/AboutFeatures.tsx` |
| Testimonials | `components/sections/testimonials/TestimonialsSection.tsx` |
| CTA | `components/sections/cta/CTASection.tsx` |
| Location | `components/sections/location/LocationSection.tsx` |
| FAQ | `components/sections/faq/FAQSection.tsx` |
| Services Hero | `components/sections/hero/ServicesHero.tsx` |
| Services Grid | `components/sections/services/ServicesGrid.tsx` |
| Service Detail | `components/sections/services/ServiceDetailSection.tsx` |

## Brand Direction
- **Primary color**: Purple — oklch values around hue 290-310 (purple range)
- **Tone**: Professional, trustworthy, caring, evidence-based
- **Feel**: Clean, modern, clinical but warm
- **Typography**: Geist Sans (already loaded)
- **Imagery**: Physiotherapy, rehabilitation, active people, clinical settings (Unsplash)

## Navigation
- Home, Services, About, Contact
- "Book Now" CTA button in navbar

## Contact Page
- Simple contact form page at `/contact` — needs to be created
- Include: name, email, phone, message fields, submit button
