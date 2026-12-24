import { useMemo, useState } from 'react';
import { ArrowUpRight, Bot, GitCommitHorizontal, Search, ShieldCheck, Users } from 'lucide-react';
import taOrgData from '../../data/taOrgData.json';
import { PROJECTS } from '../models/projectsModel';

const TA_KPIS = [
  { label: 'Students on No Cap', value: '40', detail: '36 in SCD-5B-9A · 14 Project Groups' },
  { label: 'Repositories Managed', value: '23', detail: '1,718 Commits Tracked · Java/JavaFX' },
  { label: 'AI Agent Runs', value: '70', detail: '129 LLM Calls · 14 Evaluation Jobs' },
  { label: 'Automated Findings', value: '784', detail: '2,136 Code Fingerprints Indexed' },
];

const SERVER_FINDINGS = [
  { severity: 'CRITICAL', count: 26, bar: 'bg-zinc-950' },
  { severity: 'HIGH', count: 371, bar: 'bg-zinc-800' },
  { severity: 'MEDIUM', count: 288, bar: 'bg-zinc-500' },
  { severity: 'LOW', count: 99, bar: 'bg-zinc-300' },
];

const AGENT_TELEMETRY = [
  { agent: 'GITHUB', runs: 14, avgMs: '20 ms', score: 'Commit Audit' },
  { agent: 'CODE_QUALITY', runs: 14, avgMs: '5.98 s', score: '1.1 / 10 avg' },
  { agent: 'REQUIREMENTS', runs: 14, avgMs: '8.02 s', score: '22.7 / 29 avg' },
  { agent: 'FEATURE_CRASH', runs: 14, avgMs: '8.19 s', score: '5.9 / 10 avg' },
  { agent: 'SIMILARITY', runs: 14, avgMs: '10.68 s', score: '2,136 hashes' },
];

const TOP_REPOS_BY_COMMITS = [
  { name: 'G01-Viscera', commits: 262 },
  { name: 'G07-P', commits: 172 },
  { name: 'G08-P', commits: 161 },
  { name: 'G05-FleetOps', commits: 140 },
  { name: 'Group10-Hackmate', commits: 119 },
  { name: 'ParaLives', commits: 104 },
  { name: 'block-burst-challenge', commits: 102 },
  { name: 'G13-FYPMatch', commits: 101 },
];

const COURSE_WORKFLOW = [
  {
    step: '01 / GitHub Org Governance',
    title: 'Centralized 36 Students & 23 Repos',
    detail:
      'Structured individual assignments and team semester projects under SCD-5B-9A, enforcing clean commit history, MVC separation, and Hibernate/JavaFX/Swing standards.',
  },
  {
    step: '02 / No Cap Evaluation Pipeline',
    title: '5 Automated AI Agents on AWS EC2',
    detail:
      'Built and deployed No Cap (Next.js + Python worker + Caddy/Docker) running Code Quality, Feature Crash, GitHub Contribution, Requirements, and Similarity detection agents.',
  },
  {
    step: '03 / Labs, Banks & Voice Approvals',
    title: 'Structured Assessments & Proposal Reviews',
    detail:
      'Managed hands-on evaluation banks (Java UI, Fix-Error debugging, Git error recovery, MCQs) and voice-based project proposal approvals using Groq and Uplift AI.',
  },
];

