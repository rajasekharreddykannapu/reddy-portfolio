"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { profile, skills } from "@/lib/resume";
import { fadeUp } from "@/lib/motion";
import Section from "@/components/Section";

export default function About() {
  return (
    <Section id="about" index="03" title="About">
      <motion.p
        variants={fadeUp}
        className="max-w-[62ch] text-lg leading-relaxed text-foreground sm:text-xl"
      >
        {profile.summary}
      </motion.p>

      <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
        {skills.flatMap((group) => group.items.slice(0, 3)).slice(0, 10).map((item) => (
          <span key={item} className="tag tag-neutral">
            {item}
          </span>
        ))}
      </motion.div>

      <motion.p variants={fadeUp} className="mt-8 text-sm text-muted">
        Also exploring{" "}
        <Link href="/running" className="text-accent transition-colors hover:underline">
          the running journey
        </Link>
        {" · "}
        <Link href="/learning" className="text-accent transition-colors hover:underline">
          field notes
        </Link>
      </motion.p>
    </Section>
  );
}
