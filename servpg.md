# Phase 4A — Services: Shared Components & Hub Page

**Objective:** Build the three shared components that all services pages depend on, then build the `/services` hub page. Complete this phase fully before moving to 4B, 4C, or 4D.

**Prerequisites:** Phases 1 and 2 must be complete. The `<Button />`, `<CtaBand />`, and brand tokens from Phase 1 are used here.

---

## Step 1 — File & Folder Setup

Create the following empty files before writing any code:

```
/app/services/page.tsx
/app/services/residential/page.tsx
/app/services/commercial/page.tsx
/app/services/industrial/page.tsx
/components/services/ServiceHubCard.tsx
/components/services/ServicesSubNav.tsx
/components/services/ServiceSection.tsx
```

Also add this redirect to `next.config.ts` (alongside existing Wix redirects):
```js
{ source: '/services/index', destination: '/services', permanent: true },
```

---

## Step 2 — Component: `<ServiceHubCard />`

**File:** `components/services/ServiceHubCard.tsx`

### Props
```ts
interface ServiceHubCardProps {
  icon: React.ReactNode
  heading: string
  blurb: string
  bullets: string[]
  href: string
  buttonLabel: string
}
```

### Design spec
- White card with `brand.green` top border (4px solid)
- Subtle drop shadow, rounded corners
- Hover: lift effect (`translateY(-4px)`), shadow deepens — use `transition-all duration-200`
- Layout top to bottom: icon → H2 heading → blurb → bullet list → button
- Icon: 40px, `brand.lime` color, sits above the H2
- H2: display font, `brand.green`, font-size `text-xl`
- Blurb: body font, muted color, `text-sm`, margin below
- Bullets: small checkmark prefix (✅ or custom SVG tick), `text-sm`, `space-y-1`
- Button: full-width at card bottom, uses `<Button variant="outline" />` from Phase 1
- Card uses `flex flex-col` so button always pins to bottom with `mt-auto`
- Full card height via CSS grid `align-items: stretch` on parent

### Usage example (for reference only — do not render this in the component file)
```tsx
<ServiceHubCard
  icon={<HomeIcon />}
  heading="Residential"
  blurb="Everything your home's electrical system needs."
  bullets={["Panel upgrades", "EV chargers", "Outlets & wiring"]}
  href="/services/residential"
  buttonLabel="View Residential Services"
/>
```

---

## Step 3 — Component: `<ServicesSubNav />`

**File:** `components/services/ServicesSubNav.tsx`

### Behavior
- Sticky below the main navbar as the user scrolls
- Uses `usePathname()` to highlight the active link
- `"use client"` directive required (uses hook)

### Design spec
```tsx
<nav className="sticky top-[--navbar-height] z-40 bg-white border-b border-gray-200 shadow-sm">
  <div className="container mx-auto px-4">
    <ul className="flex gap-8 py-3 overflow-x-auto whitespace-nowrap text-sm font-medium">
      <li><Link href="/services/residential">Residential</Link></li>
      <li><Link href="/services/commercial">Commercial</Link></li>
      <li><Link href="/services/industrial">Industrial</Link></li>
      <li><Link href="/services">All Services</Link></li>
    </ul>
  </div>
</nav>
```

- `--navbar-height`: define as a CSS variable in `globals.css` set to `64px`. Use this variable for `top` value so it stays in sync with the actual navbar height. Do not hardcode `64px` directly in this component.
- Active link styles: `text-brand-green font-semibold border-b-2 border-brand-green pb-1`
- Inactive links: `text-brand-muted hover:text-brand-green transition-colors`
- Mobile: `overflow-x-auto` + `whitespace-nowrap` so links scroll horizontally rather than wrap

---

## Step 4 — Component: `<ServiceSection />`

**File:** `components/services/ServiceSection.tsx`

### Props
```ts
interface ServiceSectionProps {
  id: string           // anchor link slug e.g. "panel-upgrades"
  heading: string      // H3 text
  body: string | string[]  // single paragraph or array of paragraphs
  verifiedLabel?: string   // e.g. "Electric panel installation · Electric panel repair"
}
```

