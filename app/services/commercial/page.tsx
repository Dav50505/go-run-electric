import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import ServiceAccordionGroup from "@/components/services/ServiceAccordionGroup";
import type { ServiceSectionProps } from "@/components/services/ServiceSection";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServicesSubNav from "@/components/services/ServicesSubNav";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commercial Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Commercial electrician serving Auburn, CA & Placer County. Tenant improvements, panel work, EV charging stations, lighting upgrades, generators & more. LIC #1127085. Call (530) 277-7016.",
  alternates: {
    canonical: "/services/commercial",
  },
  openGraph: {
    title: "Commercial Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Tenant improvements, commercial panels, EV charging, lighting & generators. Licensed electrician serving Auburn & Placer County. LIC #1127085.",
    type: "website",
    siteName: siteConfig.businessName,
    images: [
      {
        url: siteConfig.ogImagePath,
        alt: "Go-Run Electric branded social preview for commercial electrical services in Auburn, CA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Commercial electrician serving Auburn, CA & Placer County. Tenant improvements, panel work, EV charging stations, lighting upgrades, generators & more. LIC #1127085. Call (530) 277-7016.",
    images: [siteConfig.ogImagePath],
  },
};

type CommercialGroup = {
  title: string;
  sections: ServiceSectionProps[];
  ctaText: string;
};

const commercialGroups: CommercialGroup[] = [
  {
    title: "Panels & Power Distribution",
    sections: [
      {
        id: "commercial-panel",
        heading: "Commercial Panel Installation & Upgrades",
        body: "Commercial spaces have unique and demanding power requirements — restaurants, retail stores, office buildings, and medical facilities all need panels sized and configured for their specific loads. Go-Run Electric installs new commercial panels and upgrades existing ones to handle additional equipment, tenant improvements, or growing demand. All work is coordinated with your general contractor, inspectors, and the utility provider to keep your project moving.",
        verifiedLabel: "Electric panel installation · Electric panel repair",
      },
      {
        id: "commercial-circuit-breaker",
        heading: "Circuit Breaker Work for Commercial",
        body: "Commercial breaker panels take more abuse than residential ones — higher loads, more circuits, and longer operating hours. Go-Run Electric installs new breakers when adding capacity for new equipment or tenant improvements, and replaces failing breakers before they become a liability. If you're experiencing nuisance trips in your commercial space, Stan will diagnose the root cause rather than just resetting the breaker.",
        verifiedLabel: "Circuit breaker installation · Circuit breaker repair",
      },
    ],
    ctaText: "Need commercial panel or breaker work? Call (530) 277-7016",
  },
  {
    title: "Wiring & Devices",
    sections: [
      {
        id: "tenant-improvements",
        heading: "Tenant Improvements & Build-Out Wiring",
        body: "Bringing a new tenant into a commercial space or building out a new location? Go-Run Electric handles all electrical aspects of commercial tenant improvements — new circuits, panel work, device installation, and final inspection coordination. Stan works cleanly and on schedule, understanding that construction timelines have real costs when they slip. Whether you're finishing a restaurant kitchen, a retail storefront, or a professional office, Go-Run Electric delivers code-compliant work that passes the first time.",
        verifiedLabel: "Wire installation · Electric installation or replacement",
      },
      {
        id: "commercial-outlets-switches",
        heading: "Commercial Outlet & Switch Installation",
        body: "Adding workstations, point-of-sale systems, kitchen equipment, or any other devices to your commercial space requires properly rated outlets and circuits. Go-Run Electric installs commercial-grade outlets, GFCI protection in required locations, dedicated circuits for high-draw equipment, and switch systems for commercial lighting control. All device work is installed to NEC code and ready for inspection.",
        verifiedLabel: "Outlet installation · Switch installation",
      },
    ],
    ctaText:
      "Questions about tenant improvements or commercial wiring? Call (530) 277-7016",
  },
  {
    title: "Commercial Lighting",
    sections: [
      {
        id: "commercial-lighting",
        heading: "Commercial Lighting Upgrades",
        body: "LED lighting retrofits are one of the highest-ROI upgrades a commercial property owner can make — lower energy bills, less maintenance, and better light quality for employees and customers. Go-Run Electric handles full commercial lighting retrofits, new fixture installation for build-outs and remodels, and outdoor security and signage lighting for businesses throughout Auburn and Placer County.",
        verifiedLabel: "Light fixture installation · Outdoor lighting installation",
      },
    ],
    ctaText: "Ready to upgrade your commercial lighting? Call (530) 277-7016",
  },
  {
    title: "EV Charging & Generators",
    sections: [
      {
        id: "commercial-ev-charger",
        heading: "Commercial EV Charging Station Installation",
        body: "EV charging is increasingly becoming an expected amenity for customers and employees. Go-Run Electric installs commercial-grade Level 2 EV charging stations with the dedicated circuits and panel capacity to support them reliably. Whether you're adding one charger to a small parking lot or planning a multi-station setup for a larger property, Stan assesses your existing electrical infrastructure and designs a solution that works.",
        verifiedLabel:
          "Electric vehicle charging station installation · Electric vehicle charging station repair",
      },
      {
        id: "commercial-generator",
        heading: "Commercial Generator & Backup Power",
        body: "A power outage shouldn't shut down your business. Go-Run Electric installs commercial standby generators and automatic transfer switches that keep your critical systems — refrigeration, security, lighting, point-of-sale — running when the grid goes down. Stan sizes the generator correctly for your load and ensures the transfer switch is installed safely and to code.",
        verifiedLabel: "Generator installation · Generator repair",
      },
    ],
    ctaText:
      "Questions about commercial EV chargers or generators? Call (530) 277-7016",
  },
];

export default function CommercialServicesPage() {
  return (
    <>
      <ServicePageHero
        title="Commercial Electrical Services in Auburn, CA"
        description="Go-Run Electric works with local businesses, property owners, and general contractors on commercial electrical projects throughout Auburn, CA and Placer County. From tenant improvements and panel upgrades to EV charging station installations and lighting retrofits, Stan provides reliable, code-compliant work that keeps your project on schedule. Licensed electrician, LIC #1127085. Call (530) 277-7016 for a commercial estimate."
        imageSrc="/images/Commercial.png"
        imageAlt="Commercial electrical services illustration for Go-Run Electric"
      />
      <ServicesSubNav />
      <section className="px-6 py-16 sm:py-20">
        <div className="container max-w-4xl">
          {commercialGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <ServiceAccordionGroup
                className={index === 0 ? "" : "mt-14"}
                title={group.title}
                items={group.sections}
                ctaText={group.ctaText}
                ctaHref="tel:5302777016"
              />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        heading="Need a commercial electrician in Auburn or Placer County?"
        subtext="Call for a free commercial estimate — we work around your schedule."
        primaryLabel="Request a Commercial Quote"
        primaryHref="/contact"
        secondaryLabel="Call (530) 277-7016"
        secondaryHref="tel:5302777016"
      />
    </>
  );
}
