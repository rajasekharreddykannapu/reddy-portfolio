import type { Metadata } from "next";
import { runningDescription, runningOgImage, siteUrl } from "@/lib/seo";
import { runningProfile } from "@/lib/running";
import JournalIntro from "@/components/running/journal/JournalIntro";
import LifetimeStats from "@/components/running/journal/LifetimeStats";
import TrainingBlock from "@/components/running/journal/TrainingBlock";
import PersonalBests from "@/components/running/journal/PersonalBests";
import FeaturedRaces from "@/components/running/journal/FeaturedRaces";
import MileageHeat from "@/components/running/journal/MileageHeat";
import LatestActivities from "@/components/running/journal/LatestActivities";
import UpcomingRaces from "@/components/running/journal/UpcomingRaces";

export const metadata: Metadata = {
  title: "Running",
  description: runningDescription,
  alternates: { canonical: "/running" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/running`,
    title: "Running",
    description: runningDescription,
    siteName: runningProfile.name,
    images: [runningOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Running",
    description: runningDescription,
    images: [runningOgImage.url],
  },
};

export default function RunningPage() {
  return (
    <main>
      <JournalIntro />
      <LifetimeStats />
      <TrainingBlock />
      <PersonalBests />
      <FeaturedRaces />
      <MileageHeat />
      <LatestActivities />
      <UpcomingRaces />
    </main>
  );
}
