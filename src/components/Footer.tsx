import Link from "next/link";
import { profile } from "@/lib/resume";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <nav className="flex flex-wrap gap-5">
          <Link href="/running" className="transition-colors hover:text-accent">
            Running
          </Link>
          <Link href="/learning" className="transition-colors hover:text-accent">
            Field Notes
          </Link>
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
