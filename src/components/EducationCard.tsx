import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';

export function EducationCard() {
  return (
    <div className="glass glass-hover h-full rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-neon" />
            <h2 className="text-lg font-semibold text-white">
              Education &amp; Activities
            </h2>
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-400">
            {EDUCATION.city}
          </p>
        </div>
        <span className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300">
          +1 CS
        </span>
      </div>

      <div className="mt-5 grid gap-2.5">
        {EDUCATION.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 transition hover:border-neon/25 hover:bg-white/[0.04]"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-neon/90">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-100">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
