import { CaretDown } from "@phosphor-icons/react/ssr";

/** One FAQ entry. Native <details> needs no JavaScript and keeps the answer in the HTML. */
export default function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="faq-item group border-b border-brand-cream/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-brand-cream transition-colors hover:text-brand-gold">
        {q}
        <CaretDown
          size={18}
          aria-hidden="true"
          className="shrink-0 text-brand-cream/65 transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <p className="max-w-3xl pb-6 text-base leading-relaxed text-brand-cream/75">
        {a}
      </p>
    </details>
  );
}
