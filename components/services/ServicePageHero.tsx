import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { siteConfig } from "@/lib/site";

export interface ServicePageHeroProps {
  title: string;
  description: string;
  badgeText?: string;
  imageSrc: string;
  imageAlt?: string;
}

export default function ServicePageHero({
  title,
  description,
  badgeText = `${siteConfig.license} | Licensed & Insured`,
  imageSrc,
  imageAlt,
}: ServicePageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-green/10 px-6">
      <Image
        alt={imageAlt ?? title}
        className="object-cover object-center"
        fill
        priority
        sizes="100vw"
        src={imageSrc}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,31,20,0.45)_0%,rgba(28,31,20,0.62)_38%,rgba(28,31,20,0.78)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(138,180,28,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(74,94,26,0.22),transparent_34%)]" />
      <div className="container relative flex min-h-[420px] items-center py-16 sm:min-h-[480px] sm:py-20 lg:min-h-[520px]">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal
            as="h1"
            className="motion-intro-hero text-4xl text-white sm:text-5xl"
          >
            {title}
          </Reveal>
          <Reveal
            as="p"
            delay={120}
            className="motion-intro-hero mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/84"
          >
            {description}
          </Reveal>
          {badgeText ? (
            <Reveal
              delay={220}
              className="motion-intro-hero mt-6 inline-flex rounded-full border border-white/12 bg-brand-green/88 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-white shadow-[0_14px_36px_rgba(28,31,20,0.28)] backdrop-blur-sm"
            >
              {badgeText}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
