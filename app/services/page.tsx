import type { Metadata } from "next";
import { Building2, Factory, Home } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import ServiceHubCard from "@/components/services/ServiceHubCard";
import ServicePageHero from "@/components/services/ServicePageHero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Licensed electrician serving Auburn & Placer County. Residential, commercial & industrial electrical services — panel upgrades, EV chargers, generators & more. Call (530) 277-7016.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Panel upgrades, EV charger installation, generators, wiring & more. Licensed electrician Stan Gorun serves Auburn, Rocklin, Roseville & Placer County.",
    type: "website",
    siteName: siteConfig.businessName,
    images: [
      {
        url: siteConfig.ogImagePath,
        alt: "Go-Run Electric branded social preview for Auburn electrical services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Licensed electrician serving Auburn & Placer County. Residential, commercial & industrial electrical services — panel upgrades, EV chargers, generators & more. Call (530) 277-7016.",
    images: [siteConfig.ogImagePath],
  },
};

const hubCards = [
  {
    icon: <Home aria-hidden="true" />,
    heading: "Residential",
    blurb:
      "Everything your home's electrical system needs — from panel upgrades to EV chargers.",
    bullets: [
      "Panel upgrades & circuit breaker work",
      "EV charger installation & repair",
      "Outlets, switches & wiring",
      "Light fixtures & outdoor lighting",
      "Generators & backup power",
    ],
    href: "/services/residential",
    buttonLabel: "View Residential Services",
    className: undefined,
  },
  {
    icon: <Building2 aria-hidden="true" />,
    heading: "Commercial",
    blurb:
      "Reliable electrical work for businesses, landlords, and contractors across Placer County.",
    bullets: [
      "Tenant improvements & build-outs",
      "Commercial panel installation & repair",
      "EV charging stations for business",
      "Lighting upgrades & outdoor lighting",
      "Generator & backup power systems",
    ],
    href: "/services/commercial",
    buttonLabel: "View Commercial Services",
    className: undefined,
  },
  {
    icon: <Factory aria-hidden="true" />,
    heading: "Industrial",
    blurb:
      "High-capacity electrical systems and maintenance for industrial facilities.",
    bullets: [
      "Industrial panel & distribution work",
      "Motor & equipment hookups",
      "Wire installation & repair",
      "Generator & transfer switch installation",
      "Code compliance & inspections",
    ],
    href: "/services/industrial",
    buttonLabel: "View Industrial Services",
    className: "md:col-span-2 lg:col-span-1",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <ServicePageHero
        title="Electrical Services in Auburn, CA"
        description="Licensed, local, and hands-on — Go-Run Electric handles residential, commercial, and industrial electrical work across Placer County."
        badgeText={siteConfig.license}
        imageSrc="/images/home-image.jpg"
        imageAlt="Go-Run Electric services hero image"
      />

      <Reveal as="section" className="px-6 py-18 sm:py-24">
        <div className="container">
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hubCards.map((card, index) => (
              <Reveal
                key={card.heading}
                delay={index * 100}
                distance="sm"
                className={card.className}
              >
                <ServiceHubCard
                  icon={card.icon}
                  heading={card.heading}
                  blurb={card.blurb}
                  bullets={card.bullets}
                  href={card.href}
                  buttonLabel={card.buttonLabel}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <section className="bg-brand-dark px-6 py-4 text-white">
        <div className="container text-center text-sm tracking-wide">
          Serving Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville
          · Lincoln · Loomis · Penryn · Meadow Vista
        </div>
      </section>

      <CtaBand
        heading="Not sure which service you need?"
        subtext="Just call — Stan will point you in the right direction."
        primaryLabel="Send a Message"
        primaryHref="/contact"
        secondaryLabel="Call (530) 277-7016"
        secondaryHref="tel:5302777016"
      />
    </>
  );
}