### Design spec
- Outer wrapper: `id={id}` so anchor links work (e.g. `/services/residential#panel-upgrades`)
- H3: display font, `brand.green`, `text-lg`, `font-bold`, `mb-3`
- Body: if `string[]`, render each item as its own `<p>` with `mb-3` spacing
- Verified label: if present, render as a small pill below the body:
  ```tsx
  <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-1 mt-2">
    ✅ Verified: {verifiedLabel}
  </span>
  ```
- Bottom divider: `<hr className="mt-8 mb-8 border-gray-100" />`
- No divider after the last item in a group — parent page handles spacing between H2 groups

---

## Step 5 — Hub Page: `/services`

**File:** `app/services/page.tsx`

### Metadata
```ts
export const metadata = {
  title: "Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Licensed electrician serving Auburn & Placer County. Residential, commercial & industrial electrical services — panel upgrades, EV chargers, generators & more. Call (530) 277-7016.",
  openGraph: {
    title: "Electrical Services in Auburn, CA | Go-Run Electric",
    description: "Panel upgrades, EV charger installation, generators, wiring & more. Licensed electrician Stan Gorun serves Auburn, Rocklin, Roseville & Placer County.",
    images: ["/og-image.jpg"],
  },
};
```

### Page Header
```
H1: "Electrical Services in Auburn, CA"
Subheadline: "Licensed, local, and hands-on — Go-Run Electric handles residential, commercial, and industrial electrical work across Placer County."
LIC badge: small pill → "LIC #1127085"
```
- Center-aligned, `brand.green` H1, muted subheadline
- LIC pill: `bg-brand-green text-white text-xs rounded-full px-3 py-1`

### Three Hub Cards

Render three `<ServiceHubCard />` components in a CSS grid:
- Desktop (`lg`): `grid-cols-3`
- Tablet (`md`): `grid-cols-2` (third card spans full width: `md:col-span-2 lg:col-span-1`)
- Mobile: `grid-cols-1`
- `items-stretch` on the grid so all cards are equal height

**Card 1 — Residential**
```
icon: house/home SVG icon (use lucide-react <Home /> )
heading: "Residential"
blurb: "Everything your home's electrical system needs — from panel upgrades to EV chargers."
bullets: [
  "Panel upgrades & circuit breaker work",
  "EV charger installation & repair",
  "Outlets, switches & wiring",
  "Light fixtures & outdoor lighting",
  "Generators & backup power"
]
href: "/services/residential"
buttonLabel: "View Residential Services"
```

**Card 2 — Commercial**
```
icon: <Building2 /> from lucide-react
heading: "Commercial"
blurb: "Reliable electrical work for businesses, landlords, and contractors across Placer County."
bullets: [
  "Tenant improvements & build-outs",
  "Commercial panel installation & repair",
  "EV charging stations for business",
  "Lighting upgrades & outdoor lighting",
  "Generator & backup power systems"
]
href: "/services/commercial"
buttonLabel: "View Commercial Services"
```

**Card 3 — Industrial**
```
icon: <Factory /> from lucide-react
heading: "Industrial"
blurb: "High-capacity electrical systems and maintenance for industrial facilities."
bullets: [
  "Industrial panel & distribution work",
  "Motor & equipment hookups",
  "Wire installation & repair",
  "Generator & transfer switch installation",
  "Code compliance & inspections"
]
href: "/services/industrial"
buttonLabel: "View Industrial Services"
```

### Service Area Strip
- Full-width dark band (`bg-brand-dark text-white`) below the cards
- Single line of text, center-aligned:
  `"Serving Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville · Lincoln · Loomis · Penryn · Meadow Vista"`
- `py-4 text-sm tracking-wide`

### Bottom CTA
Reuse `<CtaBand />` with these props:
```
heading: "Not sure which service you need?"
subtext: "Just call — Stan will point you in the right direction."
button1: { label: "Call (530) 277-7016", href: "tel:5302777016", variant: "outline" }
button2: { label: "Send a Message", href: "/contact", variant: "primary" }
```

---

## Phase 4A Done When

- [ ] All three component files exist and export correctly with no TypeScript errors
- [ ] `/services` renders the page header, three cards in a responsive grid, service area strip, and CTA band
- [ ] All three card buttons link to the correct detail page routes (pages will be empty stubs until 4B/4C/4D)
- [ ] `<ServicesSubNav />` renders without errors (will be tested fully in 4B)
- [ ] `<ServiceSection />` renders without errors (will be tested fully in 4B)
- [ ] Hub page metadata is set and visible in `<head>`
- [ ] `npm run build` passes with zero errors



