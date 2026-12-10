import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";

// Next adds noindex to 404 responses automatically.
export const metadata: Metadata = { title: "Page not found" };

const LINKS = [
  { label: "EV charger installation", href: "/ev-charger-installation" },
  { label: "Panel & service upgrades", href: "/panel-service-upgrades" },
  { label: "Smart homes & Lutron lighting", href: "/smart-home-lighting" },
  { label: "All services", href: "/services" },
  { label: "Homeowner guides", href: "/blog" },
  { label: "Request a quote", href: "/book" },
] as const;

export default function NotFound() {
  return (
    <section className="shell section-y">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl">
        Let&apos;s get you to the right place.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-cream/80">
        This page may have moved. Pick a service below or tell us about your
        project.
      </p>
      <ul className="mt-10 grid max-w-4xl gap-x-10 border-t border-brand-cream/10 sm:grid-cols-2">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="flex items-center justify-between gap-4 border-b border-brand-cream/10 py-4 text-brand-cream transition-colors hover:text-brand-gold"
            >
              {l.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
