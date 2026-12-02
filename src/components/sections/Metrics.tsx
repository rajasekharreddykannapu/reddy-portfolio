"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/resume";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import Counter from "@/components/Counter";

const verified = [
  ...stats,
  { value: "1M", label: "Revenue scaled to ($)" },
];

export default function Metrics() {
  return (
    <motion.section
      aria-label="Impact metrics"
      className="container-page pb-6"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <motion.dl
        variants={fadeUp}
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
      >
        {verified.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[1rem] border border-border bg-surface px-5 py-6"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="metric block text-[clamp(1.75rem,4vw,2.5rem)] leading-none text-foreground">
                <Counter value={stat.value} />
              </span>
              <span className="kicker mt-3 block">{stat.label}</span>
            </dd>
          </div>
        ))}
      </motion.dl>
    </motion.section>
  );
}
