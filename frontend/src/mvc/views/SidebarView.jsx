import {
  BarChart3,
  Bot,
  Briefcase,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Menu,
  Terminal,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../models/portfolioModel';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'kpis', label: 'KPIs & Analytics', icon: BarChart3 },
  { id: 'projects', label: 'Projects & Demos', icon: FolderGit2 },
  { id: 'experience', label: 'Experience & Skills', icon: Briefcase },
  { id: 'agent', label: 'AI Agent', icon: Bot },
];

export function SidebarView({ activePage, setActivePage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (id) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 lg:hidden">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-sm font-semibold text-zinc-950"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950 text-white">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>{PROFILE.name}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg border border-zinc-200 p-2 text-zinc-700"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-zinc-200 bg-white transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center gap-2.5 border-b border-zinc-200 px-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-white">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-zinc-950">{PROFILE.name}</p>
            <p className="truncate font-mono text-[10px] text-zinc-500">m-ahmad-butt.me</p>
          </div>
        </div>

        <div className="flex-1 space-y-1 p-3">
          <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Portfolio
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-blue-600' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5 border-t border-zinc-200 p-3">
          {PROFILE.resumes.map((doc) => (
            <a
              key={doc.label}
              href={doc.url}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              <FileText className="h-3.5 w-3.5 text-zinc-500" />
              <span>{doc.label}</span>
            </a>
          ))}
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex w-full items-center gap-2 rounded-lg bg-zinc-950 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact Me</span>
          </a>
        </div>
      </aside>
    </>
  );
}
