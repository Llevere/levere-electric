import type { ReactNode } from "react";

/**
 * Marks a detail Brandon still has to supply. A production build that renders
 * one fails on purpose, so an unfinished page can never go live.
 */
export default function Placeholder({ children }: { children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production") {
    throw new Error(`Unfilled service page placeholder: ${children}`);
  }
  return (
    <span className="inline-block rounded-md border border-dashed border-brand-gold bg-brand-gold/10 px-2 py-0.5 text-sm font-medium text-brand-gold">
      Brandon: {children}
    </span>
  );
}
