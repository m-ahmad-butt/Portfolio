import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../models/portfolioModel';

const MENU_LINKS = [
  { id: 'kpis', label: 'Client' },
  { id: 'demos', label: 'Demos' },
  { id: 'projects', label: 'Projects' },
  { id: 'ta-org', label: 'TA-Organization' },
  { id: 'experience', label: 'Experience & Skills' },
  { id: 'agent', label: 'AI Portfolio Agent' },
];

export function HomePageView({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-white px-6 py-8 text-zinc-950 sm:px-10 sm:py-10">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-4">
          <p className="max-w-sm text-base font-semibold leading-snug tracking-tight text-zinc-950 sm:text-xl">
            Not just code, production systems.
            <br />
            Full Stack, DevOps &amp; Agentic AI.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
            >
              <span>Book a Call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('agent')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-950 transition-colors hover:border-zinc-950"
            >
              <span>Ask AI Agent</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-950 transition-opacity hover:opacity-60"
        >
          MENU ::
        </button>
      </div>

      <div className="my-auto py-4">
        <h1 className="select-none text-center font-extrabold uppercase leading-[0.8] tracking-[-0.06em] text-zinc-950 text-[22vw] sm:text-[21vw]">
          AHMAD.
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {MENU_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-5 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-100 pt-4 text-xs sm:flex-row sm:items-center">
        <p className="font-medium text-zinc-800">
          Software Engineer in {PROFILE.location} · US$1,500+ Delivered
        </p>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-950">
          {PROFILE.socials.slice(0, 3).map((s, idx) => (
            <span key={s.label} className="inline-flex items-center gap-4">
              {idx > 0 && <span className="text-zinc-300">/</span>}
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {s.label}
              </a>
            </span>
          ))}
          <a
            href={PROFILE.resumes[0].url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-zinc-950 px-3 py-1 text-[10px] text-white hover:bg-zinc-800"
          >
            RESUME
          </a>
        </div>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/40 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {MENU_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate(item.id);
                    }}
                    className="group flex items-center justify-between rounded-xl px-4 py-4 text-left text-xl font-bold tracking-tight text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-white" />
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-2 border-t border-zinc-200 pt-4">
              {PROFILE.resumes.map((doc) => (
                <a
                  key={doc.label}
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-zinc-200 px-5 py-3.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  <span>{doc.label}</span>
                  <ArrowRight className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
