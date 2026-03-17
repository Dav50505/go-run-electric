import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { siteConfig } from "@/lib/site";

const ownerBio =
  "Stan Gorun is a local electrician based in Auburn, CA, with over eight years of experience in the trade. He founded Go-Run Electric in 2024 with a commitment to providing honest, high-quality work to the community he’s proud to be part of. Stan’s passion for electrical work runs deep—he enjoys solving problems, staying hands-on, and making sure every job is done right. When you work with Go-Run Electric, you’re getting more than just a service—you’re working with a neighbor who truly cares.";

const workingWithStanCopy =
  "Stan believes that good communication and reliability are just as important as technical skill. He takes the time to understand each client’s needs, explain the process clearly, and follow through from start to finish. Whether it’s a small home project or a larger commercial job, Stan approaches every project with the same level of care and attention to detail. His goal is simple: to build lasting relationships through quality work and dependable service.";

const specialties = [
  "Panel upgrades",
  "EV charger installation",
  "Residential rewires",
  "Commercial tenant improvements",
  "Troubleshooting",
] as const;

const testimonials = [
  {
    quote:
      "Stan did an incredible job on electrical work in my garage. He was on time, very thorough, and did the work at a reasonable price. I have since added him to my contacts list and will use him for any future work. I highly recommend his service.",
    author: "J Kent",
    rating: 5,
  },
  {
    quote:
      "Stan is prompt, professional, quick, and gets the job done right. Prices are reasonable, and I highly recommend him and his company. Thank you for getting my house's electrical in order so quickly!",
    author: "Erika Velazquez",
    rating: 5,
  },
] as const;

export const metadata: Metadata = {
  title: "About Stan Gorun | Licensed Auburn Electrician | Go-Run Electric",
  description:
    "Meet Stan Gorun, licensed electrician (LIC #1127085) and founder of Go-Run Electric in Auburn, CA. 8+ years of experience in residential, commercial & industrial work.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Stan Gorun | Licensed Auburn Electrician | Go-Run Electric",
    description:
      "Meet Stan Gorun, licensed electrician (LIC #1127085) and founder of Go-Run Electric in Auburn, CA. 8+ years of experience in residential, commercial & industrial work.",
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
    title: "About Stan Gorun | Licensed Auburn Electrician | Go-Run Electric",
    description:
      "Meet Stan Gorun, licensed electrician (LIC #1127085) and founder of Go-Run Electric in Auburn, CA. 8+ years of experience in residential, commercial & industrial work.",
    images: [siteConfig.ogImagePath],
  },
};

function imageExists(relativePath: string) {
  return fs.existsSync(path.join(process.cwd(), "public", relativePath));
}

type AboutImageCardProps = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
};

