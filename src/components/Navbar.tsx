'use client';

import { LayoutGrid, Terminal } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export type PortfolioMode = 'visual' | 'terminal';

interface NavbarProps {
  mode: PortfolioMode;
  onChangeMode: (mode: PortfolioMode) => void;
}

export function Navbar({ mode, onChangeMode }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onChangeMode('visual')}
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold focus:outline-none"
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

        {/* Dual Mode Switch */}
        <nav
          aria-label="Display mode switch"
          className="flex items-center rounded-full border border-white/10 bg-surface/90 p-1 font-mono text-[11px] sm:text-xs"
        >
          <button
            type="button"
            onClick={() => onChangeMode('visual')}
            aria-pressed={mode === 'visual'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-200 sm:px-3.5 ${
              mode === 'visual'
                ? 'bg-neon font-semibold text-obsidian shadow-[0_0_16px_rgba(0,255,157,0.3)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Visual Mode</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('terminal')}
            aria-pressed={mode === 'terminal'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-200 sm:px-3.5 ${
              mode === 'terminal'
                ? 'bg-neon font-semibold text-obsidian shadow-[0_0_16px_rgba(0,255,157,0.3)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Terminal Mode</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