export function TaOrgView({ onSelectProject }) {
  const [repoQuery, setRepoQuery] = useState('');
  const [memberQuery, setMemberQuery] = useState('');
  const [mobileTab, setMobileTab] = useState('repos');

  const { org, members, repos } = taOrgData;
  const maxCommits = TOP_REPOS_BY_COMMITS[0].commits;
  const noCapProject = PROJECTS.find((p) => p.id === 'no-cap');

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q)
    );
  }, [repoQuery, repos]);

  const filteredMembers = useMemo(() => {
    const q = memberQuery.trim().toLowerCase();
    const list = q ? members.filter((m) => m.login.toLowerCase().includes(q)) : members;
    return [...list].sort((a, b) => {
      if (a.login === 'm-ahmad-butt') return -1;
      if (b.login === 'm-ahmad-butt') return 1;
      return 0;
    });
  }, [memberQuery, members]);

  return (
    <section className="w-full bg-white px-6 py-6 sm:px-10">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <img
            src={org.avatar_url}
            alt={org.login}
            className="h-14 w-14 rounded-xl border border-zinc-200 object-cover"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="whitespace-nowrap text-xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                {org.login}
              </h1>
              <span className="whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                FAST NUCES TA Org
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Software Construction &amp; Development · {members.length} students supervised across {repos.length} repositories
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

      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 sm:flex-row sm:items-center">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
            FAST NUCES Lahore · Java-Based Course
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-800">
            I served as Teaching Assistant for Software Construction &amp; Development (SCD, Java-based), where I established the <span className="font-mono font-semibold text-zinc-950">SCD-5B-9A</span> GitHub organization for 36 students across 23 Java/JavaFX/Swing repositories and built <span className="font-semibold text-zinc-950">No Cap</span> to automate code quality checks, GitHub commit audits, test generation, and voice-based proposal approvals.
          </p>
        </div>
        {noCapProject && onSelectProject && (
          <button
            type="button"
            onClick={() => onSelectProject(noCapProject)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 sm:self-center"
          >
            <span>Open No Cap Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TA_KPIS.map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs">
            <span className="text-xs font-medium text-zinc-500">{kpi.label}</span>
            <p className="mt-2 text-2xl font-bold tracking-tight text-zinc-950">{kpi.value}</p>
            <p className="mt-1.5 text-xs text-zinc-500">{kpi.detail}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-zinc-950" />
            <h2 className="text-sm font-bold text-zinc-950">
              How I Managed the SCD Course (No Cap + GitHub Org)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {COURSE_WORKFLOW.map((item) => (
              <div key={item.step} className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  {item.step}
                </p>
                <h3 className="mt-1.5 text-xs font-bold text-zinc-950">{item.title}</h3>
                <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 font-mono text-[11px] text-zinc-600">
            <Bot className="h-3.5 w-3.5 text-zinc-950" />
            <span>No Cap Agents:</span>
            {['code_quality', 'feature_crash', 'github_agent', 'requirements', 'similarity'].map((ag) => (
              <span key={ag} className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] text-zinc-800">
                {ag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitCommitHorizontal className="h-4 w-4 text-zinc-950" />
              <h2 className="text-sm font-bold text-zinc-950">Top Repos by Commits</h2>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">1,718 total</span>
          </div>

          <div className="space-y-2.5">
            {TOP_REPOS_BY_COMMITS.map((r) => {
              const pct = Math.max(12, Math.round((r.commits / maxCommits) * 100));
              return (
                <div key={r.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate font-mono text-[11px] font-medium text-zinc-800">
                      {r.name}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-zinc-950">
                      {r.commits}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                    <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-zinc-950" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-950">
              No Cap Server Report: Findings by Severity
            </h2>
            <span className="font-mono text-[11px] text-zinc-500">784 total · 29 TA reviews</span>
          </div>
          <div className="space-y-3">
            {SERVER_FINDINGS.map((f) => {
              const pct = Math.max(6, Math.round((f.count / 371) * 100));
              return (
                <div key={f.severity}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-semibold text-zinc-800">
                      {f.severity}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-600">{f.count}</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                    <div style={{ width: `${pct}%` }} className={`h-full rounded-full ${f.bar}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-950">
              No Cap Server Report: Agent Pipeline Telemetry
            </h2>
            <span className="font-mono text-[11px] text-zinc-500">129 LLM calls · 12 quiz attempts</span>
          </div>
          <div className="divide-y divide-zinc-100">
            {AGENT_TELEMETRY.map((row) => (
              <div key={row.agent} className="flex items-center justify-between py-2 text-xs">
                <span className="font-mono text-[11px] font-semibold text-zinc-950">{row.agent}</span>
                <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-600">
                  <span>{row.runs} runs</span>
                  <span>{row.avgMs}</span>
                  <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-800">
                    {row.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-4 flex gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('repos')}
          className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition-colors ${
            mobileTab === 'repos'
              ? 'border-zinc-950 bg-zinc-950 text-white'
              : 'border-zinc-200 bg-white text-zinc-700'
          }`}
        >
          Repositories ({filteredRepos.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('members')}
          className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition-colors ${
            mobileTab === 'members'
              ? 'border-zinc-950 bg-zinc-950 text-white'
              : 'border-zinc-200 bg-white text-zinc-700'
          }`}
        >
          Members ({filteredMembers.length})
        </button>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div
          className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 lg:block lg:w-[70%] ${
            mobileTab === 'repos' ? 'block' : 'hidden'
          }`}
        >
          <div className="mb-4 flex flex-col justify-between gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-center">
            <h2 className="text-sm font-bold text-zinc-950">
              All Repositories <span className="font-mono text-zinc-400">({filteredRepos.length})</span>
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={repoQuery}
                onChange={(e) => setRepoQuery(e.target.value)}
                placeholder="Filter repositories..."
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-1.5 pl-8 pr-3 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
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

        <aside
          className={`w-full self-start rounded-2xl border border-zinc-200 bg-zinc-50/60 p-5 lg:block lg:w-[30%] ${
            mobileTab === 'members' ? 'block' : 'hidden'
          }`}
        >
          <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-zinc-950" />
              <h2 className="text-sm font-bold text-zinc-950">
                Members <span className="font-mono text-zinc-500">({filteredMembers.length})</span>
              </h2>
            </div>
          </div>

          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={memberQuery}
              onChange={(e) => setMemberQuery(e.target.value)}
              placeholder="Find member..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {filteredMembers.map((m) => {
              const isTa = m.login === 'm-ahmad-butt';
              return (
                <a
                  key={m.login}
                  href={m.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition-colors ${
                    isTa
                      ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-950'
                  }`}
                >
                  <img
                    src={m.avatar_url}
                    alt={m.login}
                    className={`h-8 w-8 shrink-0 rounded-full border ${
                      isTa ? 'border-zinc-700' : 'border-zinc-200'
                    }`}
                  />
                  <span className="truncate font-mono text-[11px] font-medium">
                    {m.login} {isTa && <span className="text-zinc-300">(TA)</span>}
                  </span>
                </a>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
