import { useMemo, useState } from 'react';
import { ArrowLeft, Bot, ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Lock, Menu, Plus, RotateCcw, Search, Send, X } from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../models/agentModel';
import { PROJECTS } from '../models/projectsModel';
import projectTrees from '../../data/projectTrees.json';

const PORTFOLIO_TREE = [
  { path: 'src/mvc', type: 'tree' },
  { path: 'src/mvc/models', type: 'tree' },
  { path: 'src/mvc/controllers', type: 'tree' },
  { path: 'src/mvc/views', type: 'tree' },
  { path: 'modal_backend', type: 'tree' },
  { path: 'modal_backend/app.py', type: 'blob' },
  { path: 'modal_backend/distill_and_finetune.py', type: 'blob' },
  { path: 'modal_backend/guardrails.py', type: 'blob' },
  { path: 'cloudflare-worker', type: 'tree' },
  { path: 'cloudflare-worker/worker.js', type: 'blob' },
];

const AVATAR_COLORS = [
  '#09090b',
  '#27272a',
  '#3f3f46',
  '#52525b',
  '#71717a',
  '#18181b',
];

function buildTreeHierarchy(entries) {
  const root = { name: '', path: '', type: 'tree', children: new Map() };
  for (const item of entries) {
    const parts = item.path.split('/');
    let current = root;
    let acc = '';
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      acc = acc ? `${acc}/${part}` : part;
      const isLast = i === parts.length - 1;
      const nodeType = isLast ? item.type : 'tree';
      if (!current.children.has(part)) {
        current.children.set(part, {
          name: part,
          path: acc,
          type: nodeType,
          children: new Map(),
        });
      }
      current = current.children.get(part);
    }
  }
  const toArray = (node) =>
    Array.from(node.children.values())
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === 'tree' ? -1 : 1;
        return a.name.localeCompare(b.name);
      })
      .map((child) => ({ ...child, items: toArray(child) }));
  return toArray(root);
}

