# 🚗 Car Website — Project Constitution (gemini.md)

## Project Name
**Precision Auto Works** — Premium Automotive Service Portal
*(Name placeholder — pending brand confirmation from user)*

## North Star
> A high-conversion **Service Portal** where customers browse specialty automotive services — laser paint removal, detailing, and component installation — and **instantly book appointments online**.

---

## Services Offered
1. **Laser Paint Removal** — Precision laser technology for non-invasive paint stripping and correction
2. **Car Detailing** — Interior/exterior detailing packages (basic → showroom)
3. **Component Installation** — Performance parts, aesthetic upgrades, and aftermarket components

---

## Integrations
| Service | Purpose | Status |
|---------|---------|--------|
| Calendly / Acuity | Schedule management & appointment booking | 🟡 Pending setup |
| Stripe | Secure payment processing / service deposits | 🟡 Pending setup |
| Vercel / Netlify | Production deployment via GitHub | 🟡 Pending setup |
| GitHub | Version control & CI/CD pipeline | 🟡 Pending setup |

---

## Source of Truth
- **Service Data** (pricing, descriptions, availability): Markdown files in `content/services/`
- **Transactional Data** (bookings, payments): Lives within Calendly/Acuity & Stripe platforms
- **Static Assets** (images, icons): Local in `assets/` directory

---

## Data Schemas

### Service Schema
```json
{
  "id": "string (uuid)",
  "slug": "string (url-friendly)",
  "name": "string",
  "tagline": "string (short marketing hook)",
  "category": "enum: laser-removal | detailing | components",
  "description": "string (markdown-supported)",
  "features": ["string"],
  "pricing": {
    "tiers": [
      {
        "name": "string (e.g., Basic, Premium, Showroom)",
        "price": "number (USD)",
        "unit": "string (e.g., per session, per vehicle, per part)",
        "includes": ["string"]
      }
    ],
    "depositRequired": "boolean",
    "depositAmount": "number | null"
  },
  "duration": {
    "estimate": "string (e.g., 2-4 hours)",
    "min_hours": "number",
    "max_hours": "number"
  },
  "image": "string (path to hero image)",
  "gallery": ["string (paths to gallery images)"],
  "available": "boolean"
}
```

### Customer Inquiry Schema
```json
{
  "id": "string (uuid)",
  "name": "string",
  "email": "string",
  "phone": "string",
  "serviceInterest": "enum: laser-removal | detailing | components | general",
  "vehicleInfo": {
    "year": "number",
    "make": "string",
    "model": "string"
  },
  "message": "string",
  "preferredDate": "string (ISO date) | null",
  "timestamp": "string (ISO datetime)"
}
```

### Booking Handoff Schema (to Calendly/Stripe)
```json
{
  "serviceId": "string",
  "serviceName": "string",
  "pricingTier": "string",
  "customerEmail": "string",
  "redirectUrl": "string (Calendly/Acuity scheduling link)",
  "stripePaymentLink": "string | null"
}
```

---

## Behavioral Rules

### Brand Identity
- **Vibe:** High-end, tech-focused, futuristic
- **Color Mode:** Dark mode with high-contrast neon/laser accents
- **Typography:** Modern, clean sans-serif (e.g., Inter, Outfit, or Space Grotesk)
- **Imagery:** Professional automotive photography ONLY — **strictly no generic stock photos**

### Logic Rules
- Pricing and service availability must be **deterministic** — never guessed
- All pricing pulled from structured Markdown data files
- If a service is unavailable, it must be clearly marked — never hidden
- Booking flow must be frictionless: Service → Select Tier → Book (Calendly) → Pay Deposit (Stripe)

### "Do Not" Rules
- ❌ No generic stock photography
- ❌ No guessing at prices or availability
- ❌ No broken booking flows — if integration is down, show a fallback contact form
- ❌ No cluttered layouts — every element must serve the conversion funnel

---

## Architectural Invariants
- All business logic must be deterministic
- Architecture SOPs updated BEFORE code changes
- All intermediate files stored in `.tmp/`
- Mobile-first responsive design (customers access on-the-go)
- Performance-first: target < 3s load time
- Semantic HTML for SEO optimization

---

## Site Map
```
Home (/)
├── Hero Section (conversion-focused CTA)
├── Services Overview (3 cards → deep links)
├── Why Choose Us (trust signals)
├── Gallery / Portfolio (before/after showcase)
└── CTA Footer (book now)

Services (/services)
├── Laser Paint Removal (/services/laser-removal)
├── Car Detailing (/services/detailing)
└── Component Installation (/services/components)

Book Now (/book)
├── Service Selection
├── Tier Selection
├── Calendly/Acuity Embed
└── Stripe Payment (deposit)

About (/about)
├── Company Story
├── Team / Expertise
└── Technology (laser tech showcase)

Contact (/contact)
├── Contact Form
├── Location / Map
└── Phone / Email / Hours
```

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-03-16 | Project initialized — Protocol 0 | System Pilot |
| 2026-03-16 | Discovery complete — Schemas defined, rules locked | System Pilot |
