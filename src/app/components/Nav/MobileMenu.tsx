"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_EXTRA_ITEMS, NAV_ITEMS, isActive } from "./navItems";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
    const pathname = usePathname();

    return (
        <div
            className={[
                "md:hidden",
                "fixed left-0 right-0 z-40",
                "top-20",
                open ? "pointer-events-auto" : "pointer-events-none",
            ].join(" ")}
            aria-hidden={!open}
        >
            <div
                onClick={onClose}
                className={[
                    "fixed inset-0 top-20",
                    "bg-black/60",
                    "transition-opacity duration-200",
                    open ? "opacity-100" : "opacity-0",
                ].join(" ")}
            />

            <div
                onClick={(e) => e.stopPropagation()}
                className={[
                    "relative w-full",
                    "border-b border-brand-cream/10 bg-brand-navy",
                    "origin-top",
                    "transition-[transform,opacity] duration-200 ease-out",
                    open ? "scale-y-100 opacity-100" : "scale-y-95 opacity-0",
                ].join(" ")}
            >
                <div className="shell py-5">
                    <nav className="flex flex-col gap-2">
                        {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => {
                            const active = isActive(pathname, item);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    tabIndex={open ? 0 : -1}
                                    className={[
                                        "rounded-lg px-3 py-3 text-sm font-medium",
                                        "transition-colors",
                                        active
                                            ? "bg-brand-cream/10 text-brand-gold"
                                            : "text-brand-cream/90 hover:bg-brand-cream/10 hover:text-brand-gold",
                                    ].join(" ")}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}

                        <div className="pt-2">
                            <Link
                                href="/book"
                                onClick={onClose}
                                tabIndex={open ? 0 : -1}
                                className="btn btn-primary w-full"
                            >
                                Request a quote
                            </Link>
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    );
}