# Phase 4B — Services: Residential Page

**Objective:** Build the full `/services/residential` page using the components from Phase 4A.

**Prerequisites:** Phase 4A must be complete. `<ServicesSubNav />`, `<ServiceSection />`, and `<CtaBand />` must exist and work.

---

## File
`app/services/residential/page.tsx`

---

## Metadata
```ts
export const metadata = {
  title: "Residential Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Licensed residential electrician serving Auburn, CA & Placer County. Panel upgrades, EV charger installation, wiring, outlets, generators, lighting & more. Call (530) 277-7016.",
  openGraph: {
    title: "Residential Electrical Services in Auburn, CA | Go-Run Electric",
    description: "Panel upgrades, EV chargers, wiring, outlets, generators & lighting. Licensed electrician Stan Gorun serves Auburn & Placer County. LIC #1127085.",
    images: ["/og-image.jpg"],
  },
};
```

---

## JSON-LD Schema

Inject at the top of the page inside a `<script type="application/ld+json">`:
```ts
import { electricianSchema, servicesBreadcrumb } from "@/lib/schema";
// Inject both electricianSchema and servicesBreadcrumb("residential")
```

---

## Page Layout Structure

```
<PageHeader />           ← H1 + intro paragraph
<ServicesSubNav />       ← sticky, from Phase 4A
<main>
  <Section group 1: Panel & Breaker Services>
    <ServiceSection /> × 2
    <InlineCTA />
  <Section group 2: Wiring, Outlets & Switches>
    <ServiceSection /> × 4
    <InlineCTA />
  <Section group 3: EV Chargers & Generators>
    <ServiceSection /> × 2
    <InlineCTA />
  <Section group 4: Lighting>
    <ServiceSection /> × 2
    <InlineCTA />
  <Section group 5: Doorbells>
    <ServiceSection /> × 1
</main>
<CtaBand />              ← page bottom
```

---

## Page Header

```
H1: "Residential Electrical Services in Auburn, CA"

Intro paragraph:
"Go-Run Electric provides complete residential electrical services for homeowners throughout 
Auburn, CA and Placer County. Whether you need a panel upgraded, an EV charger installed, 
or a faulty outlet repaired, owner Stan Gorun handles every job personally with care and 
attention to detail. Licensed electrician, LIC #1127085. Call (530) 277-7016 for a free estimate."
```

- H1: display font, `brand.green`, large
- Intro: body font, muted, max-width readable line length (`max-w-2xl`)
- LIC badge pill below intro: `"LIC #1127085 | Licensed & Insured"`

---

## `<ServicesSubNav />` — render immediately below page header

---

## Section Group 1 — Panel & Breaker Services

H2: `"Panel & Breaker Services"` — `brand.green`, display font, `text-2xl`, `mt-12 mb-6`

### ServiceSection 1
```
id: "panel-installation-repair"
heading: "Electric Panel Installation & Repair"
body: "Your electrical panel is the heart of your home's power system. Go-Run Electric 
installs new panels for homes undergoing additions, remodels, or service upgrades — and 
handles full replacements when an aging panel is no longer safe or sufficient. If your 
panel is tripping breakers frequently, running hot, or simply can't keep up with modern 
electrical demands, Stan will diagnose the issue and recommend the right solution. All 
panel work is permitted and inspected to California code."
verifiedLabel: "Electric panel installation · Electric panel repair"
```

### ServiceSection 2
```
id: "circuit-breaker"
heading: "Circuit Breaker Installation & Repair"
body: "A tripping breaker is often a warning sign — of an overloaded circuit, a failing 
breaker, or a wiring issue deeper in the system. Go-Run Electric installs new breakers 
when adding circuits for appliances, additions, or EV chargers, and replaces worn or 
faulty breakers to restore reliable protection to your home. Don't ignore a breaker that 
keeps tripping — it's your panel telling you something needs attention."
verifiedLabel: "Circuit breaker installation · Circuit breaker repair"
```

### Inline CTA after this group
```tsx
<p className="text-sm text-brand-muted mt-6">
  Questions about panel or breaker work?{" "}
  <a href="tel:5302777016" className="text-brand-green font-semibold hover:underline">
    Call (530) 277-7016
  </a>
</p>
```

