import { FileText, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../models/portfolioModel';

export function HeaderView() {
  const navItems = [
    { label: 'Overview', href: '#overview' },
    { label: 'KPIs', href: '#kpis' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'AI Agent', href: '#agent' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#overview" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950 text-white">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>{PROFILE.name}</span>
          <span className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 sm:inline-block">
            PORTFOLIO
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumes[0].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Contact</span>
          </a>
        </div>
      </div>
    </header>
  );
}
