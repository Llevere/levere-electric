import SkeletonImage from "@/components/SkeletonImage";
import { LICENCE_LABEL } from "@/lib/site";

const FEATURES: readonly { title: string; desc: string; figure?: string }[] = [
  {
    title: "ESA licensed",
    figure: LICENCE_LABEL,
    desc: "Fully certified to perform residential electrical work in Ontario.",
  },
  {
    title: "Fully insured",
    figure: "Up to $2M",
    desc: "Liability coverage for the work we do in your home.",
  },
  {
    title: "5-star Google rated",
    desc: "Trusted by homeowners throughout London, St. Thomas, Dorchester & Komoka.",
  },
  {
    title: "Transparent pricing",
    desc: "Upfront quotes with no hidden fees or surprises.",
  },
  {
    title: "Professional, clean work",
    desc: "Respectful of your home: clean installs, labelled panels, and the right materials.",
  },
  {
    title: "Fast local service",
    desc: "Based in London with quick response times to surrounding communities.",
  },
];

export default function WhyChooseUsSectionClient({
  imageSrc,
}: {
  imageSrc: string;
}) {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-t border-brand-cream/10"
    >
      <div className="shell section-y grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* The photo is the proof: a panel Brandon wired and labelled. */}
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-brand-cream/10 bg-brand-navy-2 lg:col-span-5 lg:aspect-auto lg:min-h-136">
          <SkeletonImage
            src={imageSrc}
            alt="New electrical panel with neatly dressed cable, installed and labelled by Levere Electric"
            fill
            quality={75}
            sizes="(min-width: 1440px) 540px, (min-width: 1024px) 40vw, calc(100vw - 48px)"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-7">
          <h2 id="why-heading" className="h-section">
            Why choose Levere Electric
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-brand-cream/75">
            Professional, reliable, and fully licensed electrical work you can
            trust.
          </p>

          <ol className="mt-8 grid border-t border-brand-cream/10 sm:grid-cols-2 sm:gap-x-10">
            {FEATURES.map((f, i) => (
              <li
                key={f.title}
                className="flex gap-4 border-b border-brand-cream/10 py-5"
              >
                <span
                  aria-hidden="true"
                  className="pt-1 text-sm tabular-nums text-brand-cream/55"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-brand-cream">
                    {f.title}
                  </h3>
                  {f.figure && (
                    <p className="mt-1 text-lg font-medium tabular-nums text-brand-gold">
                      {f.figure}
                    </p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-brand-cream/75">
                    {f.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
