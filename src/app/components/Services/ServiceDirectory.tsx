import Link from "next/link";
import { ArrowRight, WifiHigh } from "@phosphor-icons/react/ssr";
import SkeletonImage from "@/components/SkeletonImage";

export type DirectoryItem = {
  title: string;
  description: string;
  /** Internal page for the service; omit when there is no dedicated page. */
  href?: string;
  /** Jobber request form. */
  quote: string;
  /** Photo URL. A plain icon tile is shown when missing. */
  src?: string;
  /** Typical time on site, e.g. "2–4 hr". */
  duration?: string;
  /** Price or how it is quoted, e.g. "From $899 + HST". */
  estimate?: string;
};

type Props = {
  items: readonly DirectoryItem[];
  /** Heading level of each service title. */
  heading?: "h2" | "h3";
  /** How many photos from the top to preload. */
  priorityCount?: number;
};

/**
 * Services listed like the circuit directory on a panel door: a number, a
 * label and the detail for each line, with the price where one is published.
 */
export default function ServiceDirectory({
  items,
  heading = "h3",
  priorityCount = 0,
}: Props) {
  const Heading = heading;
  return (
    <ol className="border-t border-brand-cream/10">
      {items.map((item, i) => {
        const priced = item.estimate?.includes("$");
        return (
          <li
            key={item.title}
            className="grid gap-x-8 gap-y-5 border-b border-brand-cream/10 py-6 md:grid-cols-[2rem_11rem_minmax(0,1fr)] lg:grid-cols-[2rem_13rem_minmax(0,1fr)_13rem_11rem] lg:items-center lg:py-7"
          >
            <span
              aria-hidden="true"
              className="hidden pt-1 text-sm tabular-nums text-brand-cream/55 md:row-span-3 md:block lg:row-span-1 lg:pt-0"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-brand-navy-2 md:row-span-3 md:aspect-4/3 lg:row-span-1">
              {item.src ? (
                <SkeletonImage
                  src={item.src}
                  alt={`${item.title} by Levere Electric, London, Ontario`}
                  fill
                  quality={75}
                  priority={i < priorityCount}
                  fetchPriority={i < priorityCount ? "high" : undefined}
                  sizes="(min-width: 1024px) 208px, (min-width: 768px) 176px, calc(100vw - 48px)"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full items-center justify-center text-brand-cream/55"
                >
                  <WifiHigh size={40} />
                </div>
              )}
            </div>

            <div>
              <Heading className="text-xl font-medium tracking-tight text-brand-cream lg:text-2xl">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-brand-gold"
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </Heading>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-cream/75">
                {item.description}
              </p>
            </div>

            <dl className="flex flex-wrap gap-x-10 gap-y-3 md:col-start-3 lg:col-start-auto lg:flex-col">
              {item.estimate && (
                <div>
                  <dt className="text-xs text-brand-cream/55">Price</dt>
                  <dd
                    className={`mt-0.5 font-medium tabular-nums ${
                      priced
                        ? "text-lg text-brand-gold"
                        : "text-base text-brand-cream"
                    }`}
                  >
                    {item.estimate}
                  </dd>
                </div>
              )}
              {item.duration && (
                <div>
                  <dt className="text-xs text-brand-cream/55">
                    Typical time on site
                  </dt>
                  <dd className="mt-0.5 text-base tabular-nums text-brand-cream">
                    {item.duration}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:col-start-3 lg:col-start-auto lg:flex-col lg:items-stretch">
              <Link
                href={item.quote}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Request a quote
              </Link>
              {item.href && (
                <Link href={item.href} className="link-quiet lg:justify-center">
                  Learn more
                  <span className="sr-only"> about {item.title}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
