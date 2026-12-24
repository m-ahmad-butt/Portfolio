import { ArrowUpRight, Bot, CheckCircle2, Cpu, FileText, Lock, Users, X } from 'lucide-react';
import projectContributors from '../../data/projectContributors.json';

export function ProjectDrawerView({ project, onClose, onAskAboutProject }) {
  if (!project) return null;

  const contributors = projectContributors[project.id] || [];

  const images = project.demoImages?.length
    ? project.demoImages
    : project.demoImage
      ? [project.demoImage]
      : [];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="dark-scroll flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-zinc-800 pb-5">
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
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-zinc-400">{project.roleType}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg border border-zinc-800 p-2 text-zinc-400 transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {images.length > 0 && (
            <div className="space-y-2.5">
              {images.map((src, idx) => (
                <div key={src} className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                  <img
                    src={src}
                    alt={`${project.title} demo preview ${idx + 1}`}
                    className="max-h-64 w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
          )}

          <div>
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200">{project.summary}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Cpu className="h-3.5 w-3.5 text-zinc-400" />
              <span>Architecture Flow</span>
            </div>
            <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-300">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Key Outcomes
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {contributors.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-zinc-400" />
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  Contributors ({contributors.length})
                </h4>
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

        <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-zinc-800 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAboutProject(project.id);
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <Bot className="h-4 w-4" />
            <span>Ask AI Agent About This Project</span>
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>FYP Proposal (PDF)</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
