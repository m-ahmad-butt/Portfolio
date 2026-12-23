import { useState } from 'react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import calendarData from '../../data/githubContributions.json';

const LEVEL_STYLES = {
  NONE: 'bg-zinc-100 border-zinc-200/60',
  FIRST_QUARTILE: 'bg-zinc-300 border-zinc-300',
  SECOND_QUARTILE: 'bg-zinc-500 border-zinc-500',
  THIRD_QUARTILE: 'bg-zinc-700 border-zinc-700',
  FOURTH_QUARTILE: 'bg-zinc-950 border-zinc-950',
};

export function ContributionGraphView() {
  const [hoveredDay, setHoveredDay] = useState(null);
  const weeks = calendarData?.weeks || [];
  const total = calendarData?.totalContributions || 0;

  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <GitCommitHorizontal className="h-4 w-4 text-zinc-950" />
              <div>
                <h2 className="text-sm font-semibold text-zinc-950">
                  GitHub Contributions — <span className="font-mono">{total.toLocaleString()}</span> in the last year
                </h2>
                <p className="text-xs text-zinc-500">
                  {hoveredDay
                    ? `${hoveredDay.contributionCount} contribution${hoveredDay.contributionCount === 1 ? '' : 's'} on ${hoveredDay.date}`
                    : 'Hover any cell to inspect daily commit & PR activity'}
                </p>
              </div>
            </div>

            <a
              href="https://github.com/m-ahmad-butt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 self-start rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 sm:self-auto"
            >
              <span>@m-ahmad-butt</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="inline-flex gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.contributionDays.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHoveredDay(day)}
                      onFocus={() => setHoveredDay(day)}
                      aria-label={`${day.contributionCount} contributions on ${day.date}`}
                      className={`h-[11px] w-[11px] rounded-[2px] border transition-transform hover:scale-125 ${
                        LEVEL_STYLES[day.contributionLevel] || LEVEL_STYLES.NONE
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Monochrome BoardUI Heatmap · Public & Private Activity</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="h-2.5 w-2.5 rounded-[2px] border border-zinc-200 bg-zinc-100" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-500" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-950" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
