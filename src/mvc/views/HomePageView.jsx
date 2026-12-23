import { ArrowRight, BarChart3, Bot, FolderGit2, MapPin, Search } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../models/portfolioModel';

export function HomePageView({ onNavigate, onSearchProjects }) {
  const [quickSearch, setQuickSearch] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    onSearchProjects(quickSearch.trim());
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 text-xs font-medium text-zinc-700">
        <span className="h-2 w-2 rounded-full bg-lime-500" />
        <span>{PROFILE.title}</span>
        <span className="text-zinc-300">|</span>
        <span className="inline-flex items-center gap-1 text-zinc-500">
          <MapPin className="h-3 w-3" />
          {PROFILE.location}
        </span>
      </div>

      <h1 className="mt-6 text-center text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl">
        {PROFILE.name}
      </h1>
      <p className="mt-3 text-center font-mono text-xs uppercase tracking-widest text-blue-600 sm:text-sm">
        {PROFILE.subtitle}
      </p>
      <p className="mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-600 sm:text-base">
        {PROFILE.intro}
      </p>

      <form onSubmit={handleSearchSubmit} className="mt-8 w-full max-w-2xl">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            placeholder="Search projects, AWS, Terraform, QLoRA, React..."
            className="w-full rounded-xl border border-zinc-200 bg-white py-3 pl-11 pr-24 text-sm text-zinc-950 shadow-2xs placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-2 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
          >
            Search
          </button>
        </div>
      </form>

      <div className="mt-10 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('kpis')}
          className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-2xs transition-all hover:border-lime-500 hover:shadow-sm"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-100 text-lime-700">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-base font-bold text-zinc-950">KPIs &amp; Revenue Analytics</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
              US$1,500+ delivered across 9 US client engagements, 2,689 GitHub commits, and live TA metrics.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950">
            <span>Open Dashboard</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('projects')}
          className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-2xs transition-all hover:border-blue-500 hover:shadow-sm"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <FolderGit2 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-base font-bold text-zinc-950">Projects, Demos &amp; TA Org</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
              UnCooked, VETO, JudgeX, No Cap, semester systems, and all 23 SCD-5B-9A student repositories.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950">
            <span>Browse Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('agent')}
          className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-2xs transition-all hover:border-violet-500 hover:shadow-sm"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Bot className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-base font-bold text-zinc-950">Ask Portfolio AI Agent</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
              Chat with Qwen4 35B A3B, DeepSeek V4.1 Flash, or Qwen2.5-3B QLoRA scoped to any project.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950">
            <span>Launch Agent</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {PROFILE.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 hover:text-zinc-950"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}
