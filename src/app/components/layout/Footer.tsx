import Image from "next/image";
import Link from "next/link";
import BookNowButton from "../BookNowButton";
import { PrivacyChoicesButton } from "../PrivacyBar";
import { ALL_AREAS_TEXT, BUSINESS, PHONE_HREF } from "@/lib/site";
import { TRACKING_ENABLED } from "@/lib/tracking";

const SERVICE_LINKS = [
  { label: "EV Charger Installation", href: "/ev-charger-installation" },
  { label: "Panel & Service Upgrades", href: "/panel-service-upgrades" },
  { label: "Smart Homes & Lutron Lighting", href: "/smart-home-lighting" },
  { label: "Home Networking & UniFi", href: "/home-networking" },
  { label: "All Electrical Services", href: "/services" },
] as const;

const SITE_LINKS = [
  { label: "Project Photos", href: "/photo-gallery" },
  { label: "Homeowner Guides", href: "/blog" },
  { label: "Request a Quote", href: "/book" },
] as const;

export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-cream/10 bg-brand-dark-navy [[data-privacy-bar]_&]:pb-44">
      <div className="shell">
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_auto]">
          <div className="flex items-start gap-5">
            <div className="relative h-16 w-32 shrink-0">
              <Image
                src="/FullLogo-Dark.jpg"
                alt="Levere Electric"
                fill
                sizes="128px"
                className="object-contain"
                priority={false}
              />
            </div>

            <div className="text-sm leading-relaxed text-brand-cream/80">
              <div className="text-base font-medium text-brand-cream">
                Levere Electric
              </div>
              <div>Owner-operated by {BUSINESS.owner}</div>
              <div>ECRA/ESA License #{BUSINESS.licence}</div>
              <div>Lutron RadioRA 3 certified</div>
              <div>London, Ontario</div>
            </div>
          </div>

          <nav aria-label="Services" className="text-sm text-brand-cream/80">
            <div className="font-medium text-brand-cream">Services</div>
            <ul className="mt-2 space-y-2">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link className="transition-colors hover:text-brand-gold" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 font-medium text-brand-cream">Explore</div>
            <ul className="mt-2 space-y-2">
              {SITE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link className="transition-colors hover:text-brand-gold" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm text-brand-cream/80">
            <div>
              <span className="text-brand-cream/55">Phone</span>{" "}
              <a className="hover:text-brand-gold" href={PHONE_HREF}>
                {BUSINESS.phone}
              </a>
            </div>
            <div className="mt-1">
              <span className="text-brand-cream/55">Email</span>{" "}
              <a
                className="hover:text-brand-gold"
                href={`mailto:${BUSINESS.email}`}
              >
                {BUSINESS.email}
              </a>
            </div>
            <div className="mt-4">
              <div className="text-brand-cream/55">Serving</div>
              <div className="max-w-xs">
                {ALL_AREAS_TEXT} &amp; surrounding area
              </div>
            </div>
            <div className="mt-4">
              <div className="text-brand-cream/55">Find us on</div>
              <div className="flex gap-3">
                <a
                  className="hover:text-brand-gold"
                  href={BUSINESS.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google
                </a>
                <a
                  className="hover:text-brand-gold"
                  href={BUSINESS.bbbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BBB
                </a>
                <a
                  className="hover:text-brand-gold"
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
                <a
                  className="hover:text-brand-gold"
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </div>
              <div className="mt-4">
                <span className="text-brand-cream/55">Hours</span>{" "}
                {BUSINESS.openingHoursLabel}
              </div>
            </div>
          </div>

          <div>
            <BookNowButton />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-brand-cream/10 py-6 text-xs text-brand-cream/50">
          <span>
            © {new Date().getFullYear()} Levere Electric. All rights reserved.
          </span>
          <Link className="hover:text-brand-gold" href="/privacy">
            Privacy and cookies
          </Link>
          {TRACKING_ENABLED && (
            <PrivacyChoicesButton className="cursor-pointer hover:text-brand-gold" />
          )}
        </div>
      </div>
    </footer>
  );
}
