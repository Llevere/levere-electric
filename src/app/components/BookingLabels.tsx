"use client";

import { useEffect } from "react";
import { labelledUrl, resolveLeadSource } from "@/lib/leadSource";

// Request forms only; the client login link (/client_hubs/) is left alone.
const BOOKING_LINK =
  'a[href^="https://clienthub.getjobber.com/"][href*="/public/requests/"]';

// pointerdown and focusin run before the browser reads the link for a new tab,
// a long press or the right-click menu; click covers assistive technology.
const EVENTS = ["pointerdown", "focusin", "click"] as const;

/** Labels every Jobber booking link with the visitor's source as it is used. */
export default function BookingLabels() {
  useEffect(() => {
    const labels = resolveLeadSource();

    const onUse = (e: Event) => {
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest<HTMLAnchorElement>(BOOKING_LINK);
      if (link) link.href = labelledUrl(link.href, labels);
    };

    // Capture phase, so a stopPropagation() in the page can't skip it.
    EVENTS.forEach((type) => document.addEventListener(type, onUse, true));
    return () =>
      EVENTS.forEach((type) => document.removeEventListener(type, onUse, true));
  }, []);

  return null;
}
