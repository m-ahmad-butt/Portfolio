import { useRef, useState } from 'react';
import { AGENT_MODELS } from '../models/agentModel';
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
        ? '\n\nNote: This is a private client engagement — source code and internal configs are protected and excluded from model training.'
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

  return `[Local Preview · ${modelLabel}]\n\n**${PROFILE.name}** — ${PROFILE.title} (${PROFILE.subtitle}).\n${PROFILE.intro}\n\n**Core Skills:** ${SKILLS.map((s) => `${s.group}: ${s.items.slice(0, 5).join(', ')}`).join(' | ')}\n\nConfigure \`VITE_AGENT_API_URL\` to connect to the live Modal + Cloudflare Worker backend.`;
}

export function useAgentController() {
  const [selectedModel, setSelectedModel] = useState(AGENT_MODELS[0].id);
  const [selectedScope, setSelectedScope] = useState('about');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimitRemaining, setRateLimitRemaining] = useState(null);
  const inFlightRef = useRef(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      model: AGENT_MODELS[0].id,
      content:
        'Ask anything about Muhammad Ahmad Butt’s engineering experience, US$1,500+ freelance delivery, or select any project from the left sidebar for a scoped technical deep-dive. Client source code and environment secrets are strictly isolated.',
    },
  ]);

  const sendMessage = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || isLoading || inFlightRef.current) return;

    inFlightRef.current = true;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90000);

    try {
      if (!API_URL) {
        const reply = buildLocalFallback(text, selectedScope, selectedModel);
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', model: selectedModel, content: reply },
        ]);
        return;
      }

      const response = await fetch(`${API_URL.replace(/\/$/, '')}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          model: selectedModel,
          project_id: selectedScope === 'about' ? null : selectedScope,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const remaining = response.headers.get('X-RateLimit-Remaining');
      if (remaining !== null) setRateLimitRemaining(remaining);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Request failed (${response.status})`);
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          model: data.model || selectedModel,
          content: data.reply,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          model: selectedModel,
          content: `Unable to reach live agent (${err.message}). Showing local summary instead:\n\n${buildLocalFallback(text, selectedScope, selectedModel)}`,
        },
      ]);
    } finally {
      clearTimeout(timer);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        model: selectedModel,
        content:
          selectedScope === 'about'
            ? 'Context reset to General Profile. Ask about Ahmad’s experience, skills, or KPIs.'
            : `Context scoped to **${PROJECTS.find((p) => p.id === selectedScope)?.title || selectedScope}**. Ask about its architecture, stack, or outcomes.`,
      },
    ]);
  };

  return {
    models: AGENT_MODELS,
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
  };
}