---

## Section Group 2 — Wiring, Outlets & Switches

H2: `"Wiring, Outlets & Switches"`

### ServiceSection 3
```
id: "wire-installation-repair"
heading: "Wire Installation & Repair"
body: "Proper wiring is the foundation of a safe home. Go-Run Electric runs new circuits 
for additions, remodels, and new appliances, and diagnoses and repairs damaged, outdated, 
or improperly installed wiring. Older homes with aluminum wiring or knob-and-tube systems 
are a particular specialty — Stan can assess the risk and recommend the safest, most 
cost-effective path forward. All wire work is done cleanly, routed correctly, and left 
ready for inspection."
verifiedLabel: "Wire installation · Wire repair"
```

### ServiceSection 4
```
id: "outlet-installation-repair"
heading: "Outlet Installation & Repair"
body: "Whether you need more outlets in the kitchen, a dedicated 20-amp circuit for a 
new appliance, a USB outlet in the bedroom, or a GFCI outlet in a wet location, Go-Run 
Electric installs them correctly and to code. Faulty outlets — ones that spark, feel warm, 
or don't hold a plug securely — are a fire hazard and should be replaced promptly. 
Same-day repairs available in most cases."
verifiedLabel: "Outlet installation · Outlet repair"
```

### ServiceSection 5
```
id: "switch-installation-repair"
heading: "Switch Installation & Repair"
body: "From a simple dimmer swap to a multi-location smart switch install, Go-Run Electric 
handles all types of switch work. If a switch is buzzing, warm to the touch, or no longer 
controlling the fixture it should, it's time for a replacement. Stan installs standard 
switches, dimmers, motion-activated switches, and smart home-compatible switches cleanly 
and correctly."
verifiedLabel: "Switch installation · Switch repair"
```

### ServiceSection 6
```
id: "electric-installation-replacement"
heading: "Electric Installation or Replacement"
body: "Adding a new appliance, HVAC system, hot tub, or other electrical device to your 
home? Go-Run Electric handles the dedicated circuit installation, proper wire sizing, and 
device hookup to ensure your new equipment runs safely and efficiently. Replacing an old 
appliance with a new one that has different power requirements? Stan makes sure the wiring 
matches before anything gets connected."
verifiedLabel: "Electric installation or replacement"
```

### Inline CTA
```
"Need wiring, outlet, or switch work? Call (530) 277-7016"
```

---

## Section Group 3 — EV Chargers & Generators

H2: `"EV Chargers & Generators"`

### ServiceSection 7
```
id: "ev-charger"
heading: "EV Charger Installation & Repair"
body: "Driving electric? Go-Run Electric installs Level 2 EV charging stations (240V) in 
your garage or driveway so you can charge overnight at full speed — no more waiting on a 
slow 120V outlet. Stan handles the dedicated circuit, panel capacity check, conduit run, 
and charger mounting from start to finish, including any permits required. Already have an 
EV charger that's not working properly? We diagnose and repair those too."
verifiedLabel: "Electric vehicle charging station installation · Electric vehicle charging station repair"
```

### ServiceSection 8
```
id: "generator"
heading: "Generator Installation & Repair"
body: "A whole-home standby generator or a properly wired portable generator hookup can 
make the difference between a minor inconvenience and a serious problem during a power 
outage. Go-Run Electric installs manual and automatic transfer switches, connects generators 
to your home's panel safely, and ensures the setup meets all safety codes. If your existing 
generator isn't starting or running correctly, Stan provides repair services to get it back 
in reliable shape before the next outage."
verifiedLabel: "Generator installation · Generator repair"
```

### Inline CTA
```
"Questions about EV charger or generator installation? Call (530) 277-7016"
```

---

## Section Group 4 — Lighting

H2: `"Lighting"`

### ServiceSection 9
```
id: "light-fixture"
heading: "Light Fixture Installation & Repair"
body: "New fixtures can completely transform the look and feel of a room — and properly 
installed fixtures are safer and more efficient. Go-Run Electric installs recessed lighting, 
pendant lights, chandeliers, ceiling fans with lights, vanity fixtures, and any other light 
fixture you need. If an existing fixture is flickering, buzzing, or simply dead, Stan will 
diagnose whether it's the fixture, the switch, or the wiring and fix it correctly."
verifiedLabel: "Light fixture installation · Light fixture repair"
```

