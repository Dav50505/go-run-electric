"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { navItems, siteConfig } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMenuOpen = openPathname === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "motion-intro-shell sticky top-0 z-50 border-b border-brand-green/10 bg-brand-light/95 backdrop-blur",
        isScrolled && "shadow-[0_12px_35px_rgba(28,31,20,0.10)]",
      )}
    >
      <div className="container">
        <div className="flex min-h-18 items-center justify-between gap-4 py-4">
          <Link
            href="/"
            className="flex items-center"
          >
            <Image
              src="/images/Logo.png"
              alt="Go-Run Electric"
              width={420}
              height={140}
              className="h-12 w-auto sm:h-14"
              priority
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-2 md:flex"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "border-b-2 px-3 py-2 text-sm font-medium uppercase tracking-[0.16em] transition",
                    isActive
                      ? "border-brand-green text-brand-green"
                      : "border-transparent text-brand-muted hover:border-brand-green/30 hover:text-brand-green",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Button href={siteConfig.phoneHref} size="sm">
              {siteConfig.phoneDisplay}
            </Button>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-nav"
            aria-expanded={isMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-green/20 text-brand-green transition hover:bg-brand-green/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green md:hidden"
            onClick={() => setOpenPathname(isMenuOpen ? null : pathname)}
          >
            <span className="sr-only">Menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen ? (
          <div
            id="mobile-nav"
            className="border-t border-brand-green/10 py-4 md:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition",
                      isActive
                        ? "bg-brand-green text-white"
                        : "text-brand-dark hover:bg-brand-green/8 hover:text-brand-green",
                    )}
                    onClick={() => setOpenPathname(null)}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Button
                href={siteConfig.phoneHref}
                className="mt-3 w-full"
                size="md"
                onClick={() => setOpenPathname(null)}
              >
                Call Now
              </Button>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
