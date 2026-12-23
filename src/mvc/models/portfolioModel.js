export const PROFILE = {
  name: 'Muhammad Ahmad Butt',
  handle: 'm-ahmad-butt',
  title: 'Associate Software Engineer',
  subtitle: 'Full Stack · DevOps & Cloud · Agentic AI',
  location: 'Lahore, Pakistan',
  email: 'm.ahmad.software.engineer@gmail.com',
  phone: '+92 326 4616031',
  website: 'https://www.m-ahmad-butt.me',
  avatar: '/avatar.png',
  intro:
    'Software Engineering undergraduate at FAST NUCES Lahore building production web platforms, AWS/Terraform infrastructure, and multi-agent AI systems. Delivered US$1,500+ in outsourced engineering for US clients and built live coursework evaluation tooling for 40+ university students.',
  education: {
    degree: 'BS Software Engineering',
    institution: 'FAST NUCES Lahore',
    period: 'Aug 2023 to Present',
    cgpa: '3.1',
  },
  socials: [
    { label: 'GitHub', url: 'https://github.com/m-ahmad-butt' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/m-ahmad-butt' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/A-leetcode-nerd' },
    { label: 'Hugging Face', url: 'https://huggingface.co/m-ahmad-butt' },
  ],
  resumes: [
    { label: 'Resume (PDF)', url: '/resume.pdf' },
    { label: 'Internship Letter', url: '/resume/exp-letter.pdf' },
  ],
};

export const KPIS = [
  {
    id: 'revenue',
    label: 'Freelance Revenue',
    value: 'US$1,500+',
    delta: '8+ US client engagements',
    detail: 'Full-stack builds, production bug fixes & DevOps',
  },
  {
    id: 'students',
    label: 'Students Evaluated',
    value: '40+',
    delta: 'FAST NUCES TA · No Cap',
    detail: 'Live coursework grading & agentic code review',
  },
  {
    id: 'contributions',
    label: 'GitHub Contributions',
    value: '2,689',
    delta: 'Past 12 months',
    detail: 'Public & private engineering repositories',
  },
  {
    id: 'awards',
    label: 'Competition Podiums',
    value: '3× Top 3',
    delta: '2nd RC3 · 3rd TAAKRA · 3rd Technoverse',
    detail: 'Speed programming & web hackathons',
  },
];

export const CLIENT_REVENUE_BREAKDOWN = [
  { client: 'Park Planet', scope: 'Production Bugs & DevOps', amount: 400, url: 'https://park-planet-own.duckdns.org' },
  { client: 'Municipal Lien (Magnolia)', scope: 'Complete Full-Stack Build', amount: 350, url: 'https://www.magnoliaresearchgroup.com' },
  { client: 'Vytal Peptides', scope: 'Production Bugs & DevOps', amount: 200, url: 'https://vytal-peptides.com' },
  { client: 'NuvuScience', scope: 'Production Bugs & DevOps', amount: 150, url: 'https://nuvuscience.com' },
  { client: 'Thrive Biologic', scope: 'Production Bugs & DevOps', amount: 100, url: null },
  { client: 'Shopify African', scope: 'Production Bugs & DevOps', amount: 100, url: null },
  { client: 'Top Peak Bio', scope: 'Production Bugs & DevOps', amount: 80, url: 'https://toppeakbio.com' },
  { client: 'Accelpeptides', scope: 'Production Bugs & DevOps', amount: 40, url: null },
  { client: 'Additional Samples & Fixes', scope: 'Prime Peptide, Pilar Coffee & Peptide Sites', amount: 80, url: null },
];

export const CLIENT_TIMELINE = [
  { date: 'Jun 12', label: 'Municipal Lien (Kickoff)', revenue: 110, baseline: 60 },
  { date: 'Jul 04', label: 'Municipal Lien (Phase 2)', revenue: 120, baseline: 95 },
  { date: 'Jul 21', label: 'Prime Peptide Sample Fixes', revenue: 40, baseline: 80 },
  { date: 'Aug 08', label: 'Accelpeptides (Aug 8 to 9)', revenue: 40, baseline: 110 },
  { date: 'Aug 18', label: 'Municipal Final + NuvuScience + Vytal', revenue: 260, baseline: 140 },
  { date: 'Sep 05', label: 'Pilar Coffee + Thrive Biologic + African', revenue: 220, baseline: 190 },
  { date: 'Sep 22', label: 'Top Peak Bio + Park Planet + Nuvu', revenue: 240, baseline: 210 },
  { date: 'Oct 14', label: 'Vytal + Shopify African + Top Peak', revenue: 210, baseline: 175 },
  { date: 'Nov 09', label: 'Park Planet (Final Delivery)', revenue: 260, baseline: 160 },
];

