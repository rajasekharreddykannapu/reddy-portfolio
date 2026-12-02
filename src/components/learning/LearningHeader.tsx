import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

const links = [
  { href: "#daily", label: "Daily" },
  { href: "#tracks", label: "Learn" },
  { href: "#timeline", label: "Timeline" },
];

export default function LearningHeader() {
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
            aria-label="Learning sections"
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
            <MobileNav links={links} label="Learning sections" />
          </div>
        </div>
      </div>
    </header>
  );
}
