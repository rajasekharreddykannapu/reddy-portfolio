import { formatStravaSyncedAt, hasRunData, headlineStats, runsOnly } from "@/lib/runs";
import { archiveHiddenRunIds, runStats } from "@/lib/running";

export default function LifetimeStats() {
  const stats = hasRunData ? headlineStats() : runStats;
  const synced = formatStravaSyncedAt();
  const hidden = [...archiveHiddenRunIds].filter((id) =>
    runsOnly.some((r) => r.id === id),
  ).length;

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="ra-kicker">Lifetime</p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">By the numbers</h2>
        </div>
        {synced ? (
          <p className="text-xs text-[var(--ra-muted)]">Strava synced {synced} IST</p>
        ) : null}
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t border-[var(--ra-line)] pt-4">
            <dt className="ra-kicker">{stat.label}</dt>
            <dd className="ra-metric mt-3 text-[clamp(2rem,5vw,3.4rem)] leading-none text-[var(--ra-accent)]">
              {stat.value}
            </dd>
            {stat.hint ? (
              <p className="mt-2 text-sm text-[var(--ra-muted)]">{stat.hint}</p>
            ) : null}
          </div>
        ))}
      </dl>
      {hidden > 0 ? (
        <p className="mt-6 text-xs text-[var(--ra-muted)]">
          Lifetime counts every Strava run. The activity archive hides {hidden} duplicate race-day
          cooldown, so the log shows {runsOnly.length - hidden}.
        </p>
      ) : null}
    </section>
  );
}
