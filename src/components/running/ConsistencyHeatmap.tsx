"use client";

import { motion } from "framer-motion";
import { activityHeatmap, hasRunData } from "@/lib/runs";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ConsistencyHeatmap() {
  if (!hasRunData) return null;

  const cells = activityHeatmap(undefined, 126);
  if (cells.length === 0) return null;

  const weeks = Math.ceil(cells.length / 7);
  const activeDays = cells.filter((c) => c.count > 0).length;

  return (
    <motion.section
      id="heatmap"
      className="container-page"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <div className="grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-8 border-b border-border py-16 max-[900px]:grid-cols-1 sm:gap-10 sm:py-20">
        <SectionHeading
          index="03a"
          intro="Training days from Strava — intensity by distance, not inventing empty streaks."
        >
          Consistency
        </SectionHeading>

        <motion.div variants={fadeUp} className="card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-muted">
              <span className="metric text-foreground">{activeDays}</span> active days in view
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-muted">
              <span>Less</span>
              <span className="heat-cell h-2.5 w-2.5" />
              <span className="heat-cell heat-1 h-2.5 w-2.5" />
              <span className="heat-cell heat-2 h-2.5 w-2.5" />
              <span className="heat-cell heat-3 h-2.5 w-2.5" />
              <span className="heat-cell heat-4 h-2.5 w-2.5" />
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="inline-grid min-w-max grid-flow-col gap-1" style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}>
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="flex h-3 items-center pr-2 font-mono text-[10px] text-muted"
                >
                  {day}
                </span>
              ))}
              {cells.map((cell) => (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${cell.count ? `${cell.km} km` : "Rest"}`}
                  className={`heat-cell h-3 w-3 ${cell.level ? `heat-${cell.level}` : ""}`}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] tracking-wide text-muted">
              {weeks} weeks · sourced from synced Strava activities
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
