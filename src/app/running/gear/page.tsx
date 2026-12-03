import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { gear, type Gear } from "@/lib/running";
import { gearById, runsOnly } from "@/lib/runs";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Gear",
  description: "Shoe rotation with live mileage from Strava activities.",
  alternates: { canonical: "/running/gear" },
  openGraph: {
    url: `${siteUrl}/running/gear`,
    title: "Gear",
    description: "Shoe rotation with live mileage from Strava activities.",
  },
};

function liveGear(): (Gear & { liveKm: number })[] {
  const kmById = new Map<string, number>();
  for (const run of runsOnly) {
    if (!run.gearId) continue;
    const key = run.gearId.replace(/^g/, "");
    kmById.set(key, (kmById.get(key) ?? 0) + run.distance / 1000);
  }

  return gear.map((shoe) => {
    const ids = Object.entries(gearById)
      .filter(([, meta]) => meta.model === shoe.model)
      .map(([id]) => id);
    const live = ids.reduce((sum, id) => sum + (kmById.get(id) ?? 0), 0);
    return { ...shoe, liveKm: Math.round(live || shoe.km) };
  });
}

export default function GearPage() {
  const shoes = liveGear();
  const total = shoes.reduce((s, shoe) => s + shoe.liveKm, 0);

  return (
    <main>
      <PageHeader
        kicker="Gear"
        title="Shoe rotation"
        intro={`${total} km across ${shoes.length} pairs, counted from Strava gear tags.`}
      />
      <div className="ra-shell py-10 sm:py-14">
        <ul className="divide-y divide-[var(--ra-line)] border-y border-[var(--ra-line)]">
          {shoes.map((shoe) => (
            <li
              key={shoe.model}
              className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[10rem_1fr_auto]"
            >
              <p className="ra-kicker">{shoe.name}</p>
              <div>
                <h2 className="text-xl">{shoe.model}</h2>
                <p className="mt-1 text-sm text-[var(--ra-muted)]">{shoe.role}</p>
              </div>
              <p className="ra-metric text-2xl text-[var(--ra-accent)]">{shoe.liveKm} km</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
