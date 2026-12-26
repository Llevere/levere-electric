import Link from "next/link";
import HeroGallery from "./HeroGallery";
import HeroTrustList from "./HeroTrustList";
import BookNowButton from "@/components/BookNowButton";
import { AREAS_TEXT, JOBBER } from "@/lib/site";

function Hero({ images }: { images: Map<string, string> }) {
  return (
    <section>
      <div className="shell pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.02em] text-brand-cream sm:text-5xl xl:text-6xl xl:tracking-[-0.03em]">
              Licensed electrician in London, Ontario
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-cream/80">
              Owner-operated and ESA-licensed. EV charger installation, panel
              and service upgrades, lighting, troubleshooting and repairs for
              homeowners in {AREAS_TEXT}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookNowButton href={JOBBER.general} />
              <Link
                href="/ev-charger-installation"
                className="btn btn-secondary w-full md:w-fit"
              >
                EV charger installation
              </Link>
            </div>
          </div>

          <HeroGallery images={images} />
        </div>

        <HeroTrustList />
      </div>
    </section>
  );
}

export default Hero;
