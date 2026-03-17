# Go-Run Electric — Website Redesign
**Stack:** Next.js 14 (App Router) · Tailwind CSS  
**Business:** Licensed electrician, Auburn CA · LIC #1127085 · (530) 277-7016  
**Goal:** Replace existing Wix site with a conversion-optimized, SEO-ready Next.js site

> **How to use this file with Codex:**  
> Feed each phase separately. Say: *"Here is PHASE X of my project spec. Analyze it fully, then execute all tasks."*  
> Complete phases in order — each phase depends on the previous.

---

## PHASE 1 — Project Scaffold & Design System

**Objective:** Bootstrap the Next.js project with the correct folder structure, install all dependencies, configure Tailwind, and establish the brand design system. No page content yet — foundation only.

### 1.1 Initialize Project
- [x] Run `npx create-next-app@latest gorun-electric --typescript --tailwind --eslint --app --src-dir=false`
- [x] Confirm App Router is enabled (`/app` directory structure)

### 1.2 Install Dependencies
- [x] `npm install react-hook-form`
- [x] `npm install @radix-ui/react-select @radix-ui/react-label`
- [x] `npm install clsx tailwind-merge`

### 1.3 Folder Structure
Create the following empty files/folders to establish the architecture:
```
/app
  layout.tsx
  page.tsx
  /services/page.tsx
  /about/page.tsx
  /contact/page.tsx
  /api/contact/route.ts
/components
  /layout
    Navbar.tsx
    Footer.tsx
    MobileCallButton.tsx
  /ui
    Button.tsx
    ServiceCard.tsx
    TestimonialCard.tsx
  /sections
    Hero.tsx
    TrustBar.tsx
    ServicesPreview.tsx
    AboutSnippet.tsx
    CtaBand.tsx
    ContactForm.tsx
/lib
  schema.ts
  cn.ts
/public
  /images
```

### 1.4 Tailwind Configuration (`tailwind.config.ts`)
- [x] Extend theme with brand color tokens:
  ```js
  colors: {
    brand: {
      green:  '#4a5e1a',   // primary — dark olive green
      lime:   '#8ab41c',   // accent — bright lime (CTAs)
      dark:   '#1c1f14',   // near-black charcoal
      light:  '#f5f3ee',   // warm off-white background
      muted:  '#6b7355',   // muted olive for secondary text
    }
  }
  ```
- [x] Extend `fontFamily` with `display` and `body` slots
- [x] Add `container` center + padding defaults

### 1.5 Fonts (`app/layout.tsx`)
- [x] Import via `next/font/google`:
  - **Display font:** Barlow Condensed (weight 600, 700) — headings
  - **Body font:** DM Sans (weight 400, 500) — body copy
- [x] Set as CSS variables `--font-display` and `--font-body`
- [x] Apply to `<html>` tag className
- [x] Do **not** use Inter, Roboto, or system fonts

### 1.6 Global Styles (`app/globals.css`)
- [x] Set `body` background to `brand.light`, text to `brand.dark`
- [x] Set `h1–h3` to use `var(--font-display)`, font-weight 700
- [x] Set `body, p` to use `var(--font-body)`
- [x] Add `html { scroll-behavior: smooth }`

### 1.7 Utility Helper
- [x] `lib/cn.ts` — export `cn()` using `clsx` + `tailwind-merge`

### 1.8 Button Component (`components/ui/Button.tsx`)
- [x] Variants: `primary` (brand.lime bg, dark text), `outline` (brand.green border), `ghost`
- [x] Sizes: `sm`, `md`, `lg`
- [x] Accepts `href` prop — renders `<a>` when present, otherwise `<button>`
- [x] Hover/focus states and transition

### 1.9 `next.config.ts`
- [x] Enable image optimization
- [x] Add URL redirects for old Wix slugs:
  ```js
  async redirects() {
    return [
      { source: '/services-1', destination: '/services', permanent: true },
      { source: '/about-5',    destination: '/about',    permanent: true },
      { source: '/contact-9',  destination: '/contact',  permanent: true },
    ]
  }
  ```

