import Link from "next/link";
import {
  archiveHiddenRunIds,
  displayNameForRun,
} from "@/lib/running";
import { fmtDay, fmtKm, latestRuns, runsOnly } from "@/lib/runs";

export default function LatestActivities() {
  const list = latestRuns(
    5,
    runsOnly.filter((r) => !archiveHiddenRunIds.has(r.id)),
  );

  return (
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="rj-kicker">Recent</p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">Latest activities</h2>
        </div>
        <Link href="/running/activities" className="rj-link text-sm">
          All activities →
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-[var(--rj-line)] border-y border-[var(--rj-line)]">
        {list.map((run) => (
          <li
            key={run.id}
            className="grid grid-cols-[1fr_auto] items-baseline gap-3 py-4 sm:grid-cols-[7rem_1fr_6rem_5rem]"
          >
            <p className="text-sm text-[var(--rj-muted)]">{fmtDay(run.date)}</p>
            <p className="font-medium sm:col-start-2">
              {displayNameForRun(run.id, run.name)}
            </p>
            <p className="rj-metric text-right sm:text-left">{fmtKm(run.distance)} km</p>
            <p className="text-right text-sm text-[var(--rj-muted)]">{run.duration ?? "—"}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[var(--rj-muted)]">
        Times are GPS moving times from Strava. Private map locations are not shown.
      </p>
    </section>
  );
}
