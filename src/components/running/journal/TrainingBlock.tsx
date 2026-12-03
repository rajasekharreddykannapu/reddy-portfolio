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
    <section id="training" className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
        <div className="ra-panel flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="ra-kicker text-[var(--ra-accent)]">Current block</p>
            <h2 className="mt-3 max-w-[14ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.05]">
              Road to Mumbai
            </h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-[var(--ra-muted)]">
              {tmmPlan.race.name} · {tmmPlan.race.dateLabel}. Goal {tmmPlan.race.goalTime} at{" "}
              {tmmPlan.race.goalPace}.
            </p>
          </div>
          <Link href="/running/training" className="ra-link mt-8 inline-block text-sm">
            Open full training plan →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <Metric
            label="Countdown"
            value={String(daysLeft)}
            hint="days to race"
            accent
          />
          <Metric label="Goal" value={tmmPlan.race.goalTime} hint={tmmPlan.race.goalPace} />
          <Metric
            label="This week"
            value={`${week.week}/${tmmPlan.totalWeeks}`}
            hint={`${phase?.label ?? week.phase} · ${week.focus}`}
          />
          <Metric
            label="Week adherence"
            value={`${weekProgress.done}/${weekProgress.total}`}
            hint={`sessions matched · plan ${progress.pct}% overall`}
          />
        </div>
      </div>
      <p className="mt-4 text-xs text-[var(--ra-muted)]">
        Adherence counts Strava-matched sessions against the plan calendar — planned work vs completed
        work, not the same number.
      </p>
    </section>
  );
}

function Metric({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div className="ra-panel p-5 sm:p-6">
      <p className="ra-kicker">{label}</p>
      <p
        className={`ra-metric mt-3 text-[clamp(1.6rem,3vw,2.35rem)] leading-none ${
          accent ? "text-[var(--ra-accent)]" : ""
        }`}
      >
        {value}
      </p>
      <p className="mt-2 text-sm text-[var(--ra-muted)]">{hint}</p>
    </div>
  );
}
