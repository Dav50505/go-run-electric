import type { ReactNode } from "react";
import Link from "next/link";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon?: ReactNode;
};

export default function ServiceCard({
  title,
  description,
  href,
  icon,
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-brand-green/10 bg-white p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(28,31,20,0.08)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green/8 text-2xl text-brand-green">
        {icon ?? <span aria-hidden="true">⚡</span>}
      </div>
      <h3 className="mt-5 text-2xl text-brand-dark">{title}</h3>
      <p className="mt-3 flex-1 leading-7 text-brand-muted">{description}</p>
      <Link
        className="mt-6 inline-flex items-center text-sm font-semibold uppercase tracking-[0.14em] text-brand-green transition-colors group-hover:text-brand-lime"
        href={href}
      >
        Learn More <span aria-hidden="true" className="ml-2">→</span>
      </Link>
    </article>
  );
}
