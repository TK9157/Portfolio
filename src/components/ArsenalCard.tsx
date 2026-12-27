import { Camera, Code2, Cpu, Network, Shield } from 'lucide-react';
import { SKILL_GROUPS, type SkillAccent } from '@/data/portfolio';

const ACCENT_STYLES: Record<
  SkillAccent,
  {
    label: string;
    pillHover: string;
    dot: string;
    Icon: typeof Shield;
  }
> = {
  neon: {
    label: 'text-neon',
    pillHover: 'hover:border-neon/40 hover:bg-neon/[0.08] hover:text-neon',
    dot: 'bg-neon',
    Icon: Shield,
  },
  cyan: {
    label: 'text-cyan-400',
    pillHover:
      'hover:border-cyan-400/40 hover:bg-cyan-400/[0.08] hover:text-cyan-300',
    dot: 'bg-cyan-400',
    Icon: Network,
  },
  sky: {
    label: 'text-sky-400',
    pillHover: 'hover:border-sky-400/40 hover:bg-sky-400/[0.08] hover:text-sky-300',
    dot: 'bg-sky-400',
    Icon: Code2,
  },
  violet: {
    label: 'text-violet-400',
    pillHover:
      'hover:border-violet-400/40 hover:bg-violet-400/[0.08] hover:text-violet-300',
    dot: 'bg-violet-400',
    Icon: Cpu,
  },
  amber: {
    label: 'text-amber-400',
    pillHover:
      'hover:border-amber-400/40 hover:bg-amber-400/[0.08] hover:text-amber-300',
    dot: 'bg-amber-400',
    Icon: Camera,
  },
};

export function ArsenalCard() {
  return (
    <div className="glass glass-hover flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Core Arsenal</h2>
        <p className="mt-1 font-mono text-xs text-zinc-400">
          Cybersecurity, networking, software, IoT hardware &amp; media design
        </p>

        <div className="mt-5 space-y-5">
          {SKILL_GROUPS.map((group) => {
            const style = ACCENT_STYLES[group.accent] ?? ACCENT_STYLES.neon;
            const Icon = style.Icon;
            return (
              <div key={group.id}>
                <div
                  className={`mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${style.label}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{group.category}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition ${style.pillHover}`}
                    >
                      <span
                        className={`h-1 w-1 shrink-0 rounded-full ${style.dot} opacity-75`}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
