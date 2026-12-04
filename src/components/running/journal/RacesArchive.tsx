"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { races, raceTimeLabel } from "@/lib/running";
import { photoSrc } from "@/lib/runs";

const filters = ["All", "Marathon", "Half", "10K", "Other"] as const;

function matchesFilter(distance: string, filter: (typeof filters)[number]) {
  if (filter === "All") return true;
  if (filter === "Marathon") return /full marathon/i.test(distance);
  if (filter === "Half") return /half/i.test(distance);
  if (filter === "10K") return /^10K$/i.test(distance.trim());
  return !/full marathon|half|^10K$/i.test(distance.trim());
}

export default function RacesArchive() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const ordered = useMemo(
    () => [...races].reverse().filter((race) => matchesFilter(race.distance, filter)),
    [filter],
  );

  return (
    <div className="ra-shell py-8 sm:py-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter races">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`border px-3 py-1.5 text-xs uppercase tracking-[0.12em] ${
              filter === f
                ? "border-[var(--ra-accent)] bg-[var(--ra-accent)] text-[var(--ra-accent-ink)]"
                : "border-[var(--ra-line-strong)] text-[var(--ra-muted)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-[var(--ra-line)] border-y border-[var(--ra-line)]">
        {ordered.map((race) => {
          const { time, source } = raceTimeLabel(race);
          const photo = race.coverPhoto || race.photos?.[0];
          return (
            <li
              key={`${race.date}-${race.name}`}
              className={`grid gap-6 py-8 ${
                photo ? "lg:grid-cols-[180px_1fr_auto]" : "lg:grid-cols-[1fr_auto]"
              }`}
            >
              {photo ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--ra-surface)] lg:aspect-square">
                  <Image
                    src={photoSrc(photo)}
                    alt=""
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div>
                <p className="ra-kicker">
                  {race.date} · {race.distance}
                </p>
                <h2 className="mt-2 text-2xl leading-tight">{race.name}</h2>
                {race.note ? (
                  <p className="mt-2 text-sm text-[var(--ra-accent)]">{race.note}</p>
                ) : null}
                {race.story ? (
                  <p className="mt-3 max-w-[54ch] leading-relaxed text-[var(--ra-muted)]">
                    {race.story}
                  </p>
                ) : null}
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    {race.resultUrl ? (
                      <a href={race.resultUrl} target="_blank" rel="noreferrer" className="ra-link">
                        Official result
                      </a>
                    ) : null}
                    {race.certificateUrl ? (
                      <a href={race.certificateUrl} target="_blank" rel="noreferrer" className="ra-link">
                        Certificate
                      </a>
                    ) : null}
                    {race.runId ? (
                      <a
                        href={`https://www.strava.com/activities/${race.runId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ra-link"
                      >
                        Strava
                      </a>
                    ) : null}
                  </div>
              </div>
              <div className="text-left lg:text-right">
                <p className="ra-metric text-3xl text-[var(--ra-accent)]">{time}</p>
                <p className="ra-tag mt-1">
                  {source === "chip" ? "Official chip" : "GPS moving time"}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
