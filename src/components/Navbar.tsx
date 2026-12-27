'use client';

import { motion } from 'framer-motion';
import { LayoutGrid, RotateCcw, Terminal } from 'lucide-react';
import { PopupAction } from '@/components/RoboticAssembly';
import { PROFILE } from '@/data/portfolio';

export type PortfolioMode = 'visual' | 'terminal';

interface NavbarProps {
  mode: PortfolioMode;
  onChangeMode: (mode: PortfolioMode) => void;
  onReplayAssembly: () => void;
}

export function Navbar({
  mode,
  onChangeMode,
  onReplayAssembly,
}: NavbarProps) {
  const headerClass =
    'sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-md';

  const content = (
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-3 sm:px-6">
      <button
        type="button"
        onClick={() => onChangeMode('visual')}
        className="group flex shrink-0 items-center gap-2 font-mono text-sm font-semibold focus:outline-none sm:gap-2.5"
        aria-label="Return to visual portfolio home"
      >
        <span className="relative flex h-2.5 w-2.5 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-50" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_10px_#00ff9d]" />
        </span>
        <span className="tracking-tight text-white transition group-hover:text-neon">
          {PROFILE.handle}
        </span>
        <span className="hidden text-zinc-500 sm:inline">
          / {PROFILE.nodeLabel}
        </span>
      </button>

      <div className="flex items-center gap-2">
        {mode === 'visual' && (
          <PopupAction delay={0.22}>
            <button
              type="button"
              onClick={onReplayAssembly}
              title="Replay robotic rebuild animation"
              aria-label="Replay robotic rebuild animation"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:border-neon/45 hover:text-neon hover:shadow-[0_0_16px_rgba(0,255,157,0.22)] sm:px-3"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          </PopupAction>
        )}

        {/* Dual Mode Switch */}
        <nav
          aria-label="Display mode switch"
          className="flex items-center rounded-full border border-white/10 bg-surface/90 p-1 font-mono text-[11px] sm:text-xs"
        >
          <PopupAction delay={0.12}>
            <button
              type="button"
              onClick={() => onChangeMode('visual')}
              aria-pressed={mode === 'visual'}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-all duration-200 sm:px-3.5 ${
                mode === 'visual'
                  ? 'bg-neon font-semibold text-obsidian shadow-[0_0_16px_rgba(0,255,157,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Visual</span>
              <span className="hidden sm:inline">Mode</span>
            </button>
          </PopupAction>
          <PopupAction delay={0.17}>
            <button
              type="button"
              onClick={() => onChangeMode('terminal')}
              aria-pressed={mode === 'terminal'}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-all duration-200 sm:px-3.5 ${
                mode === 'terminal'
                  ? 'bg-neon font-semibold text-obsidian shadow-[0_0_16px_rgba(0,255,157,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>Terminal</span>
              <span className="hidden sm:inline">Mode</span>
            </button>
          </PopupAction>
        </nav>
      </div>
    </div>
  );

  // Terminal Mode stays completely instant and untouched
  if (mode === 'terminal') {
    return <header className={headerClass}>{content}</header>;
  }

  return (
    <motion.header
      className={headerClass}
      initial={{ opacity: 0, y: -36, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 120,
        damping: 16,
        mass: 0.9,
      }}
    >
      {content}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-neon shadow-[0_0_14px_#00ff9d]"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: [0, 0.95, 0], scaleX: [0, 1, 1] }}
        transition={{ duration: 0.72, delay: 0.12, ease: 'easeOut' }}
      />
    </motion.header>
  );
}
