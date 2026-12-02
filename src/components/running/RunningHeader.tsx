import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

const links = [
  { href: "#origin", label: "Origin" },
  { href: "#arc", label: "Proof" },
  { href: "#heatmap", label: "Consistency" },
  { href: "#races", label: "Races" },
  { href: "#tmm-plan", label: "Plan" },
  { href: "#log", label: "Archive" },
];

export default function RunningHeader() {
  return (
    <header className="vt-header pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="nav-shell pointer-events-auto relative">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-foreground"
          >
            <span aria-hidden className="text-accent transition-transform group-hover:-translate-x-0.5">
              ←
            </span>
            <span className="display text-[15px] font-semibold tracking-[-0.03em] text-foreground">
              RRK<span className="text-accent">.</span>
            </span>
          </Link>

          <nav
            aria-label="Running sections"
            className="hidden min-w-0 items-center gap-5 text-[13px] font-medium text-muted lg:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="https://www.strava.com/athletes/202080481"
              target="_blank"
              rel="me noreferrer"
              className="btn-primary hidden sm:inline-flex"
            >
              Strava
            </a>
            <MobileNav links={links} label="Running sections" />
          </div>
        </div>
      </div>
    </header>
  );
}
