import type { CSSProperties } from "react";
import Reveal from "@/components/motion/Reveal";
import ServiceCard from "@/components/ui/ServiceCard";

const services = [
  {
    title: "Residential",
    description:
      "Panel upgrades, EV chargers, wiring repairs, and more for Auburn-area homeowners.",
    href: "/services",
    icon: "🏠",
  },
  {
    title: "Commercial",
    description:
      "Tenant improvements, lighting, panel work, and code compliance for local businesses.",
    href: "/services",
    icon: "🏢",
  },
  {
    title: "Industrial",
    description:
      "High-capacity electrical systems and maintenance for industrial facilities.",
    href: "/services",
    icon: "⚙️",
  },
];

export default function ServicesPreview() {
  return (
    <Reveal as="section" className="px-6 py-18 sm:py-24">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-muted">
            Services
          </p>
          <h2 className="mt-4 text-4xl text-brand-dark sm:text-5xl">
            What We Do
          </h2>
          <p className="mt-5 text-lg leading-8 text-brand-muted">
            Electrical services for homes, businesses, and industrial
            facilities across Placer County.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 100}
              distance="sm"
              className="motion-stagger"
              style={{ "--stagger-index": index } as CSSProperties}
            >
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
