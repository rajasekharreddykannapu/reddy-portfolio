import { hasRunData, headlineStats } from "@/lib/runs";
import { runStats } from "@/lib/running";
import Counter from "@/components/Counter";

export default function LifetimeStats() {
  const stats = hasRunData ? headlineStats() : runStats;

  return (
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <p className="rj-kicker">Lifetime</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">By the numbers</h2>
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t border-[var(--rj-line)] pt-4">
            <dt className="rj-kicker">{stat.label}</dt>
            <dd className="rj-metric mt-3 text-[clamp(2rem,5vw,3.25rem)] leading-none text-[var(--rj-ink)]">
              <Counter value={stat.value} />
            </dd>
            {stat.hint ? (
              <p className="mt-2 text-sm text-[var(--rj-muted)]">{stat.hint}</p>
            ) : null}
          </div>
        ))}
      </dl>
    </section>
  );
}
