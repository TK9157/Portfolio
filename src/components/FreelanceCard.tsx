import { Sparkles } from 'lucide-react';
import { FREELANCE_HIGHLIGHTS } from '@/data/portfolio';

export function FreelanceCard() {
  return (
    <div className="glass glass-hover flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-semibold text-white">
                Freelance &amp; Creative Services
              </h2>
            </div>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              Media production, design, full-stack builds &amp; IoT R&amp;D
            </p>
          </div>
          <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
            Open
          </span>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {FREELANCE_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 transition hover:border-amber-400/30 hover:bg-white/[0.04]"
            >
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
