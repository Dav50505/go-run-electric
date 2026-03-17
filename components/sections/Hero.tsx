import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="overflow-hidden px-6 py-16 sm:py-20 lg:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <Reveal
            as="p"
            className="motion-intro-hero text-sm font-semibold uppercase tracking-[0.34em] text-brand-muted"
          >
            Residential · Commercial · Industrial
          </Reveal>
          <Reveal
            as="h1"
            delay={100}
            className="motion-intro-hero mt-5 max-w-3xl text-5xl leading-[0.95] text-brand-dark sm:text-6xl lg:text-7xl"
          >
            Licensed Electrician in Auburn, CA
          </Reveal>
          <Reveal
            as="p"
            delay={200}
            className="motion-intro-hero mt-6 max-w-xl text-lg leading-8 text-brand-muted"
          >
            Go-Run Electric delivers fast, reliable electrical work for homes
            and businesses across Placer County. Locally owned and operated by
            Stan Gorun, LIC #1127085.
          </Reveal>
          <Reveal
            delay={300}
            className="motion-intro-hero mt-8 flex flex-wrap gap-4"
          >
            <Button href="/contact" size="lg" variant="primary">
              Get a Free Estimate
            </Button>
            <Button href="/services" size="lg" variant="outline">
              View Services
            </Button>
          </Reveal>
          <Reveal
            as="p"
            delay={400}
            className="motion-intro-hero mt-6 text-sm font-medium uppercase tracking-[0.14em] text-brand-muted"
          >
            Call now{" "}
            <a
              className="text-brand-green underline decoration-brand-lime decoration-2 underline-offset-4"
              href="tel:5302777016"
            >
              (530) 277-7016
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={260}
          scale
          variant="zoom-soft"
          className="motion-intro-hero-media relative"
        >
          <div className="motion-intro-bloom absolute inset-0 rounded-[2rem] bg-linear-to-br from-brand-green via-brand-dark to-brand-dark blur-3xl opacity-18" />
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-green/10 bg-brand-dark shadow-[0_24px_90px_rgba(28,31,20,0.18)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(138,180,28,0.28),transparent_32%),linear-gradient(135deg,rgba(74,94,26,0.22),transparent_60%)]" />
            <Image
              alt="Licensed electrician Stan Gorun working on electrical panel in Auburn CA"
              className="relative aspect-[4/3] h-full w-full object-cover"
              height={900}
              priority
              src="/images/home-image.jpg"
              width={1200}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
