"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/running", label: "Overview", exact: true },
  { href: "/running/training", label: "Training" },
  { href: "/running/races", label: "Races" },
  { href: "/running/activities", label: "Activities" },
  { href: "/running/journey", label: "Journey" },
  { href: "/running/gallery", label: "Gallery" },
  { href: "/running/gear", label: "Gear" },
];

export default function JournalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ra-line)] bg-[var(--ra-bg)]">
      <div className="ra-shell flex items-center justify-between gap-4 py-3.5">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="ra-link shrink-0 text-sm text-[var(--ra-muted)]">
            ← RRK
          </Link>
          <Link href="/running" className="ra-display text-[1.1rem] tracking-[-0.03em]">
            Running
          </Link>
        </div>

        <nav aria-label="Running" className="hidden items-center gap-4 text-[13px] lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isActive(link.href, link.exact)
                  ? "text-[var(--ra-accent)]"
                  : "text-[var(--ra-muted)] hover:text-[var(--ra-ink)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="border border-[var(--ra-line-strong)] px-3 py-1.5 text-xs uppercase tracking-[0.12em] lg:hidden"
          aria-expanded={open}
          aria-controls="ra-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div id="ra-mobile-nav" className="border-t border-[var(--ra-line)] lg:hidden">
          <nav aria-label="Running mobile" className="ra-shell flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`border-t border-[var(--ra-line)] py-3 text-sm first:border-t-0 ${
                  isActive(link.href, link.exact) ? "text-[var(--ra-accent)]" : "text-[var(--ra-ink)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
