import type { Metadata } from "next";
import Link from "next/link";
import { getImagesByFileName } from "@/lib/homeImages";
import {
  AREAS_TEXT,
  BUSINESS_ID,
  LICENCE_LABEL,
  SITE_URL,
  pageMetadata,
} from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaPanel from "@/components/CtaPanel";
import { SERVICES } from "./servicesData";
import ServiceDirectory from "@/components/Services/ServiceDirectory";

export const metadata: Metadata = pageMetadata(
  "Residential Electrical Services, London ON",
  `Residential electrician in London, ON: EV chargers, panel upgrades, Lutron smart lighting, home networking, lighting and repairs. ${LICENCE_LABEL}.`,
  "/services",
);

export default async function Services() {
  const [home, services, pool] = await Promise.all([
    getImagesByFileName("home/"),
    getImagesByFileName("services/"),
    getImagesByFileName("gallery/pool/"),
  ]);
  const images = new Map([...home, ...services, ...pool]);

  const items = SERVICES.map((item) => ({
    title: item.title,
    description: item.description,
    // Services without their own page only offer the quote button.
    href: item.href === "/book" ? undefined : item.href,
    quote: item.quote,
    src: item.src ?? (item.key ? images.get(item.key) : undefined),
    duration: item.duration,
    estimate: item.estimate,
  }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Residential electrical services in London, Ontario",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.description,
              url: `${SITE_URL}${s.href === "/book" ? "/services" : s.href}`,
              provider: { "@id": BUSINESS_ID },
            },
          })),
        }}
      />
      <section className="shell pt-8 pb-16 lg:pb-24">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-16">
          <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl lg:col-span-6">
            Residential electrical services in London, Ontario
          </h1>
          <div className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-brand-cream/80">
              Levere Electric is an owner-operated, ESA-licensed electrical
              contractor ({LICENCE_LABEL}) serving homeowners in {AREAS_TEXT}.
              From an EV charger to a smarter home, start with the service that
              fits your project. Clean installs, proper permits and clear
              pricing on every job.
            </p>
            <p className="mt-4 text-base text-brand-cream/75">
              Not sure which one you need?{" "}
              <Link href="/book" className="link-gold">
                Send a photo and a short note
              </Link>{" "}
              or browse the{" "}
              <Link href="/photo-gallery" className="link-gold">
                project photo gallery
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-12">
          <ServiceDirectory items={items} heading="h2" priorityCount={2} />
        </div>
      </section>
      <CtaPanel />
    </>
  );
}
