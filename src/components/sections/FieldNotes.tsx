"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { dailyRitual, learningProfile, tracks } from "@/lib/learning";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function FieldNotes() {
  return (
    <motion.section
      className="container-page py-16 sm:py-20"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <motion.div variants={fadeUp}>
          <p className="font-mono text-xs tracking-[0.14em] text-accent">05</p>
          <h2 className="mt-3 text-[1.75rem] leading-[1.1] sm:text-[2rem]">
            Field Notes
          </h2>
          <p className="mt-3.5 max-w-[36ch] text-sm leading-relaxed text-muted">
            {learningProfile.intro}
          </p>
          <Link href="/learning" className="btn-ghost mt-6 inline-flex">
            Read field notes
          </Link>
        </motion.div>

        <div className="grid gap-3 md:grid-cols-2">
          <motion.article variants={fadeUp} className="card p-6 md:col-span-2">
            <p className="kicker">Daily ritual</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {dailyRitual.map((slot) => (
                <div key={slot.when} className="border-t border-border pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4 first:border-l-0 first:pl-0">
                  <p className="font-mono text-xs text-accent">
                    {slot.when} · {slot.minutes}
                  </p>
                  <h3 className="mt-2 text-base text-foreground">{slot.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{slot.detail}</p>
                </div>
              ))}
            </div>
          </motion.article>

          {tracks.slice(0, 4).map((track) => (
            <motion.article key={track.id} variants={fadeUp} className="card card-interactive p-5">
              <p className="tag tag-neutral">{track.id}</p>
              <h3 className="mt-3 text-lg text-foreground">{track.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{track.why}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
