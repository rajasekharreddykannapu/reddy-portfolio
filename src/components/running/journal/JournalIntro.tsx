import Image from "next/image";
import { runningProfile } from "@/lib/running";
import { photoSrc } from "@/lib/runs";

export default function JournalIntro() {
  return (
    <section className="rj-shell border-b border-[var(--rj-line)] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="grid items-end gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <p className="rj-kicker">{runningProfile.kicker}</p>
          <h1 className="mt-4 max-w-[12ch] text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92]">
            {runningProfile.headline}
          </h1>
          <p className="mt-6 max-w-[38ch] text-[1.05rem] leading-[1.65] text-[var(--rj-muted)]">
            {runningProfile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#training" className="rj-btn">
              Current block
            </a>
            <a
              href={runningProfile.stravaUrl}
              target="_blank"
              rel="me noreferrer"
              className="rj-btn rj-btn-ghost"
            >
              Strava profile
            </a>
          </div>
        </div>

        <figure className="w-full">
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--rj-surface)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={photoSrc(runningProfile.heroPhoto)}
              alt="Finish of the NMDC Hyderabad Half Marathon"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-[var(--rj-muted)]">
            NMDC Hyderabad Half Marathon · 30 Aug 2026
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
