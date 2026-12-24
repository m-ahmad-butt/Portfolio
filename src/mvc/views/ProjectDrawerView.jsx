import { useEffect } from 'react';
import { ArrowUpRight, Bot, CheckCircle2, Cpu, FileText, Layers, Lock, Target, Users, X } from 'lucide-react';
import projectContributors from '../../data/projectContributors.json';

export function ProjectDrawerView({ project, onClose, onAskAboutProject }) {
  const isOpen = Boolean(project);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);
  const contributors = project ? projectContributors[project.id] || [] : [];

  const images = project
    ? project.demoImages?.length
      ? project.demoImages
      : project.demoImage
        ? [project.demoImage]
        : []
    : [];

  const problemText =
    project?.problem ||
    (project?.isPrivateClient
      ? `Addressed production reliability, performance bottlenecks, and end-to-end delivery requirements for ${project.roleType}.`
      : project?.highlights?.[0] ||
        `Engineered to solve ${project?.roleType?.toLowerCase() || 'core workflow'} bottlenecks with a modular, maintainable architecture.`);

  const integrationsText =
    project?.integrations ||
    (project?.tags?.length ? project.tags.slice(0, 4).join(', ') : 'REST APIs & Cloud Infrastructure');

  return (
    <div
      className={`no-scrollbar fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-zinc-950 px-6 py-8 text-white transition-transform duration-300 ease-out sm:px-10 sm:py-10 ${
        isOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
      }`}
    >
      {project && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-300">
                  {project.category}
                </span>
                {project.revenue && (
                  <span className="rounded bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-950">
                    {project.revenue}
                  </span>
                )}
                {project.isPrivateClient && (
                  <span className="inline-flex items-center gap-1 rounded border border-zinc-700 px-2 py-0.5 text-[10px] text-zinc-400">
                    <Lock className="h-2.5 w-2.5" />
                    Client NDA
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                {project.roleType}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              {!project.isPrivateClient && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAskAboutProject(project.id);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <Bot className="h-3.5 w-3.5" />
                  <span>Ask AI Agent</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="my-auto grid grid-cols-1 gap-8 py-8 lg:grid-cols-12">
            <div className={`space-y-6 ${images.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12 max-w-4xl'}`}>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  01 / Description
                </p>
                <p className="mt-2 text-base leading-relaxed text-zinc-100 sm:text-lg">
                  {project.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <Target className="h-3.5 w-3.5 text-zinc-400" />
                  <span>02 / What It Tried to Solve</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{problemText}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <Cpu className="h-3.5 w-3.5 text-zinc-400" />
                  <span>03 / Architecture &amp; Integrations</span>
                </div>
                <p className="mt-2.5 font-mono text-xs leading-relaxed text-zinc-200">
                  {project.architecture}
                </p>
                <div className="mt-3 flex items-center gap-2 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span>Integrations: {integrationsText}</span>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  04 / Technology Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  05 / Key Outcomes
                </p>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {contributors.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-zinc-400" />
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                      Contributors ({contributors.length})
                    </p>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contributors.map((c) => (
                      <a
                        key={c.login}
                        href={c.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 py-1 pl-1.5 pr-3 text-xs text-zinc-200 transition-colors hover:border-white hover:text-white"
                      >
                        <img
                          src={c.avatar_url}
                          alt={c.login}
                          className="h-5 w-5 rounded-full border border-zinc-700"
                        />
                        <span className="font-mono text-[11px]">{c.login}</span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          {c.contributions}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {images.length > 0 && (
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  Visual Demos ({images.length})
                </p>
                <div className="space-y-3">
                  {images.map((src, idx) => (
                    <div key={src} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
                      <img
                        src={src}
                        alt={`${project.title} demo preview ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.parentElement.style.display = 'none';
                        }}
                        className="h-auto max-h-80 w-full bg-zinc-900 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.proposalUrl && (
                <a
                  href={project.proposalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>FYP Proposal (PDF)</span>
                </a>
              )}
            </div>
            <span className="font-mono text-xs text-zinc-500">{project.category}</span>
          </div>
        </>
      )}
    </div>
  );
}
