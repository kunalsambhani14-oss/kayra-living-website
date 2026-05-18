# Kayra Living Website — Design Spec
**Date:** 2026-05-17  
**Status:** Approved

---

## Overview

Luxury furniture and interior design studio website. Showcase/brochure site — no e-commerce at launch. Emotionally rich, editorial, cinematic. Drives consultation inquiries and WhatsApp leads. Scalable for future e-commerce, booking, architect onboarding, and lead management.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS + custom design tokens |
| Animations | GSAP + ScrollTrigger |
| CMS | Sanity v3 (Studio at `/studio`) |
| Deployment | Vercel (SSG + ISR) |
| Forms/Email | Resend or Formspree (swappable) |

---

## Project Structure

```
kayra-living-website/
├── app/
│   ├── (site)/
│   │   ├── page.tsx
│   │   ├── collections/[slug]/
│   │   ├── interior-design/
│   │   ├── china-sourcing/
│   │   ├── about/
│   │   ├── projects/[slug]/
│   │   └── contact/
│   └── studio/[[...tool]]/
├── components/
│   ├── ui/
│   ├── layout/
│   └── sections/
├── lib/
│   ├── sanity/
│   └── gsap/
├── sanity/schemas/
└── public/
```

---

## Rendering Strategy

| Page | Strategy |
|---|---|
| Home, About, China Sourcing, Contact | SSG |
| Collections, Projects | ISR (60s revalidation) |
| Interior Design | SSG |

---

## Design System

**Colors:**
```
--color-ivory:    #F8F5F0
--color-charcoal: #1A1A1A
--color-stone:    #8A7F72
--color-gold:     #C9A96E
--color-obsidian: #0D0D0D
--color-linen:    #EDE8E0
```

**Typography:**
- Display: Cormorant Garamond (serif, editorial)
- Body + UI: DM Sans
- Labels: DM Sans, tracked uppercase

**Motion principles:**
- ease-out, 0.6–1.2s — refined, never bouncy
- Scroll-driven parallax and clip-path reveals via GSAP ScrollTrigger
- Hover: slow gold underline draw, 1.04x image scale
- Page transitions: fade-slide

**Image treatment:**
- Cinematic aspect ratios (16:9, 3:2)
- Ken Burns on hero
- Clip-path wipe reveals on scroll
- Grayscale-to-color on hover

---

## Pages

### Home
Sections: cinematic hero, brand introduction, featured collections (ISR), interior inspiration grid, craftsmanship highlights, testimonials, China sourcing teaser, WhatsApp CTA, consultation booking CTA.

### Collections (`/collections/[slug]`)
Categories: Sofas, Beds, Dining, Custom Furniture, Luxury Interior Pieces.  
Listing + individual collection detail pages.

### Interior Design
Sections: residential solutions, styling approach, project showcases, moodboards.

### China Sourcing
Sections: storytelling hero, factory visit narrative, material selection, supplier access, guided trip details, architect collaboration focus, sourcing trip application form.

### About
Sections: brand philosophy, craftsmanship, design approach, founder vision, luxury living philosophy.

### Projects / Portfolio (`/projects/[slug]`)
Grid listing + detail pages. Before/after transformations, premium residential showcases.

### Contact
WhatsApp inquiry link, consultation booking form, location, social links, architect collaboration inquiry form.

---

## CMS Schemas (Sanity)

### Documents
| Schema | Key Fields |
|---|---|
| `collection` | title, slug, category, heroImage, images[], description, featured (toggle), seo |
| `project` | title, slug, type, completionYear, images[], beforeAfterImages[], location, featured (toggle), seo |
| `testimonial` | name, role, company, quote, photo |
| `inspiration` | title, image, tags[], category |
| `architectInquiry` | name, firm, email, phone, projectType, message, submittedAt |
| `sourcingApplication` | name, email, phone, profession, projectDescription, preferredDate, submittedAt |

### Singletons
| Schema | Notes |
|---|---|
| `homePage` | hero, featuredCollections[], featuredProjects[], inspirationImages[], craftsmanshipBlock, testimonialsBlock |
| `collectionsPage` | intro, seo |
| `interiorDesignPage` | sections[], seo |
| `chinaSourcePage` | hero, storyBlocks[], gallery[], tripFeatures[], seo |
| `aboutPage` | philosophy, craftsmanship, founderVision, seo |
| `contactPage` | whatsappNumber, location, socialLinks[], seo |

**All page schemas include:** `seo { title, description, ogImage }`.  
**Gallery images support:** category and tags for filtering.

---

## Forms & CTAs

- **WhatsApp CTA:** `wa.me/{number}?text=...` deep link, pre-filled message
- **Consultation booking:** inline form → Resend/Formspree
- **Architect inquiry:** dedicated form on Contact page
- **Sourcing trip application:** form on China Sourcing page
- All forms: client-side validation, success/error states, no page reload

---

## SEO

- Metadata API (Next.js 15) for all routes
- OG images via `opengraph-image.tsx` per page
- Structured data (JSON-LD) for Organization, Product, LocalBusiness
- Sitemap + robots.txt auto-generated
- SEO fields editable per page in Sanity

---

## Future Scalability

Design tokens and component architecture support adding:
- E-commerce (product pages, cart, checkout)
- Appointment booking (calendar integration)
- Architect onboarding portal
- Lead management dashboard
- Blog/editorial content (inspiration schema already present)

---

## Out of Scope (v1)

- E-commerce / payments
- User accounts
- Real-time booking calendar
- Lead management CRM
- Blog publishing flow
