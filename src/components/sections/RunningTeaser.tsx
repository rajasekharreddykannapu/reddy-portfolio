"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { records, runningProfile } from "@/lib/running";
import { hasRunData, headlineStats, withLiveLongest, withLiveHalfMarathon, withLiveMarathon, withLive10K } from "@/lib/runs";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import Counter from "@/components/Counter";

const photos = [
  { src: "/running/photos/nmdc-finish.jpg", alt: "NMDC Hyderabad Half Marathon finish" },
  { src: "/running/photos/monsoon-stride.jpg", alt: "Monsoon run stride" },
  { src: "/running/photos/nmdc-medal.jpg", alt: "NMDC race medal" },
  { src: "/running/photos/monsoon-finish.jpg", alt: "Monsoon finish" },
];

export default function RunningTeaser() {
  const stats = hasRunData ? headlineStats().slice(0, 3) : [];
  const prs = hasRunData
    ? withLive10K(withLiveMarathon(withLiveHalfMarathon(withLiveLongest(records)))).slice(0, 4)
    : records;

  return (
    <motion.section
      id="running"
      className="border-y border-border bg-surface/40"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <motion.p variants={fadeUp} className="font-mono text-xs tracking-[0.14em] text-accent">
              04
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-3 max-w-[14ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.05]"
            >
              {runningProfile.headline}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted"
            >
              {runningProfile.intro}
            </motion.p>

            {stats.length > 0 ? (
              <motion.dl variants={fadeUp} className="mt-8 grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1rem] border border-border bg-background px-3 py-4">
                    <dd className="metric text-xl text-accent sm:text-2xl">
                      <Counter value={stat.value} />
                    </dd>
                    <dt className="kicker mt-2 text-[10px]">{stat.label}</dt>
                  </div>
                ))}
              </motion.dl>
            ) : null}

            <motion.div variants={fadeUp} className="mt-8">
              <Link href="/running" className="btn-primary">
                Open running journal
              </Link>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2">
            {photos.map((photo, i) => (
              <div
                key={photo.src}
                className={`photo-cover relative overflow-hidden ${
                  i === 0 ? "aspect-[4/5]" : i === 1 ? "aspect-[4/5] translate-y-6" : "aspect-square"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover"
                />
              </div>
            ))}
          </motion.div>
        </div>

        <motion.dl
          variants={fadeUp}
          className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {prs.map((record) => (
            <div
              key={record.label}
              className="rounded-[1rem] border border-border bg-background px-4 py-5"
            >
              <dt className="kicker">{record.label}</dt>
              <dd className="metric mt-2 text-2xl text-accent">{record.value}</dd>
              <p className="mt-2 text-xs leading-snug text-muted">{record.note}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </motion.section>
  );
}
