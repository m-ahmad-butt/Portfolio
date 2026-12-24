import { useRef, useState } from 'react';
import { AGENT_MODELS, SUGGESTED_PROMPTS } from '../models/agentModel';
import { PROJECTS } from '../models/projectsModel';
import { PROFILE, EXPERIENCE, RESEARCH, SKILLS, CLIENT_REVENUE_BREAKDOWN } from '../models/portfolioModel';

const API_URL = import.meta.env.VITE_AGENT_API_URL || '';

function buildLocalFallback(question, scopeId, modelId) {
  const q = question.toLowerCase();
  const modelLabel = AGENT_MODELS.find((m) => m.id === modelId)?.name || modelId;

  if (scopeId !== 'about') {
    const project = PROJECTS.find((p) => p.id === scopeId);
    if (project) {
      const privacyNote = project.isPrivateClient
        ? '\n\nNote: This is a private client engagement: source code and internal configs are protected and excluded from model training.'
        : '';
      return `[Local Preview · ${modelLabel}]\n\n**${project.title}** (${project.roleType})\n${project.summary}\n\n**Architecture:** ${project.architecture}\n**Stack:** ${project.tags.join(', ')}\n**Key Outcomes:**\n${project.highlights.map((h) => `• ${h}`).join('\n')}${privacyNote}`;
    }
  }

  if (q.includes('revenue') || q.includes('1500') || q.includes('freelance') || q.includes('client')) {
    const list = CLIENT_REVENUE_BREAKDOWN.map((c) => `• ${c.client}: $${c.amount} (${c.scope})`).join('\n');
    return `[Local Preview · ${modelLabel}]\n\nMuhammad Ahmad Butt has delivered **US$1,500+** across US client engagements:\n${list}\n\nNote: Client source repositories are private and excluded from training.`;
  }

  if (q.includes('ta') || q.includes('no cap') || q.includes('teaching')) {
    return `[Local Preview · ${modelLabel}]\n\n${EXPERIENCE[0].role} at ${EXPERIENCE[0].org} (${EXPERIENCE[0].period}):\n${EXPERIENCE[0].points.map((p) => `• ${p}`).join('\n')}`;
  }

  if (q.includes('research') || q.includes('flops') || q.includes('vit')) {
    return `[Local Preview · ${modelLabel}]\n\n**${RESEARCH.title}** (${RESEARCH.status})\n${RESEARCH.summary}`;
  }

  return `[Local Preview · ${modelLabel}]\n\n**${PROFILE.name}**: ${PROFILE.title} (${PROFILE.subtitle}).\n${PROFILE.intro}\n\n**Core Skills:** ${SKILLS.map((s) => `${s.group}: ${s.items.slice(0, 5).join(', ')}`).join(' | ')}\n\nConfigure \`VITE_AGENT_API_URL\` to connect to the live Modal + Cloudflare Worker backend.`;
}

function buildInstantReply(question, scopeId) {
  const q = question.trim();
  const isSuggested =
    SUGGESTED_PROMPTS.about.includes(q) || SUGGESTED_PROMPTS.project.includes(q);
  if (!isSuggested) return null;

  if (scopeId !== 'about') {
    const project = PROJECTS.find((p) => p.id === scopeId);
    if (!project) return null;

    if (q === SUGGESTED_PROMPTS.project[0]) {
      return `**${project.title} — System Architecture**\n\n- **Pipeline:** ${project.architecture}\n- **Core Stack:** ${project.tags.join(', ')}\n- **Summary:** ${project.summary}`;
    }
    if (q === SUGGESTED_PROMPTS.project[1]) {
      return `**${project.title} — Engineering Contribution (${project.roleType})**\n\n${project.summary}\n\n**Stack Used:** ${project.tags.join(', ')}`;
    }
    return `**${project.title} — Key Outcomes & Metrics**\n\n${project.highlights.map((h) => `- ${h}`).join('\n')}`;
  }

  if (q === SUGGESTED_PROMPTS.about[0]) {
    return `**DevOps & AWS Production Experience**\n\n- **UnCooked (AWS 2-AZ):** Deployed exam-scheduling microservices across 2 AWS Availability Zones using **Terraform**, **Ansible**, **Docker**, and a 12-stage **GitHub Actions** DevSecOps CI/CD pipeline with automated rollback.\n- **No Cap (AWS EC2):** Hosted live coursework evaluation platform on AWS EC2 with Docker, Caddy, and PostgreSQL.\n- **Observability & Cloud:** Experienced with **Grafana**, **Prometheus**, **Jaeger**, **Kubernetes**, **Argo CD**, **Cloudflare**, **Cloudways**, and **Hostinger**.`;
  }

  if (q === SUGGESTED_PROMPTS.about[1]) {
    const list = CLIENT_REVENUE_BREAKDOWN.map(
      (c) => `- **${c.client}:** US$${c.amount} (${c.scope})`
    ).join('\n');
    return `**US$1,500+ Freelance Delivery Breakdown**\n\n${list}\n\nNote: Client source repositories are private under NDA.`;
  }

  if (q === SUGGESTED_PROMPTS.about[2]) {
    return `**Teaching Assistant — FAST NUCES Lahore (SCD-5B-9A)**\n\n${EXPERIENCE[0].points.map((p) => `- ${p}`).join('\n')}\n\n- **Live Server Telemetry:** 40 students, 23 repos, 1,718 commits, 70 AI agent runs, 784 automated findings.`;
  }

  return `**Production Readiness: Terraform, Docker & Next.js**\n\n- **Terraform & IaC:** Built multi-AZ AWS VPCs, subnets, and ALB infrastructure in **UnCooked**.\n- **Docker & Containers:** Containerized microservices across **UnCooked**, **VETO** (isolated security sandbox), and **No Cap** (Docker Compose + Caddy).\n- **Next.js & Full Stack:** Delivered end-to-end Next.js/React/Express production platforms including **Municipal Lien Search App** ($350) and **No Cap**.`;
}

