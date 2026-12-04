import Image from "next/image";
import Link from "next/link";
import { runningProfile } from "@/lib/running";
import { photoSrc } from "@/lib/runs";

const captions = [
  "Vedanta finish",
  "Hitec finish",
  "Vedanta · India Gate",
  "NMDC finish",
];

export default function JournalIntro() {
  const photos = runningProfile.heroPhotos;

  return (
    <section className="relative overflow-hidden border-b border-[var(--ra-line)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid grid-cols-2 gap-1 opacity-40 sm:grid-cols-4 sm:opacity-50">
          {photos.map((shot, i) => (
            <div key={shot} className="relative min-h-[220px] sm:min-h-[420px]">
              <Image
                src={photoSrc(shot)}
                alt=""
                fill
                priority={i < 2}
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,14,0.55)_0%,rgba(10,12,14,0.82)_45%,rgba(10,12,14,0.98)_100%)]" />
      </div>

      <div className="ra-shell relative z-10 py-16 sm:py-24 lg:py-28">
        <p className="ra-kicker text-[var(--ra-accent)]">{runningProfile.kicker}</p>
        <h1 className="mt-5 max-w-[14ch] text-[clamp(3rem,10vw,6.5rem)] leading-[0.88]">
          {runningProfile.headline}
        </h1>
        <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-[1.65] text-[var(--ra-muted)]">
          {runningProfile.intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#training" className="ra-btn">
            Training block
          </a>
          <Link href="/running/training" className="ra-btn ra-btn-ghost">
            Full plan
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
        <p className="mt-10 max-w-[52ch] text-xs text-[var(--ra-muted)]">
          Photos · {captions.join(" · ")}
        </p>
      </div>
    </section>
  );
}
