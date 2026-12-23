import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../models/portfolioModel';

const MENU_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'kpis', label: 'KPIs & Analytics' },
  { id: 'projects', label: 'Projects & Demos' },
  { id: 'experience', label: 'Experience & Skills' },
  { id: 'agent', label: 'AI Portfolio Agent' },
];

export function EditorialHeaderView({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLabel = MENU_LINKS.find((m) => m.id === activePage)?.label || 'Portfolio';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>AHMAD.</span>
            </button>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              / {currentLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-950 transition-opacity hover:opacity-60"
          >
            MENU ::
          </button>
        </div>
      </header>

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
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-950 hover:text-white"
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
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`group flex items-center justify-between rounded-xl px-4 py-4 text-left text-xl font-bold tracking-tight transition-colors ${
                      activePage === item.id
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-950 hover:bg-zinc-950 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className={`h-5 w-5 transition-colors ${
                        activePage === item.id
                          ? 'text-white'
                          : 'text-zinc-400 group-hover:text-white'
                      }`}
                    />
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
    </>
  );
}
