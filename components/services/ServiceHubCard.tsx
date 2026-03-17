import type { ReactNode } from "react";
import Button from "@/components/ui/Button";

export interface ServiceHubCardProps {
  icon: ReactNode;
  heading: string;
  blurb: string;
  bullets: readonly string[];
  href: string;
  buttonLabel: string;
}

export default function ServiceHubCard({
  icon,
  heading,
  blurb,
  bullets,
  href,
  buttonLabel,
}: ServiceHubCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[1.75rem] border border-brand-green/10 border-t-4 border-t-brand-green bg-white p-6 shadow-[0_12px_35px_rgba(28,31,20,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(28,31,20,0.12)]">
      <div className="mb-4 text-brand-lime [&_svg]:size-10">{icon}</div>
      <h2 className="font-display text-xl text-brand-green">{heading}</h2>
      <p className="mt-3 text-sm leading-6 text-brand-muted">{blurb}</p>
      <ul className="mt-5 space-y-1 text-sm text-brand-muted">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2">
            <span aria-hidden="true" className="text-brand-lime">
              ✓
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <Button href={href} variant="outline" className="mt-auto w-full">
        {buttonLabel}
      </Button>
    </article>
  );
}
