import { PROFILE } from '../models/portfolioModel';

export function FooterView() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-medium text-zinc-950">{PROFILE.name}</p>
          <p className="mt-0.5">{PROFILE.email} · {PROFILE.location}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950"
            >
              {s.label}
            </a>
          ))}
          <span className="font-mono text-[11px] text-zinc-400">
            React · Tailwind · Modal · Cloudflare
          </span>
        </div>
      </div>
    </footer>
  );
}
