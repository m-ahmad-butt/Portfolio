import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../models/portfolioModel';

const MENU_LINKS = [
  { id: 'kpis', label: 'KPI' },
  { id: 'demos', label: 'Demos' },
  { id: 'projects', label: 'Projects' },
  { id: 'ta-org', label: 'TA-Organization' },
  { id: 'experience', label: 'Experience & Skills' },
  { id: 'agent', label: 'AI Portfolio Agent' },
];

export function HomePageView({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });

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
        <div className="group relative flex justify-center">
          <button
            type="button"
            onClick={() => setSummaryOpen(true)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setCursorPos({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                visible: true,
              });
            }}
            onMouseLeave={() => setCursorPos((prev) => ({ ...prev, visible: false }))}
            className="relative cursor-pointer focus:outline-none"
          >
            <h1 className="select-none text-center font-extrabold uppercase leading-[0.8] tracking-[-0.06em] text-zinc-950 transition-opacity group-hover:opacity-85 text-[22vw] sm:text-[21vw]">
              AHMAD.
            </h1>
            {cursorPos.visible && (
              <span
                style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-full -mt-3 rounded-full bg-zinc-950 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-lg"
              >
                Click me
              </span>
            )}
          </button>
        </div>
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {MENU_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-zinc-950 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-950 hover:text-white hover:shadow-md sm:text-sm"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-100 pt-4 text-xs sm:flex-row sm:items-center">
        <p className="font-medium text-zinc-800">
          Software Engineer in {PROFILE.location} · US$1,500+ Delivered
        </p>

        <div className="flex flex-nowrap items-center gap-2 overflow-x-auto whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-950 sm:gap-4 sm:text-[11px]">
          {PROFILE.socials.slice(0, 3).map((s, idx) => (
            <span key={s.label} className="inline-flex shrink-0 items-center gap-2 sm:gap-4">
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
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full bg-zinc-950 px-3 py-1 text-[10px] text-white transition-colors hover:bg-zinc-800 sm:px-3.5"
          >
            RESUME
          </a>
          <button
            type="button"
            onClick={() => setSummaryOpen(true)}
            className="shrink-0 rounded-full bg-zinc-950 px-3 py-1 text-[10px] text-white transition-colors hover:bg-zinc-800 sm:px-3.5"
          >
            ME
          </button>
        </div>
      </div>

      <div
        className={`no-scrollbar fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-zinc-950 px-6 py-8 text-white transition-transform duration-300 ease-out sm:px-10 sm:py-10 ${
          summaryOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-14 w-14 rounded-xl border border-zinc-700 object-cover grayscale"
            />
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {PROFILE.name}
              </h2>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                {PROFILE.title} · {PROFILE.education.institution}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSummaryOpen(false)}
            aria-label="Close summary"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-auto max-w-4xl py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Executive Summary
          </p>
          <p className="mt-4 text-xl font-medium leading-relaxed text-zinc-100 sm:text-3xl">
            {PROFILE.intro}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Education
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{PROFILE.education.degree}</p>
              <p className="mt-1 text-xs text-zinc-400">
                {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Freelance Delivery
              </p>
              <p className="mt-2 text-sm font-semibold text-white">US$1,500+ Delivered</p>
              <p className="mt-1 text-xs text-zinc-400">9 US Client Engagements</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Engineering Impact
              </p>
              <p className="mt-2 text-sm font-semibold text-white">40+ Students · 2,689 Commits</p>
              <p className="mt-1 text-xs text-zinc-400">FAST NUCES TA · 3× Hackathon Podiums</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSummaryOpen(false);
                onNavigate('experience');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <span>Experience &amp; Skills</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={PROFILE.resumes[0].url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
            >
              <span>Resume (PDF)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <span className="font-mono text-xs text-zinc-500">{PROFILE.email}</span>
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
