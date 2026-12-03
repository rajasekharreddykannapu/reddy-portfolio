import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { archiveHiddenRunIds, displayNameForRun } from "@/lib/running";
import { fmtDay, fmtKm, fmtTimeOfDay, groupByMonth, hasRunData, runsOnly } from "@/lib/runs";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Activities",
  description: "Full Strava run archive from the personal running journal.",
  alternates: { canonical: "/running/activities" },
  openGraph: {
    url: `${siteUrl}/running/activities`,
    title: "Activities",
    description: "Full Strava run archive from the personal running journal.",
  },
};

export default function ActivitiesPage() {
  const list = runsOnly.filter((r) => !archiveHiddenRunIds.has(r.id));
  const months = hasRunData ? groupByMonth(list) : [];

  return (
    <main>
      <PageHeader
        kicker="Activities"
        title="Run log"
        intro={`${list.length} runs from Strava. Times are GPS moving times. Route maps stay private when Strava marks them that way.`}
      />
      <div className="rj-shell space-y-12 py-10 sm:py-14">
        {months.map((month) => (
          <section key={month.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--rj-line)] pb-3">
              <h2 className="text-xl">{month.label}</h2>
              <p className="text-sm text-[var(--rj-muted)]">
                {month.count} runs · {month.distanceKm.toFixed(0)} km · {month.elevation} m elev
              </p>
            </div>
            <ul className="divide-y divide-[var(--rj-line)]">
              {month.runs
                .slice()
                .sort((a, b) => (a.date < b.date ? 1 : -1))
                .map((run) => (
                  <li
                    key={run.id}
                    className="grid grid-cols-[1fr_auto] gap-3 py-4 sm:grid-cols-[6.5rem_1fr_5.5rem_4.5rem_auto]"
                  >
                    <p className="text-sm text-[var(--rj-muted)]">
                      {fmtDay(run.date)}
                      <span className="hidden sm:inline"> · {fmtTimeOfDay(run.date)}</span>
                    </p>
                    <p className="font-medium">{displayNameForRun(run.id, run.name)}</p>
                    <p className="rj-metric text-right sm:text-left">{fmtKm(run.distance)} km</p>
                    <p className="text-right text-sm text-[var(--rj-muted)] sm:text-left">
                      {run.duration ?? "—"}
                    </p>
                    <a
                      href={`https://www.strava.com/activities/${run.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rj-link text-sm"
                    >
                      Strava
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