### 1.10 Root Layout (`app/layout.tsx`)
- [x] Set `<html lang="en">`
- [x] Import and apply both fonts
- [x] Render `<Navbar />`, `{children}`, `<Footer />`, `<MobileCallButton />` in `<body>`
- [x] Leave layout components as empty stubs (built in Phase 2)

**Phase 1 Done When:** `npm run dev` starts without errors, Tailwind brand colors resolve, fonts display correctly in browser.

---

## PHASE 2 — Layout Shell (Navbar, Footer, Mobile CTA)

**Objective:** Build the persistent site chrome that wraps every page. No page content yet.

**Business constants for Codex:**
- Business name: Go-Run Electric
- Phone: `(530) 277-7016` → `tel:5302777016`
- Email: `gorunelectric@gmail.com`
- Location: Auburn, CA & Surrounding Areas
- License: LIC #1127085
- Nav routes: Home `/` · Services `/services` · About `/about` · Contact `/contact`

### 2.1 Navbar (`components/layout/Navbar.tsx`)
- [x] Logo left: "Go-Run Electric" wordmark, `font-display`, brand.green color
- [x] Nav links: Home · Services · About · Contact via Next.js `<Link>`
- [x] Active link highlight using `usePathname`
- [x] Phone number (desktop only): `<a href="tel:5302777016">` styled as a small pill button
- [x] Mobile: hamburger icon → slide-down menu with nav links + "Call Now" button
- [x] **No search bar**
- [x] Sticky: `position: sticky, top: 0, z-50`, subtle shadow on scroll
- [x] Background: white or `brand.light`

### 2.2 Footer (`components/layout/Footer.tsx`)
- [x] Three columns: Quick Links · Contact Info · License/Trust
- [x] Contact column: phone (`tel:` link) · email (`mailto:` link) · "Auburn, CA & Surrounding Areas"
- [x] License column: LIC #1127085 · "Licensed & Insured"
- [x] Bottom row: `© {currentYear} Go-Run Electric. All rights reserved.`
- [x] Background: `brand.dark`, text: white
- [x] **Do NOT include any `.zip` file links or private file downloads**

### 2.3 Mobile Sticky Call Button (`components/layout/MobileCallButton.tsx`)
- [x] `position: fixed, bottom: 0, left: 0, right: 0, z-50`
- [x] Visible only on `md:hidden` (below 768px)
- [x] Full-width `<a href="tel:5302777016">` 
- [x] Text: "📞 Tap to Call  (530) 277-7016"
- [x] Background: `brand.lime`, text: `brand.dark`, font-weight: bold, min-height: 56px
- [x] Body on mobile gets `pb-14` so content isn't hidden beneath it

**Phase 2 Done When:** Navbar, footer, and sticky button render on every page. Nav links work. Phone clickable. Mobile hamburger opens/closes. Sticky call button only visible on mobile.

---

## PHASE 3 — Homepage

**Objective:** Build the full homepage (`app/page.tsx`). Highest-traffic page — most important for first impressions and SEO.

**SEO targets:**
- H1: `Licensed Electrician in Auburn, CA`
- Title: `Electrician in Auburn, CA | Residential, Commercial & Industrial | Go-Run Electric`
- Meta description: `Go-Run Electric is a licensed electrician (LIC #1127085) serving Auburn, CA and Placer County. Residential, commercial & industrial electrical services. Call (530) 277-7016.`

### 3.1 Page Metadata
- [x] Export `metadata` with title, description, openGraph fields, twitter card

### 3.2 Hero Section (`components/sections/Hero.tsx`)
- [x] H1: **"Licensed Electrician in Auburn, CA"** — large, bold, display font
- [x] Subheadline: "RESIDENTIAL · COMMERCIAL · INDUSTRIAL" — spaced caps, muted
- [x] Body copy: "Go-Run Electric delivers fast, reliable electrical work for homes and businesses across Placer County. Locally owned and operated by Stan Gorun, LIC #1127085."
- [x] Primary CTA: "Get a Free Estimate" → `/contact`
- [x] Secondary CTA: "View Services" → `/services`
- [x] Phone as `<a href="tel:5302777016">(530) 277-7016</a>`
- [x] Layout: two-column desktop (text left, image right), stacked mobile
- [ ] Image: `/public/images/hero-stan.jpg` via `next/image`, alt: `"Licensed electrician Stan Gorun working on electrical panel in Auburn CA"`
- [x] Placeholder: dark olive gradient if real photo not yet available

