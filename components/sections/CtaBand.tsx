import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

type CtaButtonConfig = {
  label: string;
  href: string;
  variant?: "outline" | "primary";
};

type CtaBandProps = {
  heading?: string;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  button1?: CtaButtonConfig;
  button2?: CtaButtonConfig;
  email?: string;
  className?: string;
};

export default function CtaBand({
  heading = "Ready to Get Started?",
  subtext = "Serving Auburn, Colfax, Rocklin, Roseville, Lincoln, and communities across Placer County with straightforward electrical service and free estimates.",
  primaryLabel = "Request a Quote",
  primaryHref = "/contact",
  secondaryLabel = `Call ${siteConfig.phoneDisplay}`,
  secondaryHref = siteConfig.phoneHref,
  button1,
  button2,
  email,
  className,
}: CtaBandProps) {
  const leftButton = button1 ?? {
    label: secondaryLabel,
    href: secondaryHref,
    variant: "outline" as const,
  };
  const rightButton = button2 ?? {
    label: primaryLabel,
    href: primaryHref,
    variant: "primary" as const,
  };
  const emailAddress = email ?? siteConfig.email;
  const emailHref = email ? `mailto:${email}` : siteConfig.emailHref;

  return (
    <section className={cn("bg-brand-dark py-16 text-white sm:py-20", className)}>
      <Reveal as="div" className="container">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-lime/80">
                Go-Run Electric
              </p>
              <h2 className="mt-3 text-4xl text-balance text-white sm:text-5xl">
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
                {subtext}
              </p>
            </div>

            <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row lg:justify-end">
              <Button
                href={leftButton.href}
                variant="outline"
                size="lg"
                className="border-white/35 text-white hover:border-white hover:bg-white hover:text-brand-dark"
              >
                {leftButton.label}
              </Button>
              <Button href={rightButton.href} variant="primary" size="lg">
                {rightButton.label}
              </Button>
            </div>
          </div>

          <a
            href={emailHref}
            className="mt-6 inline-flex text-sm font-medium text-brand-lime transition hover:text-brand-lime/80"
          >
            {emailAddress}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
