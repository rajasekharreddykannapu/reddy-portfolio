import Image from "next/image";
import Link from "next/link";
import { races, raceTimeLabel } from "@/lib/running";
import { photoSrc } from "@/lib/runs";

export default function FeaturedRaces() {
  const stories = races
    .filter((r) => (r.photos?.length || r.coverPhoto) && r.story)
    .slice()
    .reverse();

  return (
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="rj-kicker">Races</p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">Race stories</h2>
        </div>
        <Link href="/running/races" className="rj-link text-sm">
          All races →
        </Link>
      </div>

      <div className="mt-10 space-y-14">
        {stories.map((race, i) => {
          const photo = race.coverPhoto || race.photos?.[0];
          const { time, source } = raceTimeLabel(race);
          const reverse = i % 2 === 1;
          return (
            <article
              key={`${race.date}-${race.name}`}
              className={`grid items-center gap-8 lg:grid-cols-2 ${reverse ? "lg:[&>figure]:order-2" : ""}`}
            >
              {photo ? (
                <figure className="relative aspect-[4/3] overflow-hidden bg-[var(--rj-surface)]">
                  <Image
                    src={photoSrc(photo)}
                    alt={race.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </figure>
              ) : (
                <div className="aspect-[4/3] bg-[var(--rj-surface)]" />
              )}
              <div>
                <p className="rj-kicker">
                  {race.date} · {race.distance}
                </p>
                <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.1]">
                  {race.name}
                </h3>
                <p className="rj-metric mt-4 text-3xl text-[var(--rj-accent)]">{time}</p>
                <p className="rj-tag mt-1">
                  {source === "chip" ? "Official chip" : "GPS moving time"}
                </p>
                {race.story ? (
                  <p className="mt-5 max-w-[46ch] leading-relaxed text-[var(--rj-muted)]">
                    {race.story}
                  </p>
                ) : null}
                <div className="mt-6 flex flex-wrap gap-4 text-sm">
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
                      Strava activity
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
