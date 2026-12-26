"use client";

import { useSelectedLayoutSegment } from "next/navigation";

/** Hides the public site's parts (menu, footer, tracking) on Brandon's dashboard. */
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  return useSelectedLayoutSegment() === "dashboard" ? null : children;
}