export const EXPERIENCE = [
  {
    role: 'Teaching Assistant: Software Construction & Development',
    org: 'FAST NUCES Lahore (SCD-5B-9A)',
    period: 'Aug 2026 to Present',
    points: [
      'Built and deployed No Cap (no-cap.duckdns.org) to evaluate coursework and manage marks for up to 40 students.',
      'Integrated multi-agent code quality review, test case generation, GitHub analysis, and voice-based proposal approval via Uplift AI and Groq.',
      'Supervised student engineering teams under the SCD-5B-9A GitHub organization (FYPMatch, Java Swing/JavaFX systems).',
    ],
  },
  {
    role: 'Freelance Software Engineer',
    org: 'Independent · US Clients',
    period: 'Jun 2026 to Present',
    points: [
      'Delivered US$1,500+ across web, WordPress, Shopify, DevOps, and full-stack projects for US-based clients.',
      'Architected and delivered the Municipal Lien Search platform end-to-end for Magnolia Research Group.',
      'Maintained production uptime, resolved critical bugs, and handled deployment pipelines across 7+ client storefronts.',
    ],
  },
  {
    role: 'XR Developer Intern',
    org: 'EggyStudio',
    period: 'Jun 2025 to Aug 2025',
    points: [
      'Shipped 2+ features per week for Android and Meta Quest 3 AR/VR applications using Unity and C#.',
      'Implemented ARCore plane detection, Vuforia image tracking, and VR interaction flows.',
    ],
  },
];

export const RESEARCH = {
  title: 'From FLOPs to FPS: An Empirical Study of Vision Transformer Efficiency Under GPU Constraints',
  status: 'Unpublished Manuscript · Co-author',
  summary:
    'Benchmarked DeiT-S and DeiT-B on Mini-ImageNet (5,000-image test set) across NVIDIA RTX 4050 and NVIDIA L4 GPUs to measure whether lower theoretical FLOPs translate into real-world FPS throughput.',
  repoUrl: 'https://github.com/m-ahmad-butt/FLOPS-vs-FPS',
};

export const ACHIEVEMENTS = [
  {
    title: '3rd Place: COMSATS Technoverse 5.0 Web Hackathon',
    meta: 'Web Engineering · National Competition',
    image: null,
  },
  {
    title: '3rd Place: UCP TAAKRA Web Hackathon',
    meta: 'Led team of 3 · Verified by competition judge',
    image: '/ucp.jpeg',
  },
  {
    title: '2nd Place: Riphah RC3 Speed Programming',
    meta: 'Competitive Programming · 2025 Archive',
    image: '/riphah.jpeg',
  },
];

export const SKILLS = [
  {
    group: 'Languages & Core',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++', 'C#', 'PHP', 'Shell', 'HCL', 'Liquid', '8088 Assembly'],
  },
  {
    group: 'Backend, Spring & Microservices',
    items: ['Spring Boot', 'Spring Security', 'Hibernate ORM', 'Prisma', 'Node.js', 'Express', 'NestJS', 'FastAPI', 'Flask', 'Eureka', 'OAuth2', 'JWT', 'Stripe'],
  },
  {
    group: 'Frontend, Desktop & XR',
    items: ['React', 'Next.js', 'Tailwind CSS', 'JavaFX', 'Java Swing', 'Unity', 'ARCore', 'AR Foundation', 'Vuforia', 'Meta Quest 3'],
  },
  {
    group: 'Cloud, DevOps & Security',
    items: ['AWS', 'AWS S3', 'GCP', 'Terraform', 'Ansible', 'Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Argo CD', 'Cloudflare', 'Nginx', 'YARA'],
  },
  {
    group: 'Data & Message Brokers',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Apache Kafka', 'RabbitMQ', 'BullMQ', 'Supabase', 'MySQL', 'ChromaDB', 'FAISS'],
  },
  {
    group: 'AI, ML & Agentic Systems',
    items: ['LangChain', 'LangGraph', 'LangSmith', 'Langfuse', 'MCP', 'vLLM', 'QLoRA', 'Unsloth', 'PEFT', 'Hugging Face', 'PyTorch', 'TensorFlow', 'OpenCV', 'XLM-RoBERTa', 'Ollama', 'Modal', 'RAG'],
  },
];
