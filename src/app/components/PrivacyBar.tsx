"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BOOKING_LINK,
  PHONE_LINK,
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

const GAP = 8;

/** Slides the bar away while a booking or phone button is underneath it. */
function keepButtonsClear() {
  const bar = document.getElementById(PRIVACY_BAR_ID);
  if (!bar) return;
  // offset* ignores the slide, so this is always where the bar rests.
  const left = bar.offsetLeft - GAP;
  const right = bar.offsetLeft + bar.offsetWidth + GAP;
  const top = bar.offsetTop - GAP;
  const covers =
    !bar.contains(document.activeElement) &&
    [...document.querySelectorAll(`${BOOKING_LINK}, ${PHONE_LINK}`)].some(
      (link) => {
        const box = link.getBoundingClientRect();
        return (
          box.width > 0 &&
          box.bottom > top &&
          box.top < window.innerHeight &&
          box.right > left &&
          box.left < right
        );
      },
    );
  bar.toggleAttribute("data-away", covers);
}

/** Asks before tracking: a card at the bottom, in the right corner on desktop. */
export default function PrivacyBar() {
  const pathname = usePathname();

  useEffect(() => {
    keepButtonsClear();
    // Also catches content that grows, such as an opened FAQ answer.
    const resize = new ResizeObserver(keepButtonsClear);
    resize.observe(document.getElementById("main-content")!);
    window.addEventListener("scroll", keepButtonsClear, { passive: true });
    window.addEventListener("resize", keepButtonsClear);
    document.addEventListener("focusin", keepButtonsClear);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", keepButtonsClear);
      window.removeEventListener("resize", keepButtonsClear);
      document.removeEventListener("focusin", keepButtonsClear);
    };
  }, [pathname]);

  if (isAdminPath(pathname)) return null;

  const choose = (choice: Choice) => {
    saveChoice(choice);
    // The pressed button is now hidden; don't leave keyboard users nowhere.
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <section
      id={PRIVACY_BAR_ID}
      tabIndex={-1}
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-3 z-30 hidden rounded-xl border border-brand-cream/15 bg-brand-dark-navy p-4 shadow-[0_12px_32px_rgba(0,0,0,0.45)] outline-none transition-[translate,visibility] duration-200 data-away:invisible data-away:translate-y-[calc(100%+1rem)] motion-reduce:transition-none sm:left-auto sm:right-4 sm:bottom-4 sm:w-96 [[data-privacy-bar]_&]:block"
    >
      <p className="text-sm text-brand-cream/85">
        We use cookies to see how visitors use our site, so we can improve it.{" "}
        <Link href="/privacy" className="link-gold">
          Privacy and cookies
        </Link>
      </p>
      <div className="mt-3 flex gap-3">
        {CHOICES.map(({ label, choice }) => (
          <button
            key={choice}
            type="button"
            onClick={() => choose(choice)}
            className="flex-1 cursor-pointer whitespace-nowrap rounded-md border border-brand-gold px-5 py-2.5 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold/10"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Reopens the bar so the choice can be changed. */
export function PrivacyChoicesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openPrivacyBar} className={className}>
      Cookie choices
    </button>
  );
}
