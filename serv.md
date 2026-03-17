# Phase 4 — Services Page (Detailed Spec)
**File:** `app/services/page.tsx`  
**Route:** `/services`  
**Source of truth:** Verified services from Go-Run Electric's Yelp listing

---

## Page Metadata

```ts
export const metadata = {
  title: "Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Licensed electrician serving Auburn, CA & Placer County. Panel installation & repair, EV charger installation, wire repair, light fixtures, generators, outlets & more. Call (530) 277-7016.",
  openGraph: {
    title: "Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Panel upgrades, EV charger installation, generator work, wire repair & more. Licensed electrician Stan Gorun serves Auburn, Rocklin, Roseville & Placer County.",
    images: ["/og-image.jpg"],
  },
};
```

---

## Page Structure

### Page Header
- H1: **"Electrical Services in Auburn, CA"**
- Intro paragraph (use this copy verbatim):
  > "Go-Run Electric provides a full range of electrical installation and repair services for residential, commercial, and industrial clients throughout Auburn, CA and Placer County. Every job is handled personally by owner Stan Gorun, a licensed California electrician (LIC #1127085) with over 8 years of experience. Call (530) 277-7016 for a free estimate."

---

## Service Categories

Organize all 21 Yelp-verified services into the three sections below. Each service gets an H3, a 2-sentence description, and both the install and repair variant (where applicable) grouped together.

---

### Section 1 — H2: "Residential Electrical Services"

Intro line: "From panel upgrades to EV chargers, Go-Run Electric handles all the electrical needs of Auburn-area homeowners."

#### H3: Electric Panel Installation & Repair
> "Whether you need a new panel installed for a remodel or an upgraded service to handle modern electrical loads, Stan handles the full job — permits, installation, and inspection. Panel repairs are diagnosed and fixed fast to get your home's power back to normal."
- ✅ Verified services: Electric panel installation · Electric panel repair

#### H3: Circuit Breaker Installation & Repair
> "A tripping or faulty breaker is often a sign of an overloaded circuit or a failing component. Go-Run Electric installs new breakers and replaces damaged ones to keep your home safe and your panel running reliably."
- ✅ Verified services: Circuit breaker installation · Circuit breaker repair

#### H3: Wire Installation & Repair
> "From new circuit runs for additions and remodels to diagnosing and repairing damaged or outdated wiring, Stan provides clean, code-compliant wire work you can trust. Proper wiring is the foundation of a safe home — don't leave it to chance."
- ✅ Verified services: Wire installation · Wire repair

#### H3: Outlet & Switch Installation and Repair
> "Need more outlets in the kitchen, a USB outlet in the bedroom, or a faulty switch replaced? Go-Run Electric installs and repairs all types of outlets and switches quickly, cleanly, and up to code."
- ✅ Verified services: Outlet installation · Outlet repair · Switch installation · Switch repair

#### H3: EV Charger Installation & Repair
> "Add a Level 2 EV charging station to your garage for fast, convenient overnight charging — no more relying on a slow 120V plug. Stan handles permitting, dedicated circuit installation, and charger mounting from start to finish. Existing EV charger not working? We diagnose and repair those too."
- ✅ Verified services: Electric vehicle charging station installation · Electric vehicle charging station repair

#### H3: Light Fixture Installation & Repair
> "Upgrade your home's look and efficiency with new recessed lighting, pendant lights, chandeliers, ceiling fans, or any other fixture. Go-Run Electric installs and repairs all types of light fixtures quickly and safely."
- ✅ Verified services: Light fixture installation · Light fixture repair

#### H3: Outdoor Lighting Installation
> "Improve curb appeal, safety, and security with professionally installed outdoor lighting. Stan installs pathway lights, flood lights, porch lights, and landscape lighting systems for Auburn-area homes."
- ✅ Verified service: Outdoor lighting installation

#### H3: Doorbell Installation & Repair
> "Whether you're upgrading to a smart video doorbell or replacing a broken wired doorbell, Go-Run Electric handles the wiring and installation cleanly and correctly."
- ✅ Verified services: Doorbell installation · Doorbell repair

#### H3: Generator Installation & Repair
> "Keep your home powered during outages with a standby or portable generator hookup. Stan installs transfer switches and connects generators safely to your home's electrical system, and provides repair services when your generator isn't performing."
- ✅ Verified services: Generator installation · Generator repair

#### H3: Electric Installation or Replacement
> "Need a new appliance, HVAC unit, or other electrical device wired in? Go-Run Electric handles the installation and replacement of all types of electrical equipment, ensuring proper connections and code compliance."
- ✅ Verified service: Electric installation or replacement

---

### Section 2 — H2: "Commercial Electrical Services"

Intro line: "Go-Run Electric works with local businesses, landlords, and contractors on commercial electrical projects of all sizes across Placer County."

Apply the same service list to a commercial context. Use this framing for each:

