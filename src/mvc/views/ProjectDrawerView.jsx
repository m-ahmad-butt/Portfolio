import { ArrowUpRight, Bot, CheckCircle2, Cpu, FileText, Lock, X } from 'lucide-react';

export function ProjectDrawerView({ project, onClose, onAskAboutProject }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-zinc-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-zinc-200 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700">
                {project.category}
              </span>
              {project.revenue && (
                <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {project.revenue}
                </span>
              )}
              {project.isPrivateClient && (
                <span className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-600">
                  <Lock className="h-2.5 w-2.5" />
                  Client NDA
                </span>
              )}
            </div>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-zinc-500">{project.roleType}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          {(project.demoImages?.length ? project.demoImages : project.demoImage ? [project.demoImage] : []).length > 0 && (
            <div className="space-y-2.5">
              {(project.demoImages?.length ? project.demoImages : [project.demoImage]).map((src, idx) => (
                <div key={src} className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.summary}</p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950">
              <Cpu className="h-3.5 w-3.5" />
              <span>Architecture Flow</span>
            </div>
            <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-700">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Key Outcomes
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-zinc-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-zinc-200 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAboutProject(project.id);
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800"
          >
            <Bot className="h-4 w-4" />
            <span>Ask AI Agent About This Project</span>
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
            >
              <span>Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.proposalUrl && (
            <a
              href={project.proposalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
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
