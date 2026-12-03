import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import PageHeader from "@/components/running/journal/PageHeader";
import RacesArchive from "@/components/running/journal/RacesArchive";

export const metadata: Metadata = {
  title: "Races",
  description: "Race history, chip times, and GPS results from the running archive.",
  alternates: { canonical: "/running/races" },
  openGraph: {
    url: `${siteUrl}/running/races`,
    title: "Races",
    description: "Race history, chip times, and GPS results from the running archive.",
  },
};

export default function RacesPage() {
  return (
    <main>
      <PageHeader
        kicker="Races"
        title="Race archive"
        intro="Every bib so far. Official chip times where I have them; otherwise GPS moving time from Strava."
      />
      <RacesArchive />
    </main>
  );
}
