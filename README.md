# Muhammad Ahmad Butt: Engineering Portfolio

A formal monochrome (**Black / Gray / White**) engineering portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **BoardUI components**, **Modal (FastAPI, Groq, and vLLM QLoRA)**, and **Cloudflare Pages / Workers** using a clean **MVC architecture**.

## Key Features

- **Editorial Home (`HomePageView`):** Bold `AHMAD.` wordmark with cursor following **Click me** pill, full page black slide in **Executive Summary**, `MENU ::` navigation drawer, and direct links to `Resume (PDF)` and `ME`.
- **KPI & Revenue Analytics (`KpiGridView` + `ContributionGraphView`):**
  - **US$1,500+** freelance revenue across 9 US client engagements with interactive **Jun to Nov 2026** timeline curve, hover `US$` tooltips, bidirectional client block highlights, and mobile horizontal bar chart.
  - **2,689** GitHub contributions heatmap and 12 month commit velocity chart.
- **Pinterest Style Demos Gallery (`DemosGalleryView`):** Masonry layout grouping multi screenshot projects (`JudgeX`, `SWE Agents`, `No Cap`, `Vytal Peptides`) into single cards with thumbnail switchers and full screen lightbox.
- **Projects Catalog (`ProjectsView` + `ProjectDrawerView`):** Prioritized by **Client Work** first, **AI & Flagship Systems** second, followed by **DevOps & Security**, **TA Supervision**, **Hackathons**, **Semester**, and **XR & Games**, with a dark slide over Case Study drawer.
- **TA Organization (`TaOrgView`):** Dedicated `SCD-5B-9A` GitHub organization view (`70%` repositories / `30%` members on desktop, tab toggle on mobile) showcasing all **23** student repositories and **36** members with `m-ahmad-butt (TA)` highlighted.
- **AI Portfolio Agent (`AgentChatView`):**
  - 3 column BoardUI workspace (slide over drawer on mobile) with category grouped project selector and collapsible **Project Tree** explorer.
  - Multi engine switcher: **GPT OSS 120B (Groq)**, **GPT OSS 20B (Groq)**, **Qwen 3.8 27B (Groq)**, **Qwen2.5 3B (Fine Tuned QLoRA on Modal vLLM)**, **Qwen4 35B A3B**, and **DeepSeek V4.1 Flash**.
  - Strict guardrails isolating private client source code and `.env` secrets.

## Project Showcase & Demo Assets

### Client Work
| Project | Scope | Preview |
|---|---|---|
| **Municipal Lien Search App** | Complete Full Stack Build ($350) | ![Municipal Lien](./frontend/public/demos/municipal.png) |
| **Park Planet** | Production Bugs & DevOps ($400) | ![Park Planet](./frontend/public/demos/park-planet.png) |
| **Vytal Peptides** | Production Bugs & DevOps ($200) | ![Vytal Peptides](./frontend/public/demos/vytal-2.png) |
| **Top Peak Bio** | Production Bugs & DevOps ($80) | ![Top Peak Bio](./frontend/public/demos/toppeak.png) |

### AI, Agentic & Flagship Engineering
| Project | Stack | Preview |
|---|---|---|
| **JudgeX (FYP)** | TypeScript, Multi Agent AI, Browser Evidence | ![JudgeX](./frontend/public/demos/JUDGEX-1.png) |
| **SWE Agents** | Python, LangGraph, FastAPI, ChromaDB, React | ![SWE Agents](./frontend/public/demos/potfolio-01.png) |
| **UnCooked** | AWS 2 AZ, Terraform, Ansible, Docker, 12 Stage CI/CD | ![UnCooked](./frontend/public/demos/uncooked.png) |
| **VETO: WP Spectra** | PHP, YARA, Docker Sandbox Security Scanner | ![VETO](./frontend/public/demos/vetoimage.png) |
| **No Cap (TA Platform v1 & v2)** | TypeScript, Groq, Uplift AI, GitHub API | ![No Cap v1](./frontend/public/demos/nocap.jpeg) ![No Cap v2](./frontend/public/demos/nocap-v2.jpeg) |
| **AI Wrapped** | Python, Prompt Analytics, JSON Recap | ![AI Wrapped](./frontend/public/demos/ai-wrapped.png) |
| **Captain Co** | Qwen2.5 1.5B, QLoRA, Unsloth, FastAPI, Edge TTS | ![Captain Co](./frontend/public/demos/captain-co.png) |
| **MBTI Co. (PersonaFlow)** | XLM RoBERTa, PyTorch, PEFT (82.8% Acc) | ![MBTI Co](./frontend/public/demos/mbti-co.png) |
| **Awaz e Khidmat** | Qwen3 1.7B 4 bit GGUF, Android, OCR, Urdu NLP | ![Awaz e Khidmat](./frontend/public/demos/awaz-e-khidmat.png) |

### Semester & Systems Projects
| Project | Stack | Preview |
|---|---|---|
| **FAST Car Pooling** | Microservices, Kafka, Eureka, Docker, AWS | ![Car Pooling](./frontend/public/demos/car-pooling.png) |
| **Apex Career Assistant** | Ollama, Microservices, Kafka, Selenium | ![Apex](./frontend/public/demos/apex.png) |
| **Quizify** | Spring Boot, Java, React, GoF Patterns | ![Quizify](./frontend/public/demos/quizify.jpg) |
| **LogiSim** | Java Swing, Maven, JUnit | ![LogiSim](./frontend/public/demos/logisim.png) |
| **Codigram** | JavaFX, Maven, Gemini API | ![Codigram](./frontend/public/demos/codigram.png) |
| **COAL Ping Pong** | 8088 x86 Assembly, Text Mode Display | ![COAL Ping Pong](./frontend/public/demos/ping-pong.gif) |

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production Build & Free Deployment

```bash
npm run build
```

See [CLOUDFLARE_MODAL_DEPLOY.md](./CLOUDFLARE_MODAL_DEPLOY.md) for deploying the Modal AI backend (`$30/mo` free credits), Cloudflare Worker rate limiter (`100k req/day` free), and Cloudflare Pages frontend (unlimited free bandwidth and custom domain).
