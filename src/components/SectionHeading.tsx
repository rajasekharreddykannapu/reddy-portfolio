"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function SectionHeading({
  index,
  intro,
  children,
}: {
  index: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={fadeUp}>
      <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent">{index}</p>
      <h2 className="mt-3 text-[1.75rem] leading-[1.1] text-foreground sm:text-[2rem]">
        {children}
      </h2>
      {intro ? <p className="mt-3.5 max-w-[36ch] text-sm leading-relaxed text-muted">{intro}</p> : null}
    </motion.div>
  );
}
