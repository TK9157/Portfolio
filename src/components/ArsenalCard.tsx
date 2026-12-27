'use client';

import { motion } from 'framer-motion';
import { Camera, Code2, Cpu, Network, Shield } from 'lucide-react';
import { useIsMobileViewport } from '@/components/RoboticAssembly';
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
  const isMobile = useIsMobileViewport();
  const pillDropY = isMobile ? -32 : -48;
  let runningPillIndex = 0;

  return (
    <div className="glass glass-hover flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Core Arsenal</h2>
        <p className="mt-1 font-mono text-xs text-zinc-400">
          Cybersecurity, networking, software, IoT hardware &amp; media design
        </p>

        <div className="mt-5 space-y-5">
          {SKILL_GROUPS.map((group) => {
            const style = ACCENT_STYLES[group.accent] ?? ACCENT_STYLES.neon;
            const Icon = style.Icon;
            const headerDelay = Math.min(runningPillIndex * 0.02, 0.7);

            return (
              <div key={group.id}>
                <motion.div
                  className={`mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${style.label}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.28,
                    delay: headerDelay,
                    ease: 'easeOut',
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{group.category}</span>
                </motion.div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const pillIndex = runningPillIndex++;
                    const tilt = pillIndex % 2 === 0 ? -6 : 6;
                    const delay = Math.min(pillIndex * 0.025, 1.35);

                    return (
                      <motion.span
                        key={item}
                        initial={{
                          y: pillDropY,
                          rotate: tilt,
                          scale: 0.85,
                          opacity: 0,
                        }}
                        whileInView={{
                          y: 0,
                          rotate: 0,
                          scale: 1,
                          opacity: 1,
                        }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          y: {
                            type: 'spring',
                            stiffness: 260,
                            damping: 16,
                            mass: 0.8,
                            delay,
                          },
                          rotate: {
                            type: 'spring',
                            stiffness: 260,
                            damping: 16,
                            mass: 0.8,
                            delay,
                          },
                          scale: {
                            type: 'spring',
                            stiffness: 260,
                            damping: 16,
                            mass: 0.8,
                            delay,
                          },
                          opacity: {
                            duration: 0.18,
                            delay,
                            ease: 'easeOut',
                          },
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition ${style.pillHover}`}
                      >
                        <span
                          className={`h-1 w-1 shrink-0 rounded-full ${style.dot} opacity-75`}
                        />
                        {item}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
