"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface ServiceSectionProps {
  id: string;
  heading: string;
  body: string | string[];
  verifiedLabel?: string;
  showDivider?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function ServiceSection({
  id,
  heading,
  body,
  verifiedLabel,
  showDivider = true,
  isOpen = false,
  onToggle,
}: ServiceSectionProps) {
  const paragraphs = Array.isArray(body) ? body : [body];
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;
  const shouldReduceMotion = useReducedMotion();
  const panelTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };
  const contentTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const, delay: 0.04 };

  return (
    <section id={id}>
      <button
        id={buttonId}
        type="button"
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-brand-green/12 bg-white px-5 py-4 text-left shadow-sm transition hover:border-brand-green/25 hover:bg-brand-light/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/35"
        aria-controls={contentId}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="text-lg font-bold text-brand-green">{heading}</span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-xl leading-none text-brand-green transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "rotate-45" : "rotate-0"}`}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={buttonId}
            className="overflow-hidden px-1"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={panelTransition}
          >
            <motion.div
              className="px-4 pt-4 pb-1"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
              animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -2 }}
              transition={contentTransition}
            >
              {paragraphs.map((paragraph, index) => (
                <p
                  key={`${id}-${index}`}
                  className={
                    index === paragraphs.length - 1
                      ? "leading-7 text-brand-muted"
                      : "mb-3 leading-7 text-brand-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
              {verifiedLabel ? (
                <span className="mt-4 inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs text-green-700">
                  <span aria-hidden="true">✓</span>
                  <span>Verified: {verifiedLabel}</span>
                </span>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      {showDivider ? <hr className="mt-8 mb-8 border-gray-100" /> : null}
    </section>
  );
}
