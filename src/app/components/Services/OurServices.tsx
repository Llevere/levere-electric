import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import SectionHeader from "@/components/SectionHeader";
import ServiceDirectory, { type DirectoryItem } from "./ServiceDirectory";
import { getImagesByFileName } from "@/lib/homeImages";
import { JOBBER, PRICE } from "@/lib/site";

/** `image` is a /public path, or a file name in the Blob home/ or services/ folder. */
const SERVICES: (DirectoryItem & { image: string })[] = [
  {
    title: "EV Charger Installation",
    description:
      "Professional Level 2 charger installation, with a load calculation, ESA permit and inspection, and load-management options.",
    href: "/ev-charger-installation",
    quote: JOBBER.ev,
    image: "/projects/tesla-wall-connector.webp",
    estimate: `From ${PRICE.ev}`,
    duration: "2–4 hr",
  },
  {
    title: "Panel & Service Upgrades",
    description:
      "100A–200A upgrades, meter base repairs, grounding, bonding, and full electrical service upgrades. Load calculation first.",
    href: "/panel-service-upgrades",
    quote: JOBBER.panel,
    image: "panel.jpg",
    estimate: PRICE.serviceUpgrade,
    duration: "8 hr",
  },
  {
    title: "Smart Homes & Lutron Lighting",
    description:
      "Lutron RadioRA 3 certified lighting scenes, keypads and schedules that fit the way your household lives.",
    href: "/smart-home-lighting",
    quote: JOBBER.general,
    image: "residential-lighting.jpeg",
    estimate: "Quoted per project",
  },
  {
    title: "Electrical Services",
    description:
      "Lighting, receptacles, troubleshooting, renovations, aluminum wiring pigtails, and general residential electrical work.",
    href: "/services",
    quote: JOBBER.general,
    image: "residential-repair.jpg",
    estimate: "Call for estimate",
  },
];

export default async function OurServicesSection() {
  const [home, services] = await Promise.all([
    getImagesByFileName("home/"),
    getImagesByFileName("services/"),
  ]);
  const blob = new Map([...home, ...services]);
  const items = SERVICES.map(({ image, ...item }) => ({
    ...item,
    src: image.startsWith("/") ? image : blob.get(image),
  }));

  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-brand-cream/10"
    >
      <div className="shell section-y">
        <SectionHeader
          id="services-heading"
          title="Our services"
          intro="Expert residential electrical work serving London and area."
          action={
            <Link href="/services" className="link-quiet">
              All services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10">
          <ServiceDirectory items={items} />
        </div>

        <p className="mt-6 text-sm text-brand-cream/75">
          Planning better Wi-Fi alongside a renovation or smart-home project?{" "}
          <Link href="/home-networking" className="link-gold">
            Ask about home networking and UniFi
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
