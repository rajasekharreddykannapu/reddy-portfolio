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
          label: "Half marathon",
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
          label: "Longest run",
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
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <p className="rj-kicker">Personal bests</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">PBs</h2>
      <ul className="mt-10 divide-y divide-[var(--rj-line)] border-y border-[var(--rj-line)]">
        {items.map((item) => (
          <li
            key={item.label}
            className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5 sm:grid-cols-[160px_1fr_auto]"
          >
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-[var(--rj-muted)]">
              {item.label}
            </p>
            <div className="col-span-2 sm:col-span-1 sm:col-start-2">
              <p className="text-sm text-[var(--rj-muted)]">{item.note}</p>
              <p className="rj-tag mt-1">
                {item.source === "chip" ? "Official chip" : "GPS moving time"}
              </p>
            </div>
            <p className="rj-metric text-3xl text-[var(--rj-accent)] sm:text-4xl">{item.time}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
