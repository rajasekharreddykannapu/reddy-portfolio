import type { Metadata } from "next";
import Image from "next/image";
import { siteUrl } from "@/lib/seo";
import { photoSrc } from "@/lib/runs";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Race-day photographs from the running season.",
  alternates: { canonical: "/running/gallery" },
  openGraph: {
    url: `${siteUrl}/running/gallery`,
    title: "Gallery",
    description: "Race-day photographs from the running season.",
  },
};

const gallery = [
  { src: "kolkata-cover.jpg", caption: "Kolkata 25K" },
  { src: "kolkata-celebrate.jpg", caption: "Kolkata celebrate" },
  { src: "kolkata-stride.jpg", caption: "Kolkata stride" },
  { src: "kolkata-course.jpg", caption: "Kolkata on course" },
  { src: "kolkata-pack.jpg", caption: "Kolkata pack" },
  { src: "godavari-course.jpg", caption: "Godavari on course" },
  { src: "godavari-stride.jpg", caption: "Godavari stride" },
  { src: "godavari-medal.jpg", caption: "Godavari medal" },
  { src: "godavari-start.jpg", caption: "Godavari start" },
  { src: "vedanta-finish.jpg", caption: "Vedanta finish" },
  { src: "vedanta-celebrate.jpg", caption: "Vedanta celebrate" },
  { src: "vedanta-india-gate.jpg", caption: "Vedanta · India Gate" },
  { src: "vedanta-course.jpg", caption: "Vedanta on course" },
  { src: "hitec-finish.jpg", caption: "Hitec finish" },
  { src: "hitec-mid.jpg", caption: "Hitec mid-race" },
  { src: "hitec-course.jpg", caption: "Hitec on course" },
  { src: "nmdc-finish.jpg", caption: "NMDC finish" },
  { src: "nmdc-medal.jpg", caption: "NMDC medal" },
  { src: "nmdc-celebrate.jpg", caption: "After NMDC" },
  { src: "monsoon-stride.jpg", caption: "Monsoon stride" },
  { src: "monsoon-finish.jpg", caption: "Monsoon finish" },
  { src: "monsoon-medals.jpg", caption: "Race medals" },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        kicker="Gallery"
        title="On film"
        intro="Race photographs I have on file. No stock imagery — just the days that were logged."
      />
      <section className="ra-shell py-10 sm:py-14">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {gallery.map((shot) => (
            <figure key={shot.src}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ra-surface)]">
                <Image
                  src={photoSrc(shot.src)}
                  alt={shot.caption}
                  fill
                  sizes="(max-width: 768px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-[var(--ra-muted)]">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
