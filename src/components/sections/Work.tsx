"use client";

import { motion } from "framer-motion";
import { selectedWork } from "@/lib/resume";
import { fadeUp } from "@/lib/motion";
import Section from "@/components/Section";

function spanClass(span?: "wide" | "tall" | "default") {
  if (span === "wide") return "md:col-span-2";
  if (span === "tall") return "md:row-span-2";
  return "";
}

export default function Work() {
  return (
    <Section
      id="work"
      index="01"
      title="Selected work"
      intro="Systems, products, and teams — grounded in shipped outcomes at Kenyt.AI."
    >
      <div className="grid auto-rows-[minmax(180px,auto)] gap-3 md:grid-cols-3">
        {selectedWork.map((item) => (
          <motion.article
            key={item.id}
            variants={fadeUp}
            className={`card card-interactive flex flex-col justify-between p-6 ${spanClass(item.span)}`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag tag-accent">{item.tag}</span>
              </div>
              <h3 className="mt-4 text-xl leading-tight text-foreground">{item.title}</h3>
              <p className="mt-2 font-mono text-xs tracking-wide text-accent">
                {item.highlight}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
            <div className="mt-6 h-px w-full bg-border" aria-hidden />
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
