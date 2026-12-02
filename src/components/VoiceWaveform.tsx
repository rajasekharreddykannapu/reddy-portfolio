"use client";

import { useReducedMotion } from "framer-motion";

const BARS = [0.35, 0.7, 0.45, 0.95, 0.55, 0.8, 0.4, 1, 0.6, 0.75, 0.5, 0.9, 0.42, 0.68, 0.55];

export default function VoiceWaveform({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={`flex h-10 items-end gap-[3px] ${className}`}
      title="Voice waveform"
    >
      {BARS.map((height, i) => (
        <span
          key={i}
          className={`wave-bar w-[3px] rounded-full bg-accent ${reduce ? "" : ""}`}
          style={{
            height: `${Math.max(18, height * 100)}%`,
            animationDelay: reduce ? undefined : `${i * 0.08}s`,
            animationPlayState: reduce ? "paused" : "running",
            opacity: 0.35 + height * 0.65,
          }}
        />
      ))}
    </div>
  );
}
