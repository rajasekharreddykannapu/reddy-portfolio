import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import PageHeader from "@/components/running/journal/PageHeader";
import MarathonPlan from "@/components/running/MarathonPlan";
import { tmmPlan } from "@/lib/tmm-plan";

export const metadata: Metadata = {
  title: "Training",
  description: `Road to ${tmmPlan.race.name} — ${tmmPlan.totalWeeks}-week plan with Strava session matching.`,
  alternates: { canonical: "/running/training" },
  openGraph: {
    url: `${siteUrl}/running/training`,
    title: "Training",
    description: `Road to ${tmmPlan.race.name} — ${tmmPlan.totalWeeks}-week plan with Strava session matching.`,
  },
};

export default function TrainingPage() {
  return (
    <main>
      <PageHeader
        kicker="Training"
        title="Road to Mumbai"
        intro={`${tmmPlan.race.name} on ${tmmPlan.race.dateLabel}. Goal ${tmmPlan.race.goalTime}. Sessions below clear only when a matching Strava activity syncs.`}
      />
      <div className="ra-shell pb-16 pt-2">
        <MarathonPlan />
      </div>
    </main>
  );
}
