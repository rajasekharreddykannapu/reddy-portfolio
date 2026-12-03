"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

function parse(value: string) {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    target: Number(match[2].replace(/,/g, "")),
    suffix: match[3],
  };
}

/** Count-up that SSR/hydrates with the real value first (SEO + no empty HTML). */
export default function Counter({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const parsed = useMemo(() => parse(value), [value]);
  const [display, setDisplay] = useState<number | string>(() =>
    parsed ? parsed.target : value,
  );
  const started = useRef(false);

  useEffect(() => {
    if (!parsed || !inView || started.current) return;
    started.current = true;

    if (reduce) return;

    let controls: { stop: () => void } | undefined;
    const frame = requestAnimationFrame(() => {
      setDisplay(0);
      controls = animate(0, parsed.target, {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => setDisplay(Math.round(latest)),
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      controls?.stop();
    };
  }, [inView, reduce, parsed]);

  if (!parsed) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {parsed.prefix}
      {typeof display === "number" ? display.toLocaleString() : display}
      {parsed.suffix}
    </span>
  );
}
