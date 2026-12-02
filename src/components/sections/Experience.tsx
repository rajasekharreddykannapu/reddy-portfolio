"use client";

import { motion } from "framer-motion";
import { education, experience } from "@/lib/resume";
import { fadeUp } from "@/lib/motion";
import Section from "@/components/Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Career"
      intro="A continuous climb from early engineer to Principal Engineering Manager."
      rule={false}
    >
      <ol className="relative space-y-0 border-l border-border pl-6">
        {experience.map((entry, i) => (
          <motion.li
            key={`${entry.company}-${entry.role}-${entry.start}`}
            variants={fadeUp}
            className="relative pb-10 last:pb-0"
          >
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[1.91rem] h-2.5 w-2.5 rounded-full border-2 ${
                i === 0
                  ? "border-accent bg-accent"
                  : "border-border-strong bg-background"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-lg text-foreground sm:text-xl">
                {entry.role}
                <span className="text-muted"> · {entry.company}</span>
              </h3>
              <span className="tag tag-outline font-mono">
                {entry.start} – {entry.end}
              </span>
            </div>
            <ul className="mt-4 grid max-w-[70ch] gap-2.5 text-sm leading-relaxed text-muted">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="grid grid-cols-[12px_1fr] gap-2">
                  <span aria-hidden className="mt-2 h-1 w-1 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
        <motion.li variants={fadeUp} className="relative">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[1.91rem] h-2.5 w-2.5 rounded-full border border-border-strong bg-background"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-lg text-foreground sm:text-xl">
              {education.degree}
              <span className="text-muted"> · {education.school}</span>
            </h3>
            <span className="tag tag-outline font-mono">{education.year}</span>
          </div>
        </motion.li>
      </ol>
    </Section>
  );
}
