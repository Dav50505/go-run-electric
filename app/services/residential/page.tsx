import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import ServiceAccordionGroup from "@/components/services/ServiceAccordionGroup";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServicesSubNav from "@/components/services/ServicesSubNav";
import { electricianSchema, servicesBreadcrumb } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Residential Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Licensed residential electrician serving Auburn, CA & Placer County. Panel upgrades, EV charger installation, wiring, outlets, generators, lighting & more. Call (530) 277-7016.",
  openGraph: {
    title: "Residential Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Panel upgrades, EV chargers, wiring, outlets, generators & lighting. Licensed electrician Stan Gorun serves Auburn & Placer County. LIC #1127085.",
    images: ["/og-image.jpg"],
  },
};

type ResidentialSection = {
  id: string;
  heading: string;
  body: string;
  verifiedLabel: string;
  showDivider?: boolean;
};

type ResidentialGroup = {
  title: string;
  sections: ResidentialSection[];
  cta?: string;
};

const sectionGroups: ResidentialGroup[] = [
  {
    title: "Panel & Breaker Services",
    sections: [
      {
        id: "panel-installation-repair",
        heading: "Electric Panel Installation & Repair",
        body:
          "Your electrical panel is the heart of your home's power system. Go-Run Electric installs new panels for homes undergoing additions, remodels, or service upgrades — and handles full replacements when an aging panel is no longer safe or sufficient. If your panel is tripping breakers frequently, running hot, or simply can't keep up with modern electrical demands, Stan will diagnose the issue and recommend the right solution. All panel work is permitted and inspected to California code.",
        verifiedLabel: "Electric panel installation · Electric panel repair",
      },
      {
        id: "circuit-breaker",
        heading: "Circuit Breaker Installation & Repair",
        body:
          "A tripping breaker is often a warning sign — of an overloaded circuit, a failing breaker, or a wiring issue deeper in the system. Go-Run Electric installs new breakers when adding circuits for appliances, additions, or EV chargers, and replaces worn or faulty breakers to restore reliable protection to your home. Don't ignore a breaker that keeps tripping — it's your panel telling you something needs attention.",
        verifiedLabel: "Circuit breaker installation · Circuit breaker repair",
        showDivider: false,
      },
    ],
    cta: "Questions about panel or breaker work?",
  },
  {
    title: "Wiring, Outlets & Switches",
    sections: [
      {
        id: "wire-installation-repair",
        heading: "Wire Installation & Repair",
        body:
          "Proper wiring is the foundation of a safe home. Go-Run Electric runs new circuits for additions, remodels, and new appliances, and diagnoses and repairs damaged, outdated, or improperly installed wiring. Older homes with aluminum wiring or knob-and-tube systems are a particular specialty — Stan can assess the risk and recommend the safest, most cost-effective path forward. All wire work is done cleanly, routed correctly, and left ready for inspection.",
        verifiedLabel: "Wire installation · Wire repair",
      },
      {
        id: "outlet-installation-repair",
        heading: "Outlet Installation & Repair",
        body:
          "Whether you need more outlets in the kitchen, a dedicated 20-amp circuit for a new appliance, a USB outlet in the bedroom, or a GFCI outlet in a wet location, Go-Run Electric installs them correctly and to code. Faulty outlets — ones that spark, feel warm, or don't hold a plug securely — are a fire hazard and should be replaced promptly. Same-day repairs available in most cases.",
        verifiedLabel: "Outlet installation · Outlet repair",
      },
      {
        id: "switch-installation-repair",
        heading: "Switch Installation & Repair",
        body:
          "From a simple dimmer swap to a multi-location smart switch install, Go-Run Electric handles all types of switch work. If a switch is buzzing, warm to the touch, or no longer controlling the fixture it should, it's time for a replacement. Stan installs standard switches, dimmers, motion-activated switches, and smart home-compatible switches cleanly and correctly.",
        verifiedLabel: "Switch installation · Switch repair",
      },
      {
        id: "electric-installation-replacement",
        heading: "Electric Installation or Replacement",
        body:
          "Adding a new appliance, HVAC system, hot tub, or other electrical device to your home? Go-Run Electric handles the dedicated circuit installation, proper wire sizing, and device hookup to ensure your new equipment runs safely and efficiently. Replacing an old appliance with a new one that has different power requirements? Stan makes sure the wiring matches before anything gets connected.",
        verifiedLabel: "Electric installation or replacement",
        showDivider: false,
      },
    ],
    cta: "Need wiring, outlet, or switch work?",
  },
  {
    title: "EV Chargers & Generators",
    sections: [
      {
        id: "ev-charger",
        heading: "EV Charger Installation & Repair",
        body:
          "Driving electric? Go-Run Electric installs Level 2 EV charging stations (240V) in your garage or driveway so you can charge overnight at full speed — no more waiting on a slow 120V outlet. Stan handles the dedicated circuit, panel capacity check, conduit run, and charger mounting from start to finish, including any permits required. Already have an EV charger that's not working properly? We diagnose and repair those too.",
        verifiedLabel:
          "Electric vehicle charging station installation · Electric vehicle charging station repair",
      },
      {
        id: "generator",
        heading: "Generator Installation & Repair",
        body:
          "A whole-home standby generator or a properly wired portable generator hookup can make the difference between a minor inconvenience and a serious problem during a power outage. Go-Run Electric installs manual and automatic transfer switches, connects generators to your home's panel safely, and ensures the setup meets all safety codes. If your existing generator isn't starting or running correctly, Stan provides repair services to get it back in reliable shape before the next outage.",
        verifiedLabel: "Generator installation · Generator repair",
        showDivider: false,
      },
    ],
    cta: "Questions about EV charger or generator installation?",
  },
  {
    title: "Lighting",
    sections: [
      {
        id: "light-fixture",
        heading: "Light Fixture Installation & Repair",
        body:
          "New fixtures can completely transform the look and feel of a room — and properly installed fixtures are safer and more efficient. Go-Run Electric installs recessed lighting, pendant lights, chandeliers, ceiling fans with lights, vanity fixtures, and any other light fixture you need. If an existing fixture is flickering, buzzing, or simply dead, Stan will diagnose whether it's the fixture, the switch, or the wiring and fix it correctly.",
        verifiedLabel: "Light fixture installation · Light fixture repair",
      },
      {
        id: "outdoor-lighting",
        heading: "Outdoor Lighting Installation",
        body:
          "Outdoor lighting improves your home's curb appeal, safety, and security. Go-Run Electric installs pathway lights, porch and entry lights, flood lights, motion-sensor security lights, and low-voltage landscape lighting systems for Auburn-area homes. All outdoor work uses weatherproof fixtures and properly rated wiring to ensure lasting, safe performance through California's seasons.",
        verifiedLabel: "Outdoor lighting installation",
        showDivider: false,
      },
    ],
    cta: "Ready to upgrade your home's lighting?",
  },
  {
    title: "Doorbells",
    sections: [
      {
        id: "doorbell",
        heading: "Doorbell Installation & Repair",
        body:
          "Whether you're upgrading to a Ring or Nest video doorbell, adding a doorbell to a home that doesn't have one, or replacing a broken wired doorbell system, Go-Run Electric handles the wiring cleanly and correctly. Video doorbells often require a dedicated transformer or wiring upgrade — Stan checks your existing setup and makes sure your new doorbell has the power it needs to work reliably.",
        verifiedLabel: "Doorbell installation · Doorbell repair",
        showDivider: false,
      },
    ],
  },
];

