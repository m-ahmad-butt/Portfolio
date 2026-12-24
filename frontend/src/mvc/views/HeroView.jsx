import { ArrowUpRight, Bot, FolderGit2, MapPin } from 'lucide-react';
import { PROFILE } from '../models/portfolioModel';

export function HeroView() {
  return (
    <section id="overview" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              <span>{PROFILE.title}</span>
              <span className="text-zinc-300">|</span>
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                {PROFILE.name}
              </h1>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 sm:text-sm">
                {PROFILE.subtitle}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              {PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#agent"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <Bot className="h-4 w-4" />
                <span>Ask AI Portfolio Agent</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>Browse Projects & Demos</span>
              </a>
              <div className="flex flex-wrap items-center gap-2 pl-1">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 md:w-64">
            <div className="flex items-center gap-3">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="h-12 w-12 rounded-lg border border-zinc-200 object-cover grayscale"
              />
              <div>
                <p className="text-xs font-semibold text-zinc-950">{PROFILE.education.institution}</p>
                <p className="text-[11px] text-zinc-500">{PROFILE.education.degree}</p>
                <p className="font-mono text-[11px] text-zinc-600">CGPA {PROFILE.education.cgpa}</p>
              </div>
            </div>
            <div className="w-full border-t border-zinc-200 pt-3">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Verified Documents
              </p>
              <div className="flex flex-col gap-1.5">
                {PROFILE.resumes.map((doc) => (
                  <a
                    key={doc.label}
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400"
                  >
                    <span>{doc.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
