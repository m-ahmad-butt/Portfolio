import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import initialCalendarData from '@context/githubContributions.json';

const API_URL = import.meta.env.VITE_AGENT_API_URL || '';
const CACHE_KEY = 'gh_contrib_cache_v1';
const CACHE_TTL_MS = 3600 * 1000;

const LEVEL_STYLES = {
  NONE: 'bg-zinc-100 border-zinc-200/70',
  FIRST_QUARTILE: 'bg-zinc-300 border-zinc-300',
  SECOND_QUARTILE: 'bg-zinc-500 border-zinc-500',
  THIRD_QUARTILE: 'bg-zinc-700 border-zinc-700',
  FOURTH_QUARTILE: 'bg-zinc-950 border-zinc-950',
};

export function ContributionGraphView() {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [calendarData, setCalendarData] = useState(initialCalendarData);

  useEffect(() => {
    if (!API_URL) return;
    try {
      const saved = localStorage.getItem(CACHE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL_MS && parsed?.data?.weeks) {
          setCalendarData(parsed.data);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;
    fetch(`${API_URL.replace(/\/$/, '')}/contributions`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.weeks) {
          setCalendarData(data);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
          } catch {
            // ignore storage errors
          }
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const weeks = calendarData?.weeks || [];
  const total = calendarData?.totalContributions || 0;

  const monthlyTotals = useMemo(() => {
    const map = new Map();
    for (const week of weeks) {
      for (const day of week.contributionDays) {
        const key = day.date.slice(0, 7);
        map.set(key, (map.get(key) || 0) + day.contributionCount);
      }
    }
    return Array.from(map.entries()).slice(-12);
  }, [weeks]);

  const maxMonthly = Math.max(1, ...monthlyTotals.map(([, v]) => v));

  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="grid w-full grid-cols-1 gap-4 px-6 py-10 sm:px-10 lg:grid-cols-12">
        <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-8">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100 text-zinc-950">
                <GitCommitHorizontal className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-zinc-950">
                  Contributions this year: {' '}
                  <span className="font-mono text-zinc-950">{total.toLocaleString()}</span>
                </h2>
                <p className="text-xs text-zinc-500">
                  {hoveredDay
                    ? `${hoveredDay.contributionCount} contribution${hoveredDay.contributionCount === 1 ? '' : 's'} on ${hoveredDay.date}`
                    : 'Hover any cell to inspect daily GitHub commit & PR activity'}
                </p>
              </div>
            </div>

            <a
              href="https://github.com/m-ahmad-butt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 self-start rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 sm:self-auto"
            >
              <span>@m-ahmad-butt</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="no-scrollbar overflow-x-auto pb-1">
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
                      className={`h-[11px] w-[11px] rounded-[3px] border transition-transform hover:scale-125 ${
                        LEVEL_STYLES[day.contributionLevel] || LEVEL_STYLES.NONE
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
            <span>BoardUI AI Profile Heatmap · Public & Private</span>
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

        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-4">
          <div>
            <p className="text-xs font-medium text-zinc-500">Monthly Commit Velocity</p>
            <p className="mt-1 text-lg font-bold text-zinc-950">12-Month Trend</p>
          </div>

          <div className="mt-4 flex h-36 items-end gap-1.5">
            {monthlyTotals.map(([month, count]) => {
              const heightPct = Math.max(10, Math.round((count / maxMonthly) * 100));
              return (
                <div key={month} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="font-mono text-[9px] font-semibold text-zinc-950 opacity-0 group-hover:opacity-100">
                    {count}
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full rounded-t-md bg-zinc-800 transition-colors group-hover:bg-zinc-950"
                  />
                  <span className="font-mono text-[9px] text-zinc-400">{month.slice(5)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
