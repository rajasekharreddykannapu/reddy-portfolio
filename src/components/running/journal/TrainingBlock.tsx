import Link from "next/link";
import { runs } from "@/lib/runs";
import {
  currentPlanWeek,
  daysUntilRace,
  planPhases,
  tmmPlan,
} from "@/lib/tmm-plan";
import { buildStravaPlanHits, planProgressStats } from "@/lib/plan-strava-match";

export default function TrainingBlock() {
  const week = currentPlanWeek();
  const daysLeft = daysUntilRace();
  const hits = buildStravaPlanHits(runs);
  const progress = planProgressStats(hits);
  const weekProgress = progress.perWeek[week.week] ?? { done: 0, total: 0 };
  const phase = planPhases.find((p) => p.id === week.phase);

  return (
    <section id="training" className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div>
          <p className="rj-kicker">Current block</p>
          <h2 className="mt-3 max-w-[14ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.05]">
            Road to Mumbai
          </h2>
          <p className="mt-4 max-w-[42ch] leading-relaxed text-[var(--rj-muted)]">
            {tmmPlan.race.name} · {tmmPlan.race.dateLabel}. Goal {tmmPlan.race.goalTime} at{" "}
            {tmmPlan.race.goalPace}.
          </p>
          <Link href="/running/training" className="rj-link mt-6 inline-block text-sm">
            Full training plan →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--rj-line)] pt-6 sm:grid-cols-4 lg:border-t-0 lg:pt-0">
          <div>
            <p className="rj-kicker">Countdown</p>
            <p className="rj-metric mt-2 text-3xl text-[var(--rj-accent)]">{daysLeft}</p>
            <p className="mt-1 text-sm text-[var(--rj-muted)]">days to race</p>
          </div>
          <div>
            <p className="rj-kicker">Goal</p>
            <p className="rj-metric mt-2 text-3xl">{tmmPlan.race.goalTime}</p>
            <p className="mt-1 text-sm text-[var(--rj-muted)]">{tmmPlan.race.goalPace}</p>
          </div>
          <div>
            <p className="rj-kicker">This week</p>
            <p className="rj-metric mt-2 text-3xl">
              {week.week}
              <span className="text-lg text-[var(--rj-muted)]">/{tmmPlan.totalWeeks}</span>
            </p>
            <p className="mt-1 text-sm text-[var(--rj-muted)]">
              {phase?.label ?? week.phase} · {week.focus}
            </p>
          </div>
          <div>
            <p className="rj-kicker">Week progress</p>
            <p className="rj-metric mt-2 text-3xl">
              {weekProgress.done}/{weekProgress.total}
            </p>
            <p className="mt-1 text-sm text-[var(--rj-muted)]">
              sessions matched · plan {progress.pct}% overall
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
