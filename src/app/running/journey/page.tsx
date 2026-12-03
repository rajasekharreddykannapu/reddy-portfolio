import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { timeline } from "@/lib/running";
import PageHeader from "@/components/running/journal/PageHeader";

export const metadata: Metadata = {
  title: "Journey",
  description: "Running timeline — from day zero to the Mumbai block.",
  alternates: { canonical: "/running/journey" },
  openGraph: {
    url: `${siteUrl}/running/journey`,
    title: "Journey",
    description: "Running timeline — from day zero to the Mumbai block.",
  },
};

export default function JourneyPage() {
  return (
    <main>
      <PageHeader
        kicker="Journey"
        title="From day zero"
        intro="A chronological record of the milestones that matter — no filler, just the beats that moved the year."
      />
      <section className="ra-shell py-10 sm:py-14">
        <ol className="space-y-0 border-l border-[var(--ra-line)]">
          {timeline.map((entry) => (
            <li key={`${entry.date}-${entry.title}`} className="relative py-6 pl-8">
              <span
                aria-hidden
                className="absolute top-8 left-[-4px] h-2 w-2 rounded-full bg-[var(--ra-accent)]"
              />
              <p className="ra-kicker">{entry.date}</p>
              <h2 className="mt-2 text-xl">{entry.title}</h2>
              {entry.stat ? (
                <p className="ra-metric mt-2 text-[var(--ra-accent)]">{entry.stat}</p>
              ) : null}
              <p className="mt-3 max-w-[58ch] leading-relaxed text-[var(--ra-muted)]">
                {entry.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
