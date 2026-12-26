"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NavbarLogo from "./NavbarLogo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import BookNowButton from "../BookNowButton";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { JOBBER } from "@/lib/site";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    if (mobileOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full border-b border-brand-cream/10 bg-brand-navy">
        <div className="shell flex h-20 items-center">
          <div className="shrink-0">
            <NavbarLogo />
          </div>

          <div className="flex flex-1 justify-center px-6">
            <NavLinks />
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-5 md:flex">
              {/* Existing customers only, so it stays a quiet link. */}
              <Link
                href={JOBBER.clientHub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-cream/75 transition-colors hover:text-brand-cream"
              >
                Client Hub
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <BookNowButton size="sm" fullWidthOnMobile={false} />
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-md p-2
                text-brand-cream hover:bg-brand-cream/10 transition-colors"
            >
              <div className="relative h-5 w-6">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-200 ${mobileOpen ? "translate-y-2.25 rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 top-2.25 h-0.5 w-6 bg-current transition-opacity duration-200 ${mobileOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 top-4.5 h-0.5 w-6 bg-current transition-transform duration-200 ${mobileOpen ? "-translate-y-2.25 -rotate-45" : ""}`}
                />
              </div>
            </button>
          </div>
        </div>

        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>

      <div className="h-20" />
    </>
  );
}
