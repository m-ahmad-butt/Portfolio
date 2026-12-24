import { ArrowUpRight, Award, BookOpen, Briefcase, FileText, Layers } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE, PROFILE, RESEARCH, SKILLS } from '../models/portfolioModel';

export function ExperienceSkillsView() {
  return (
    <section id="experience" className="border-b border-zinc-200 bg-white">
      <div className="w-full space-y-12 px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              Background &amp; Stack
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Experience, Research &amp; Skills
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {PROFILE.resumes.map((doc) => (
              <a
                key={doc.label}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-950 bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{doc.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-zinc-950" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900">
                Experience
              </h2>
            </div>

            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role} className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <h3 className="text-sm font-semibold text-zinc-950">{exp.role}</h3>
                    <span className="font-mono text-[11px] text-zinc-500">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-zinc-600">{exp.org}</p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.points.map((pt) => (
                      <li key={pt} className="text-xs leading-relaxed text-zinc-600">
                        • {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-zinc-950" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900">
                  Research
                </h2>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-5">
                <span className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                  {RESEARCH.status}
                </span>
                <h3 className="mt-2.5 text-sm font-semibold leading-snug text-zinc-950">
                  {RESEARCH.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{RESEARCH.summary}</p>
                <a
                  href={RESEARCH.paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-zinc-950 underline underline-offset-4"
                >
                  <span>View Research Paper (PDF)</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-4 w-4 text-zinc-950" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900">
                  Achievements
                </h2>
              </div>
              <div className="space-y-3">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.title}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5"
                  >
                    {ach.image && (
                      <img
                        src={ach.image}
                        alt={ach.title}
                        className="h-12 w-16 shrink-0 rounded-md border border-zinc-200 object-cover grayscale"
                      />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-zinc-950">{ach.title}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-500">{ach.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center gap-2">
            <Layers className="h-4 w-4 text-zinc-950" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900">
              Technical Skills Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((group) => (
              <div key={group.group} className="rounded-xl border border-zinc-200 bg-white p-4">
                <h3 className="text-xs font-semibold text-zinc-950">{group.group}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
