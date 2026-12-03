"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/running", label: "Overview", exact: true },
  { href: "/running/races", label: "Races" },
  { href: "/running/training", label: "Training" },
  { href: "/running/activities", label: "Activities" },
  { href: "/running/journal", label: "Journal" },
  { href: "/running/gear", label: "Gear" },
];

export default function JournalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rj-line)] bg-[var(--rj-bg)]">
      <div className="rj-shell flex items-center justify-between gap-4 py-3.5">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="rj-link shrink-0 text-sm text-[var(--rj-muted)]">
            ← RRK
          </Link>
          <Link href="/running" className="rj-display text-[1.05rem] tracking-[-0.03em]">
            Running
          </Link>
        </div>

        <nav aria-label="Running journal" className="hidden items-center gap-5 text-[13px] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isActive(link.href, link.exact)
                  ? "text-[var(--rj-accent)]"
                  : "text-[var(--rj-muted)] hover:text-[var(--rj-ink)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden border border-[var(--rj-line-strong)] px-3 py-1.5 text-xs uppercase tracking-[0.12em]"
          aria-expanded={open}
          aria-controls="rj-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div id="rj-mobile-nav" className="border-t border-[var(--rj-line)] md:hidden">
          <nav aria-label="Running journal mobile" className="rj-shell flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`border-t border-[var(--rj-line)] py-3 text-sm first:border-t-0 ${
                  isActive(link.href, link.exact) ? "text-[var(--rj-accent)]" : "text-[var(--rj-ink)]"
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
