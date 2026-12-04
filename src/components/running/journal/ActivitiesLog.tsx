"use client";

import { useMemo, useState } from "react";
import { archiveHiddenRunIds, displayNameForRun } from "@/lib/running";
import {
  fmtDay,
  fmtKm,
  fmtTimeOfDay,
  formatStravaSyncedAt,
  groupByMonth,
  hasRunData,
  runsOnly,
} from "@/lib/runs";

const PAGE_SIZE = 2;

export default function ActivitiesLog() {
  const [query, setQuery] = useState("");
  const [visibleMonths, setVisibleMonths] = useState(PAGE_SIZE);
  const baseCount = runsOnly.filter((r) => !archiveHiddenRunIds.has(r.id)).length;
  const synced = formatStravaSyncedAt();
  const list = useMemo(
    () =>
      runsOnly.filter((r) => {
        if (archiveHiddenRunIds.has(r.id)) return false;
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        const name = displayNameForRun(r.id, r.name).toLowerCase();
        return name.includes(q) || r.date.slice(0, 10).includes(q);
      }),
    [query],
  );
  const months = hasRunData ? groupByMonth(list) : [];
  const shown = months.slice(0, visibleMonths);

  return (
    <div className="ra-shell space-y-12 py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="block max-w-md flex-1">
          <span className="ra-kicker">
            Filter · {baseCount} runs in archive · {runsOnly.length} total on Strava
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleMonths(PAGE_SIZE);
            }}
            placeholder="Search by name or date"
            className="mt-2 w-full border border-[var(--ra-line-strong)] bg-[var(--ra-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--ra-accent)]"
          />
        </label>
        {synced ? (
          <p className="text-xs text-[var(--ra-muted)]">Synced {synced} IST</p>
        ) : null}
      </div>

      {shown.map((month) => (
        <section key={month.key}>
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--ra-line)] pb-3">
            <h2 className="text-xl">{month.label}</h2>
            <p className="text-sm text-[var(--ra-muted)]">
              {month.count} runs · {month.distanceKm.toFixed(0)} km · {month.elevation} m elev
            </p>
          </div>
          <ul className="divide-y divide-[var(--ra-line)]">
            {month.runs
              .slice()
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((run) => (
                <li
                  key={run.id}
                  className="grid grid-cols-[1fr_auto] gap-3 py-4 sm:grid-cols-[6.5rem_1fr_5.5rem_4.5rem_4rem_auto]"
                >
                  <p className="text-sm text-[var(--ra-muted)]">
                    {fmtDay(run.date)}
                    <span className="hidden sm:inline"> · {fmtTimeOfDay(run.date)}</span>
                  </p>
                  <p className="font-medium">{displayNameForRun(run.id, run.name)}</p>
                  <p className="ra-metric text-right sm:text-left">{fmtKm(run.distance)} km</p>
                  <p className="text-right text-sm text-[var(--ra-muted)] sm:text-left">
                    {run.pace ? `${run.pace}/km` : "—"}
                  </p>
                  <p className="text-right text-sm text-[var(--ra-muted)] sm:text-left">
                    {run.duration ?? "—"}
                  </p>
                  <a
                    href={`https://www.strava.com/activities/${run.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ra-link text-sm"
                  >
                    Strava
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}

      {months.length === 0 ? (
        <p className="text-sm text-[var(--ra-muted)]">No activities match that filter.</p>
      ) : null}

      {visibleMonths < months.length ? (
        <button
          type="button"
          className="ra-btn ra-btn-ghost"
          onClick={() => setVisibleMonths((n) => n + PAGE_SIZE)}
        >
          Load more months
        </button>
      ) : null}
    </div>
  );
}
