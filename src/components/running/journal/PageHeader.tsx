export default function PageHeader({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="ra-shell border-b border-[var(--ra-line)] pt-10 pb-8 sm:pt-14 sm:pb-10">
      <p className="ra-kicker">{kicker}</p>
      <h1 className="mt-3 max-w-[18ch] text-[clamp(2.25rem,6vw,4.25rem)] leading-[0.95]">
        {title}
      </h1>
      {intro ? (
        <p className="mt-4 max-w-[48ch] leading-relaxed text-[var(--ra-muted)]">{intro}</p>
      ) : null}
    </header>
  );
}
