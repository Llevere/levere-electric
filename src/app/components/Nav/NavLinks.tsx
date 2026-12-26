"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, isActive } from "./navItems";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="hidden items-center gap-6 whitespace-nowrap md:flex lg:gap-9"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={[
              "relative py-2 text-sm font-medium transition-colors",
              // Underline marks the current page; it fades in on hover too.
              "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand-gold after:transition-opacity",
              item.desktopFromLg ? "hidden lg:inline-block" : "",
              item.desktopFromXl ? "hidden xl:inline-block" : "",
              active
                ? "text-brand-cream after:opacity-100"
                : "text-brand-cream/75 after:opacity-0 hover:text-brand-cream hover:after:opacity-40",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
