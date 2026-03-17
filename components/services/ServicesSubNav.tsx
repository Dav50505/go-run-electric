"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const items = [
  { href: "/services/residential", label: "Residential" },
  { href: "/services/commercial", label: "Commercial" },
  { href: "/services/industrial", label: "Industrial" },
  { href: "/services", label: "All Services" },
] as const;

export default function ServicesSubNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-[--navbar-height] z-40 border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <ul className="flex gap-8 overflow-x-auto whitespace-nowrap py-3 text-sm font-medium">
          {items.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    isActive
                      ? "border-b-2 border-brand-green pb-1 font-semibold text-brand-green"
                      : "text-brand-muted transition-colors hover:text-brand-green",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
