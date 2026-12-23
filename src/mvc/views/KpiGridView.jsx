import { ArrowUpRight, BarChart3, X } from 'lucide-react';
import { CLIENT_REVENUE_BREAKDOWN, KPIS } from '../models/portfolioModel';

export function KpiGridView({ showRevenueModal, setShowRevenueModal }) {
  return (
    <section id="kpis" className="border-b border-zinc-200 bg-zinc-50/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-zinc-900" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900">
              Engineering & Delivery KPIs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowRevenueModal(true)}
            className="text-xs font-medium text-zinc-600 underline underline-offset-4 transition-colors hover:text-zinc-950"
          >
            View Client Revenue Breakdown
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((kpi) => {
            const isRevenue = kpi.id === 'revenue';
            return (
              <div
                key={kpi.id}
                onClick={isRevenue ? () => setShowRevenueModal(true) : undefined}
                className={`rounded-xl border border-zinc-200 bg-white p-5 transition-all ${
                  isRevenue ? 'cursor-pointer hover:border-zinc-950 hover:shadow-sm' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">{kpi.label}</span>
                  {isRevenue && (
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-700">
                      Breakdown
                    </span>
                  )}
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-zinc-950">{kpi.value}</p>
                <p className="mt-1 font-mono text-[11px] font-medium text-zinc-700">{kpi.delta}</p>
                <p className="mt-2 text-xs text-zinc-500">{kpi.detail}</p>
              </div>
            );
          })}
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
                          className="text-zinc-400 hover:text-zinc-950"
                        >
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500">{item.scope}</p>
                  </div>
                  <span className="font-mono font-semibold text-zinc-950">${item.amount}</span>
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