function AboutImageCard({
  src,
  alt,
  eyebrow,
  title,
  description,
}: AboutImageCardProps) {
  const hasImage = imageExists(src);
  const imagePath = `/${src}`;

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-brand-green/10 bg-brand-dark shadow-[0_24px_60px_rgba(28,31,20,0.16)]">
      <div className="relative aspect-[4/5]">
        {hasImage ? (
          <Image
            src={imagePath}
            alt={alt}
            width={960}
            height={1200}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-label={alt}
            className="flex h-full w-full flex-col justify-end bg-[linear-gradient(160deg,rgba(74,94,26,0.9),rgba(28,31,20,1))] p-8 text-white"
            role="img"
          >
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-brand-lime">
              {eyebrow}
            </p>
            <p className="mt-3 font-display text-3xl">{title}</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="pb-20 pt-10 sm:pb-24 sm:pt-14">
      <section className="container">
        <Reveal className="motion-intro-hero overflow-hidden rounded-[2rem] border border-brand-green/10 bg-white shadow-[0_20px_50px_rgba(28,31,20,0.08)]">
          <div className="bg-[radial-gradient(circle_at_top_left,rgba(138,180,28,0.24),transparent_36%),linear-gradient(135deg,rgba(245,243,238,0.98),rgba(234,237,223,0.92))] px-6 py-14 sm:px-10 lg:px-14 lg:py-18">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-brand-muted">
                Founded 2024 · Auburn, CA · Placer County
              </p>
              <h1 className="mt-4 max-w-2xl text-5xl text-balance text-brand-dark sm:text-6xl">
                About Go-Run Electric
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
                Go-Run Electric is built around Stan Gorun&apos;s reputation for
                honest communication, dependable service, and electrical work
                done right for homes and businesses across the Auburn area.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal as="div" className="rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-10">
            <h2 className="text-4xl text-brand-dark sm:text-5xl">
              Meet the Owner
            </h2>
            <p className="mt-6 text-lg leading-8 text-brand-muted">
              {ownerBio}
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-brand-lime/40 bg-brand-green px-5 py-5 text-white shadow-[0_18px_40px_rgba(74,94,26,0.24)] sm:px-6">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-lime">
                Credentials
              </p>
              <p className="mt-3 font-display text-2xl leading-tight">
                {siteConfig.license} | Licensed &amp; Insured in California
              </p>
            </div>

            <div className="mt-8">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-muted">
                Specialties
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {specialties.map((specialty) => (
                  <li
                    key={specialty}
                    className="flex items-start gap-3 rounded-2xl border border-brand-green/10 bg-brand-light/90 px-4 py-3 text-brand-dark"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-lime"
                    />
                    <span className="leading-6">{specialty}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-sm font-medium uppercase tracking-[0.28em] text-brand-muted">
              Founded 2024 · Auburn, CA · Placer County
            </p>
          </Reveal>

          <Reveal as="div" delay={100} direction="left" distance="sm">
            <AboutImageCard
              src="images/About-photo.jpg"
              alt="Stan Gorun, owner of Go-Run Electric, licensed electrician in Auburn CA"
              eyebrow="Owner Portrait"
              title="Stan Gorun"
              description="Local electrician, licensed professional, and founder focused on reliable work across Auburn and surrounding communities."
            />
          </Reveal>
        </div>
      </Reveal>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <Reveal as="div" direction="right" distance="sm">
            <AboutImageCard
              src="images/about-working.avif"
              alt="Licensed electrician Stan Gorun working on electrical equipment in Auburn CA"
              eyebrow="On The Job"
              title="Working With Stan"
              description="Clear communication, dependable scheduling, and hands-on electrical work delivered with the same care on every job."
            />
          </Reveal>

          <Reveal
            as="div"
            delay={100}
            className="rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-10"
          >
            <h2 className="text-4xl text-brand-dark sm:text-5xl">
              Working With Stan
            </h2>
            <p className="mt-6 text-lg leading-8 text-brand-muted">
              {workingWithStanCopy}
            </p>
          </Reveal>
        </div>
      </Reveal>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-muted">
                Reviews
              </p>
              <h2 className="mt-3 text-4xl text-brand-dark sm:text-5xl">
                What Clients Are Saying
              </h2>
            </div>
            {siteConfig.googleReviewHref ? (
              <a
                href={siteConfig.googleReviewHref}
                className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green"
              >
                See more reviews →
              </a>
            ) : null}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.author} delay={index * 100} distance="sm">
                <TestimonialCard
                  author={testimonial.author}
                  quote={testimonial.quote}
                  rating={testimonial.rating}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="container mt-8 sm:mt-10">
        <div className="rounded-[1.75rem] border border-brand-green/10 bg-brand-light/80 px-6 py-6 shadow-[0_12px_30px_rgba(28,31,20,0.05)] sm:px-8">
          <p className="max-w-4xl text-base leading-7 text-brand-muted sm:text-lg">
            Based in Auburn, Stan works throughout Colfax, Newcastle, Grass
            Valley, Rocklin, Roseville, Lincoln, Loomis, and Penryn, helping
            homeowners and businesses across Placer County get dependable
            electrical service with local knowledge and straightforward
            communication.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="overflow-hidden rounded-[2rem] bg-brand-green px-6 py-10 text-white shadow-[0_24px_60px_rgba(74,94,26,0.26)] sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-lime">
                Start Your Project
              </p>
              <h2 className="mt-3 text-4xl text-white sm:text-5xl">
                Ready to work with Stan?
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/80">
                Reach out for residential, commercial, or industrial electrical
                work in Auburn and the surrounding Placer County area.
              </p>
            </div>

            <div className="flex shrink-0">
              <Button
                href="/contact"
                size="lg"
                className="min-w-52 bg-brand-lime text-brand-dark hover:bg-brand-lime/90"
              >
                Get in Touch →
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
