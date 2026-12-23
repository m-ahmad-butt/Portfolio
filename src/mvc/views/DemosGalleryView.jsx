import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../models/projectsModel';

const ALL_DEMO_ASSETS = [
  { src: '/demos/municipal.png', title: 'Municipal Lien Search App', category: 'Client Work', projectId: 'municipal-lien' },
  { src: '/demos/park-planet.png', title: 'Park Planet — US Storefront', category: 'Client Work', projectId: 'park-planet' },
  { src: '/demos/vytal-2.png', title: 'Vytal Peptides — Storefront', category: 'Client Work', projectId: 'us-peptide-suite' },
  { src: '/demos/vytal-3.png', title: 'Vytal Peptides — Product Catalog', category: 'Client Work', projectId: 'us-peptide-suite' },
  { src: '/demos/toppeak.png', title: 'Top Peak Bio — Storefront', category: 'Client Work', projectId: 'us-peptide-suite' },
  { src: '/demos/JUDGEX-1.png', title: 'JudgeX — Multi-Agent Dashboard', category: 'AI & Agentic', projectId: 'judgex' },
  { src: '/demos/JUDGEX-2.png', title: 'JudgeX — Evaluation Pipeline', category: 'AI & Agentic', projectId: 'judgex' },
  { src: '/demos/JUDEGX-3.png', title: 'JudgeX — Verification & Scoring', category: 'AI & Agentic', projectId: 'judgex' },
  { src: '/demos/potfolio-01.png', title: 'SWE Agents — SDLC View 1', category: 'AI & Agentic', projectId: 'swe-agents' },
  { src: '/demos/portfolio-2.png', title: 'SWE Agents — SDLC View 2', category: 'AI & Agentic', projectId: 'swe-agents' },
  { src: '/demos/portfolio-3.png', title: 'SWE Agents — SDLC View 3', category: 'AI & Agentic', projectId: 'swe-agents' },
  { src: '/demos/ai-wrapped.png', title: 'AI Wrapped — Prompt Recap', category: 'AI & Agentic', projectId: 'ai-wrapped' },
  { src: '/demos/captain-co.png', title: 'AI Cricket Commentary (Captain-Co)', category: 'AI & Agentic', projectId: 'captain-co' },
  { src: '/demos/mbti-co.png', title: 'MBTI Co. — WhatsApp Personality', category: 'AI & Agentic', projectId: 'mbti-co' },
  { src: '/demos/uncooked.png', title: 'UnCooked — AWS 2-AZ Microservices', category: 'DevOps & Security', projectId: 'uncooked' },
  { src: '/demos/vetoimage.png', title: 'VETO: WP Spectra — Security Scanner', category: 'DevOps & Security', projectId: 'veto' },
  { src: '/demos/nocap-v2.jpeg', title: 'No Cap — Coursework Evaluation v2', category: 'TA Supervision', projectId: 'no-cap' },
  { src: '/demos/nocap.jpeg', title: 'No Cap — Grading Portal', category: 'TA Supervision', projectId: 'no-cap' },
  { src: '/demos/awaz-e-khidmat.png', title: 'Awaz-e-Khidmat — Urdu Edge AI', category: 'Hackathons', projectId: 'awaz-e-khidmat' },
  { src: '/demos/car-pooling.png', title: 'FAST Car Pooling — Microservices', category: 'Semester', projectId: 'car-pooling' },
  { src: '/demos/apex.png', title: 'Apex Career Assistant', category: 'Semester', projectId: 'apex' },
  { src: '/demos/quizify.jpg', title: 'Quizify — Spring Boot Platform', category: 'Semester', projectId: 'quizify' },
  { src: '/demos/logisim.png', title: 'LogiSim — Logic Circuit Simulator', category: 'Semester', projectId: 'logisim' },
  { src: '/demos/codigram.png', title: 'Codigram — JavaFX UML & ERD', category: 'Semester', projectId: 'codigram' },
  { src: '/demos/ping-pong.gif', title: 'COAL Ping Pong — 8088 Assembly', category: 'Semester', projectId: 'coal-ping-pong' },
];

const DEMO_FILTERS = ['All', 'DevOps & Security', 'AI & Agentic', 'Client Work', 'TA Supervision', 'Hackathons', 'Semester'];

export function DemosGalleryView({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const visible = useMemo(() => {
    if (filter === 'All') return ALL_DEMO_ASSETS;
    return ALL_DEMO_ASSETS.filter((d) => d.category === filter);
  }, [filter]);

  return (
    <section className="w-full bg-white px-6 py-10 sm:px-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            Visual Showcase · {ALL_DEMO_ASSETS.length} Captures
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Demos &amp; Screenshots
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DEMO_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === cat
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((item) => {
          const project = PROJECTS.find((p) => p.id === item.projectId);
          return (
            <article
              key={item.src}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-zinc-950 hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLightbox(item)}
                className="relative aspect-video w-full overflow-hidden bg-zinc-100 text-left"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 rounded-lg bg-zinc-950/80 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-xs font-bold text-zinc-950">{item.title}</h2>
                </div>

                {project && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-zinc-700 hover:text-zinc-950 hover:underline"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3 text-white">
              <div>
                <p className="text-xs font-bold">{lightbox.title}</p>
                <p className="font-mono text-[10px] text-zinc-400">{lightbox.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[80vh] items-center justify-center bg-zinc-900 p-4">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