function TreeNode({ node, depth, expanded, toggleFolder }) {
  const isFolder = node.type === 'tree';
  const isOpen = !!expanded[node.path];

  return (
    <div>
      <button
        type="button"
        onClick={() => isFolder && toggleFolder(node.path)}
        style={{ paddingLeft: `${depth * 12 + 4}px` }}
        className={`flex w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left transition-colors ${
          isFolder ? 'cursor-pointer font-medium text-zinc-900 hover:bg-zinc-100' : 'cursor-default text-zinc-600'
        }`}
      >
        {isFolder ? (
          <>
            {isOpen ? (
              <ChevronDown className="h-3 w-3 shrink-0 text-zinc-400" />
            ) : (
              <ChevronRight className="h-3 w-3 shrink-0 text-zinc-400" />
            )}
            {isOpen ? (
              <FolderOpen className="h-3.5 w-3.5 shrink-0 text-zinc-950" />
            ) : (
              <Folder className="h-3.5 w-3.5 shrink-0 text-zinc-700" />
            )}
          </>
        ) : (
          <>
            <span className="w-3 shrink-0" />
            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
          </>
        )}
        <span className="truncate">{node.name}</span>
      </button>

      {isFolder && isOpen && node.items?.length > 0 && (
        <div>
          {node.items.map((child) => (
            <TreeNode
              key={child.path}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              toggleFolder={toggleFolder}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function renderInlineMarkdown(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-zinc-950">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code key={i} className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px] text-zinc-900">
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

function FormattedMessage({ content }) {
  const rawLines = (content || '').replace(/<br\s*\/?>/gi, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      const tableLines = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('|') && rawLines[i].trim().endsWith('|')) {
        tableLines.push(rawLines[i].trim());
        i++;
      }
      const rows = tableLines
        .filter((l) => !/^\|[\s\-:|]+\|$/.test(l))
        .map((l) =>
          l
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim())
        );
      if (rows.length > 0) {
        blocks.push({ type: 'table', rows });
      }
      continue;
    }
    blocks.push({ type: 'line', text: line });
    i++;
  }

  return (
    <div className="space-y-1.5">
      {blocks.map((block, idx) => {
        if (block.type === 'table') {
          const [header, ...body] = block.rows;
          return (
            <div key={idx} className="my-2 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
              <table className="w-full border-collapse text-left text-[11px]">
                <thead className="border-b border-zinc-200 bg-zinc-100/80 text-zinc-950">
                  <tr>
                    {header.map((cell, ci) => (
                      <th key={ci} className="px-2.5 py-1.5 font-semibold">
                        {renderInlineMarkdown(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {body.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-2.5 py-1.5 align-top text-zinc-700">
                          {renderInlineMarkdown(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const trimmed = block.text;
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (/^[-*_]{3,}$/.test(trimmed)) return <hr key={idx} className="my-2 border-zinc-200" />;
        if (trimmed.startsWith('### ')) {
          return (
            <p key={idx} className="pt-1 text-xs font-bold text-zinc-950">
              {renderInlineMarkdown(trimmed.slice(4))}
            </p>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <p key={idx} className="pt-1.5 text-[13px] font-bold text-zinc-950">
              {renderInlineMarkdown(trimmed.slice(3))}
            </p>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
              <span>{renderInlineMarkdown(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineMarkdown(trimmed)}</p>;
      })}
    </div>
  );
}

function AgentAvatar({ color = '#09090b', size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className="shrink-0">
      <rect x="3" y="3" width="30" height="30" rx="10" fill={color} />
      <rect x="12" y="13" width="3.5" height="6.5" rx="1.75" fill="#ffffff" />
      <rect x="20.5" y="13" width="3.5" height="6.5" rx="1.75" fill="#ffffff" />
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
  onBackHome,
}) {
  const [agentSearch, setAgentSearch] = useState('');
  const [mobileAgentsOpen, setMobileAgentsOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({
    'DevOps & Security': true,
    'AI & Agentic': true,
    'Hackathons': true,
    'Semester': true,
    'TA Supervision': true,
    'XR & Games': true,
  });
  const activeProject = selectedScope === 'about' ? null : PROJECTS.find((p) => p.id === selectedScope);
  const activeModelObj = models.find((m) => m.id === selectedModel);
  const isModalGpuModel =
    selectedModel === 'ahmad-3b-qlora' ||
    selectedModel === 'qwen4-35b-a3b' ||
    selectedModel === 'deepseek-v4.1-flash';
  const activeIndex = selectedScope === 'about' ? 0 : PROJECTS.findIndex((p) => p.id === selectedScope) + 1;
  const activeColor = AVATAR_COLORS[Math.max(0, activeIndex) % AVATAR_COLORS.length];
  const prompts = selectedScope === 'about' ? SUGGESTED_PROMPTS.about : SUGGESTED_PROMPTS.project;

  const publicProjects = useMemo(() => PROJECTS.filter((p) => !p.isPrivateClient), []);

  const filteredProjects = useMemo(() => {
    const q = agentSearch.trim().toLowerCase();
    if (!q) return publicProjects;
    return publicProjects.filter(
      (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [agentSearch, publicProjects]);

  const groupedProjects = useMemo(() => {
    const groups = new Map();
    filteredProjects.forEach((p, idx) => {
      if (!groups.has(p.category)) groups.set(p.category, []);
      groups.get(p.category).push({ project: p, idx });
    });
    return Array.from(groups.entries());
  }, [filteredProjects]);

  const toggleCategory = (cat) => {
    setExpandedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const treeNodes = useMemo(() => {
    const raw =
      selectedScope === 'about' ? PORTFOLIO_TREE : projectTrees[selectedScope] || [];
    return buildTreeHierarchy(raw);
  }, [selectedScope]);

  const toggleFolder = (path) => {
    setExpandedFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <section className="relative flex h-dvh w-full flex-col overflow-hidden bg-white">
      {mobileAgentsOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/40 lg:hidden"
          onClick={() => setMobileAgentsOpen(false)}
        />
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden bg-white lg:grid-cols-12">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 min-h-0 flex-col border-r border-zinc-200 bg-zinc-50 transition-transform duration-200 lg:static lg:z-auto lg:w-auto lg:col-span-3 lg:translate-x-0 lg:bg-zinc-50/80 ${
            mobileAgentsOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center gap-2 border-b border-zinc-200 p-3">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                title="Back to Home"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={agentSearch}
                onChange={(e) => setAgentSearch(e.target.value)}
                placeholder="Find agent..."
                className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={resetChat}
              title="New conversation"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white transition-colors hover:bg-zinc-800"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileAgentsOpen(false)}
              title="Close list"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-1 overflow-y-auto p-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedScope('about');
                setMobileAgentsOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                selectedScope === 'about'
                  ? 'bg-white shadow-2xs ring-1 ring-zinc-200'
                  : 'hover:bg-zinc-200/50'
              }`}
            >
              <AgentAvatar color={AVATAR_COLORS[0]} size={28} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-zinc-950">About Ahmad</p>
                <p className="truncate text-[11px] text-zinc-500">Resume, KPIs &amp; DevOps</p>
              </div>
            </button>

            {groupedProjects.map(([category, items]) => {
              const isOpen = agentSearch.trim() ? true : !!expandedCategories[category];
              return (
                <div key={category} className="pt-1">
                  <button
                    type="button"
                    onClick={() => toggleCategory(category)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-500 transition-colors hover:bg-zinc-200/50 hover:text-zinc-900"
                  >
                    <span className="flex items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="h-3 w-3 text-zinc-400" />
                      ) : (
                        <ChevronRight className="h-3 w-3 text-zinc-400" />
                      )}
                      <span>{category}</span>
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">{items.length}</span>
                  </button>

                  {isOpen && (
                    <div className="mt-0.5 space-y-0.5 pl-2">
                      {items.map(({ project, idx }) => {
                        const active = selectedScope === project.id;
                        const color = AVATAR_COLORS[(idx + 1) % AVATAR_COLORS.length];
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => {
                              setSelectedScope(project.id);
                              setMobileAgentsOpen(false);
                            }}
                            className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                              active
                                ? 'bg-white shadow-2xs ring-1 ring-zinc-200'
                                : 'hover:bg-zinc-200/50'
                            }`}
                          >
                            <AgentAvatar color={color} size={26} />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <p className="truncate text-xs font-semibold text-zinc-900">
                                  {project.title}
                                </p>
                                {project.isPrivateClient && (
                                  <Lock className="h-2.5 w-2.5 shrink-0 text-zinc-400" />
                                )}
                              </div>
                              <p className="truncate text-[10px] text-zinc-500">{project.roleType}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <div className="flex min-h-0 flex-col lg:col-span-6">
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2.5 sm:px-4 sm:py-3">
            <div className="flex min-w-0 items-center gap-2">
              {onBackHome && (
                <button
                  type="button"
                  onClick={onBackHome}
                  title="Back to Home"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileAgentsOpen(true)}
                title="Select Project / Agent"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 lg:hidden"
              >
                <Menu className="h-3.5 w-3.5" />
              </button>
              <AgentAvatar color={activeColor} size={24} />
              <span className="truncate text-xs font-semibold text-zinc-950">
                {activeProject ? activeProject.title : 'About Ahmad'}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                aria-label="Select AI Model"
                className="max-w-[135px] truncate rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] font-medium text-zinc-900 focus:border-zinc-950 focus:outline-none lg:hidden"
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length <= 1 && (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="flex items-center -space-x-2">
                  <AgentAvatar color="#09090b" size={34} />
                  <AgentAvatar color="#3f3f46" size={38} />
                  <AgentAvatar color="#71717a" size={34} />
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
                      ? 'bg-zinc-950 text-white'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-800'
                  }`}
                >
                  {msg.role === 'assistant' && msg.model && (
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {msg.model === 'instant-cache'
                        ? 'Instant Reply · Zero AI Latency'
                        : models.find((m) => m.id === msg.model)?.name || msg.model}
                    </p>
                  )}
                  {msg.role === 'assistant' ? (
                    <FormattedMessage content={msg.content} />
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 font-mono text-xs text-zinc-500">
                  {isModalGpuModel
                    ? 'Warming Modal GPU container (~3 min avg on cold start)...'
                    : 'Generating grounded response...'}
                </div>
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-zinc-200 bg-white p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {prompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendMessage(p)}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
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

        <aside className="hidden min-h-0 flex-col gap-3 border-l border-zinc-200 bg-zinc-50/50 p-4 lg:col-span-3 lg:flex">
          <div className="shrink-0 flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-4 text-center">
            <AgentAvatar color={activeColor} size={48} />
            <p className="mt-2.5 text-xs font-semibold text-zinc-950">
              {activeProject ? activeProject.title : 'General Profile Agent'}
            </p>
            <span className="mt-1 rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] text-zinc-600">
              {activeProject ? activeProject.category : 'Portfolio Lead'}
            </span>
          </div>

          <div className="shrink-0 space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Model Engine
              </p>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                aria-label="Select AI Model"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-900 focus:border-zinc-950 focus:outline-none"
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              {isModalGpuModel && (
                <p className="mt-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[11px] leading-snug text-zinc-600">
                  Note: {activeModelObj?.name} runs on Modal GPU container architecture and takes ~3 min on average on cold start. For instant replies, use Groq models.
                </p>
              )}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3.5">
            <p className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Project Tree
            </p>
            <div className="mt-2 min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-1 font-mono text-[11px]">
              {activeProject?.isPrivateClient ? (
                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-500">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>Source tree hidden under NDA</span>
                </div>
              ) : (
                treeNodes.map((node) => (
                  <TreeNode
                    key={node.path}
                    node={node}
                    depth={0}
                    expanded={expandedFolders}
                    toggleFolder={toggleFolder}
                  />
                ))
              )}
            </div>
          </div>

          <div className="shrink-0 rounded-xl border border-zinc-200 bg-white p-3 text-[11px] text-zinc-600">
            <div className="flex items-center gap-1.5 font-semibold text-zinc-900">
              <Bot className="h-3.5 w-3.5 text-zinc-950" />
              <span>Guardrails Active</span>
            </div>
            <p className="mt-1 text-[10px] text-zinc-500">
              NDA client source &amp; env secrets are never exposed or used in QLoRA training.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
