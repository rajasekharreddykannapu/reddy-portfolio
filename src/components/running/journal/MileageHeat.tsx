"use client";

import { useMemo, useState } from "react";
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
    months[0] ?? { key: "", label: "—", km: 0, longestKm: 0, complete: true },
  );
  const max = Math.max(...months.map((m) => m.km), 1);
  const activeDays = cells.filter((c) => c.count > 0).length;
  const [hover, setHover] = useState<{ label: string; km: number; complete: boolean } | null>(
    null,
  );

  if (!hasRunData) return null;

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Volume</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Mileage & consistency</h2>

      <div className="mt-8 flex flex-wrap items-end gap-8">
        <div>
          <p className="ra-metric text-5xl leading-none text-[var(--ra-accent)]">{exactTotal}</p>
          <p className="mt-2 text-sm text-[var(--ra-muted)]">km across {months.length} months</p>
        </div>
        <div>
          <p className="ra-kicker">Peak month</p>
          <p className="mt-1 text-sm">
            {peak.label} · {peak.km} km
          </p>
        </div>
        {hover ? (
          <div className="ra-panel px-4 py-3 text-sm">
            <span className="ra-metric text-[var(--ra-accent)]">{hover.km} km</span>
            <span className="ml-2 text-[var(--ra-muted)]">
              {hover.label}
              {!hover.complete ? " · in progress" : ""}
            </span>
          </div>
        ) : null}
      </div>

      <div
        role="img"
        aria-label={`Monthly running distance, peaking at ${peak.km} km in ${peak.label}`}
        className="mt-10 grid h-56 items-end gap-1 border-b border-[var(--ra-line-strong)]"
        style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }}
      >
        {months.map((m) => (
          <button
            key={m.key}
            type="button"
            className="flex h-full flex-col justify-end px-0.5 text-left"
            onMouseEnter={() => setHover({ label: m.label, km: m.km, complete: m.complete })}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover({ label: m.label, km: m.km, complete: m.complete })}
            onBlur={() => setHover(null)}
            aria-label={`${m.label}: ${m.km} km${m.complete ? "" : " (month in progress)"}`}
          >
            <span
              className="ra-metric mb-1 text-center text-[11px] sm:text-xs"
              style={{
                color: m.km === peak.km ? "var(--ra-accent)" : "var(--ra-muted)",
                opacity: m.complete ? 1 : 0.7,
              }}
            >
              {m.km}
            </span>
            <div
              className="ra-bar w-full"
              style={{
                height: `${Math.max(4, (m.km / max) * 100)}%`,
                background: m.km === peak.km ? "var(--ra-accent)" : "var(--ra-ink)",
                opacity: m.complete
                  ? m.km === peak.km
                    ? 1
                    : 0.2 + (m.km / max) * 0.5
                  : 0.35,
                borderTop: m.complete ? undefined : "1px dashed var(--ra-accent)",
              }}
            />
            <span className="mt-2 text-center text-[10px] tracking-wide text-[var(--ra-muted)]">
              {m.label.split(" ")[0]}
              {!m.complete ? "*" : ""}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-[var(--ra-muted)]">* Current month still in progress.</p>

      {cells.length > 0 ? (
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-[var(--ra-muted)]">
              <span className="ra-metric text-[var(--ra-ink)]">{activeDays}</span> active days in view
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--ra-muted)]">
              <span>Less</span>
              <span className="ra-heat h-2.5 w-2.5" />
              <span className="ra-heat ra-heat-1 h-2.5 w-2.5" />
              <span className="ra-heat ra-heat-2 h-2.5 w-2.5" />
              <span className="ra-heat ra-heat-3 h-2.5 w-2.5" />
              <span className="ra-heat ra-heat-4 h-2.5 w-2.5" />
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
                  className="flex h-3 items-center pr-2 font-mono text-[10px] text-[var(--ra-muted)]"
                >
                  {day}
                </span>
              ))}
              {cells.map((cell) => (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${cell.count ? `${cell.km} km` : "Rest"}`}
                  className={`ra-heat h-3 w-3 ${cell.level ? `ra-heat-${cell.level}` : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
