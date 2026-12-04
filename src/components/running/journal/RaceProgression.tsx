import { raceProgression } from "@/lib/running";

function ProgressionRow({
  title,
  points,
}: {
  title: string;
  points: ReturnType<typeof raceProgression>;
}) {
  if (points.length === 0) return null;
  const best = Math.min(...points.map((p) => p.seconds));
  const worst = Math.max(...points.map((p) => p.seconds));
  const span = Math.max(1, worst - best);

  return (
    <div>
      <h3 className="text-lg">{title}</h3>
      <ol className="mt-5 space-y-4">
        {points.map((p) => {
          const fill = 18 + ((worst - p.seconds) / span) * 82;
          return (
            <li key={`${p.date}-${p.name}`} className="grid gap-2 sm:grid-cols-[7rem_1fr_auto] sm:items-center">
              <p className="text-sm text-[var(--ra-muted)]">{p.date}</p>
              <div>
                <p className="text-sm">{p.name}</p>
                <div className="mt-2 h-1.5 bg-[var(--ra-surface-2)]">
                  <div
                    className="h-full bg-[var(--ra-accent)]"
                    style={{ width: `${fill}%` }}
                    aria-hidden
                  />
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="ra-metric text-xl text-[var(--ra-accent)]">{p.time}</p>
                <p className="ra-tag mt-1">
                  {p.source === "chip" ? "Chip" : "GPS"}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function RaceProgression() {
  const halves = raceProgression("half");
  const tens = raceProgression("10k");

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Progression</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Half & 10K over time</h2>
      <p className="mt-3 max-w-[48ch] text-sm text-[var(--ra-muted)]">
        Actual race results only. Easy tune-ups are left out. Shorter bars are slower days.
      </p>
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <ProgressionRow title="Half marathon" points={halves} />
        <ProgressionRow title="10K" points={tens} />
      </div>
    </section>
  );
}
