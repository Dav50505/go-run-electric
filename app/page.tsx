import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import AboutSnippet from "@/components/sections/AboutSnippet";
import CtaBand from "@/components/sections/CtaBand";
import Hero from "@/components/sections/Hero";
import ServicesPreview from "@/components/sections/ServicesPreview";
import TrustBar from "@/components/sections/TrustBar";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Electrician in Auburn, CA | Residential, Commercial & Industrial | Go-Run Electric",
  description:
    "Go-Run Electric is a licensed electrician (LIC #1127085) serving Auburn, CA and Placer County. Residential, commercial & industrial electrical services. Call (530) 277-7016.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Electrician in Auburn, CA | Residential, Commercial & Industrial | Go-Run Electric",
    description:
      "Go-Run Electric is a licensed electrician (LIC #1127085) serving Auburn, CA and Placer County. Residential, commercial & industrial electrical services. Call (530) 277-7016.",
    type: "website",
    siteName: "Go-Run Electric",
    images: [
      {
        url: siteConfig.ogImagePath,
        alt: "Go-Run Electric branded social preview for Auburn electrical services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Electrician in Auburn, CA | Residential, Commercial & Industrial | Go-Run Electric",
    description:
      "Go-Run Electric is a licensed electrician (LIC #1127085) serving Auburn, CA and Placer County. Residential, commercial & industrial electrical services. Call (530) 277-7016.",
    images: [siteConfig.ogImagePath],
  },
};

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
  {
    quote:
      "Very happy with the electrical work provided by Go-Run! Stan delivered quality, on-time service at a reasonable price. I will definitely turn to Go-Run again and recommend others do the same.",
    author: "Gregory Hawkins",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <AboutSnippet />
      <Reveal as="section" className="px-6 py-18 sm:py-24">
        <div className="container">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-muted">
              Reviews
            </p>
            <h2 className="mt-4 text-4xl text-brand-dark sm:text-5xl">
              What Our Customers Say
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.author} delay={index * 100} distance="sm">
                <TestimonialCard {...testimonial} />
              </Reveal>
            ))}
          </div>
          {siteConfig.googleReviewHref ? (
            <Reveal delay={220} className="mt-8">
              <Link
                className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-green transition-colors hover:text-brand-lime"
                href={siteConfig.googleReviewHref}
              >
                See more reviews{" "}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
            </Reveal>
          ) : null}
        </div>
      </Reveal>
      <CtaBand />
    </>
  );
}