function createWelcomeMessage(scopeId, modelId) {
  const project = scopeId === 'about' ? null : PROJECTS.find((p) => p.id === scopeId);
  return {
    id: `welcome-${scopeId}-${Date.now()}`,
    role: 'assistant',
    model: modelId,
    content: project
      ? `Scoped to **${project.title}** (${project.roleType}). Ask about its architecture, implementation, or outcomes.`
      : 'Ask anything about Muhammad Ahmad Butt’s engineering experience, US$1,500+ freelance delivery, or select any project from the left sidebar for a scoped technical deep-dive. Client source code and environment secrets are strictly isolated.',
  };
}

export function useAgentController() {
  const [selectedModel, setSelectedModel] = useState(AGENT_MODELS[0].id);
  const [selectedScope, setSelectedScope] = useState('about');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimitRemaining, setRateLimitRemaining] = useState(null);
  const inFlightRef = useRef(false);
  const [threads, setThreads] = useState(() => ({
    about: [createWelcomeMessage('about', AGENT_MODELS[0].id)],
  }));

  const messages = threads[selectedScope] || [createWelcomeMessage(selectedScope, selectedModel)];

  const selectScope = (scopeId) => {
    setSelectedScope(scopeId);
    setThreads((prev) => {
      if (prev[scopeId]) return prev;
      return { ...prev, [scopeId]: [createWelcomeMessage(scopeId, selectedModel)] };
    });
  };

  const appendMessage = (scopeId, msg) => {
    setThreads((prev) => {
      const existing = prev[scopeId] || [createWelcomeMessage(scopeId, selectedModel)];
      return { ...prev, [scopeId]: [...existing, msg] };
    });
  };

  const sendMessage = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || isLoading || inFlightRef.current) return;

    const scopeAtSend = selectedScope;
    const historySnapshot = threads[scopeAtSend] || [];
    inFlightRef.current = true;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };

    appendMessage(scopeAtSend, userMsg);
    if (!customText) setInput('');

    const instantReply = buildInstantReply(text, scopeAtSend);
    if (instantReply) {
      inFlightRef.current = false;
      appendMessage(scopeAtSend, {
        id: `a-${Date.now()}`,
        role: 'assistant',
        model: 'instant-cache',
        content: instantReply,
      });
      return;
    }

    setIsLoading(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 240000);

    try {
      if (!API_URL) {
        const reply = buildLocalFallback(text, scopeAtSend, selectedModel);
        appendMessage(scopeAtSend, {
          id: `a-${Date.now()}`,
          role: 'assistant',
          model: selectedModel,
          content: reply,
        });
        return;
      }

      const response = await fetch(`${API_URL.replace(/\/$/, '')}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          model: selectedModel,
          project_id: scopeAtSend === 'about' ? null : scopeAtSend,
          history: historySnapshot.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const remaining = response.headers.get('X-RateLimit-Remaining');
      if (remaining !== null) setRateLimitRemaining(remaining);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Request failed (${response.status})`);
      }

      const data = await response.json();
      appendMessage(scopeAtSend, {
        id: `a-${Date.now()}`,
        role: 'assistant',
        model: data.model || selectedModel,
        content: data.reply,
      });
    } catch (err) {
      appendMessage(scopeAtSend, {
        id: `e-${Date.now()}`,
        role: 'assistant',
        model: selectedModel,
        content: `Unable to reach live agent (${err.message}). Showing local summary instead:\n\n${buildLocalFallback(text, scopeAtSend, selectedModel)}`,
      });
    } finally {
      clearTimeout(timer);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setThreads((prev) => ({
      ...prev,
      [selectedScope]: [createWelcomeMessage(selectedScope, selectedModel)],
    }));
  };

  return {
    models: AGENT_MODELS,
    selectedModel,
    setSelectedModel,
    selectedScope,
    setSelectedScope: selectScope,
    input,
    setInput,
    isLoading,
    rateLimitRemaining,
    messages,
    sendMessage,
    resetChat,
  };
}
