import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

export default function AboutSnippet() {
  return (
    <Reveal as="section" className="px-6 py-18 sm:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal
          className="order-2 lg:order-1"
          direction="left"
          distance="sm"
        >
          <div className="overflow-hidden rounded-[2rem] border border-brand-green/10 bg-white shadow-[0_18px_60px_rgba(28,31,20,0.08)]">
            <Image
              alt="Stan Gorun, owner of Go-Run Electric, licensed electrician in Auburn CA"
              className="aspect-[4/3] w-full object-cover"
              height={900}
              src="/images/About-photo.jpg"
              width={1200}
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={100} distance="sm">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-muted">
            Owner
          </p>
          <h2 className="mt-4 text-4xl text-brand-dark sm:text-5xl">
            Meet Stan Gorun
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
            Stan is a licensed electrician with 8+ years of experience,
            serving Auburn and Placer County since founding Go-Run Electric in
            2024. His approach is simple: honest communication, quality work,
            and showing up when he says he will.
          </p>
          <div className="mt-7 inline-flex rounded-full border border-brand-lime/50 bg-brand-lime/12 px-4 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-brand-green">
            LIC #1127085
          </div>
          <div className="mt-8">
            <Link
              className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-green transition-colors hover:text-brand-lime"
              href="/about"
            >
              About Stan <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </Reveal>
  );
}
