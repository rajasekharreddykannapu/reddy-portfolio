"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { runningProfile, runStats, records, heroRouteSilhouette } from "@/lib/running";
import {
  findRunById,
  longestRun,
  hasRunData,
  headlineStats,
  withLiveLongest,
  withLiveHalfMarathon,
  withLiveMarathon,
  withLive10K,
} from "@/lib/runs";
import { displayNameForRun } from "@/lib/running";
import { staggerContainer, fadeUp } from "@/lib/motion";
import Counter from "@/components/Counter";
import RouteMap from "./RouteMap";

const heroPhotos = [
  { src: "/running/photos/nmdc-finish.jpg", alt: "NMDC Hyderabad Half Marathon finish" },
  { src: "/running/photos/monsoon-stride.jpg", alt: "Monsoon run stride" },
  { src: "/running/photos/nmdc-celebrate.jpg", alt: "Celebrating after NMDC" },
  { src: "/running/photos/monsoon-finish.jpg", alt: "Monsoon run finish" },
];

function resolveHeroRun() {
  const fromId = findRunById(runningProfile.heroRunId);
  if (fromId?.map) return fromId;
  const longest = longestRun();
  if (longest?.map) return longest;
  return null;
}

export default function RunningHero() {
  const heroRun = resolveHeroRun();
  const map = heroRun?.map ?? heroRouteSilhouette;
  const stats = hasRunData ? headlineStats() : runStats;
  const prs = hasRunData
    ? withLive10K(withLiveMarathon(withLiveHalfMarathon(withLiveLongest(records))))
    : records;
  const heroLabel = heroRun
    ? displayNameForRun(heroRun.id, heroRun.name)
    : "Long run";

  return (
    <section id="top" className="container-page pt-[calc(var(--nav-offset)+1.5rem)] pb-4">
      <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
        <div className="grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-[1.5rem] border border-border bg-surface"
          >
            <div className="relative aspect-[16/11] min-h-[280px] sm:min-h-[340px]">
              <Image
                src={heroPhotos[0].src}
                alt={heroPhotos[0].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="kicker text-accent">{runningProfile.kicker}</p>
                <h1 className="mt-3 max-w-[14ch] text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.95]">
                  {runningProfile.headline}
                </h1>
                <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-foreground/80 sm:text-base">
                  {runningProfile.intro}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#races" className="btn-primary">
                    Race archive
                  </a>
                  <a
                    href={runningProfile.stravaUrl}
                    target="_blank"
                    rel="me noreferrer"
                    className="btn-ghost"
                  >
                    Strava
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2">
              {heroPhotos.slice(1).map((photo) => (
                <div
                  key={photo.src}
                  className="photo-cover relative aspect-[4/5] overflow-hidden border border-border"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="photo-cover relative col-span-2 aspect-[16/7] overflow-hidden border border-border bg-surface p-4">
                <RouteMap map={map} tone="dark" className="h-full w-full" />
                <p className="kicker mt-2 flex justify-between gap-3 text-[10px]">
                  <span>{heroLabel}</span>
                  <span className="text-accent">
                    {heroRun ? `${(heroRun.distance / 1000).toFixed(1)} km` : runningProfile.since}
                  </span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.dl
          variants={fadeUp}
          id="stats"
          aria-label="By the numbers"
          className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[1.1rem] border border-border bg-surface px-4 py-5 sm:px-5"
            >
              <dd>
                <Counter
                  value={stat.value}
                  className="metric block text-[clamp(1.6rem,3.5vw,2.35rem)] leading-none text-foreground"
                />
              </dd>
              <dt className="kicker mt-2.5">{stat.label}</dt>
              {stat.hint ? <p className="mt-1 text-xs text-muted">{stat.hint}</p> : null}
            </div>
          ))}
        </motion.dl>

        <motion.ul
          variants={fadeUp}
          className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {prs.map((rec) => (
            <li
              key={rec.label}
              className="rounded-[1.1rem] border border-border bg-background px-4 py-5"
            >
              <p className="metric text-[1.65rem] leading-none text-accent sm:text-[1.85rem]">
                {rec.value}
              </p>
              <p className="kicker mt-2.5 text-foreground">{rec.label}</p>
              <p className="mt-1.5 text-xs leading-snug text-muted">{rec.note}</p>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
