"use client";

import { track } from "@vercel/analytics";
import { motion } from "framer-motion";
import { profile } from "@/lib/resume";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import SocialLinks from "@/components/SocialLinks";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
  { label: "GitHub", href: profile.github, value: profile.github.replace("https://", "") },
  ...(profile.linkedin
    ? [
        {
          label: "LinkedIn",
          href: profile.linkedin,
          value: profile.linkedin.replace("https://", "").replace(/\/$/, ""),
        },
      ]
    : []),
  {
    label: "Instagram",
    href: profile.instagram,
    value: profile.instagram.replace("https://www.", "").replace(/\/$/, ""),
    event: "instagram_click" as const,
  },
];

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="container-page pb-20"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <motion.div
        variants={fadeUp}
        className="overflow-hidden rounded-[1.5rem] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14"
      >
        <p className="font-mono text-xs tracking-[0.14em] text-accent">06</p>
        <h2 className="mt-3 max-w-[18ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.05]">
          Let&apos;s talk systems, teams, and the long run.
        </h2>
        <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted">
          Open to conversations about engineering leadership, platform architecture, AI product
          delivery, and endurance training.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Email me
          </a>
          <SocialLinks />
        </div>

        <div className="mt-10 grid gap-2 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "me noreferrer" : undefined}
              onClick={
                "event" in link && link.event
                  ? () => track(link.event, { source: "contact" })
                  : undefined
              }
              className="group flex items-center justify-between rounded-xl border border-border bg-background px-4 py-4 transition-colors hover:border-accent"
            >
              <span>
                <span className="kicker block">{link.label}</span>
                <span className="mt-1 block text-sm font-medium text-foreground [overflow-wrap:anywhere]">
                  {link.value}
                </span>
              </span>
              <span
                aria-hidden
                className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
              >
                →
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