### 3.3 Trust Bar (`components/sections/TrustBar.tsx`)
- [x] Horizontal strip directly below hero
- [x] Four items: ✅ LIC #1127085 · ✅ 8+ Years Experience · ✅ Auburn, CA & Placer County · ✅ Free Estimates
- [x] Background: `brand.green`, text: white
- [x] Horizontally scrollable on mobile (no wrapping)

### 3.4 Services Preview (`components/sections/ServicesPreview.tsx`)
- [x] H2: "What We Do"
- [x] Three `<ServiceCard />` components:
  | Card | Description |
  |------|-------------|
  | Residential | "Panel upgrades, EV chargers, wiring repairs, and more for Auburn-area homeowners." |
  | Commercial | "Tenant improvements, lighting, panel work, and code compliance for local businesses." |
  | Industrial | "High-capacity electrical systems and maintenance for industrial facilities." |
- [x] Each card: icon + label + description + "Learn More →" link to `/services`

### 3.5 About Snippet (`components/sections/AboutSnippet.tsx`)
- [x] H2: "Meet Stan Gorun"
- [x] Copy: "Stan is a licensed electrician with 8+ years of experience, serving Auburn and Placer County since founding Go-Run Electric in 2024. His approach is simple: honest communication, quality work, and showing up when he says he will."
- [x] LIC badge pill: "LIC #1127085"
- [x] "About Stan →" → `/about`
- [ ] Image: `/public/images/stan-headshot.jpg`, alt: `"Stan Gorun, owner of Go-Run Electric, licensed electrician in Auburn CA"`
- [x] Two-column layout

### 3.6 Testimonials Section
- [x] H2: "What Our Customers Say"
- [x] Three `<TestimonialCard />` with placeholder quotes:
  - "Stan showed up on time, diagnosed the issue fast, and had everything fixed the same day. Highly recommend!" — Mike T., Auburn CA
  - "Very professional and fair pricing. Will definitely call Go-Run Electric again." — Sarah L., Rocklin CA
  - "Stan did a full panel upgrade for us. Clean work, no mess left behind, and passed inspection first time." — Dave R., Colfax CA
- [x] 5-star display, "Leave us a review on Google →" link (placeholder `#`)

### 3.7 CTA Band (`components/sections/CtaBand.tsx`)
- [x] Background: `brand.dark`
- [x] Heading: "Ready to Get Started?"
- [x] Subtext mentioning Auburn, Colfax, Rocklin, Roseville, Lincoln, Placer County
- [ ] Two buttons: "Call (530) 277-7016" (tel: link, outline) + "Request a Quote" (→ `/contact`, primary)
- [ ] Email link below

### 3.8 SEO Body Copy
- [ ] H2: "Electrician Services in Auburn, CA & Placer County"
- [ ] 100–150 word paragraph naturally using: electrician Auburn CA, Placer County electrician, panel upgrade, EV charger installation, residential electrician, service cities list
- [ ] Light background, smaller text — visually subtle

**Phase 3 Done When:** All 7 sections render, H1 is correct, all CTAs link properly, phone is `tel:` link, `next/image` used throughout, metadata exported.

---

## PHASE 4 — Services Page

**Objective:** Build a content-rich services page (`app/services/page.tsx`). Currently the biggest SEO gap — the existing page has zero content.

**SEO targets:**
- H1: `Electrical Services in Auburn, CA`
- Title: `Electrical Services in Auburn, CA | Go-Run Electric`
- Description: `Panel upgrades, EV charger installation, residential wiring, commercial electrical & more. Licensed electrician serving Auburn, Rocklin, Roseville & Placer County.`

### 4.1 Page Metadata

