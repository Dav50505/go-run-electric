import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { navItems, siteConfig } from "@/lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark py-12 text-white">
      <Reveal as="div" className="container space-y-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <h2 className="font-display text-xl uppercase tracking-[0.14em] text-white">
              Quick Links
            </h2>
            <nav aria-label="Footer quick links" className="flex flex-col gap-3 text-sm text-white/80">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-brand-lime"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl uppercase tracking-[0.14em] text-white">
              Contact Info
            </h2>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <a className="transition hover:text-brand-lime" href={siteConfig.phoneHref}>
                {siteConfig.phoneDisplay}
              </a>
              <a className="transition hover:text-brand-lime" href={siteConfig.emailHref}>
                {siteConfig.email}
              </a>
              <p>{siteConfig.location}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl uppercase tracking-[0.14em] text-white">
              License / Trust
            </h2>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <p>{siteConfig.license}</p>
              <p>Licensed &amp; Insured</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-sm text-white/70">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
        </div>
      </Reveal>
    </footer>
  );
}
