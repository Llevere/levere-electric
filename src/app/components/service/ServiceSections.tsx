import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/ssr";

/**
 * The standard service-page section: the heading sits in a left column and
 * the content beside it, so a wide window is used instead of left empty.
 * On phones the two stack.
 */
export function SplitSection({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-brand-cream/10">
      <div className="shell section-y grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="h-section">{title}</h2>
          {intro && (
            <p className="mt-3 text-base leading-relaxed text-brand-cream/75">
              {intro}
            </p>
          )}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export type Benefit = { title: string; text: string };

/** Three numbered columns: "what working with us looks like" for this service. */
export function BenefitGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
  footer,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  items: readonly Benefit[];
  /** Optional link under the columns. */
  footer?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className="scroll-mt-24 border-t border-brand-cream/10"
    >
      <div className="shell section-y">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 id={id ? `${id}-heading` : undefined} className="h-section">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-base leading-relaxed text-brand-cream/75">
              {intro}
            </p>
          )}
        </div>
        <ol className="mt-10 grid gap-x-10 md:grid-cols-3">
          {items.map((b, i) => (
            <li
              key={b.title}
              className="border-t border-brand-cream/10 py-6 md:pb-0"
            >
              <span
                aria-hidden="true"
                className="text-sm tabular-nums text-brand-gold"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-medium text-brand-cream">
                {b.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-brand-cream/75">
                {b.text}
              </p>
            </li>
          ))}
        </ol>
        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </section>
  );
}

/** The list itself: check marks in one column, text in the next. */
function Checks({
  items,
  columns = false,
}: {
  items: readonly string[];
  columns?: boolean;
}) {
  return (
    <ul
      className={`grid gap-x-10 border-t border-brand-cream/10 ${
        columns ? "md:grid-cols-2" : ""
      }`}
    >
      {items.map((s) => (
        <li
          key={s}
          className="flex gap-3 border-b border-brand-cream/10 py-4 text-base leading-relaxed text-brand-cream/85"
        >
          <Check
            size={18}
            weight="bold"
            aria-hidden="true"
            className="mt-1 shrink-0 text-brand-gold"
          />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

/** Checked list in a titled section. */
export function CheckList({
  title,
  intro,
  items,
}: {
  title: string;
  intro?: string;
  items: readonly string[];
}) {
  return (
    <SplitSection title={title} intro={intro}>
      <Checks items={items} columns />
    </SplitSection>
  );
}

/** Two checked lists side by side, each with its own heading. */
export function CheckColumns({
  lists,
}: {
  lists: readonly { title: string; items: readonly string[] }[];
}) {
  return (
    <section className="border-t border-brand-cream/10">
      <div className="shell section-y grid gap-12 lg:grid-cols-2 lg:gap-16">
        {lists.map((l) => (
          <div key={l.title}>
            <h2 className="h-section">{l.title}</h2>
            <div className="mt-8">
              <Checks items={l.items} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Numbered "how it works" steps. */
export function StepList({
  title,
  steps,
}: {
  title: string;
  steps: readonly { title: string; text: string }[];
}) {
  return (
    <SplitSection title={title}>
      <ol className="grid gap-x-10 border-t border-brand-cream/10 md:grid-cols-2">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="flex gap-4 border-b border-brand-cream/10 py-5"
          >
            <span
              aria-hidden="true"
              className="pt-0.5 text-sm tabular-nums text-brand-gold"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-lg font-medium text-brand-cream">{s.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-brand-cream/75">
                {s.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SplitSection>
  );
}

/** Internal links to related pages (passes link equity, helps crawl paths). */
export function RelatedLinks({
  links,
}: {
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav
      aria-label="Related pages"
      className="border-t border-brand-cream/10"
    >
      <div className="shell flex flex-col gap-4 py-8 md:flex-row md:items-baseline md:gap-10">
        <h2 className="shrink-0 text-sm font-medium text-brand-cream/65">
          Related
        </h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-quiet">
                {l.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