### 4.2 Page Header
- [x] H1: "Electrical Services in Auburn, CA"
- [x] Intro paragraph (60 words) mentioning Stan, LIC #1127085, Auburn, Placer County, free estimates

### 4.3 Residential Services Section
- [x] H2: "Residential Electrical Services"
- [x] H3 sub-items with 2-sentence descriptions:
  - Panel Upgrades & Replacements
  - EV Charger Installation
  - Ceiling Fan & Light Fixture Installation
  - Outlet & Switch Replacement
  - Whole-Home Rewires
  - GFCI Installation
  - Smoke & CO Detector Installation
  - Troubleshooting & Repairs
- [x] Image placeholder for residential work photo
- [x] Inline CTA: "Need residential electrical work? Call (530) 277-7016" (`tel:` link)

### 4.4 Commercial Services Section
- [x] H2: "Commercial Electrical Services"
- [x] H3 sub-items with descriptions:
  - Tenant Improvements
  - Lighting Upgrades
  - Commercial Panel Work
  - Code Compliance
- [x] Image placeholder
- [x] Inline CTA: "Get a commercial quote →" → `/contact`

### 4.5 Industrial Services Section
- [x] H2: "Industrial Electrical Services"
- [x] H3 sub-items:
  - High-Voltage Systems
  - Motor & Equipment Wiring
  - Industrial Panel Work
- [x] Image placeholder
- [x] Inline CTA

### 4.6 Service Area Section
- [x] H2: "Serving Auburn, CA and Surrounding Areas"
- [x] Paragraph + city list: Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville · Lincoln · Loomis · Penryn · Meadow Vista

### 4.7 Page Bottom CTA
- [x] Reuse `<CtaBand />` from Phase 3

**Phase 4 Done When:** All three service categories render with H2/H3 hierarchy, descriptions present, service area section present, metadata set.

---

## PHASE 5 — About Page

**Objective:** Build the About page (`app/about/page.tsx`). Preserve the strong existing tone, add credentials and trust signals, improve SEO.

**SEO targets:**
- H1: `About Go-Run Electric`
- Title: `About Stan Gorun | Licensed Auburn Electrician | Go-Run Electric`
- Description: `Meet Stan Gorun, licensed electrician (LIC #1127085) and founder of Go-Run Electric in Auburn, CA. 8+ years of experience in residential, commercial & industrial work.`

### 5.1 Page Metadata
- [x] Export metadata with the About page title and description

### 5.2 Meet the Owner
- [x] H1: "About Go-Run Electric" · H2: "Meet the Owner"
- [x] Bio (preserve existing copy, see current site)
- [x] **Credential callout box:** "LIC #1127085 | Licensed & Insured in California" — prominent, not just footer
- [x] Specialties list (icon bullets): Panel upgrades · EV charger installation · Residential rewires · Commercial tenant improvements · Troubleshooting
- [x] "Founded 2024 · Auburn, CA · Placer County"
- [x] Image: `/public/images/stan-headshot.jpg`

### 5.3 Working With Stan
- [x] H2: "Working With Stan"
- [x] Preserve existing copy verbatim
- [x] On-the-job photo: `/public/images/stan-working.jpg`

### 5.4 Testimonials
- [x] H2: "What Clients Are Saying"
- [x] 2 `<TestimonialCard />` components
- [x] "See more reviews on Google →" link (placeholder `#`)

### 5.5 Local SEO Paragraph
- [x] Short paragraph (~50 words) mentioning Auburn, Colfax, Newcastle, Grass Valley, Rocklin, Roseville, Lincoln, Loomis, Penryn, Placer County

### 5.6 End CTA
- [x] Green CTA band: "Ready to work with Stan?" + "Get in Touch →" → `/contact`

**Phase 5 Done When:** [x] LIC number prominently displayed on page (not just footer), all sections render, `next/image` with alt text, metadata set.

---

## PHASE 6 — Contact Page & Form API

**Objective:** Build the contact page with a working quote request form. This is the #1 conversion fix — the current site has no form anywhere.

