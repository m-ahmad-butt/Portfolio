export const AGENT_MODELS = [
  {
    id: 'gpt-oss-120b',
    name: 'GPT OSS 120B (Groq)',
    provider: 'Groq API',
    badge: 'Fast · Reasoning',
    description: 'High-capacity OpenAI OSS 120B on Groq LPU for instant, deep reasoning.',
  },
  {
    id: 'gpt-oss-20b',
    name: 'GPT OSS 20B (Groq)',
    provider: 'Groq API',
    badge: 'Ultra-Fast',
    description: 'Low-latency OpenAI OSS 20B on Groq LPU for rapid portfolio Q&A.',
  },
  {
    id: 'qwen3.8-27b',
    name: 'Qwen 3.8 27B (Groq)',
    provider: 'Groq API',
    badge: 'Reasoning · Tool Use',
    description: 'Alibaba Qwen 3.8 27B on Groq LPU for structured technical explanations.',
  },
  {
    id: 'ahmad-3b-qlora',
    name: 'Qwen2.5-3B (Fine-Tuned QLoRA)',
    provider: 'Modal vLLM (Distilled)',
    badge: 'QLoRA Adapter',
    description: 'Qwen2.5-3B-Instruct fine-tuned via student-teacher distillation on Modal T4.',
  },
  {
    id: 'qwen4-35b-a3b',
    name: 'Qwen4 35B A3B (Modal API)',
    provider: 'Modal Model API',
    badge: 'Fast · $0.06/Mtok',
    description: 'MoE API with prompt caching for instant, low-cost grounded answers.',
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek V4.1 Flash (Modal API)',
    provider: 'Modal Model API',
    badge: 'Reasoning · $0.25/Mtok',
    description: 'High-reasoning API ideal for deep architecture & trade-off questions.',
  },
];

export const SUGGESTED_PROMPTS = {
  about: [
    'Summarize Ahmad’s DevOps & AWS production experience.',
    'What did he deliver for his US$1,500+ freelance clients?',
    'Tell me about his Teaching Assistant role and No Cap.',
    'Can he handle Terraform, Docker, and Next.js in production?',
  ],
  project: [
    'Explain the system architecture and key trade-offs.',
    'What was Ahmad’s specific engineering contribution here?',
    'What metrics, benchmarks, or outcomes were achieved?',
  ],
};
