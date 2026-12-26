"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PRIVACY_BAR_ID,
  isAdminPath,
  openPrivacyBar,
  saveChoice,
  type Choice,
} from "@/lib/tracking";

const CHOICES: { label: string; choice: Choice }[] = [
  { label: "Allow", choice: "allowed" },
  { label: "No thanks", choice: "denied" },
];

/**
 * Asks before tracking. It sits in the page above the content rather than
 * floating over it, so it can't cover the booking or phone buttons.
 */
export default function PrivacyBar() {
  if (isAdminPath(usePathname())) return null;

  const choose = (choice: Choice) => {
    saveChoice(choice);
    // The pressed button is now hidden; don't leave keyboard users nowhere.
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <section
      id={PRIVACY_BAR_ID}
      tabIndex={-1}
      aria-label="Privacy choices"
      className="hidden scroll-mt-20 border-b border-brand-cream/10 bg-brand-dark-navy outline-none [[data-privacy-bar]_&]:block"
    >
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-3 px-6 py-3 md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="text-sm text-brand-cream/85">
          Can we record how you use this site, including pages, clicks and a
          replay of your visit? It helps us improve it. We don&apos;t record
          what you type.{" "}
          <Link href="/privacy" className="link-gold">
            Privacy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          {CHOICES.map(({ label, choice }) => (
            <button
              key={choice}
              type="button"
              onClick={() => choose(choice)}
              className="flex-1 cursor-pointer whitespace-nowrap rounded-md border border-brand-gold px-5 py-2.5 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold/10 md:flex-none"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Reopens the bar so the choice can be changed. */
export function PrivacyChoicesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openPrivacyBar} className={className}>
      Privacy choices
    </button>
  );
}