**SEO targets:**
- H1: `Contact Go-Run Electric`
- Title: `Contact an Electrician in Auburn, CA | Go-Run Electric`
- Description: `Request a free estimate from Go-Run Electric. Serving Auburn, Placer County & surrounding areas. Call (530) 277-7016 or fill out our online form.`

### 6.1 Page Metadata

### 6.2 Page Header
- [x] H1: "Contact Go-Run Electric"
- [x] Subheadline: "Request a free estimate — we typically respond within a few hours."

### 6.3 Contact Form (`components/sections/ContactForm.tsx`)
- [x] Use `react-hook-form` for state and validation
- [ ] Fields:
  | Field | Type | Required | Validation |
  |-------|------|----------|------------|
  | Full Name | text | ✅ | min 2 chars |
  | Phone Number | tel | ✅ | basic format |
  | Email Address | email | ❌ | valid format if provided |
  | Service Type | select | ✅ | Residential / Commercial / Industrial / Not sure |
  | Describe your project | textarea | ✅ | min 10 chars |
- [x] Submit button: "Request a Free Estimate"
- [x] POST to `/api/contact` on submit
- [x] Loading spinner during submission
- [x] Success state: "Thanks! Stan will be in touch within a few hours." (green)
- [x] Error state: "Something went wrong. Please call us directly at (530) 277-7016." (red)

### 6.4 API Route (`app/api/contact/route.ts`)
- [x] Accept POST, validate required fields server-side
- [x] Send via **Web3Forms** (`https://api.web3forms.com/submit`):
  - Access key from env var `process.env.WEB3FORMS_ACCESS_KEY`
  - Format email body with all fields labeled clearly
- [x] Return `{ success: true }` or `{ success: false, error: '...' }`
- [x] Add `// TODO: Stan must register at web3forms.com and add his key to .env.local as WEB3FORMS_ACCESS_KEY` comment
- [x] Create `.env.example` with `WEB3FORMS_ACCESS_KEY=your_key_here`

### 6.5 Contact Info Panel
- [x] 📞 `<a href="tel:5302777016">(530) 277-7016</a>`
- [x] ✉️ `<a href="mailto:gorunelectric@gmail.com">gorunelectric@gmail.com</a>`
- [x] 📍 Auburn, CA & Surrounding Areas
- [x] 🕐 Hours: 24 hours, 7 days a week
- [x] 🪪 LIC #1127085

### 6.6 Google Map Embed
- [x] Responsive iframe, Auburn CA: `https://maps.google.com/maps?q=Auburn,CA&output=embed`
- [x] Wrapped in `aspect-video` container

### 6.7 Service Cities (SEO)
- [x] Below map: "Proudly serving: Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville · Lincoln · Loomis · Penryn · Meadow Vista · and surrounding Placer County areas."

### 6.8 Google Business Profile Links
- [x] "View us on Google" → `#` (placeholder)
- [x] "Leave us a Google Review" → `#` (placeholder)

**Phase 6 Done When:** Form validates client-side, API route wired up, success/error states work, map embedded, all phone/email clickable, `.env.example` created.

---

## PHASE 7 — SEO, Schema & Technical

**Objective:** Add all structured data, finalize metadata, generate sitemap and robots.txt, audit image alt text and link types. No visual changes — purely technical.

### 7.1 JSON-LD Schema (`lib/schema.ts`)
- [x] Export `electricianSchema`:
  ```ts
  {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "name": "Go-Run Electric",
    "telephone": "+15302777016",
    "email": "gorunelectric@gmail.com",
    "url": "https://www.gorunelectric.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Auburn",
      "addressRegion": "CA",
      "postalCode": "95603",
      "addressCountry": "US"
    },
    "geo": { "@type": "GeoCoordinates", "latitude": 38.8966, "longitude": -121.0769 },
    "areaServed": ["Auburn","Colfax","Newcastle","Grass Valley","Rocklin","Roseville","Lincoln","Loomis","Penryn"],
    "priceRange": "$$",
    "hasCredential": "California Electrical Contractor License #1127085"
  }
  ```
