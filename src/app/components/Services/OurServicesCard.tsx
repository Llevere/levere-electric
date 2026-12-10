import Link from "next/link";
import ServiceCardActions from "./ServiceCardActions";
import type { ServiceCardType } from "./types/ServiceCard";

export default function OurServiceCard({
  title,
  description,
  learnHref,
  href,
  Icon,
}: ServiceCardType) {
  return (
    <div
      className={[
        "relative flex h-full flex-col overflow-hidden rounded-xl",
        "border border-brand-cream/10",
        "bg-brand-navy/45 backdrop-blur-sm",
        "px-7 py-10 text-center",
        "shadow-[0_16px_50px_rgba(0,0,0,0.35)]",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/6 to-transparent" />

      <div className="relative mb-6 flex justify-center text-brand-gold">
        <Icon size={44} weight="duotone" aria-hidden="true" />
      </div>

      <h3 className="relative text-xl font-semibold text-brand-cream xl:min-h-14">
        <Link href={learnHref} className="hover:text-brand-gold transition">
          {title}
        </Link>
      </h3>

      <p className="relative mt-5 text-sm leading-relaxed text-brand-cream/75">
        {description}
      </p>

      {/* mt-auto pins the buttons to the bottom so they line up across cards */}
      <div className="relative mt-auto pt-8">
        <ServiceCardActions
          title={title}
          learnHref={learnHref}
          quoteHref={href}
        />
      </div>
    </div>
  );
}
