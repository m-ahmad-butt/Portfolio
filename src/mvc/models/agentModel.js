export const AGENT_MODELS = [
  {
    id: 'qwen4-35b-a3b',
    name: 'Qwen4 35B A3B',
    provider: 'Modal Model API',
    badge: 'Fast · $0.06/Mtok',
    description: 'MoE API with prompt caching for instant, low-cost grounded answers.',
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek V4.1 Flash',
    provider: 'Modal Model API',
    badge: 'Reasoning · $0.25/Mtok',
    description: 'High-reasoning API ideal for deep architecture & trade-off questions.',
  },
  {
    id: 'ahmad-3b-qlora',
    name: 'Qwen2.5-3B (Fine-Tuned QLoRA)',
    provider: 'Modal vLLM (Distilled)',
    badge: 'QLoRA Adapter',
    description: 'Qwen2.5-3B-Instruct fine-tuned via student-teacher distillation on Modal L4.',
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
