"use client";

import Link from "next/link";
import { Check } from "@phosphor-icons/react/ssr";
import { JOBBER } from "@/lib/site";
import { useMemo } from "react";
import { PACKAGES, PackageKey } from "../data";

export default function PackageCardMobile({
  selectedKey,
  onSelect,
}: {
  selectedKey: PackageKey;
  onSelect: (k: PackageKey) => void;
}) {
  const selected = useMemo(
    () => PACKAGES.find((p) => p.key === selectedKey)!,
    [selectedKey],
  );

  return (
    <div className="rounded-2xl border border-brand-cream/10 bg-brand-navy-2">
      {/* Tabs (top of card) */}
      <div className="grid grid-cols-3 gap-2 border-b border-brand-cream/10 p-2">
        {PACKAGES.map((p) => {
          const active = p.key === selectedKey;
          return (
            <button
              key={p.key}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(p.key)}
              className={[
                "min-h-11 rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors",
                active
                  ? "bg-brand-navy-3 text-brand-cream"
                  : "text-brand-cream/65 hover:text-brand-cream",
              ].join(" ")}
            >
              {p.tab}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex min-h-105 flex-col p-6">
        <div>
          <h3 className="text-base font-medium text-brand-cream">
            {selected.title}
          </h3>
          <p className="mt-3 text-2xl font-medium leading-tight tracking-tight tabular-nums text-brand-gold">
            {selected.price}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-brand-cream/75">
            {selected.note}
          </p>

          <ul className="mt-6 border-t border-brand-cream/10 text-sm text-brand-cream/85">
            {selected.bullets.map((b) => (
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
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={JOBBER.ev}
            className="btn btn-primary w-full"
          >
            {selected.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
