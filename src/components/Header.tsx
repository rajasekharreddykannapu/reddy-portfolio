import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

const links = [
  { href: "#work", label: "Work" },
  { href: "/running", label: "Running" },
  { href: "/learning", label: "Field Notes" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="vt-header pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="nav-shell pointer-events-auto relative">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
          <a
            href="#top"
            className="display shrink-0 text-[15px] font-semibold tracking-[-0.03em] text-foreground"
          >
            RRK<span className="text-accent">.</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[13px] font-medium text-muted lg:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="#contact" className="btn-primary hidden sm:inline-flex">
              Get in touch
            </Link>
            <MobileNav links={links} label="Primary" showSocial />
          </div>
        </div>
      </div>
    </header>
  );
}
