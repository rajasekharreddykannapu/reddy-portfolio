import type { Metadata } from "next";
import Image from "next/image";
import { siteUrl } from "@/lib/seo";
import { races, raceTimeLabel } from "@/lib/running";
import { photoSrc } from "@/lib/runs";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Races",
  description: "Race history, chip times, and GPS results from the running journal.",
  alternates: { canonical: "/running/races" },
  openGraph: {
    url: `${siteUrl}/running/races`,
    title: "Races",
    description: "Race history, chip times, and GPS results from the running journal.",
  },
};

export default function RacesPage() {
  const ordered = [...races].reverse();

  return (
    <main>
      <PageHeader
        kicker="Races"
        title="Race archive"
        intro="Every bib so far, with official chip times where I have them and GPS moving times from Strava otherwise."
      />
      <div className="rj-shell py-10 sm:py-14">
        <ul className="divide-y divide-[var(--rj-line)] border-y border-[var(--rj-line)]">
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
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--rj-surface)] lg:aspect-square">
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
                  <p className="rj-kicker">
                    {race.date} · {race.distance}
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">{race.name}</h2>
                  {race.note ? (
                    <p className="mt-2 text-sm text-[var(--rj-accent)]">{race.note}</p>
                  ) : null}
                  {race.story ? (
                    <p className="mt-3 max-w-[54ch] leading-relaxed text-[var(--rj-muted)]">
                      {race.story}
                    </p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    {race.resultUrl ? (
                      <a href={race.resultUrl} target="_blank" rel="noreferrer" className="rj-link">
                        Official result
                      </a>
                    ) : null}
                    {race.runId ? (
                      <a
                        href={`https://www.strava.com/activities/${race.runId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rj-link"
                      >
                        Strava
                      </a>
                    ) : null}
                    {race.eventGallery ? (
                      <a
                        href={race.eventGallery.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rj-link"
                      >
                        Event photos
                      </a>
                    ) : null}
                  </div>
                </div>
                <div className="text-left lg:text-right">
                  <p className="rj-metric text-3xl text-[var(--rj-accent)]">{time}</p>
                  <p className="rj-tag mt-1">
                    {source === "chip" ? "Official chip" : "GPS moving time"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
