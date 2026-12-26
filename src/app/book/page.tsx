import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/ssr";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  AREAS_TEXT,
  BUSINESS,
  JOBBER,
  LICENCE_LABEL,
  PHONE_HREF,
  pageMetadata,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Request an Electrician Quote in London, ON",
  `Request a quote from Levere Electric in London, ON for EV chargers, panel upgrades, smart lighting and repairs. Call ${BUSINESS.phone} or send a request online.`,
  "/book",
);

const REQUESTS = [
  {
    title: "EV charger installation",
    desc: "Level 2 chargers for Tesla, Ford, Hyundai/Kia, GM, VW and more. A photo of your panel and the spot you want the charger gets you a faster quote.",
    href: JOBBER.ev,
    learn: "/ev-charger-installation",
  },
  {
    title: "Panel or service upgrade",
    desc: "100A to 200A upgrades, panel replacements, grounding and bonding. Include a photo of the panel with the cover on.",
    href: JOBBER.panel,
    learn: "/panel-service-upgrades",
  },
  {
    title: "Smart homes, networking, lighting and repairs",
    desc: "Lutron RadioRA 3 lighting, a UniFi enquiry, troubleshooting, lighting, receptacles, renovations, pool and hot-tub circuits, aluminum wiring pigtails.",
    href: JOBBER.general,
    learn: "/services",
  },
] as const;

const HELPFUL = [
  "Your city and a short description of the work.",
  "Photos of the area, existing equipment and any labels (closed covers only, please).",
  "For EV charging: your vehicle or charger model and where the car usually parks.",
  "For smart lighting: the rooms and routines you want to improve.",
  "For networking: a floor plan or room list and where the Wi-Fi lets you down.",
] as const;

export default function Book() {
  return (
    <section className="shell pt-8 pb-16 lg:pb-24">
      <Breadcrumbs items={[{ label: "Request a quote", href: "/book" }]} />

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl">
            Request a quote
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-brand-cream/80">
            Tell us what you need and where you are. Requests go straight to{" "}
            {BUSINESS.owner}, and you get a written quote before any work
            starts. Serving {AREAS_TEXT}.
          </p>

          <div className="mt-10 rounded-2xl border border-brand-cream/10 bg-brand-navy-2 p-6">
            <h2 className="text-lg font-medium text-brand-cream">
              Prefer to call or email?
            </h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-sm text-brand-cream/65">Phone</dt>
                <dd>
                  <a
                    className="text-2xl font-medium tabular-nums text-brand-gold transition-colors hover:text-brand-gold-3"
                    href={PHONE_HREF}
                  >
                    {BUSINESS.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-brand-cream/65">Email</dt>
                <dd>
                  <a
                    className="link-gold break-all"
                    href={`mailto:${BUSINESS.email}`}
                  >
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-brand-cream/75">
              ESA licensed ({LICENCE_LABEL}) and fully insured. Existing
              customers can view quotes and invoices in the{" "}
              <a
                className="link-gold"
                href={JOBBER.clientHub}
                target="_blank"
                rel="noopener noreferrer"
              >
                Client Hub
              </a>
              .
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="sr-only">Choose a request type</h2>
          <ol className="border-t border-brand-cream/10">
            {REQUESTS.map((r, i) => (
              <li
                key={r.title}
                className="grid gap-x-6 gap-y-4 border-b border-brand-cream/10 py-6 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:items-center"
              >
                <span
                  aria-hidden="true"
                  className="hidden text-sm tabular-nums text-brand-cream/55 sm:block"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-medium text-brand-cream">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-cream/75">
                    {r.desc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:flex-col sm:items-stretch">
                  <Link
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Start request
                  </Link>
                  <Link href={r.learn} className="link-quiet sm:justify-center">
                    Learn more
                    <span className="sr-only"> about {r.title.toLowerCase()}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="mt-12 text-2xl font-medium tracking-tight text-brand-cream">
            Helpful details to include
          </h2>
          <ul className="mt-5 border-t border-brand-cream/10">
            {HELPFUL.map((h) => (
              <li
                key={h}
                className="flex gap-3 border-b border-brand-cream/10 py-4 text-base leading-relaxed text-brand-cream/85"
              >
                <Check
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand-gold"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-brand-cream/65">
            Sending a request opens our Jobber form. It is an enquiry, not a
            booking; we confirm the scope and a time with you separately.
          </p>
        </div>
      </div>
    </section>
  );
}
