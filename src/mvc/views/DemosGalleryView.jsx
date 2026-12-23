import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../models/projectsModel';

const DEMO_GROUPS = [
  {
    id: 'municipal-lien',
    title: 'Municipal Lien Search App',
    category: 'Client Work',
    images: [{ src: '/demos/municipal.png', label: 'Dashboard' }],
  },
  {
    id: 'park-planet',
    title: 'Park Planet — US Storefront',
    category: 'Client Work',
    images: [{ src: '/demos/park-planet.png', label: 'Storefront' }],
  },
  {
    id: 'us-peptide-suite',
    title: 'Vytal Peptides — Storefront',
    category: 'Client Work',
    images: [
      { src: '/demos/vytal-2.png', label: 'Home' },
      { src: '/demos/vytal-3.png', label: 'Catalog' },
    ],
  },
  {
    id: 'us-peptide-suite-toppeak',
    projectId: 'us-peptide-suite',
    title: 'Top Peak Bio — Storefront',
    category: 'Client Work',
    images: [{ src: '/demos/toppeak.png', label: 'Storefront' }],
  },
  {
    id: 'judgex',
    title: 'JudgeX — Multi-Agent Hackathon Judging',
    category: 'AI & Agentic',
    images: [
      { src: '/demos/JUDGEX-1.png', label: 'Dashboard' },
      { src: '/demos/JUDGEX-2.png', label: 'Pipeline' },
      { src: '/demos/JUDEGX-3.png', label: 'Verification' },
    ],
  },
  {
    id: 'swe-agents',
    title: 'SWE Agents — Multi-Agent SDLC',
    category: 'AI & Agentic',
    images: [
      { src: '/demos/potfolio-01.png', label: 'View 1' },
      { src: '/demos/portfolio-2.png', label: 'View 2' },
      { src: '/demos/portfolio-3.png', label: 'View 3' },
    ],
  },
  {
    id: 'ai-wrapped',
    title: 'AI Wrapped — Prompt Recap',
    category: 'AI & Agentic',
    images: [{ src: '/demos/ai-wrapped.png', label: 'Recap' }],
  },
  {
    id: 'captain-co',
    title: 'AI Cricket Commentary (Captain-Co)',
    category: 'AI & Agentic',
    images: [{ src: '/demos/captain-co.png', label: 'Generator' }],
  },
  {
    id: 'mbti-co',
    title: 'MBTI Co. — WhatsApp Personality',
    category: 'AI & Agentic',
    images: [{ src: '/demos/mbti-co.png', label: 'Timeline' }],
  },
  {
    id: 'uncooked',
    title: 'UnCooked — AWS 2-AZ Microservices',
    category: 'DevOps & Security',
    images: [{ src: '/demos/uncooked.png', label: 'Live App' }],
  },
  {
    id: 'veto',
    title: 'VETO: WP Spectra — Security Scanner',
    category: 'DevOps & Security',
    images: [{ src: '/demos/vetoimage.png', label: 'Report' }],
  },
  {
    id: 'no-cap',
    title: 'No Cap — Coursework Evaluation',
    category: 'TA Supervision',
    images: [
      { src: '/demos/nocap-v2.jpeg', label: 'v2 Portal' },
      { src: '/demos/nocap.jpeg', label: 'Grading View' },
    ],
  },
  {
    id: 'awaz-e-khidmat',
    title: 'Awaz-e-Khidmat — Urdu Edge AI',
    category: 'Hackathons',
    images: [{ src: '/demos/awaz-e-khidmat.png', label: 'Mobile UI' }],
  },
  {
    id: 'car-pooling',
    title: 'FAST Car Pooling — Microservices',
    category: 'Semester',
    images: [{ src: '/demos/car-pooling.png', label: 'App' }],
  },
  {
    id: 'apex',
    title: 'Apex Career Assistant',
    category: 'Semester',
    images: [{ src: '/demos/apex.png', label: 'Roadmap' }],
  },
  {
    id: 'quizify',
    title: 'Quizify — Spring Boot Platform',
    category: 'Semester',
    images: [{ src: '/demos/quizify.jpg', label: 'Quiz UI' }],
  },
  {
    id: 'logisim',
    title: 'LogiSim — Logic Circuit Simulator',
    category: 'Semester',
    images: [{ src: '/demos/logisim.png', label: 'Circuit' }],
  },
  {
    id: 'codigram',
    title: 'Codigram — JavaFX UML & ERD',
    category: 'Semester',
    images: [{ src: '/demos/codigram.png', label: 'Diagrammer' }],
  },
  {
    id: 'coal-ping-pong',
    title: 'COAL Ping Pong — 8088 Assembly',
    category: 'Semester',
    images: [{ src: '/demos/ping-pong.gif', label: 'Gameplay' }],
  },
];

const DEMO_FILTERS = ['All', 'Client Work', 'AI & Agentic', 'DevOps & Security', 'TA Supervision', 'Hackathons', 'Semester'];

export function DemosGalleryView({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const [activeIndices, setActiveIndices] = useState({});
  const [lightbox, setLightbox] = useState(null);

  const visible = useMemo(() => {
    if (filter === 'All') return DEMO_GROUPS;
    return DEMO_GROUPS.filter((d) => d.category === filter);
  }, [filter]);

  const totalCaptures = DEMO_GROUPS.reduce((sum, g) => sum + g.images.length, 0);

  return (
    <section className="w-full bg-white px-6 py-10 sm:px-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            Visual Showcase · {DEMO_GROUPS.length} Projects · {totalCaptures} Captures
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

      <div className="mt-8 columns-1 gap-6 md:columns-2 lg:columns-3">
        {visible.map((group) => {
          const project = PROJECTS.find((p) => p.id === (group.projectId || group.id));
          const currentIdx = activeIndices[group.id] || 0;
          const currentImg = group.images[currentIdx] || group.images[0];

          return (
            <article
              key={group.id}
              className="group mb-6 flex break-inside-avoid flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-zinc-950 hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: `${group.title} — ${currentImg.label}`,
                    category: group.category,
                    src: currentImg.src,
                  })
                }
                className="relative w-full overflow-hidden bg-zinc-100 text-left"
              >
                <img
                  src={currentImg.src}
                  alt={`${group.title} ${currentImg.label}`}
                  loading="lazy"
                  className="h-auto w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 rounded-lg bg-zinc-950/80 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              {group.images.length > 1 && (
                <div
                  className={`grid gap-1.5 border-t border-zinc-100 bg-zinc-50 p-2 ${
                    group.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {group.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() =>
                        setActiveIndices((prev) => ({ ...prev, [group.id]: idx }))
                      }
                      className={`overflow-hidden rounded-lg border transition-all ${
                        idx === currentIdx
                          ? 'border-zinc-950 ring-1 ring-zinc-950'
                          : 'border-zinc-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className="aspect-video w-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                      {group.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {group.images.length} {group.images.length === 1 ? 'capture' : 'captures'}
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-bold text-zinc-950">{group.title}</h2>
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
