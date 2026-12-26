"use client";

import Link from "next/link";
import { Check } from "@phosphor-icons/react/ssr";
import SectionHeader from "@/components/SectionHeader";
import { PACKAGES, PackageKey } from "../data";
import useLocalStorageState from "../hook/useLocalStorageState";
import PackageCardMobile from "./PackageCardMobile";
import { JOBBER } from "@/lib/site";

// The tier most homes end up with; it gets the one highlighted button.
const MOST_COMMON: PackageKey = "extended";

export default function PackagesSection() {
  const [selectedTier, setSelectedTier] = useLocalStorageState<PackageKey>(
    "evTier",
    "standard",
  );

  return (
    <section
      aria-labelledby="packages-heading"
      className="border-t border-brand-cream/10"
    >
      <div className="shell section-y">
        <SectionHeader
          id="packages-heading"
          title="EV charger installation packages"
          intro="Transparent tiers based on distance, wall type, and panel capacity. Final pricing is confirmed after a quick panel photo and site details."
        />

        {/** Desktop */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {PACKAGES.map((p) => {
            const common = p.key === MOST_COMMON;
            return (
              <div
                key={p.key}
                className={`flex h-full flex-col rounded-2xl border bg-brand-navy-2 p-6 lg:p-8 ${
                  common ? "border-brand-gold/50" : "border-brand-cream/10"
                }`}
              >
                <h3 className="text-base font-medium text-brand-cream">
                  {p.title}
                </h3>
                <p className="mt-3 text-2xl font-medium leading-tight tracking-tight tabular-nums text-brand-gold lg:text-3xl">
                  {p.price}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-cream/75">
                  {p.note}
                </p>

                <ul className="mt-6 border-t border-brand-cream/10 text-sm text-brand-cream/85">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 border-b border-brand-cream/10 py-3"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-brand-gold"
                      />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href={JOBBER.ev}
                    className={`btn w-full ${common ? "btn-primary" : "btn-secondary"}`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/** Mobile */}
        <div className="mt-8 md:hidden">
          <PackageCardMobile
            selectedKey={selectedTier}
            onSelect={setSelectedTier}
          />
        </div>
      </div>
    </section>
  );
}