### ServiceSection 10
```
id: "outdoor-lighting"
heading: "Outdoor Lighting Installation"
body: "Outdoor lighting improves your home's curb appeal, safety, and security. Go-Run 
Electric installs pathway lights, porch and entry lights, flood lights, motion-sensor 
security lights, and low-voltage landscape lighting systems for Auburn-area homes. All 
outdoor work uses weatherproof fixtures and properly rated wiring to ensure lasting, safe 
performance through California's seasons."
verifiedLabel: "Outdoor lighting installation"
```

### Inline CTA
```
"Ready to upgrade your home's lighting? Call (530) 277-7016"
```

---

## Section Group 5 — Doorbells

H2: `"Doorbells"`

### ServiceSection 11
```
id: "doorbell"
heading: "Doorbell Installation & Repair"
body: "Whether you're upgrading to a Ring or Nest video doorbell, adding a doorbell to a 
home that doesn't have one, or replacing a broken wired doorbell system, Go-Run Electric 
handles the wiring cleanly and correctly. Video doorbells often require a dedicated 
transformer or wiring upgrade — Stan checks your existing setup and makes sure your new 
doorbell has the power it needs to work reliably."
verifiedLabel: "Doorbell installation · Doorbell repair"
```

---

## Bottom CTA Block

Use `<CtaBand />` component with:
```
heading: "Ready to book a residential electrician in Auburn, CA?"
subtext: "Call for a free estimate or fill out our contact form — we respond fast."
button1: { label: "Call (530) 277-7016", href: "tel:5302777016", variant: "outline" }
button2: { label: "Request a Free Estimate", href: "/contact", variant: "primary" }
email: "gorunelectric@gmail.com"
```

---

## Phase 4B Done When

- [ ] `/services/residential` renders all 5 section groups with correct H2/H3 hierarchy
- [ ] `<ServicesSubNav />` is sticky and highlights "Residential" as active
- [ ] All 11 `<ServiceSection />` blocks render with body copy and verified labels
- [ ] All 4 inline CTAs render with working `tel:` links
- [ ] Bottom CTA band renders correctly
- [ ] JSON-LD breadcrumb schema injected in `<head>`
- [ ] Metadata title and description are correct
- [ ] `npm run build` passes with zero errors



# Phase 4C — Services: Commercial Page

**Objective:** Build the full `/services/commercial` page using the components from Phase 4A.

**Prerequisites:** Phase 4A must be complete. Mirror the structure of Phase 4B exactly — same layout pattern, same component usage, different content.

---

## File
`app/services/commercial/page.tsx`

---

## Metadata
```ts
export const metadata = {
  title: "Commercial Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Commercial electrician serving Auburn, CA & Placer County. Tenant improvements, panel work, EV charging stations, lighting upgrades, generators & more. LIC #1127085. Call (530) 277-7016.",
  openGraph: {
    title: "Commercial Electrical Services in Auburn, CA | Go-Run Electric",
    description: "Tenant improvements, commercial panels, EV charging, lighting & generators. Licensed electrician serving Auburn & Placer County. LIC #1127085.",
    images: ["/og-image.jpg"],
  },
};
```

---

## JSON-LD Schema

```ts
import { electricianSchema, servicesBreadcrumb } from "@/lib/schema";
// Inject both electricianSchema and servicesBreadcrumb("commercial")
```

---

## Page Header

```
H1: "Commercial Electrical Services in Auburn, CA"

Intro paragraph:
"Go-Run Electric works with local businesses, property owners, and general contractors on 
commercial electrical projects throughout Auburn, CA and Placer County. From tenant 
improvements and panel upgrades to EV charging station installations and lighting retrofits, 
Stan provides reliable, code-compliant work that keeps your project on schedule. 
Licensed electrician, LIC #1127085. Call (530) 277-7016 for a commercial estimate."
```

---

## `<ServicesSubNav />` — render immediately below page header
Active link: "Commercial"

---

## Section Group 1 — Panels & Power Distribution

H2: `"Panels & Power Distribution"`

