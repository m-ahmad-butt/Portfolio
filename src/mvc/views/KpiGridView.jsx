import { useState } from 'react';
import { ArrowUpRight, TrendingUp, X } from 'lucide-react';
import { CLIENT_REVENUE_BREAKDOWN, KPIS } from '../models/portfolioModel';

const KPI_COLORS = {
  revenue: { badge: 'bg-lime-100 text-lime-800', bar: 'bg-lime-500' },
  students: { badge: 'bg-blue-100 text-blue-800', bar: 'bg-blue-500' },
  contributions: { badge: 'bg-violet-100 text-violet-800', bar: 'bg-violet-500' },
  awards: { badge: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' },
};

const STACK_DISTRIBUTION = [
  { label: 'Full Stack & Web', count: 10, color: '#2563eb' },
  { label: 'AI, ML & Agentic', count: 8, color: '#8b5cf6' },
  { label: 'DevOps & Security', count: 4, color: '#84cc16' },
  { label: 'XR & Unity 3D', count: 3, color: '#f59e0b' },
];

export function KpiGridView({ showRevenueModal, setShowRevenueModal }) {
  const [hoveredClient, setHoveredClient] = useState(null);
  const maxAmount = Math.max(...CLIENT_REVENUE_BREAKDOWN.map((c) => c.amount));
  const totalStack = STACK_DISTRIBUTION.reduce((acc, s) => acc + s.count, 0);

  return (
    <section id="kpis" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              Telemetry &amp; Delivery
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              KPIs &amp; Revenue Analytics
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowRevenueModal(true)}
            className="rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            View Client Revenue Ledger
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((kpi) => {
            const isRevenue = kpi.id === 'revenue';
            const theme = KPI_COLORS[kpi.id] || KPI_COLORS.revenue;
            return (
              <div
                key={kpi.id}
                onClick={isRevenue ? () => setShowRevenueModal(true) : undefined}
                className={`rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs transition-all ${
                  isRevenue ? 'cursor-pointer hover:border-lime-500 hover:shadow-sm' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">{kpi.label}</span>
                  <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${theme.badge}`}>
                    {kpi.delta.split('·')[0].trim()}
                  </span>
                </div>
                <p className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-950">{kpi.value}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                  <div className={`h-full w-4/5 rounded-full ${theme.bar}`} />
                </div>
                <p className="mt-2.5 text-xs text-zinc-500">{kpi.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Freelance Revenue by Engagement</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xl font-bold text-zinc-950">US$1,500+</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-lime-800">
                    <TrendingUp className="h-3 w-3" />
                    9 US Engagements
                  </span>
                </div>
              </div>
              <p className="font-mono text-[11px] text-zinc-500">
                {hoveredClient
                  ? `${hoveredClient.client}: $${hoveredClient.amount} (${hoveredClient.scope})`
                  : 'Hover bars to inspect client scope'}
              </p>
            </div>

            <div className="mt-6 flex h-44 items-end gap-2 sm:gap-3">
              {CLIENT_REVENUE_BREAKDOWN.map((item) => {
                const heightPct = Math.max(12, Math.round((item.amount / maxAmount) * 100));
                const shortName = item.client.split(' ')[0];
                return (
                  <button
                    key={item.client}
                    type="button"
                    onMouseEnter={() => setHoveredClient(item)}
                    onFocus={() => setHoveredClient(item)}
                    onClick={() => setShowRevenueModal(true)}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-mono text-[10px] font-semibold text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100">
                      ${item.amount}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full rounded-t-lg bg-lime-400 transition-all group-hover:bg-lime-500"
                    />
                    <span className="w-full truncate text-center text-[10px] font-medium text-zinc-500">
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-4">
            <p className="text-xs font-medium text-zinc-500">Portfolio Domain Mix</p>
            <p className="mt-1 text-xl font-bold text-zinc-950">{totalStack} Flagship Builds</p>

            <div className="mt-5 space-y-3.5">
              {STACK_DISTRIBUTION.map((seg) => {
                const pct = Math.round((seg.count / totalStack) * 100);
                return (
                  <div key={seg.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-800">{seg.label}</span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {seg.count} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div
                        style={{ width: `${pct}%`, backgroundColor: seg.color }}
                        className="h-full rounded-full transition-all"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showRevenueModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
          onClick={() => setShowRevenueModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-zinc-200 pb-4">
              <div>
                <h3 className="text-base font-semibold text-zinc-950">
                  US Client Revenue Breakdown
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Verified outsourced engineering engagements (~US$1,500+ total)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRevenueModal(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-zinc-100">
              {CLIENT_REVENUE_BREAKDOWN.map((item) => (
                <div key={item.client} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5 font-medium text-zinc-900">
                      <span>{item.client}</span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500">{item.scope}</p>
                  </div>
                  <span className="rounded-md bg-lime-50 px-2 py-0.5 font-mono font-semibold text-lime-800">
                    ${item.amount}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 text-xs">
              <span className="font-medium text-zinc-600">Total Delivered</span>
              <span className="font-mono text-sm font-bold text-zinc-950">US$1,500+</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
