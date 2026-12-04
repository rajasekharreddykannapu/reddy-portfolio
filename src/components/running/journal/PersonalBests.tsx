import { personalBests } from "@/lib/running";
import { longestRun, fmtDay, fmtKm } from "@/lib/runs";

export default function PersonalBests() {
  const pbs = personalBests();
  const longest = longestRun();

  const items = [
    pbs.marathon
      ? {
          label: "Marathon",
          time: pbs.marathon.time,
          source: pbs.marathon.source,
          note: `${pbs.marathon.race.name} · ${pbs.marathon.race.date}`,
          measure: pbs.marathon.source === "chip" ? "Official chip" : "GPS moving time",
        }
      : null,
    pbs.half
      ? {
          label: "Half",
          time: pbs.half.time,
          source: pbs.half.source,
          note: `${pbs.half.race.name} · ${pbs.half.race.date}`,
          measure: pbs.half.source === "chip" ? "Official chip" : "GPS moving time",
        }
      : null,
    pbs.tenK
      ? {
          label: "10K",
          time: pbs.tenK.time,
          source: pbs.tenK.source,
          note: `${pbs.tenK.race.name} · ${pbs.tenK.race.date}`,
          measure: pbs.tenK.source === "chip" ? "Official chip" : "GPS moving time",
        }
      : null,
    longest
      ? {
          label: "Longest run",
          time: `${fmtKm(longest.distance)} km`,
          source: "gps" as const,
          note: `${longest.name} · ${fmtDay(longest.date)}`,
          measure: "GPS distance",
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    time: string;
    source: "chip" | "gps";
    note: string;
    measure: string;
  }[];

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Records</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Personal bests</h2>
      <p className="mt-3 max-w-[48ch] text-sm text-[var(--ra-muted)]">
        Race PBs use official chip times when available. Marathon chip is 4:16:38; Strava GPS moving
        time for that day was 4:14:27.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="ra-panel p-5 sm:p-6">
            <p className="ra-kicker">{item.label}</p>
            <p className="ra-metric mt-3 text-[clamp(1.75rem,3vw,2.4rem)] leading-none text-[var(--ra-accent)]">
              {item.time}
            </p>
            <p className="ra-tag mt-3">{item.measure}</p>
            <p className="mt-2 text-sm text-[var(--ra-muted)]">{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
