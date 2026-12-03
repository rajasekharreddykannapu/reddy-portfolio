import type { Metadata } from "next";
import Image from "next/image";
import { siteUrl } from "@/lib/seo";
import { timeline } from "@/lib/running";
import { photoSrc } from "@/lib/runs";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Journal",
  description: "A chronological running journal — milestones, races, and long runs.",
  alternates: { canonical: "/running/journal" },
  openGraph: {
    url: `${siteUrl}/running/journal`,
    title: "Journal",
    description: "A chronological running journal — milestones, races, and long runs.",
  },
};

const gallery = [
  { src: "nmdc-finish.jpg", caption: "NMDC finish" },
  { src: "nmdc-medal.jpg", caption: "NMDC medal" },
  { src: "nmdc-celebrate.jpg", caption: "After NMDC" },
  { src: "monsoon-stride.jpg", caption: "Monsoon stride" },
  { src: "monsoon-finish.jpg", caption: "Monsoon finish" },
  { src: "monsoon-medals.jpg", caption: "Race medals" },
];

export default function JournalPage() {
  return (
    <main>
      <PageHeader
        kicker="Journal"
        title="Notes from the road"
        intro="A simple timeline of the year so far, plus the race photos I have on file."
      />

      <section className="rj-shell border-b border-[var(--rj-line)] py-10 sm:py-14">
        <h2 className="text-xl">Photos</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {gallery.map((shot) => (
            <figure key={shot.src}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--rj-surface)]">
                <Image
                  src={photoSrc(shot.src)}
                  alt={shot.caption}
                  fill
                  sizes="(max-width: 768px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-[var(--rj-muted)]">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="rj-shell py-10 sm:py-14">
        <h2 className="text-xl">Timeline</h2>
        <ol className="mt-8 space-y-0 border-l border-[var(--rj-line)]">
          {timeline.map((entry) => (
            <li key={`${entry.date}-${entry.title}`} className="relative py-6 pl-8">
              <span
                aria-hidden
                className="absolute top-8 left-[-4px] h-2 w-2 rounded-full bg-[var(--rj-accent)]"
              />
              <p className="rj-kicker">{entry.date}</p>
              <h3 className="mt-2 text-xl">{entry.title}</h3>
              {entry.stat ? (
                <p className="rj-metric mt-2 text-[var(--rj-accent)]">{entry.stat}</p>
              ) : null}
              <p className="mt-3 max-w-[58ch] leading-relaxed text-[var(--rj-muted)]">
                {entry.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