### ServiceSection 1
```
id: "commercial-panel"
heading: "Commercial Panel Installation & Upgrades"
body: "Commercial spaces have unique and demanding power requirements — restaurants, retail 
stores, office buildings, and medical facilities all need panels sized and configured for 
their specific loads. Go-Run Electric installs new commercial panels and upgrades existing 
ones to handle additional equipment, tenant improvements, or growing demand. All work is 
coordinated with your general contractor, inspectors, and the utility provider to keep 
your project moving."
verifiedLabel: "Electric panel installation · Electric panel repair"
```

### ServiceSection 2
```
id: "commercial-circuit-breaker"
heading: "Circuit Breaker Work for Commercial"
body: "Commercial breaker panels take more abuse than residential ones — higher loads, more 
circuits, and longer operating hours. Go-Run Electric installs new breakers when adding 
capacity for new equipment or tenant improvements, and replaces failing breakers before 
they become a liability. If you're experiencing nuisance trips in your commercial space, 
Stan will diagnose the root cause rather than just resetting the breaker."
verifiedLabel: "Circuit breaker installation · Circuit breaker repair"
```

### Inline CTA
```
"Need commercial panel or breaker work? Call (530) 277-7016"
```

---

## Section Group 2 — Wiring & Devices

H2: `"Wiring & Devices"`

### ServiceSection 3
```
id: "tenant-improvements"
heading: "Tenant Improvements & Build-Out Wiring"
body: "Bringing a new tenant into a commercial space or building out a new location? 
Go-Run Electric handles all electrical aspects of commercial tenant improvements — new 
circuits, panel work, device installation, and final inspection coordination. Stan works 
cleanly and on schedule, understanding that construction timelines have real costs when 
they slip. Whether you're finishing a restaurant kitchen, a retail storefront, or a 
professional office, Go-Run Electric delivers code-compliant work that passes the first time."
verifiedLabel: "Wire installation · Electric installation or replacement"
```

### ServiceSection 4
```
id: "commercial-outlets-switches"
heading: "Commercial Outlet & Switch Installation"
body: "Adding workstations, point-of-sale systems, kitchen equipment, or any other devices 
to your commercial space requires properly rated outlets and circuits. Go-Run Electric 
installs commercial-grade outlets, GFCI protection in required locations, dedicated circuits 
for high-draw equipment, and switch systems for commercial lighting control. All device work 
is installed to NEC code and ready for inspection."
verifiedLabel: "Outlet installation · Switch installation"
```

### Inline CTA
```
"Questions about tenant improvements or commercial wiring? Call (530) 277-7016"
```

---

## Section Group 3 — Lighting

H2: `"Commercial Lighting"`

### ServiceSection 5
```
id: "commercial-lighting"
heading: "Commercial Lighting Upgrades"
body: "LED lighting retrofits are one of the highest-ROI upgrades a commercial property 
owner can make — lower energy bills, less maintenance, and better light quality for 
employees and customers. Go-Run Electric handles full commercial lighting retrofits, new 
fixture installation for build-outs and remodels, and outdoor security and signage lighting 
for businesses throughout Auburn and Placer County."
verifiedLabel: "Light fixture installation · Outdoor lighting installation"
```

### Inline CTA
```
"Ready to upgrade your commercial lighting? Call (530) 277-7016"
```

---

## Section Group 4 — EV Charging & Generators

H2: `"EV Charging & Generators"`

### ServiceSection 6
```
id: "commercial-ev-charger"
heading: "Commercial EV Charging Station Installation"
body: "EV charging is increasingly becoming an expected amenity for customers and employees. 
Go-Run Electric installs commercial-grade Level 2 EV charging stations with the dedicated 
circuits and panel capacity to support them reliably. Whether you're adding one charger to 
a small parking lot or planning a multi-station setup for a larger property, Stan assesses 
your existing electrical infrastructure and designs a solution that works."
verifiedLabel: "Electric vehicle charging station installation · Electric vehicle charging station repair"
```

### ServiceSection 7
```
id: "commercial-generator"
heading: "Commercial Generator & Backup Power"
body: "A power outage shouldn't shut down your business. Go-Run Electric installs commercial 
standby generators and automatic transfer switches that keep your critical systems — 
refrigeration, security, lighting, point-of-sale — running when the grid goes down. Stan 
sizes the generator correctly for your load and ensures the transfer switch is installed 
safely and to code."
verifiedLabel: "Generator installation · Generator repair"
```

