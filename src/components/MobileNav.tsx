"use client";

import { useState } from "react";
import SocialLinks from "@/components/SocialLinks";

type NavLink = { href: string; label: string };

export default function MobileNav({
  links,
  label,
  showSocial = false,
}: {
  links: NavLink[];
  label: string;
  showSocial?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
        >
          {open ? (
            <>
              <line x1="4" y1="4" x2="16" y2="16" />
              <line x1="16" y1="4" x2="4" y2="16" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="17" y2="6" />
              <line x1="3" y1="10" x2="17" y2="10" />
              <line x1="3" y1="14" x2="17" y2="14" />
            </>
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] overflow-hidden rounded-2xl border border-border bg-surface shadow-xl"
        >
          <nav aria-label={label} className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-t border-border py-3 text-sm font-medium text-muted transition-colors first:border-t-0 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            {showSocial ? (
              <div className="border-t border-border py-3">
                <SocialLinks />
              </div>
            ) : null}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
