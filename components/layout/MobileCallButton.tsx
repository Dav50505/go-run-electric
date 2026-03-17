import { siteConfig } from "@/lib/site";

export default function MobileCallButton() {
  return (
    <a
      href={siteConfig.phoneHref}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-14 items-center justify-center border-t border-brand-dark/10 bg-brand-lime px-4 py-3 text-center text-sm font-bold text-brand-dark shadow-[0_-8px_24px_rgba(28,31,20,0.12)] transition hover:bg-brand-lime/95 md:hidden"
    >
      📞 Tap to Call {siteConfig.phoneDisplay}
    </a>
  );
}
