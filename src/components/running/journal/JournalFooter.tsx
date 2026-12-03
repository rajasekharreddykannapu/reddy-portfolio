import Link from "next/link";
import { profile } from "@/lib/resume";
import { runningProfile } from "@/lib/running";

const socials = [
  ...(profile.linkedin ? [{ label: "LinkedIn", href: profile.linkedin }] : []),
  { label: "GitHub", href: profile.github },
  { label: "Instagram", href: profile.instagram },
  { label: "Strava", href: runningProfile.stravaUrl },
  { label: "Email", href: `mailto:${profile.email}` },
];

export default function JournalFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--rj-line)]">
      <div className="rj-shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[var(--rj-muted)]">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="rj-link"
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "me noreferrer" : undefined}
            >
              {s.label}
            </a>
          ))}
          <Link href="/" className="rj-link">
            Portfolio
          </Link>
        </nav>
      </div>
    </footer>
  );
}
