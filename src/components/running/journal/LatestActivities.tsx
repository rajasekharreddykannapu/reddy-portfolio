import Link from "next/link";
import { archiveHiddenRunIds, displayNameForRun } from "@/lib/running";
import { fmtDay, fmtKm, latestRuns, runsOnly } from "@/lib/runs";

export default function LatestActivities() {
  const list = latestRuns(
    3,
    runsOnly.filter((r) => !archiveHiddenRunIds.has(r.id)),
  );

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ra-kicker">Recent</p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Latest activities</h2>
        </div>
        <Link href="/running/activities" className="ra-link text-sm">
          All activities →
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-[var(--ra-line)] border-y border-[var(--ra-line)]">
        {list.map((run) => (
          <li
            key={run.id}
            className="grid grid-cols-[1fr_auto] items-baseline gap-3 py-4 sm:grid-cols-[7rem_1fr_5.5rem_4.5rem_4rem]"
          >
            <p className="text-sm text-[var(--ra-muted)]">{fmtDay(run.date)}</p>
            <p className="font-medium sm:col-start-2">{displayNameForRun(run.id, run.name)}</p>
            <p className="ra-metric text-right sm:text-left">{fmtKm(run.distance)} km</p>
            <p className="text-right text-sm text-[var(--ra-muted)]">{run.pace ? `${run.pace}/km` : "—"}</p>
            <p className="text-right text-sm text-[var(--ra-muted)]">{run.duration ?? "—"}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[var(--ra-muted)]">
        Times and pace are GPS moving data from Strava. Private map locations are not shown.
      </p>
    </section>
  );
}
