"use client";

import { motion } from "framer-motion";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

export default function Section({
  id,
  index,
  title,
  intro,
  children,
  rule = true,
}: {
  id?: string;
  index: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  rule?: boolean;
}) {
  return (
    <motion.section
      id={id}
      className="container-page"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <div
        className={`grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-8 py-16 max-[900px]:grid-cols-1 sm:gap-10 sm:py-20 ${
          rule ? "border-b border-border" : ""
        }`}
      >
        <SectionHeading index={index} intro={intro}>
          {title}
        </SectionHeading>
        <div>{children}</div>
      </div>
    </motion.section>
  );
}
