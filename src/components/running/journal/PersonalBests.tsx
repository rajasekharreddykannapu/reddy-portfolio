import { races, raceTimeLabel } from "@/lib/running";
import { longestRun, fmtDay, fmtKm } from "@/lib/runs";

function bestByDistance(test: (distance: string) => boolean) {
  const list = races.filter((r) => test(r.distance));
  if (list.length === 0) return null;
  return list.reduce((best, race) => {
    const a = raceTimeLabel(best);
    const b = raceTimeLabel(race);
    const toSec = (t: string) => {
      const p = t.split(":").map(Number);
      if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
      if (p.length === 2) return p[0] * 60 + p[1];
      return Infinity;
    };
    return toSec(b.time) < toSec(a.time) ? race : best;
  });
}

export default function PersonalBests() {
  const marathon = bestByDistance((d) => /full marathon/i.test(d));
  const half = bestByDistance((d) => /half/i.test(d));
  const ten = bestByDistance((d) => /^10K$/i.test(d.trim()));
  const longest = longestRun();

  const items = [
    marathon
      ? {
          label: "Marathon",
          ...raceTimeLabel(marathon),
          note: `${marathon.name} · ${marathon.date}`,
        }
      : null,
    half
      ? {
          label: "Half",
          ...raceTimeLabel(half),
          note: `${half.name} · ${half.date}`,
        }
      : null,
    ten
      ? {
          label: "10K",
          ...raceTimeLabel(ten),
          note: `${ten.name} · ${ten.date}`,
        }
      : null,
    longest
      ? {
          label: "Longest",
          time: `${fmtKm(longest.distance)} km`,
          source: "gps" as const,
          note: `${longest.name} · ${fmtDay(longest.date)}`,
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    time: string;
    source: "chip" | "gps";
    note: string;
  }[];

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Records</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Personal bests</h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="ra-panel p-5 sm:p-6">
            <p className="ra-kicker">{item.label}</p>
            <p className="ra-metric mt-3 text-[clamp(1.75rem,3vw,2.4rem)] leading-none text-[var(--ra-accent)]">
              {item.time}
            </p>
            <p className="ra-tag mt-3">
              {item.source === "chip" ? "Official chip" : "GPS moving time"}
            </p>
            <p className="mt-2 text-sm text-[var(--ra-muted)]">{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
