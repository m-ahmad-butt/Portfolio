import { useState } from 'react';
import { TrendingUp, X } from 'lucide-react';
import { CLIENT_REVENUE_BREAKDOWN, CLIENT_TIMELINE, KPIS } from '../models/portfolioModel';

const KPI_COLORS = {
  revenue: { badge: 'bg-zinc-950 text-white', bar: 'bg-zinc-950' },
  students: { badge: 'bg-zinc-200 text-zinc-900', bar: 'bg-zinc-800' },
  contributions: { badge: 'bg-zinc-100 text-zinc-800', bar: 'bg-zinc-600' },
  awards: { badge: 'bg-zinc-100 text-zinc-700', bar: 'bg-zinc-500' },
};

const STACK_DISTRIBUTION = [
  { label: 'Full Stack & Web', count: 10, color: '#09090b' },
  { label: 'AI, ML & Agentic', count: 8, color: '#27272a' },
  { label: 'DevOps & Security', count: 4, color: '#52525b' },
  { label: 'XR & Unity 3D', count: 3, color: '#a1a1aa' },
];

export function KpiGridView({ showRevenueModal, setShowRevenueModal }) {
  const [hoveredClient, setHoveredClient] = useState(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const maxAmount = Math.max(...CLIENT_REVENUE_BREAKDOWN.map((c) => c.amount));
  const totalStack = STACK_DISTRIBUTION.reduce((acc, s) => acc + s.count, 0);

  const chartW = 760;
  const chartH = 190;
  const padX = 24;
  const padY = 20;
  const maxRev = 300;

  const toPoints = (key) =>
    CLIENT_TIMELINE.map((pt, idx) => {
      const x = padX + (idx / (CLIENT_TIMELINE.length - 1)) * (chartW - padX * 2);
      const y = chartH - padY - (pt[key] / maxRev) * (chartH - padY * 2);
      return { x, y, ...pt };
    });

  const buildSmoothPath = (pts) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const primaryPts = toPoints('revenue');
  const baselinePts = toPoints('baseline');
  const primaryPath = buildSmoothPath(primaryPts);
  const baselinePath = buildSmoothPath(baselinePts);

  return (
    <section id="kpis" className="border-b border-zinc-200 bg-white">
      <div className="w-full px-6 py-10 sm:px-10">
        <div className="mb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            Telemetry &amp; Delivery
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Client &amp; Revenue Analytics
          </h1>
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

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4">
            <div className="flex flex-wrap items-center gap-6">
              <div className="rounded-xl bg-zinc-100 px-3.5 py-2">
                <p className="text-[11px] font-medium text-zinc-500">Client Revenue</p>
                <p className="mt-0.5 text-sm font-bold text-zinc-950">US$1,500+</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500">Engagements</p>
                <p className="mt-0.5 text-sm font-bold text-zinc-950">9</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500">Period</p>
                <p className="mt-0.5 text-sm font-bold text-zinc-950">Jun to Nov 2026</p>
              </div>
            </div>

            <p className="font-mono text-[11px] text-zinc-500">
              {hoveredPoint
                ? `${hoveredPoint.date} · ${hoveredPoint.label} (US$${hoveredPoint.revenue})`
                : 'Hover timeline points to inspect client delivery'}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-3">
              {CLIENT_REVENUE_BREAKDOWN.map((item) => {
                const keyword = item.client.split(' ')[0].toLowerCase();
                const isMatched =
                  hoveredClient?.client === item.client ||
                  (hoveredPoint &&
                    (hoveredPoint.label.toLowerCase().includes(keyword) ||
                      (keyword === 'additional' &&
                        hoveredPoint.label.toLowerCase().includes('prime'))));
                return (
                  <button
                    key={item.client}
                    type="button"
                    onMouseEnter={() => setHoveredClient(item)}
                    onMouseLeave={() => setHoveredClient(null)}
                    onClick={() => setShowRevenueModal(true)}
                    className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                      isMatched
                        ? 'border-zinc-950 bg-zinc-950 text-white shadow-sm'
                        : 'border-zinc-200 bg-zinc-50/60 text-zinc-950 hover:border-zinc-950 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`truncate text-[11px] font-medium ${
                        isMatched ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {item.client}
                    </span>
                    <span className="mt-1 font-mono text-sm font-bold">
                      US${item.amount}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="w-full overflow-x-auto lg:col-span-7">
              <svg viewBox={`0 0 ${chartW} ${chartH + 24}`} className="h-56 w-full">
              {[0, 100, 200, 300].map((val) => {
                const y = chartH - padY - (val / maxRev) * (chartH - padY * 2);
                return (
                  <g key={val}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="#f4f4f5"
                      strokeWidth="1"
                    />
                    <text x="2" y={y + 3} fontSize="10" fill="#a1a1aa" fontFamily="monospace">
                      US${val}
                    </text>
                  </g>
                );
              })}

              <path
                d={baselinePath}
                fill="none"
                stroke="#a1a1aa"
                strokeWidth="1.75"
                strokeDasharray="3 4"
              />
              <path
                d={primaryPath}
                fill="none"
                stroke="#09090b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {primaryPts.map((pt) => {
                const clientMatch =
                  hoveredClient &&
                  (pt.label.toLowerCase().includes(hoveredClient.client.split(' ')[0].toLowerCase()) ||
                    (hoveredClient.client.startsWith('Additional') &&
                      pt.label.toLowerCase().includes('prime')));
                const isHovered = hoveredPoint?.date === pt.date || clientMatch;
                const tooltipX = Math.min(Math.max(pt.x, 105), chartW - 105);
                const tooltipY = Math.max(pt.y - 34, 8);
                return (
                  <g
                    key={pt.date}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 5.5 : 3.5}
                      fill="#09090b"
                      stroke="#ffffff"
                      strokeWidth="1.75"
                    />
                    {isHovered && (
                      <g>
                        <rect
                          x={tooltipX - 98}
                          y={tooltipY}
                          width="196"
                          height="24"
                          rx="6"
                          fill="#09090b"
                        />
                        <text
                          x={tooltipX}
                          y={tooltipY + 15}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="#ffffff"
                          fontFamily="monospace"
                        >
                          {`${pt.date} · US$${pt.revenue} · ${pt.label.split(' ')[0]}`}
                        </text>
                      </g>
                    )}
                    <text
                      x={pt.x}
                      y={chartH + 14}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isHovered ? '#09090b' : '#71717a'}
                      fontWeight={isHovered ? '700' : '400'}
                      fontFamily="monospace"
                    >
                      {pt.date}
                    </text>
                  </g>
                );
              })}
            </svg>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-6 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-zinc-950" />
              <span>Jun to Nov 2026 Delivery</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-zinc-400" />
              <span>Baseline Trend</span>
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Freelance Revenue by Engagement</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xl font-bold text-zinc-950">US$1,500+</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-800">
                    <TrendingUp className="h-3 w-3" />
                    9 US Engagements
                  </span>
                </div>
              </div>
              <p className="font-mono text-[11px] text-zinc-500">
                {hoveredClient
                  ? `${hoveredClient.client}: US$${hoveredClient.amount} (${hoveredClient.scope})`
                  : 'Hover bars to inspect client scope'}
              </p>
            </div>

            <div className="mt-5 space-y-2.5 sm:hidden">
              {CLIENT_REVENUE_BREAKDOWN.map((item) => {
                const widthPct = Math.max(10, Math.round((item.amount / maxAmount) * 100));
                return (
                  <button
                    key={item.client}
                    type="button"
                    onClick={() => setShowRevenueModal(true)}
                    className="block w-full text-left"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="truncate font-medium text-zinc-800">{item.client}</span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-950">
                        US${item.amount}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-zinc-950"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 hidden h-44 items-end gap-3 sm:flex">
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
                    className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-mono text-[10px] font-semibold text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100">
                      US${item.amount}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full rounded-t-lg bg-zinc-950 transition-all group-hover:bg-zinc-600"
                    />
                    <span className="w-full truncate text-center text-[10px] font-medium text-zinc-500">
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-4">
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
                    <p className="font-medium text-zinc-900">{item.client}</p>
                    <p className="text-[11px] text-zinc-500">{item.scope}</p>
                  </div>
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono font-semibold text-zinc-950">
                    US${item.amount}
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
