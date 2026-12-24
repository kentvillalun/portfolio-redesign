import { getContributions } from "@/lib/github";
import { SectionHeader } from "../ui/SectionHeader";

const USERNAME = "kentvillalun";

const MOBILE_WEEKS = 26;

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const LEVEL_CLASSES = [
  "bg-line-soft",
  "bg-text/25",
  "bg-text/45",
  "bg-text/70",
  "bg-text",
];

const monthOf = (week) => Number(week.contributionDays[0].date.slice(5, 7));

const getLevel = (count, max) => {
  if (count === 0 || max === 0) return 0;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
};

const Square = ({ level, className = "size-2.5" }) => (
  <div className={`${className} rounded-xs ${LEVEL_CLASSES[level]}`} />
);

const Graph = ({ weeks, max, total }) => (
  <div
    className="flex w-full gap-0.5"
    role="img"
    aria-label={`${total} contributions on GitHub in the last year`}
  >
    {weeks.map((week, weekIndex) => {
      const showLabel =
        weekIndex < weeks.length - 2 &&
        (weekIndex === 0
          ? monthOf(week) === monthOf(weeks[1])
          : monthOf(week) !== monthOf(weeks[weekIndex - 1]));

      const missingDays =
        weekIndex === 0 ? 7 - week.contributionDays.length : 0;

      return (
        <div
          key={week.contributionDays[0].date}
          className="flex min-w-0 flex-1 flex-col gap-0.5"
        >
          <div className="relative h-4">
            {showLabel && (
              <span className="absolute left-0 font-mono text-[11px] text-muted">
                {MONTHS[monthOf(week) - 1]}
              </span>
            )}
          </div>
          {Array.from({ length: missingDays }).map((_, i) => (
            <div key={`pad-${i}`} className="aspect-square w-full" />
          ))}
          {week.contributionDays.map((day) => (
            <Square
              key={day.date}
              className="aspect-square w-full"
              level={getLevel(day.contributionCount, max)}
            />
          ))}
        </div>
      );
    })}
  </div>
);

export const GithubSection = async ({ id }) => {
  const user = await getContributions(USERNAME);
  const calendar = user?.contributionsCollection?.contributionCalendar;
  const weeks = calendar?.weeks ?? [];

  const max = Math.max(
    0,
    ...weeks.flatMap((week) =>
      week.contributionDays.map((day) => day.contributionCount),
    ),
  );

  return (
    <section id={id} className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0">
      <SectionHeader
        sectionName={"GitHub"}
        subtitle={"Where the code lives, and how often I show up."}
        actionLabel="View profile"
        isExternal={true}
        action={`https://github.com/${USERNAME}`}
      />

      {weeks.length === 0 ? (
        <p className="py-6 text-[14px] text-muted">
          {"The contribution graph isn't available right now."}
        </p>
      ) : (
        <div className="flex flex-col gap-3 pt-4">
          <div className="md:hidden">
            <Graph
              weeks={weeks.slice(-MOBILE_WEEKS)}
              max={max}
              total={calendar.totalContributions}
            />
          </div>
          <div className="hidden md:block">
            <Graph
              weeks={weeks}
              max={max}
              total={calendar.totalContributions}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-muted">
            <span>{calendar.totalContributions} contributions in the last year</span>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span>Less</span>
              {LEVEL_CLASSES.map((_, level) => (
                <Square key={level} level={level} />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
