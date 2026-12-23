import { useMemo, useState } from 'react';
import { Bot, Lock, Plus, RotateCcw, Search, Send, ShieldCheck } from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../models/agentModel';
import { PROJECTS } from '../models/projectsModel';

const AVATAR_COLORS = [
  '#84cc16',
  '#38bdf8',
  '#a78bfa',
  '#f59e0b',
  '#fb7185',
  '#34d399',
  '#60a5fa',
];

function AgentAvatar({ color = '#84cc16', size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className="shrink-0">
      <rect x="3" y="3" width="30" height="30" rx="10" fill={color} />
      <rect x="12" y="13" width="3.5" height="6.5" rx="1.75" fill="#18181b" />
      <rect x="20.5" y="13" width="3.5" height="6.5" rx="1.75" fill="#18181b" />
    </svg>
  );
}

export function AgentChatView({
  models,
  selectedModel,
  setSelectedModel,
  selectedScope,
  setSelectedScope,
  input,
  setInput,
  isLoading,
  rateLimitRemaining,
  messages,
  sendMessage,
  resetChat,
}) {
  const [agentSearch, setAgentSearch] = useState('');
  const activeProject = selectedScope === 'about' ? null : PROJECTS.find((p) => p.id === selectedScope);
  const activeIndex = selectedScope === 'about' ? 0 : PROJECTS.findIndex((p) => p.id === selectedScope) + 1;
  const activeColor = AVATAR_COLORS[Math.max(0, activeIndex) % AVATAR_COLORS.length];
  const prompts = selectedScope === 'about' ? SUGGESTED_PROMPTS.about : SUGGESTED_PROMPTS.project;

  const filteredProjects = useMemo(() => {
    const q = agentSearch.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [agentSearch]);

  return (
    <section id="agent" className="border-b border-zinc-200 bg-zinc-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-blue-600">
              BoardUI Multi-Agent Chat · Modal + Cloudflare
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">
              Portfolio Agent Workspace
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-[11px] text-zinc-700 shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Client code & .env secrets isolated</span>
            {rateLimitRemaining !== null && (
              <span className="border-l border-zinc-200 pl-2 font-mono text-zinc-500">
                {rateLimitRemaining} req left
              </span>
            )}
          </div>
        </div>

        <div className="grid h-[650px] grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm lg:grid-cols-12">
          <aside className="flex flex-col border-b border-zinc-200 bg-zinc-50/80 lg:col-span-3 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 border-b border-zinc-200 p-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={agentSearch}
                  onChange={(e) => setAgentSearch(e.target.value)}
                  placeholder="Find agent..."
                  className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={resetChat}
                title="New conversation"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto p-2.5">
              <button
                type="button"
                onClick={() => setSelectedScope('about')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                  selectedScope === 'about'
                    ? 'bg-white shadow-2xs ring-1 ring-zinc-200'
                    : 'hover:bg-zinc-200/50'
                }`}
              >
                <AgentAvatar color={AVATAR_COLORS[0]} size={28} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-zinc-950">About Ahmad</p>
                  <p className="truncate text-[11px] text-zinc-500">Resume, KPIs & DevOps</p>
                </div>
              </button>

              {filteredProjects.map((project, idx) => {
                const active = selectedScope === project.id;
                const color = AVATAR_COLORS[(idx + 1) % AVATAR_COLORS.length];
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedScope(project.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'bg-white shadow-2xs ring-1 ring-zinc-200'
                        : 'hover:bg-zinc-200/50'
                    }`}
                  >
                    <AgentAvatar color={color} size={28} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p className="truncate text-xs font-semibold text-zinc-900">
                          {project.title}
                        </p>
                        {project.isPrivateClient && (
                          <Lock className="h-2.5 w-2.5 shrink-0 text-zinc-400" />
                        )}
                      </div>
                      <p className="truncate text-[11px] text-zinc-500">{project.category}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="flex h-full flex-col lg:col-span-6">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
              <div className="flex items-center gap-2">
                <AgentAvatar color={activeColor} size={24} />
                <span className="text-xs font-semibold text-zinc-950">
                  {activeProject ? activeProject.title : 'About Muhammad Ahmad Butt'}
                </span>
              </div>
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.length <= 1 && (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <div className="flex items-center -space-x-2">
                    <AgentAvatar color="#84cc16" size={34} />
                    <AgentAvatar color="#38bdf8" size={38} />
                    <AgentAvatar color="#a78bfa" size={34} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-zinc-950">
                    One workspace. Every project.
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-zinc-500">
                    Ask about Ahmad’s experience, or pick a project on the left for a grounded deep-dive.
                  </p>
                </div>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-800'
                    }`}
                  >
                    {msg.role === 'assistant' && msg.model && (
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {models.find((m) => m.id === msg.model)?.name || msg.model}
                      </p>
                    )}
                    {msg.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 font-mono text-xs text-zinc-500">
                    Generating grounded response...
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-200 bg-white p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {prompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => sendMessage(p)}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 transition-colors hover:border-blue-400 hover:text-blue-700"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Hi, what do you need today?"
                  className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>

          <aside className="hidden flex-col justify-between border-l border-zinc-200 bg-zinc-50/50 p-4 lg:col-span-3 lg:flex">
            <div className="space-y-4">
              <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-4 text-center">
                <AgentAvatar color={activeColor} size={56} />
                <p className="mt-3 text-xs font-semibold text-zinc-950">
                  {activeProject ? activeProject.title : 'General Profile Agent'}
                </p>
                <span className="mt-1 rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] text-zinc-600">
                  {activeProject ? activeProject.category : 'Portfolio Lead'}
                </span>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Model Engine
                  </p>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    aria-label="Select AI Model"
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-900 focus:border-blue-500 focus:outline-none"
                  >
                    {models.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-zinc-500">
                    {models.find((m) => m.id === selectedModel)?.description}
                  </p>
                </div>

                <div className="border-t border-zinc-100 pt-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Context Description
                  </p>
                  <p className="mt-1 line-clamp-4 text-[11px] leading-relaxed text-zinc-600">
                    {activeProject
                      ? activeProject.summary
                      : 'Grounded on Muhammad Ahmad Butt’s resume, US$1,500+ freelance delivery, TA work, and public engineering repos.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-3 text-[11px] text-zinc-600">
              <div className="flex items-center gap-1.5 font-semibold text-zinc-900">
                <Bot className="h-3.5 w-3.5 text-blue-600" />
                <span>Guardrails Active</span>
              </div>
              <p className="mt-1 text-[10px] text-zinc-500">
                NDA client source &amp; env secrets are never exposed or used in QLoRA training.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
