import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import ServiceAccordionGroup from "@/components/services/ServiceAccordionGroup";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServicesSubNav from "@/components/services/ServicesSubNav";
import { electricianSchema, servicesBreadcrumb } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industrial Electrical Services in Auburn, CA | Go-Run Electric",
  description:
    "Industrial electrician serving Auburn, CA & Placer County. Panel & distribution work, motor hookups, high-capacity wiring, generator systems & more. LIC #1127085. Call (530) 277-7016.",
  openGraph: {
    title: "Industrial Electrical Services in Auburn, CA | Go-Run Electric",
    description:
      "Industrial panels, motor hookups, wiring, generators & backup power. Licensed electrician serving Auburn & Placer County. LIC #1127085.",
    images: ["/og-image.jpg"],
  },
};

type IndustrialSectionItem = {
  id: string;
  heading: string;
  body: string;
  verifiedLabel: string;
};

type IndustrialSectionGroup = {
  title: string;
  items: IndustrialSectionItem[];
  inlineCta?: string;
};

const industrialSections: IndustrialSectionGroup[] = [
  {
    title: "Panel & Distribution Systems",
    items: [
      {
        id: "industrial-panel",
        heading: "Industrial Panel Installation & Distribution Work",
        body: "Industrial facilities require robust electrical infrastructure built for sustained high loads. Go-Run Electric installs and maintains main distribution panels, sub-panels, and disconnect switches properly sized for industrial environments. All distribution work is designed with load balancing, future capacity, and code compliance in mind — because cutting corners on industrial power infrastructure creates expensive and dangerous problems down the line.",
        verifiedLabel: "Electric panel installation · Electric panel repair",
      },
      {
        id: "industrial-circuit-breaker",
        heading: "Industrial Circuit Breaker Work",
        body: "Industrial-grade breakers protect expensive equipment and the people who work around it. Go-Run Electric installs appropriately rated breakers for industrial loads and replaces failing or undersized breakers before they cause equipment damage or downtime. If you're adding new equipment that requires additional circuit protection, Stan ensures the breaker sizing, wire gauge, and panel capacity all match the new load correctly.",
        verifiedLabel: "Circuit breaker installation · Circuit breaker repair",
      },
    ],
    inlineCta: "Questions about industrial panel or distribution work?",
  },
  {
    title: "Wiring & Equipment Hookups",
    items: [
      {
        id: "industrial-wiring",
        heading: "Industrial Wire Installation & Repair",
        body: "Industrial wiring requires proper sizing, conduit selection, and installation technique to handle the demands of motors, compressors, CNC equipment, and other high-draw machinery. Go-Run Electric runs new circuits for equipment additions and facility expansions, and diagnoses and repairs damaged or degraded industrial wiring. All conduit work is run cleanly and labeled clearly so your facility's electrical system stays maintainable over time.",
        verifiedLabel: "Wire installation · Wire repair",
      },
      {
        id: "motor-equipment-hookups",
        heading: "Motor & Equipment Hookups",
        body: "Adding new equipment to your facility? Go-Run Electric handles 3-phase motor connections, equipment hookups, and dedicated circuit installations for industrial machinery. Stan verifies voltage requirements, wire sizing, and disconnect placement before making connections — because improper hookups void warranties, damage equipment, and create safety hazards. If you're replacing existing equipment, he also handles the disconnection and removal of old wiring safely.",
        verifiedLabel: "Electric installation or replacement",
      },
    ],
    inlineCta: "Need industrial wiring or equipment hookups?",
  },
  {
    title: "Generators & Backup Power",
    items: [
      {
        id: "industrial-generator",
        heading: "Industrial Generator & Transfer Switch Installation",
        body: "Industrial operations can't afford unplanned downtime. Go-Run Electric installs industrial standby generators and automatic transfer switches to keep your facility operational during grid outages. Stan sizes the generator to your facility's critical load requirements and installs the transfer switch in compliance with NEC and local codes. Existing backup system not performing reliably? Go-Run Electric provides diagnostic and repair services for industrial generator systems as well.",
        verifiedLabel: "Generator installation · Generator repair",
      },
    ],
    inlineCta: "Questions about industrial generator or backup power?",
  },
  {
    title: "Repairs & Maintenance",
    items: [
      {
        id: "industrial-repair",
        heading: "Industrial Electrical Repair",
        body: "When something goes wrong in an industrial electrical system, fast diagnosis and reliable repair matters. Go-Run Electric provides troubleshooting and repair services for industrial electrical problems — from tracing a dead circuit in a large panel to diagnosing intermittent equipment failures. Stan works efficiently to minimize downtime and documents his findings clearly so you understand exactly what was wrong and what was done to fix it.",
        verifiedLabel: "Electric repair · Wire repair",
      },
    ],
  },
];

export default function IndustrialServicesPage() {
  const breadcrumbSchema = servicesBreadcrumb("industrial");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(electricianSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <ServicePageHero
        title="Industrial Electrical Services in Auburn, CA"
        description={`Go-Run Electric provides electrical installation and repair services for industrial facilities in Auburn, CA and the surrounding Placer County region. From high-capacity panel and distribution work to motor hookups and generator systems, Stan brings the same attention to detail and commitment to code compliance to industrial jobs that he brings to every project. Licensed electrician, LIC #1127085. Call ${siteConfig.phoneDisplay} to discuss your facility's needs.`}
        imageSrc="/images/Industrial.png"
        imageAlt="Industrial electrical services illustration for Go-Run Electric"
      />
      <ServicesSubNav />
      <section className="px-6 py-16 sm:py-20">
        <div className="container max-w-4xl">
          {industrialSections.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 80}>
              <ServiceAccordionGroup
                className={groupIndex === 0 ? "" : "mt-12"}
                title={group.title}
                titleId={group.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}
                items={group.items}
                ctaText={
                  group.inlineCta
                    ? `${group.inlineCta} Call ${siteConfig.phoneDisplay}`
                    : undefined
                }
                ctaHref={group.inlineCta ? "tel:5302777016" : undefined}
              />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        heading="Have an industrial electrical project in Placer County?"
        subtext="Call to discuss your facility's requirements and get a free estimate."
        primaryLabel="Request an Industrial Quote"
        primaryHref="/contact"
        secondaryLabel={`Call ${siteConfig.phoneDisplay}`}
        secondaryHref={siteConfig.phoneHref}
      />
    </>
  );
}
