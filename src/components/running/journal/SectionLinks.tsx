import Link from "next/link";

const links = [
  {
    href: "/running/training",
    label: "Training",
    detail: "Road to Mumbai plan with Strava matching",
  },
  {
    href: "/running/races",
    label: "Races",
    detail: "Full archive with chip and GPS times",
  },
  {
    href: "/running/activities",
    label: "Activities",
    detail: "Complete Strava run log",
  },
  {
    href: "/running/journey",
    label: "Journey",
    detail: "Timeline from day zero to now",
  },
  {
    href: "/running/gallery",
    label: "Gallery",
    detail: "Race-day photographs on file",
  },
  {
    href: "/running/gear",
    label: "Gear",
    detail: "Shoe rotation with live mileage",
  },
];

export default function SectionLinks() {
  return (
    <section className="ra-shell py-12 sm:py-16">
      <p className="ra-kicker">Explore</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Go deeper</h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="ra-panel block h-full p-5 transition-colors hover:border-[var(--ra-accent)] sm:p-6"
            >
              <p className="text-lg font-medium">{link.label}</p>
              <p className="mt-2 text-sm text-[var(--ra-muted)]">{link.detail}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
