import { ArrowUpRight, Bot, Lock, Search, Sparkles } from 'lucide-react';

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
    <section id="projects" className="border-b border-zinc-200 bg-zinc-50/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Engineering Catalog
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">
              Projects, Systems & Case Studies
            </h2>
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
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-950 hover:shadow-sm"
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
                  <button
                    type="button"
                    onClick={() => onAskAboutProject(project.id)}
                    title="Ask AI Agent about this project"
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950"
                  >
                    <Bot className="h-3 w-3" />
                    <span>Ask AI</span>
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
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
      </div>
    </section>
  );
}
