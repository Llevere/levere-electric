import type { ReactNode } from "react";
import SkeletonImage from "@/components/SkeletonImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookNowButton from "@/components/BookNowButton";
import CallButton from "@/components/CallButton";
import { LICENCE_LABEL } from "@/lib/site";

type Props = {
  crumb: { label: string; href: string };
  eyebrow: string;
  title: ReactNode;
  /** Answer-first paragraph that search and AI answers can quote directly. */
  lead: string;
  quoteHref: string;
  quoteLabel: string;
  image?: { src: string; alt: string } | null;
};

/** Service page header. Text comes first so phones paint it before the photo. */
export default function ServiceHero({
  crumb,
  eyebrow,
  title,
  lead,
  quoteHref,
  quoteLabel,
  image,
}: Props) {
  return (
    <section className="shell pt-8 pb-12 lg:pb-16">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, crumb]} />
      <div
        className={`mt-8 grid items-center gap-10 lg:gap-16 ${image ? "lg:grid-cols-12" : ""}`}
      >
        <div className={image ? "lg:col-span-7" : "max-w-4xl"}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl xl:text-6xl xl:tracking-[-0.03em]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-cream/80">
            {lead}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookNowButton href={quoteHref} label={quoteLabel} />
            <CallButton />
          </div>
          <p className="mt-5 text-sm text-brand-cream/65">
            <span className="tabular-nums text-brand-gold">{LICENCE_LABEL}</span>{" "}
            · Owner-operated · Serving London &amp; area
          </p>
        </div>
        {image && (
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-brand-cream/10 bg-brand-navy-2 lg:col-span-5 lg:aspect-4/5">
            {/* Above the fold on desktop, so preload it rather than lazy-load. */}
            <SkeletonImage
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={75}
              sizes="(min-width: 1440px) 540px, (min-width: 1024px) 40vw, calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
