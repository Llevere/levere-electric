"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  isAdminPath,
  readChoice,
  subscribeToChoice,
  track,
  updateTracking,
} from "@/lib/tracking";

const LINK_EVENTS = [
  ["booking_click", 'a[href*="getjobber.com/"][href*="/public/requests/"]'],
  ["phone_click", 'a[href^="tel:"]'],
] as const;

const FIELD =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const inField = (node: Node | null) =>
  !!(node instanceof Element ? node : node?.parentElement)?.closest(FIELD);

function onClick(e: MouseEvent) {
  // auxclick also fires for the right button, which only opens a menu.
  if (e.type === "auxclick" && e.button !== 1) return;
  if (!(e.target instanceof Element)) return;
  for (const [event, selector] of LINK_EVENTS) {
    const link = e.target.closest(selector);
    if (link) {
      const button_text = link.textContent?.trim() ?? "";
      track(event, { page: location.pathname, button_text });
    }
  }
}

/** Reports text once the visitor has stopped selecting for a second. */
function watchHighlights() {
  let timer = 0;
  let lastSent = "";
  const onSelect = () => {
    clearTimeout(timer);
    const page = location.pathname;
    if (isAdminPath(page)) return;
    timer = window.setTimeout(() => {
      const selection = getSelection();
      const text = selection?.toString().trim() ?? "";
      if (text.length < 3 || text === lastSent) return;
      if (
        [
          document.activeElement,
          selection!.anchorNode,
          selection!.focusNode,
        ].some(inField)
      ) {
        return;
      }
      lastSent = text;
      track("text_highlighted", { page, text: text.slice(0, 100) });
    }, 1000);
  };
  document.addEventListener("selectionchange", onSelect);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("selectionchange", onSelect);
  };
}

export default function VisitorTracking() {
  const admin = isAdminPath(usePathname());
  const choice = useSyncExternalStore(subscribeToChoice, readChoice, () => null);

  // Layout effect: the recorder has to stop before it sees an /admin page.
  useLayoutEffect(() => updateTracking(admin), [admin, choice]);

  useEffect(() => {
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    const stopWatching = watchHighlights();
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      stopWatching();
    };
  }, []);

  return null;
}