### Inline CTA
```
"Questions about commercial EV chargers or generators? Call (530) 277-7016"
```

---

## Bottom CTA Block

```
heading: "Need a commercial electrician in Auburn or Placer County?"
subtext: "Call for a free commercial estimate — we work around your schedule."
button1: { label: "Call (530) 277-7016", href: "tel:5302777016", variant: "outline" }
button2: { label: "Request a Commercial Quote", href: "/contact", variant: "primary" }
email: "gorunelectric@gmail.com"
```

---

## Phase 4C Done When

- [ ] `/services/commercial` renders all 4 section groups with correct H2/H3 hierarchy
- [ ] `<ServicesSubNav />` highlights "Commercial" as active
- [ ] All 7 `<ServiceSection />` blocks render with body copy and verified labels
- [ ] All inline CTAs have working `tel:` links
- [ ] Bottom CTA band renders correctly
- [ ] JSON-LD breadcrumb schema injected in `<head>`
- [ ] Metadata is correct
- [ ] `npm run build` passes with zero errors


# Phase 4D — Services: Industrial Page

**Objective:** Build the full `/services/industrial` page using the components from Phase 4A.

**Prerequisites:** Phase 4A must be complete. Mirror the structure of 4B and 4C exactly — same layout pattern, same component usage, different content.

---

## File
`app/services/industrial/page.tsx`

---

## Metadata
```ts
export const metadata = {
  title: "Industrial Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Industrial electrician serving Auburn, CA & Placer County. Panel & distribution work, motor hookups, high-capacity wiring, generator systems & more. LIC #1127085. Call (530) 277-7016.",
  openGraph: {
    title: "Industrial Electrical Services in Auburn, CA | Go-Run Electric",
    description: "Industrial panels, motor hookups, wiring, generators & backup power. Licensed electrician serving Auburn & Placer County. LIC #1127085.",
    images: ["/og-image.jpg"],
  },
};
```

---

## JSON-LD Schema

```ts
import { electricianSchema, servicesBreadcrumb } from "@/lib/schema";
// Inject both electricianSchema and servicesBreadcrumb("industrial")
```

---

## Page Header

```
H1: "Industrial Electrical Services in Auburn, CA"

Intro paragraph:
"Go-Run Electric provides electrical installation and repair services for industrial 
facilities in Auburn, CA and the surrounding Placer County region. From high-capacity 
panel and distribution work to motor hookups and generator systems, Stan brings the same 
attention to detail and commitment to code compliance to industrial jobs that he brings 
to every project. Licensed electrician, LIC #1127085. Call (530) 277-7016 to discuss 
your facility's needs."
```

---

## `<ServicesSubNav />` — render immediately below page header
Active link: "Industrial"

---

## Section Group 1 — Panel & Distribution Systems

H2: `"Panel & Distribution Systems"`

### ServiceSection 1
```
id: "industrial-panel"
heading: "Industrial Panel Installation & Distribution Work"
body: "Industrial facilities require robust electrical infrastructure built for sustained 
high loads. Go-Run Electric installs and maintains main distribution panels, sub-panels, 
and disconnect switches properly sized for industrial environments. All distribution work 
is designed with load balancing, future capacity, and code compliance in mind — because 
cutting corners on industrial power infrastructure creates expensive and dangerous 
problems down the line."
verifiedLabel: "Electric panel installation · Electric panel repair"
```

### ServiceSection 2
```
id: "industrial-circuit-breaker"
heading: "Industrial Circuit Breaker Work"
body: "Industrial-grade breakers protect expensive equipment and the people who work around 
it. Go-Run Electric installs appropriately rated breakers for industrial loads and replaces 
failing or undersized breakers before they cause equipment damage or downtime. If you're 
adding new equipment that requires additional circuit protection, Stan ensures the breaker 
sizing, wire gauge, and panel capacity all match the new load correctly."
verifiedLabel: "Circuit breaker installation · Circuit breaker repair"
```

### Inline CTA
```
"Questions about industrial panel or distribution work? Call (530) 277-7016"
```

---

## Section Group 2 — Wiring & Equipment Hookups

H2: `"Wiring & Equipment Hookups"`

