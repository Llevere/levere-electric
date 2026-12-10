import { BUSINESS, LICENCE_LABEL } from "@/lib/site";

// The facts a homeowner checks first, set like the nameplate on a panel.
const ITEMS = [
  { value: LICENCE_LABEL, label: "Licensed electrical contractor", accent: true },
  { value: "Fully insured", label: "Up to $2M liability coverage" },
  { value: "Lutron RadioRA 3", label: "Certified for smart lighting" },
  { value: "5-star rated", label: "By homeowners on Google" },
  {
    value: "London & area",
    label: `${BUSINESS.primaryAreas.slice(1, 4).join(", ")} & more`,
  },
] as const;

export default function HeroTrustList() {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-x-6 border-t border-brand-cream/10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8">
      {ITEMS.map((item) => (
        <li
          key={item.value}
          className="border-b border-brand-cream/10 py-4 last:col-span-2 sm:last:col-span-1 lg:border-b-0 lg:pt-6 lg:pb-0"
        >
          <div
            className={`text-base font-medium tabular-nums ${
              "accent" in item ? "text-brand-gold" : "text-brand-cream"
            }`}
          >
            {item.value}
          </div>
          <div className="mt-1 text-sm text-brand-cream/65">{item.label}</div>
        </li>
      ))}
    </ul>
  );
}
