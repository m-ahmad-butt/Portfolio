import { Bot, FolderCode, Lock, RotateCcw, Send, ShieldCheck, User } from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../models/agentModel';
import { PROJECTS } from '../models/projectsModel';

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
  const activeProject = selectedScope === 'about' ? null : PROJECTS.find((p) => p.id === selectedScope);
  const prompts = selectedScope === 'about' ? SUGGESTED_PROMPTS.about : SUGGESTED_PROMPTS.project;

  return (
    <section id="agent" className="border-b border-zinc-200 bg-zinc-50/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              BoardUI AI Assistant · Modal + Cloudflare
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">
              Ask the Portfolio Agent
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[11px] text-zinc-700">
            <ShieldCheck className="h-3.5 w-3.5 text-zinc-950" />
            <span>Client code & .env secrets protected</span>
            {rateLimitRemaining !== null && (
              <span className="border-l border-zinc-200 pl-2 font-mono text-zinc-500">
                {rateLimitRemaining} req left
              </span>
            )}
          </div>
        </div>

        <div className="grid h-[620px] grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs lg:grid-cols-12">
          <aside className="flex flex-col border-b border-zinc-200 bg-zinc-50/70 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div className="border-b border-zinc-200 p-3">
              <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Context Scope
              </p>
              <button
                type="button"
                onClick={() => setSelectedScope('about')}
                className={`mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selectedScope === 'about'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-700 hover:bg-zinc-200/60'
                }`}
              >
                <User className="h-3.5 w-3.5 shrink-0" />
                <span>About Muhammad Ahmad Butt</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Select Project Context
              </p>
              <div className="space-y-1">
                {PROJECTS.map((project) => {
                  const active = selectedScope === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedScope(project.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        active
                          ? 'bg-zinc-950 font-medium text-white'
                          : 'text-zinc-700 hover:bg-zinc-200/60'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FolderCode className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{project.title}</span>
                      </span>
                      {project.isPrivateClient && (
                        <Lock className="h-3 w-3 shrink-0 opacity-60" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="flex h-full flex-col lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3">
              <div className="flex items-center gap-2 text-xs">
                <Bot className="h-4 w-4 text-zinc-950" />
                <span className="font-semibold text-zinc-950">
                  {activeProject ? activeProject.title : 'General Profile'}
                </span>
                {activeProject?.isPrivateClient && (
                  <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                    High-Level Only
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  aria-label="Select AI Model"
                  className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-900 focus:border-zinc-950 focus:outline-none"
                >
                  {models.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.badge})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset chat"
                  className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-zinc-950 text-white'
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
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {prompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => sendMessage(p)}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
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
                  placeholder={
                    activeProject
                      ? `Ask about ${activeProject.title}...`
                      : 'Ask about Ahmad’s skills, experience, or KPIs...'
                  }
                  className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