### ServiceSection 3
```
id: "industrial-wiring"
heading: "Industrial Wire Installation & Repair"
body: "Industrial wiring requires proper sizing, conduit selection, and installation 
technique to handle the demands of motors, compressors, CNC equipment, and other high-draw 
machinery. Go-Run Electric runs new circuits for equipment additions and facility expansions, 
and diagnoses and repairs damaged or degraded industrial wiring. All conduit work is run 
cleanly and labeled clearly so your facility's electrical system stays maintainable over time."
verifiedLabel: "Wire installation · Wire repair"
```

### ServiceSection 4
```
id: "motor-equipment-hookups"
heading: "Motor & Equipment Hookups"
body: "Adding new equipment to your facility? Go-Run Electric handles 3-phase motor 
connections, equipment hookups, and dedicated circuit installations for industrial machinery. 
Stan verifies voltage requirements, wire sizing, and disconnect placement before making 
connections — because improper hookups void warranties, damage equipment, and create safety 
hazards. If you're replacing existing equipment, he also handles the disconnection and 
removal of old wiring safely."
verifiedLabel: "Electric installation or replacement"
```

### Inline CTA
```
"Need industrial wiring or equipment hookups? Call (530) 277-7016"
```

---

## Section Group 3 — Generators & Backup Power

H2: `"Generators & Backup Power"`

### ServiceSection 5
```
id: "industrial-generator"
heading: "Industrial Generator & Transfer Switch Installation"
body: "Industrial operations can't afford unplanned downtime. Go-Run Electric installs 
industrial standby generators and automatic transfer switches to keep your facility 
operational during grid outages. Stan sizes the generator to your facility's critical 
load requirements and installs the transfer switch in compliance with NEC and local codes. 
Existing backup system not performing reliably? Go-Run Electric provides diagnostic and 
repair services for industrial generator systems as well."
verifiedLabel: "Generator installation · Generator repair"
```

### Inline CTA
```
"Questions about industrial generator or backup power? Call (530) 277-7016"
```

---

## Section Group 4 — Repairs & Maintenance

H2: `"Repairs & Maintenance"`

### ServiceSection 6
```
id: "industrial-repair"
heading: "Industrial Electrical Repair"
body: "When something goes wrong in an industrial electrical system, fast diagnosis and 
reliable repair matters. Go-Run Electric provides troubleshooting and repair services for 
industrial electrical problems — from tracing a dead circuit in a large panel to diagnosing 
intermittent equipment failures. Stan works efficiently to minimize downtime and documents 
his findings clearly so you understand exactly what was wrong and what was done to fix it."
verifiedLabel: "Electric repair · Wire repair"
```

---

## Bottom CTA Block

```
heading: "Have an industrial electrical project in Placer County?"
subtext: "Call to discuss your facility's requirements and get a free estimate."
button1: { label: "Call (530) 277-7016", href: "tel:5302777016", variant: "outline" }
button2: { label: "Request an Industrial Quote", href: "/contact", variant: "primary" }
email: "gorunelectric@gmail.com"
```

---

## Phase 4D Done When

- [ ] `/services/industrial` renders all 4 section groups with correct H2/H3 hierarchy
- [ ] `<ServicesSubNav />` highlights "Industrial" as active
- [ ] All 6 `<ServiceSection />` blocks render with body copy and verified labels
- [ ] All inline CTAs have working `tel:` links
- [ ] Bottom CTA band renders correctly
- [ ] JSON-LD breadcrumb schema injected in `<head>`
- [ ] Metadata is correct
- [ ] `npm run build` passes with zero errors

---

## Cross-Phase Verification (run after 4A + 4B + 4C + 4D are all complete)

- [ ] Navigating between all four services routes works correctly via `<ServicesSubNav />`
- [ ] The active link highlights correctly on each page
- [ ] `/services` hub card buttons all link to the correct detail pages
- [ ] `/services` hub page does NOT render `<ServicesSubNav />` (sub-nav is only for detail pages)
- [ ] All anchor links (`/services/residential#panel-installation-repair` etc.) scroll to correct sections
- [ ] All four pages have unique `<title>` and meta descriptions
- [ ] All four pages have JSON-LD injected and valid (check via browser devtools → Elements → head)
- [ ] Lighthouse SEO score 100 on all four pages
- [ ] `npm run build` passes with zero TypeScript errors across all four files