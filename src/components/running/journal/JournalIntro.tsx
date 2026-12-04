import Image from "next/image";
import Link from "next/link";
import { runningProfile } from "@/lib/running";
import { photoSrc } from "@/lib/runs";

export default function JournalIntro() {
  return (
    <section className="border-b border-[var(--ra-line)]">
      <div className="ra-shell grid items-end gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
        <div>
          <p className="ra-kicker text-[var(--ra-accent)]">{runningProfile.kicker}</p>
          <h1 className="mt-5 max-w-[12ch] text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.9]">
            {runningProfile.headline}
          </h1>
          <p className="mt-6 max-w-[40ch] text-[1.05rem] leading-[1.65] text-[var(--ra-muted)]">
            {runningProfile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#training" className="ra-btn">
              Current training
            </a>
            <Link href="/running/races" className="ra-btn ra-btn-ghost">
              Race archive
            </Link>
            <a
              href={runningProfile.stravaUrl}
              target="_blank"
              rel="me noreferrer"
              className="ra-btn ra-btn-ghost"
            >
              Strava
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <figure className="col-span-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--ra-surface)] sm:aspect-[5/3]">
              <Image
                src={photoSrc("vedanta-finish.jpg")}
                alt="Vedanta Delhi Half Marathon finish"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-[center_20%]"
              />
            </div>
            <figcaption className="mt-2 text-xs text-[var(--ra-muted)]">
              Vedanta Delhi Half · 18 Oct 2026
            </figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ra-surface)]">
              <Image
                src={photoSrc("hitec-finish.jpg")}
                alt="Hyderabad Hitec Marathon finish"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 260px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-[var(--ra-muted)]">
              Hitec Marathon · 1 Nov 2026
            </figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ra-surface)]">
              <Image
                src={photoSrc("vedanta-india-gate.jpg")}
                alt="Vedanta Delhi Half near India Gate"
                fill
                sizes="(max-width: 1024px) 50vw, 260px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-[var(--ra-muted)]">
              India Gate · Delhi
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
