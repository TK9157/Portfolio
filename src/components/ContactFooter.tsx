'use client';

import {
  Github,
  Instagram,
  Linkedin,
  MessageSquareText,
  RotateCcw,
} from 'lucide-react';
import { PopupAction } from '@/components/RoboticAssembly';
import { PROFILE, SOCIALS } from '@/data/portfolio';

interface ContactFooterProps {
  onOpenDm: () => void;
  onReplayAssembly: () => void;
}

export function ContactFooter({
  onOpenDm,
  onReplayAssembly,
}: ContactFooterProps) {
  return (
    <footer className="glass glass-hover flex flex-col items-start justify-between gap-5 rounded-2xl p-6 lg:flex-row lg:items-center">
      <div>
        <p className="text-base font-semibold text-white">
          Let&apos;s build or collaborate.
        </p>
        <p className="mt-1 font-mono text-xs text-zinc-400">
          {PROFILE.availability}
        </p>
        <p className="mt-2 font-mono text-[11px] text-zinc-500">
          {PROFILE.name} · {PROFILE.handle} · {PROFILE.location}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
        <PopupAction delay={0.72}>
          <button
            type="button"
            onClick={onReplayAssembly}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-zinc-300 transition hover:border-neon/45 hover:text-neon hover:shadow-[0_0_16px_rgba(0,255,157,0.2)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Assembly</span>
          </button>
        </PopupAction>

        <PopupAction delay={0.76}>
          <a
            href={SOCIALS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-zinc-200 transition hover:border-neon/40 hover:text-neon hover:shadow-[0_0_16px_rgba(0,255,157,0.2)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </PopupAction>

        <PopupAction delay={0.8}>
          <a
            href={SOCIALS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-sky-400/10 px-3.5 py-2 text-sky-300 transition hover:border-sky-400/50 hover:bg-sky-400/15 hover:shadow-[0_0_16px_rgba(56,189,248,0.25)]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </PopupAction>

        <PopupAction delay={0.84}>
          <a
            href={SOCIALS.instagramMainUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-zinc-200 transition hover:border-neon/40 hover:text-neon hover:shadow-[0_0_16px_rgba(0,255,157,0.2)]"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>{SOCIALS.instagramMainHandle}</span>
          </a>
        </PopupAction>

        <PopupAction delay={0.88}>
          <a
            href={SOCIALS.instagramAltUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-zinc-200 transition hover:border-neon/40 hover:text-neon hover:shadow-[0_0_16px_rgba(0,255,157,0.2)]"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>{SOCIALS.instagramAltHandle}</span>
          </a>
        </PopupAction>

        <PopupAction delay={0.92}>
          <button
            type="button"
            onClick={onOpenDm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2 font-semibold text-obsidian transition hover:brightness-110 hover:shadow-[0_0_22px_rgba(0,255,157,0.35)]"
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            <span>Send a DM</span>
          </button>
        </PopupAction>
      </div>
    </footer>
  );
}
