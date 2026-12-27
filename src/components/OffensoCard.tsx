import { ShieldCheck } from 'lucide-react';
import { COURSES, OFFENSO_META } from '@/data/portfolio';

export function OffensoCard() {
  return (
    <div className="glass glass-hover h-full rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-neon" />
            <h2 className="text-lg font-semibold text-white">
              {OFFENSO_META.title}
            </h2>
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-400">
            {OFFENSO_META.academy}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-neon/30 bg-neon/10 px-2.5 py-1 font-mono text-[11px] font-medium text-neon">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" />
          {OFFENSO_META.badge}
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {COURSES.map((course) => {
          const isActiveFocus = course.status === 'Active Focus';
          return (
            <div
              key={course.id}
              className="group rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 transition hover:border-neon/35 hover:bg-white/[0.045]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon shadow-[0_0_8px_rgba(0,255,157,0.75)]" />
                    <h3 className="text-sm font-semibold text-zinc-100 transition group-hover:text-white">
                      {course.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-3.5 text-xs leading-relaxed text-zinc-400">
                    {course.focus}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5 pl-3.5 sm:flex-col sm:items-end sm:pl-0">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                      isActiveFocus
                        ? 'border-neon/35 bg-neon/10 text-neon'
                        : 'border-sky-400/30 bg-sky-400/10 text-sky-300'
                    }`}
                  >
                    {course.status}
                  </span>
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {course.tag}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
