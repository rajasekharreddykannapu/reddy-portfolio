"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/resume";
import { staggerContainer, fadeUp } from "@/lib/motion";
import VoiceWaveform from "@/components/VoiceWaveform";

export default function Hero() {
  return (
    <section id="top" className="container-page pt-[calc(var(--nav-offset)+2rem)] pb-10 sm:pb-14">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative overflow-hidden rounded-[1.5rem] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 85% 10%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 90%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 50%)",
          }}
        />

        <div className="relative">
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <span className="kicker">{profile.location}</span>
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
            <span className="kicker text-accent">{profile.designation}</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 font-mono text-xs tracking-[0.08em] text-muted uppercase"
          >
            {profile.name}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-4 max-w-[16ch] text-[clamp(2.4rem,7vw,5.25rem)] leading-[0.95] tracking-[-0.04em]"
          >
            {profile.headline}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-[1fr_auto] sm:items-end"
          >
            <div>
              <p className="text-lg font-medium text-accent">{profile.title}</p>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted sm:text-lg">
                {profile.valueProp}
              </p>
            </div>
            <VoiceWaveform className="mb-1 hidden sm:flex" />
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              Selected work
            </a>
            <a href="/running" className="btn-ghost">
              Running journal
            </a>
            <a href="#contact" className="btn-ghost">
              Contact
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 sm:hidden">
            <VoiceWaveform />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
