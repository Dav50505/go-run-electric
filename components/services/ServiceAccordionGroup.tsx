"use client";

import { useState } from "react";
import ServiceSection, { type ServiceSectionProps } from "@/components/services/ServiceSection";

type AccordionItem = {
  id: string;
  heading: string;
  body: string | string[];
  verifiedLabel?: string;
  showDivider?: boolean;
};

export interface ServiceAccordionGroupProps {
  title: string;
  items: AccordionItem[];
  ctaText?: string;
  ctaHref?: string;
  titleId?: string;
  className?: string;
}

export default function ServiceAccordionGroup({
  title,
  items,
  ctaText,
  ctaHref,
  titleId,
  className,
}: ServiceAccordionGroupProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const resolvedTitleId =
    titleId ?? title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");

  return (
    <section className={className} aria-labelledby={resolvedTitleId}>
      <h2 id={resolvedTitleId} className="mb-6 text-2xl text-brand-green sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8">
        {items.map((item, itemIndex) => {
          const sectionProps: ServiceSectionProps = {
            ...item,
            showDivider: item.showDivider ?? itemIndex !== items.length - 1,
            isOpen: openItemId === item.id,
            onToggle: () =>
              setOpenItemId((current) => (current === item.id ? null : item.id)),
          };

          return <ServiceSection key={item.id} {...sectionProps} />;
        })}
      </div>
      {ctaText && ctaHref ? (
        <a
          href={ctaHref}
          className="mt-6 inline-flex text-base font-semibold text-brand-green transition hover:text-brand-lime"
        >
          {ctaText}
        </a>
      ) : null}
    </section>
  );
}
