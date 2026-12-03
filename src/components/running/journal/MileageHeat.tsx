"use client";

import { useMemo } from "react";
import {
  activityHeatmap,
  hasRunData,
  monthlyDistanceKm,
  runsOnly,
} from "@/lib/runs";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function MileageHeat() {
  const months = useMemo(() => (hasRunData ? monthlyDistanceKm() : []), []);
  const cells = useMemo(() => (hasRunData ? activityHeatmap(undefined, 126) : []), []);
  const exactTotal = Math.round(runsOnly.reduce((s, r) => s + r.distance, 0) / 1000);
  const peak = months.reduce(
    (a, b) => (a.km >= b.km ? a : b),
    months[0] ?? { key: "", label: "—", km: 0, longestKm: 0 },
  );
  const max = Math.max(...months.map((m) => m.km), 1);
  const activeDays = cells.filter((c) => c.count > 0).length;

  if (!hasRunData) return null;

  return (
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <p className="rj-kicker">Training volume</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">Mileage & consistency</h2>

      <div className="mt-8 flex flex-wrap items-end gap-8">
        <div>
          <p className="rj-metric text-5xl leading-none">{exactTotal}</p>
          <p className="mt-2 text-sm text-[var(--rj-muted)]">km across {months.length} months</p>
        </div>
        <div>
          <p className="rj-kicker">Peak month</p>
          <p className="mt-1 text-sm">
            {peak.label} · {peak.km} km
          </p>
        </div>
      </div>

      <div
        role="img"
        aria-label={`Monthly running distance, peaking at ${peak.km} km in ${peak.label}`}
        className="mt-10 grid h-56 items-end gap-1 border-b border-[var(--rj-ink)]"
        style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }}
      >
        {months.map((m) => (
          <div key={m.key} className="flex h-full flex-col justify-end px-0.5">
            <span
              className="rj-metric mb-1 text-center text-[11px] sm:text-xs"
              style={{ color: m.km === peak.km ? "var(--rj-accent)" : "var(--rj-muted)" }}
            >
              {m.km}
            </span>
            <div
              className="rj-bar w-full"
              style={{
                height: `${Math.max(4, (m.km / max) * 100)}%`,
                background: m.km === peak.km ? "var(--rj-accent)" : "var(--rj-ink)",
                opacity: m.km === peak.km ? 1 : 0.18 + (m.km / max) * 0.55,
              }}
            />
            <span className="mt-2 text-center text-[10px] tracking-wide text-[var(--rj-muted)]">
              {m.label.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>

      {cells.length > 0 ? (
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-[var(--rj-muted)]">
              <span className="rj-metric text-[var(--rj-ink)]">{activeDays}</span> active days in view
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--rj-muted)]">
              <span>Less</span>
              <span className="rj-heat h-2.5 w-2.5" />
              <span className="rj-heat rj-heat-1 h-2.5 w-2.5" />
              <span className="rj-heat rj-heat-2 h-2.5 w-2.5" />
              <span className="rj-heat rj-heat-3 h-2.5 w-2.5" />
              <span className="rj-heat rj-heat-4 h-2.5 w-2.5" />
              <span>More</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div
              className="inline-grid min-w-max grid-flow-col gap-1"
              style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
            >
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="flex h-3 items-center pr-2 font-mono text-[10px] text-[var(--rj-muted)]"
                >
                  {day}
                </span>
              ))}
              {cells.map((cell) => (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${cell.count ? `${cell.km} km` : "Rest"}`}
                  className={`rj-heat h-3 w-3 ${cell.level ? `rj-heat-${cell.level}` : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