- [x] Export `stanPersonSchema` for About page
- [x] Export `breadcrumbSchema(items)` helper

### 7.2 Inject Schema
- [x] Homepage: inject `electricianSchema` as `<script type="application/ld+json">`
- [x] Contact page: inject `electricianSchema`
- [x] About page: inject `stanPersonSchema`
- [x] Services + About: inject breadcrumb schema

### 7.3 Sitemap (`app/sitemap.ts`)
- [x] Return all 4 routes with priority and changefreq values

### 7.4 Robots (`app/robots.ts`)
- [x] Allow all, point to sitemap URL

### 7.5 OG Image
- [x] Static OG image at `/public/og-image.jpg` — use Stan's hero photo or a dark green branded graphic
- [x] Reference in all pages' metadata `openGraph.images`

### 7.6 Image Alt Text Audit
- [x] Audit every `<Image />` component across all pages
- [x] All must have descriptive, location/keyword-aware alt text
- [x] No empty `alt` except purely decorative

### 7.7 Link Type Audit
- [x] Every phone number instance → `<a href="tel:5302777016">`
- [x] Every email instance → `<a href="mailto:gorunelectric@gmail.com">`
- [x] No plain text phone numbers or emails anywhere

**Phase 7 Done When:** `/sitemap.xml` resolves, `/robots.txt` resolves, JSON-LD present in `<head>` on all relevant pages, Lighthouse SEO score 100.

---

## PHASE 8 — QA, Polish & Pre-Launch

**Objective:** Final quality pass — fix layout issues, test form, mobile audit, performance check, confirm all launch-blockers cleared.

### 8.1 Mobile Audit (375px, 390px, 430px)
- [ ] No overflow on any page
- [ ] All buttons min 44px touch target
- [ ] Mobile nav opens/closes cleanly
- [ ] Sticky call button doesn't cover content
- [ ] Form inputs use correct `type` attributes

### 8.2 Desktop Audit (1280px, 1440px)
- [ ] No content wider than container
- [ ] Two-column layouts align correctly

### 8.3 Form Testing
- [ ] Empty submit → validation errors shown
- [ ] Invalid email → error shown
- [ ] Valid submit → success message shown, API returns 200
- [x] `console.log` fallback in place for dev (before real key added)

### 8.4 Link Audit
- [x] All `<Link>` components resolve correctly
- [x] All `tel:` links use `5302777016`
- [x] Old Wix redirects work: `/services-1` → `/services` etc.
- [x] No bare `href="#"` in production code

### 8.5 Security Audit
- [x] `ls -la public/` — confirm NO `.zip` files, NO private archives
- [x] No credentials or private assets in `/public`

### 8.6 Build Check
- [x] `npm run build` passes with zero errors, zero TypeScript errors
- [x] All images use `next/image` with explicit width/height
- [ ] No `console.log` in production paths

### 8.7 Final Checklist
- [x] Custom favicon at `/app/favicon.ico` (not default Next.js icon)
- [x] `<html lang="en">` set in root layout
- [x] All pages have unique `<title>` and meta description
- [x] `.env.example` documents `WEB3FORMS_ACCESS_KEY`
- [x] `README.md` includes setup instructions and Web3Forms note

**Phase 8 Done When:** `npm run build` succeeds zero errors, all checklist items checked, site ready for Vercel deployment.

---

## Human Tasks (Not for Codex)

These require input from the client and cannot be automated:

- [ ] Export real job-site photos from Wix (panel upgrades, EV chargers, residential, commercial)
- [ ] Export Stan's headshot and on-the-job photo from Wix
- [ ] Confirm business hours with Stan
- [ ] Get Google Business Profile URL from Stan
- [ ] Get direct Google review link from Stan
- [ ] Get any certifications beyond LIC #1127085
- [ ] Set up custom domain email `stan@gorunelectric.com` (Google Workspace or Zoho Mail)
- [ ] Stan to register at web3forms.com (free) and provide access key
- [ ] Collect 2–3 real customer testimonial quotes
- [ ] Confirm final service city list with Stan
- [ ] Provide high-res logo file (SVG or PNG)