#### H3: Commercial Panel Installation & Upgrades
> "Restaurants, retail spaces, and office buildings all have unique power demands. Stan installs and upgrades commercial panels to handle the loads your business requires, coordinating with your contractor and local inspectors throughout the process."

#### H3: Circuit & Wiring for Commercial Spaces
> "New tenant improvements, office build-outs, or equipment additions all require proper circuit planning and wiring. Go-Run Electric provides clean, code-compliant commercial wiring work that passes inspection the first time."

#### H3: Commercial Lighting
> "Upgrade your commercial space with energy-efficient LED lighting, new fixture installations, or outdoor signage and security lighting. Better lighting improves the experience for employees and customers alike."

#### H3: EV Charger Stations for Business
> "Add EV charging as an amenity for customers or employees. Go-Run Electric installs commercial-grade Level 2 charging stations with the dedicated circuits and panel capacity to support them."

#### H3: Generator & Backup Power
> "Don't let a power outage shut down your business. Stan installs commercial generators and transfer switches to keep critical systems running when the grid goes down."

#### H3: Outlet, Switch & Device Installation
> "Whether it's adding outlets for a new workstation layout or replacing worn commercial switches and receptacles, Go-Run Electric handles all commercial device work quickly and to code."

---

### Section 3 — H2: "Industrial Electrical Services"

Intro line: "Go-Run Electric provides electrical installation and repair services for industrial facilities in Auburn and the greater Placer County area."

#### H3: Industrial Panel & Distribution Work
> "High-demand industrial environments require robust electrical infrastructure. Stan installs and maintains main distribution panels, sub-panels, and disconnect switches sized for industrial loads."

#### H3: Wire Installation & Repair for Industrial
> "Industrial facilities require proper wire sizing, conduit runs, and junction box work to handle the demands of motors, equipment, and machinery. Go-Run Electric provides proper installations built to last."

#### H3: Motor & Equipment Hookups
> "New equipment being added to your facility? Go-Run Electric handles 3-phase connections, motor wiring, and equipment hookups with attention to load balancing and code compliance."

#### H3: Generator & Backup Systems
> "Industrial operations can't afford downtime. Stan installs industrial backup generators and automatic transfer switches to keep your facility operational during outages."

---

## Full Verified Services List (21 services — use for schema markup)

> This list comes directly from Go-Run Electric's Yelp listing — "Verified by Business."  
> Use these exact names in the JSON-LD `hasOfferCatalog` schema.

```
Circuit breaker installation
Circuit breaker repair
Doorbell installation
Doorbell repair
Electric installation or replacement
Electric panel installation
Electric panel repair
Electric repair
Wire installation
Wire repair
Electric vehicle charging station installation
Electric vehicle charging station repair
Generator installation
Generator repair
Light fixture installation
Light fixture repair
Outdoor lighting installation
Outlet installation
Outlet repair
Switch installation
Switch repair
```

---

## JSON-LD Schema Addition for Services Page

Add this to the existing `electricianSchema` in `lib/schema.ts`, or inject separately on the services page:

```ts
export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "Go-Run Electric",
  "url": "https://www.gorunelectric.com/services",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Electrical Services",
    "itemListElement": [
      "Circuit breaker installation",
      "Circuit breaker repair",
      "Doorbell installation",
      "Doorbell repair",
      "Electric installation or replacement",
      "Electric panel installation",
      "Electric panel repair",
      "Electric repair",
      "Wire installation",
      "Wire repair",
      "Electric vehicle charging station installation",
      "Electric vehicle charging station repair",
      "Generator installation",
      "Generator repair",
      "Light fixture installation",
      "Light fixture repair",
      "Outdoor lighting installation",
      "Outlet installation",
      "Outlet repair",
      "Switch installation",
      "Switch repair"
    ].map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": name } }))
  }
}
```

---

## Service Area Section

- H2: "Serving Auburn, CA and Surrounding Areas"
- Copy: "Go-Run Electric is based in Auburn, CA and serves residential, commercial, and industrial clients throughout Placer County and the surrounding foothills. If you're unsure whether we cover your area, just call — we're happy to help."
- Render cities as styled chips or a comma row:

```
Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville · Lincoln · Loomis · Penryn · Meadow Vista · Auburn Lake Trails
```

---

## Page Bottom CTA

Reuse `<CtaBand />` component (built in Phase 3):
- Heading: "Ready to Book a Service?"
- Subtext: "Call for a free estimate or fill out our contact form — we respond fast."
- Buttons: "Call (530) 277-7016" (tel: link) + "Request a Quote →" (→ `/contact`)

---

## SEO Notes for Codex

- Every H3 service name should naturally contain the keyword (e.g., "EV Charger Installation & Repair" not just "Charging")
- Each section should have a unique inline CTA — don't rely only on the bottom CTA band
- The 21 service names from Yelp are the exact strings Google already associates with this business — use them verbatim in headings and copy where natural
- The `hasOfferCatalog` schema signals to Google exactly what services this business offers, which strengthens appearance in service-specific local searches