import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, GitBranch, Search, Users } from 'lucide-react';
import taOrgData from '../../data/taOrgData.json';

export function TaOrgView() {
  const [tab, setTab] = useState('repos');
  const [query, setQuery] = useState('');

  const { org, members, repos } = taOrgData;

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q)
    );
  }, [query, repos]);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter((m) => m.login.toLowerCase().includes(q));
  }, [query, members]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <img
                src={org.avatar_url}
                alt={org.login}
                className="h-16 w-16 rounded-xl border border-zinc-200 object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950">
                    {org.login}
                  </h1>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                    FAST NUCES TA Org
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Software Construction &amp; Development · Supervised {members.length} students across {repos.length} repositories
                </p>
              </div>
            </div>

            <a
              href={org.html_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 sm:self-auto"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTab('repos')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'repos'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Repositories</span>
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[10px]">
                  {repos.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab('people')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'people'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>People</span>
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[10px]">
                  {members.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab('all')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'all'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>Overview</span>
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tab === 'people' ? 'Find a member...' : 'Find a repository...'}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-1.5 pl-8 pr-3 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {(tab === 'people' || tab === 'all') && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Organization Members ({filteredMembers.length})
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {filteredMembers.map((m) => (
                  <a
                    key={m.login}
                    href={m.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 p-2.5 transition-colors hover:border-zinc-950 hover:bg-white"
                  >
                    <img
                      src={m.avatar_url}
                      alt={m.login}
                      className="h-8 w-8 shrink-0 rounded-full border border-zinc-200"
                    />
                    <span className="truncate font-mono text-[11px] font-medium text-zinc-800">
                      {m.login}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {(tab === 'repos' || tab === 'all') && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Student Repositories ({filteredRepos.length})
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredRepos.map((repo) => (
                  <div
                    key={repo.name}
                    className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 transition-colors hover:border-zinc-950 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-xs font-semibold text-zinc-950">
                          {repo.name}
                        </span>
                        <span className="shrink-0 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                          {repo.private ? 'Private' : 'Public'}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                        {repo.description || 'Software Construction & Development student submission.'}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 text-[11px]">
                      <span className="font-mono text-zinc-500">{repo.language || 'Java'}</span>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-zinc-950 hover:underline"
                      >
                        <span>Repo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
