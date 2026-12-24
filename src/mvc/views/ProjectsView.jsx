import { ArrowUpRight, Bot, GitBranch, Lock, Search, Sparkles } from 'lucide-react';
import { TA_ORG_REPOS } from '../models/projectsModel';

export function ProjectsView({
  categories,
  categoryCounts,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  filteredProjects,
  onSelectProject,
  onAskAboutProject,
}) {
  return (
    <section id="projects" className="border-b border-zinc-200 bg-white">
      <div className="w-full px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              Engineering Catalog
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Projects
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by stack, project, keyword..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-zinc-300' : 'text-zinc-400'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-950 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {project.revenue && (
                      <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                        {project.revenue}
                      </span>
                    )}
                    {project.isPrivateClient && (
                      <span
                        title="Private Client Repo (Code Isolated)"
                        className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-500"
                      >
                        <Lock className="h-2.5 w-2.5" />
                        <span>NDA</span>
                      </span>
                    )}
                    {project.featured && !project.revenue && (
                      <span className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-700">
                        <Sparkles className="h-2.5 w-2.5" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{project.roleType}</p>

                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                  {project.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-xs font-semibold text-zinc-950 underline-offset-4 hover:underline"
                >
                  Case Study & Demo →
                </button>

                <div className="flex items-center gap-2">
                  {!project.isPrivateClient && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAskAboutProject(project.id);
                      }}
                      title="Ask AI Agent about this project"
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950"
                    >
                      <Bot className="h-3 w-3" />
                      <span>Ask AI</span>
                    </button>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} GitHub`}
                      className="rounded-md border border-zinc-200 p-1 text-zinc-600 hover:border-zinc-950 hover:text-zinc-950"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-xs text-zinc-500">
            No projects match your current filter. Clear the search or select another category.
          </div>
        )}

        {selectedCategory === 'TA Supervision' && (
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs">
            <div className="flex flex-col justify-between gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <GitBranch className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-zinc-950">
                    SCD-5B-9A Organization: Supervised Student Repositories ({TA_ORG_REPOS.length})
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Software Construction &amp; Development (FAST NUCES Lahore) · Evaluated via No Cap
                  </p>
                </div>
              </div>
              <a
                href="https://github.com/SCD-5B-9A"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 self-start rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-blue-400 hover:text-blue-700"
              >
                <span>github.com/SCD-5B-9A</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TA_ORG_REPOS.map((repo) => (
                <div
                  key={repo.name}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 transition-colors hover:border-zinc-400 hover:bg-white"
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
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">{repo.description}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 text-[11px]">
                    <span className="font-mono text-zinc-500">{repo.language || 'Java'}</span>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-800"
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
    </section>
  );
}
