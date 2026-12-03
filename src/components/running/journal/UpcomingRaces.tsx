import { upcoming } from "@/lib/running";

export default function UpcomingRaces() {
  if (upcoming.length === 0) return null;
  const list = upcoming.slice(0, 5);

  return (
    <section className="ra-shell border-b border-[var(--ra-line)] py-12 sm:py-16">
      <p className="ra-kicker">Calendar</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">Upcoming races</h2>
      <ul className="mt-8 space-y-3">
        {list.map((event) => {
          const isARace = event.chapter === "peak";
          return (
            <li
              key={`${event.date}-${event.name}`}
              className={`ra-panel grid gap-2 p-5 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline ${
                isARace ? "border-[var(--ra-accent)]" : ""
              }`}
            >
              <p className="text-sm text-[var(--ra-muted)]">{event.date}</p>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg font-medium">{event.name}</p>
                  {isARace ? <span className="ra-tag ra-tag-accent">A-race</span> : null}
                </div>
                <p className="mt-1 text-sm text-[var(--ra-muted)]">
                  {event.distance}
                  {event.location ? ` · ${event.location}` : ""}
                  {event.goalTime ? ` · Goal ${event.goalTime}` : ""}
                </p>
                {event.note ? (
                  <p className="mt-2 max-w-[48ch] text-sm text-[var(--ra-muted)]">{event.note}</p>
                ) : null}
              </div>
              {event.url ? (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ra-link text-sm"
                >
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
