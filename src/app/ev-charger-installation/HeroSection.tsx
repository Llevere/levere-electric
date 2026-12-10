import ServiceHero from "@/components/service/ServiceHero";
import { AREAS_TEXT, JOBBER, PRICE } from "@/lib/site";
import { FEATURES } from "./data";

// A real install: Wallbox charger with the customer's car on the driveway.
const HERO_IMAGE = {
  src: "/projects/wallbox-home-charging.webp",
  alt: "Wallbox Level 2 EV charger installed by Levere Electric, charging an electric SUV on a driveway in London, Ontario",
};

export default function HeroSection() {
  return (
    <>
      <ServiceHero
        crumb={{ label: "EV charger installation", href: "/ev-charger-installation" }}
        eyebrow="EV charger installation"
        title={
          <>
            EV Charger Installation in{" "}
            <span className="text-brand-gold">London, Ontario</span>
          </>
        }
        lead={`Power your EV properly with a professionally installed Level 2 charger. Standard installs start at ${PRICE.ev}, with a load calculation and the ESA permit and inspection included. Serving ${AREAS_TEXT} and surrounding areas.`}
        quoteHref={JOBBER.ev}
        quoteLabel="Request an EV charger quote"
        image={HERO_IMAGE}
      />

      <section aria-label="Why homeowners choose us for EV charging">
        <ul className="shell grid border-t border-brand-cream/10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="border-b border-brand-cream/10 py-6 lg:border-b-0 lg:py-8"
            >
              <h2 className="text-base font-medium text-brand-cream">
                {f.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-cream/75">
                {f.desc}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
