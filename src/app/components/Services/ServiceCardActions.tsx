import Link from "next/link";

type Props = {
  /** Used for the screen-reader label on "Learn more". */
  title: string;
  /** Internal page describing the service. */
  learnHref: string;
  /** External quote request (Jobber). */
  quoteHref: string;
  quoteLabel?: string;
};

/** "Learn more" + "Get A Quote" pair, full width and stacked so every card lines up. */
export default function ServiceCardActions({
  title,
  learnHref,
  quoteHref,
  quoteLabel = "Get A Quote",
}: Props) {
  return (
    <div className="flex flex-col gap-3">
      <Link
        href={learnHref}
        className="inline-flex w-full items-center justify-center rounded-md border border-brand-gold/50 px-5 py-2.5 text-sm text-brand-cream transition hover:bg-brand-gold/10"
      >
        Learn more<span className="sr-only"> about {title}</span>
      </Link>
      <Link
        href={quoteHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center rounded-md bg-brand-gold px-5 py-2.5 text-sm font-semibold text-brand-navy transition hover:bg-brand-gold-3 active:bg-brand-gold-2"
      >
        {quoteLabel}
      </Link>
    </div>
  );
}
