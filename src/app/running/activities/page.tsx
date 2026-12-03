import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import PageHeader from "@/components/running/journal/PageHeader";
import ActivitiesLog from "@/components/running/journal/ActivitiesLog";

export const metadata: Metadata = {
  title: "Activities",
  description: "Full Strava run archive from the endurance athlete site.",
  alternates: { canonical: "/running/activities" },
  openGraph: {
    url: `${siteUrl}/running/activities`,
    title: "Activities",
    description: "Full Strava run archive from the endurance athlete site.",
  },
};

export default function ActivitiesPage() {
  return (
    <main>
      <PageHeader
        kicker="Activities"
        title="Run log"
        intro="Times are GPS moving times from Strava. Route maps stay private when Strava marks them that way."
      />
      <ActivitiesLog />
    </main>
  );
}