export default function ResidentialServicesPage() {
  const residentialBreadcrumb = servicesBreadcrumb("residential");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(electricianSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(residentialBreadcrumb),
        }}
      />

      <ServicePageHero
        title="Residential Electrical Services in Auburn, CA"
        description="Go-Run Electric provides complete residential electrical services for homeowners throughout Auburn, CA and Placer County. Whether you need a panel upgraded, an EV charger installed, or a faulty outlet repaired, owner Stan Gorun handles every job personally with care and attention to detail. Licensed electrician, LIC #1127085. Call (530) 277-7016 for a free estimate."
        imageSrc="/images/Residential.png"
        imageAlt="Residential electrical services illustration for Go-Run Electric"
      />

      <ServicesSubNav />

      <main className="px-6 py-16 sm:py-20">
        <div className="container max-w-4xl">
          {sectionGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <ServiceAccordionGroup
                className={index === 0 ? "" : "mt-12"}
                title={group.title}
                items={group.sections}
                ctaText={
                  group.cta ? `${group.cta} Call (530) 277-7016` : undefined
                }
                ctaHref={group.cta ? "tel:5302777016" : undefined}
              />
            </Reveal>
          ))}
        </div>
      </main>

      <CtaBand
        heading="Ready to book a residential electrician in Auburn, CA?"
        subtext="Call for a free estimate or fill out our contact form — we respond fast."
        button1={{
          label: "Call (530) 277-7016",
          href: "tel:5302777016",
          variant: "outline",
        }}
        button2={{
          label: "Request a Free Estimate",
          href: "/contact",
          variant: "primary",
        }}
        email="gorunelectric@gmail.com"
      />
    </>
  );
}
