"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";
import PhotoLightbox from "./PhotoLightbox";

const frames = [
  {
    src: "nmdc-finish.jpg",
    title: "NMDC finish",
    note: "Half marathon · 1:49:01 chip",
  },
  {
    src: "nmdc-medal.jpg",
    title: "NMDC medal",
    note: "Sub-1:50 breakthrough",
  },
  {
    src: "nmdc-celebrate.jpg",
    title: "After the line",
    note: "Hyderabad · 30 Aug 2026",
  },
  {
    src: "monsoon-stride.jpg",
    title: "Monsoon stride",
    note: "T-Works · 16.1 km",
  },
  {
    src: "monsoon-finish.jpg",
    title: "Monsoon finish",
    note: "5:03/km held long",
  },
  {
    src: "monsoon-medals.jpg",
    title: "Race hardware",
    note: "Season so far",
  },
];

export default function PhotoJournal() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = frames.map((f) => f.src);

  return (
    <motion.section
      id="photos"
      className="container-page"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <div className="grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-8 border-b border-border py-16 max-[900px]:grid-cols-1 sm:gap-10 sm:py-20">
        <SectionHeading
          index="03b"
          intro="Race-day frames on file. Drop Hitec, Vedanta, and Soldierathon shots into public/running/photos to extend the reel."
        >
          On the road
        </SectionHeading>

        <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {frames.map((frame, i) => (
            <button
              key={frame.src}
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              className={`group relative overflow-hidden rounded-[1rem] border border-border text-left ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[320px]" : "aspect-[4/5]"}`}>
                <Image
                  src={`/running/photos/${frame.src}`}
                  alt={frame.title}
                  fill
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "220px"}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <p className="text-sm font-medium text-foreground">{frame.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{frame.note}</p>
                </div>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      <PhotoLightbox
        photos={photos}
        alt="Running photo journal"
        open={open}
        index={index}
        onClose={() => setOpen(false)}
        onIndexChange={setIndex}
      />
    </motion.section>
  );
}
