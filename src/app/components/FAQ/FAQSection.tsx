import { faqJsonLd, type FAQ } from "@/lib/site";
import JsonLd from "../JsonLd";
import FAQItem from "./FAQItem";

type Props = {
  title: string;
  intro?: string;
  items: readonly FAQ[];
  id?: string;
};

/** FAQ accordion plus matching FAQPage structured data. */
export default function FAQSection({ title, intro, items, id = "faq" }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-t border-brand-cream/10"
    >
      <JsonLd data={faqJsonLd(items)} />
      <div className="shell section-y grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 id={`${id}-heading`} className="h-section">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-base leading-relaxed text-brand-cream/75">
              {intro}
            </p>
          )}
        </div>
        <div className="border-t border-brand-cream/10 lg:col-span-8">
          {items.map((f) => (
            <FAQItem key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
