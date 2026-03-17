import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact an Electrician in Auburn, CA | Go-Run Electric",
  description:
    "Request a free estimate from Go-Run Electric. Serving Auburn, Placer County & surrounding areas. Call (530) 277-7016 or fill out our online form.",
};

const serviceAreaLine =
  "Proudly serving: Auburn · Colfax · Newcastle · Grass Valley · Rocklin · Roseville · Lincoln · Loomis · Penryn · Meadow Vista · and surrounding Placer County areas.";

const contactDetails = [
  {
    label: "Phone",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: siteConfig.emailHref,
  },
  {
    label: "Location",
    value: siteConfig.location,
  },
  {
    label: "Hours",
    value: siteConfig.hoursDisplay,
  },
  {
    label: "License",
    value: siteConfig.license,
  },
] as const;

export default function ContactPage() {
  const hasGoogleCtas =
    Boolean(siteConfig.googleBusinessProfileHref) || Boolean(siteConfig.googleReviewHref);

  return (
    <div className="pb-20 pt-10 sm:pb-24 sm:pt-14">
      <section className="container">
        <Reveal className="motion-intro-hero overflow-hidden rounded-[2rem] border border-brand-green/10 bg-white shadow-[0_20px_50px_rgba(28,31,20,0.08)]">
          <div className="bg-[radial-gradient(circle_at_top_left,rgba(138,180,28,0.24),transparent_34%),linear-gradient(135deg,rgba(245,243,238,0.98),rgba(234,237,223,0.92))] px-6 py-14 sm:px-10 lg:px-14 lg:py-18">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-brand-muted">
                Free Estimate Requests
              </p>
              <h1 className="mt-4 max-w-3xl text-5xl text-balance text-brand-dark sm:text-6xl">
                Contact Go-Run Electric
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
                Request a free estimate — we typically respond within a few hours.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)]">
          <Reveal as="div">
            <ContactForm />
          </Reveal>

          <Reveal
            as="aside"
            delay={100}
            className="rounded-[2rem] bg-white p-7 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-8"
          >
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-muted">
              Contact Information
            </p>
            <h2 className="mt-3 text-3xl text-brand-dark sm:text-4xl">
              Reach Stan directly
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              Prefer to call or email first? Use the details below for quick contact
              anywhere in Auburn and the surrounding service area.
            </p>

            <dl className="mt-8 space-y-5">
              {contactDetails.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-brand-green/10 bg-brand-light/75 px-5 py-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-lg leading-7 text-brand-dark">
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        className="font-medium text-brand-green underline-offset-4 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Reveal>

      <Reveal as="section" className="container mt-10 sm:mt-14">
        <div className="overflow-hidden rounded-[2rem] bg-white p-5 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-7">
          <div className="aspect-video overflow-hidden rounded-[1.5rem] border border-brand-green/10 bg-brand-light">
            <iframe
              title="Map of Auburn, California service area for Go-Run Electric"
              src="https://maps.google.com/maps?q=Auburn,CA&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">
            {serviceAreaLine}
          </p>
          {hasGoogleCtas ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {siteConfig.googleBusinessProfileHref ? (
                <a
                  href={siteConfig.googleBusinessProfileHref}
                  className="inline-flex items-center justify-center rounded-full border border-brand-green/20 bg-brand-light px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-green transition hover:border-brand-green hover:bg-brand-green hover:text-white"
                >
                  View us on Google
                </a>
              ) : null}
              {siteConfig.googleReviewHref ? (
                <a
                  href={siteConfig.googleReviewHref}
                  className="inline-flex items-center justify-center rounded-full border border-brand-green/20 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-green transition hover:border-brand-green hover:bg-brand-green hover:text-white"
                >
                  See more reviews
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </Reveal>
    </div>
  );
}
