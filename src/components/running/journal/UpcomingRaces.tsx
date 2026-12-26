import { daysUntilDateLabel, remainingUpcoming } from "@/lib/running";

export default function UpcomingRaces() {
  const remaining = remainingUpcoming();
  if (remaining.length === 0) return null;
  const list = remaining.slice(0, 5);
  const next = list[0];
  const days = daysUntilDateLabel(next.date);

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Calendar</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Upcoming races</h2>

      <div className="ra-panel mt-8 grid gap-4 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-end">
        <div>
          <p className="ra-kicker">Next up</p>
          <p className="ra-metric mt-2 text-[clamp(2.5rem,6vw,4rem)] leading-none text-[var(--ra-accent)]">
            {days}
          </p>
          <p className="mt-1 text-sm text-[var(--ra-muted)]">days</p>
        </div>
        <div>
          <p className="text-sm text-[var(--ra-muted)]">{next.date}</p>
          <p className="mt-1 text-2xl font-medium">{next.name}</p>
          <p className="mt-2 text-sm text-[var(--ra-muted)]">
            {next.distance}
            {next.location ? ` · ${next.location}` : ""}
            {next.note ? ` · ${next.note}` : ""}
          </p>
        </div>
        {next.url ? (
          <a href={next.url} target="_blank" rel="noreferrer" className="ra-link text-sm">
            Event site
          </a>
        ) : null}
      </div>

      <ul className="mt-6 space-y-3">
        {list.map((event) => {
          const isARace = event.chapter === "peak";
          const isNext = event.name === next.name && event.date === next.date;
          return (
            <li
              key={`${event.date}-${event.name}`}
              className={`grid gap-2 border border-[var(--ra-line)] p-5 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline ${
                isARace ? "border-[var(--ra-accent)]" : ""
              } ${isNext ? "bg-[var(--ra-surface)]" : ""}`}
            >
              <p className="text-sm text-[var(--ra-muted)]">{event.date}</p>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg font-medium">{event.name}</p>
                  {isARace ? <span className="ra-tag ra-tag-accent">A-race</span> : null}
                  {isNext ? <span className="ra-tag">Next</span> : null}
                </div>
                <p className="mt-1 text-sm text-[var(--ra-muted)]">
                  {event.distance}
                  {event.location ? ` · ${event.location}` : ""}
                  {event.goalTime ? ` · Goal ${event.goalTime}` : ""}
                </p>
              </div>
              {event.url ? (
                <a href={event.url} target="_blank" rel="noreferrer" className="ra-link text-sm">
                  Event site
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
