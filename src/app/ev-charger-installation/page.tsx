import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryImages } from "@/lib/blob";
import {
  JOBBER,
  LICENCE_LABEL,
  PRICE,
  PRICING,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/site";
import { FOLDER_ALT, GalleryFolders } from "@/photo-gallery/galleryData";
import JsonLd from "@/components/JsonLd";
import SkeletonImage from "@/components/SkeletonImage";
import FAQSection from "@/components/FAQ/FAQSection";
import CtaPanel from "@/components/CtaPanel";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import SectionHeader from "@/components/SectionHeader";
import { BenefitGrid, RelatedLinks } from "@/components/service/ServiceSections";
import HeroSection from "./HeroSection";
import PackagesSection from "./package-tiers/PackagesSection";
import { FAQS, LOAD_MANAGEMENT_STEPS } from "./data";

export const metadata: Metadata = pageMetadata(
  "EV Charger Installation in London, Ontario",
  `Level 2 EV charger installation in London, ON from ${PRICE.ev}. Load calculation first, ESA permit included. Tesla and all brands. ${LICENCE_LABEL}.`,
  "/ev-charger-installation",
);

export default async function EvChargerInstallationPage() {
  const gallery = await getGalleryImages(
    `gallery/${GalleryFolders.EVCharging}/`,
  );
  const recentInstalls = gallery.slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Home EV charger installation",
          serviceType: "EV charger installation",
          description:
            `Level 2 home EV charger installation in London, Ontario and surrounding communities. Standard installs start at ${PRICE.ev}, with a load calculation and the ESA permit and inspection included. Tesla Wall Connector and all major charger brands.`,
          path: "/ev-charger-installation",
          price: PRICING.ev,
        })}
      />
      <HeroSection />
      <PackagesSection />

      <BenefitGrid
        id="load-management"
        eyebrow="Capacity first. The right solution second."
        title="An EV charger does not always mean a panel upgrade"
        intro="We assess your home's electrical demand before recommending a charging setup. Depending on the installation, a suitable charging rate or an approved electric vehicle energy management system (EVEMS) can let you charge within the service capacity you already have."
        items={LOAD_MANAGEMENT_STEPS}
        footer={
          <Link href="/panel-service-upgrades" className="link-quiet">
            Learn about panel and service upgrades
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      {recentInstalls.length > 0 && (
        <section
          aria-labelledby="recent-installs-heading"
          className="border-t border-brand-cream/10"
        >
          <div className="shell section-y">
            <SectionHeader
              id="recent-installs-heading"
              title="Recent EV charger installs"
              action={
                <Link href="/photo-gallery/ev-charging" className="link-quiet">
                  See the EV charging gallery
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              }
            />
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {recentInstalls.map((img) => (
                <li
                  key={img.url}
                  className="relative aspect-4/3 overflow-hidden rounded-2xl border border-brand-cream/10 bg-brand-navy-2 sm:aspect-3/4"
                >
                  <SkeletonImage
                    src={img.url}
                    alt={img.alt ?? FOLDER_ALT[GalleryFolders.EVCharging]}
                    fill
                    quality={75}
                    sizes="(min-width: 1440px) 440px, (min-width: 640px) 31vw, calc(100vw - 48px)"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FAQSection
        title="EV charger installation questions"
        intro="Quick answers to the most common questions we get in London and surrounding areas."
        items={FAQS}
      />

      <RelatedLinks
        links={[
          { label: "Panel and service upgrades", href: "/panel-service-upgrades" },
          { label: "Guide: what affects the cost of an EV charger install?", href: "/blog/ev-charger-installation-cost-london-ontario" },
          { label: "Request a quote", href: "/book" },
        ]}
      />

      <CtaPanel
        title="Ready to plan your home charger?"
        text="Send a photo of your panel, the spot you want the charger and your vehicle model. You get a written quote tied to your home, not a generic number."
        href={JOBBER.ev}
        label="Request an EV charger quote"
        secondary={{ label: "See EV install photos", href: "/photo-gallery/ev-charging" }}
      />
    </>
  );
}
