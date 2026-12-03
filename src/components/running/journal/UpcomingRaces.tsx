import { upcoming } from "@/lib/running";

export default function UpcomingRaces() {
  if (upcoming.length === 0) return null;

  return (
    <section className="rj-shell border-b border-[var(--rj-line)] py-12 sm:py-16">
      <p className="rj-kicker">Calendar</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)]">Upcoming</h2>
      <ul className="mt-8 divide-y divide-[var(--rj-line)] border-y border-[var(--rj-line)]">
        {upcoming.map((event) => (
          <li
            key={`${event.date}-${event.name}`}
            className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline"
          >
            <p className="text-sm text-[var(--rj-muted)]">{event.date}</p>
            <div>
              <p className="text-lg font-medium">{event.name}</p>
              <p className="mt-1 text-sm text-[var(--rj-muted)]">
                {event.distance}
                {event.location ? ` · ${event.location}` : ""}
                {event.goalTime ? ` · Goal ${event.goalTime}` : ""}
              </p>
              {event.note ? (
                <p className="mt-2 max-w-[48ch] text-sm text-[var(--rj-muted)]">{event.note}</p>
              ) : null}
            </div>
            {event.url ? (
              <a
                href={event.url}
                target="_blank"
                rel="noreferrer"
                className="rj-link text-sm"
              >
                Event site
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
