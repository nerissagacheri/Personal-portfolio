import pulse from "@/data/pulse.json";

const DAY = 86_400_000;
const days = pulse.days as Record<string, number>;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Weeks from the first commit to the last, Monday first. */
function weeks() {
  const first = new Date(`${pulse.from}T00:00:00Z`);
  const start = first.getTime() - ((first.getUTCDay() + 6) % 7) * DAY;
  const end = new Date(`${pulse.to}T00:00:00Z`).getTime();
  const out: { date: string; count: number }[][] = [];
  for (let t = start; t <= end; t += 7 * DAY) {
    out.push(
      Array.from({ length: 7 }, (_, d) => {
        const date = new Date(t + d * DAY).toISOString().slice(0, 10);
        return { date, count: days[date] ?? 0 };
      }),
    );
  }
  return out;
}

const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : n < 15 ? 3 : 4);

/** Evidence instead of adjectives: commit counts per day, taken from local git history. */
export default function Pulse() {
  const grid = weeks();
  const active = Object.keys(days).length;
  const stats = [
    [pulse.commits, "commits"],
    [pulse.repositories, "repositories"],
    [active, "days with a commit"],
  ] as const;

  return (
    <div data-src="components/Pulse.tsx">
      <dl className="pulse-stats">
        {stats.map(([value, name]) => (
          <div key={name} className="reveal">
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div
        className="pulse reveal"
        role="img"
        aria-label={`Calendar of ${pulse.commits} commits on ${active} days between ${pulse.from} and ${pulse.to}`}
      >
        {grid.map((week, w) => {
          const month = week.find((d) => d.date.endsWith("-01"));
          return (
            <div key={week[0].date} className="pulse-week">
              <span>{month ? MONTHS[Number(month.date.slice(5, 7)) - 1] : ""}</span>
              {week.map((d, i) => (
                <i key={d.date} data-level={level(d.count)} title={`${d.date}: ${d.count}`} style={{ transitionDelay: `${(w * 18 + i * 8) | 0}ms` }} />
              ))}
            </div>
          );
        })}
      </div>
      <p className="pulse-note">
        Counted from the git history on my machine, {pulse.from} to {pulse.to}, merges excluded. Counts show activity, not
        quality; the case studies are there for that.
      </p>
    </div>
  );
}
