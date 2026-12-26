import Image from "next/image";
import Link from "next/link";
import { FacebookLogo, InstagramLogo } from "@phosphor-icons/react/ssr";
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

const SOCIAL_LINKS = [
  { label: "Facebook", href: BUSINESS.facebookUrl, Icon: FacebookLogo },
  { label: "Instagram", href: BUSINESS.instagramUrl, Icon: InstagramLogo },
] as const;

const LINK_CLASS =
  "underline-offset-4 transition-colors hover:text-brand-gold hover:underline";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <div className="text-base font-medium text-brand-cream">{title}</div>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link className={LINK_CLASS} href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-cream/10 bg-brand-dark-navy [[data-privacy-bar]_&]:pb-52">
      <div className="shell">
        <div className="grid gap-10 pt-12 pb-10 text-sm text-brand-cream/80 md:grid-cols-2 lg:grid-cols-4 lg:pt-16">
          <div>
            <Image
              src="/FullLogo-Dark.jpg"
              alt="Levere Electric"
              width={160}
              height={98}
            />
            <div className="mt-4 leading-relaxed">
              <div>Owner-operated by {BUSINESS.owner}</div>
              <div>ECRA/ESA License #{BUSINESS.licence}</div>
              <div>Lutron RadioRA 3 certified</div>
              <div>London, Ontario</div>
            </div>
            <div className="mt-6">
              <BookNowButton />
            </div>
          </div>

          <LinkColumn title="Services" links={SERVICE_LINKS} />
          <LinkColumn title="Explore" links={SITE_LINKS} />

          <div>
            <div className="text-base font-medium text-brand-cream">Contact</div>
            <div className="mt-3">
              <span className="text-brand-cream/55">Phone</span>{" "}
              <a className={LINK_CLASS} href={PHONE_HREF}>
                {BUSINESS.phone}
              </a>
            </div>
            <div className="mt-2">
              <span className="text-brand-cream/55">Email</span>{" "}
              <a className={LINK_CLASS} href={`mailto:${BUSINESS.email}`}>
                {BUSINESS.email}
              </a>
            </div>
            <div className="mt-2">
              <span className="text-brand-cream/55">Hours</span>{" "}
              {BUSINESS.openingHoursLabel}
            </div>
            <div className="mt-4">
              <div className="text-brand-cream/55">Serving</div>
              <div className="max-w-xs">
                {ALL_AREAS_TEXT} &amp; surrounding area
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              <a
                className={LINK_CLASS}
                href={BUSINESS.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google reviews
              </a>
              <a
                className={LINK_CLASS}
                href={BUSINESS.bbbUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                BBB profile
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-brand-cream/10 py-4 text-xs text-brand-cream/50">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>
              © {new Date().getFullYear()} Levere Electric. All rights reserved.
            </span>
            <Link className={LINK_CLASS} href="/privacy">
              Privacy and cookies
            </Link>
            {TRACKING_ENABLED && (
              <PrivacyChoicesButton
                className={`cursor-pointer ${LINK_CLASS}`}
              />
            )}
          </div>
          {/* Negative margin lines the icon, not its tap area, up with the edge. */}
          <div className="-mr-2.5 flex">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                className="flex size-11 items-center justify-center text-brand-cream/80 transition-colors hover:text-brand-gold"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Levere Electric on ${label}`}
              >
                <Icon size={24} weight="fill" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
