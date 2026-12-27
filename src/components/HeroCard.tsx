'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Linkedin, MessageSquareText, Terminal } from 'lucide-react';
import { PopupAction } from '@/components/RoboticAssembly';
import { PROFILE, SOCIALS, TYPING_ROLES } from '@/data/portfolio';

interface HeroCardProps {
  onOpenTerminal: () => void;
  onOpenDm: () => void;
}

export function HeroCard({ onOpenTerminal, onOpenDm }: HeroCardProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex] ?? '';
    let delay = isDeleting ? 38 : 82;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1450;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const displayedRole = (TYPING_ROLES[roleIndex] ?? '').slice(0, charIndex);

  return (
    <div className="glass glass-hover relative h-full overflow-hidden rounded-2xl p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-neon/10 blur-3xl"
      />

      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <PopupAction delay={0.28}>
            <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-3 py-1 font-mono text-xs text-neon">
              <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_8px_#00ff9d]" />
              <span>{PROFILE.statusBadge}</span>
            </div>
          </PopupAction>
          <PopupAction delay={0.34}>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
              @{PROFILE.handle}
            </span>
          </PopupAction>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {PROFILE.name}
        </h1>

        <p className="mt-2 font-mono text-xs text-zinc-400 sm:text-sm">
          {PROFILE.roleSummary}
        </p>

        <p
          className="mt-2.5 flex min-h-[1.75rem] items-center font-mono text-sm text-neon sm:text-base"
          aria-live="polite"
        >
          <span className="mr-1.5 text-zinc-500">&gt;</span>
          <span>{displayedRole}</span>
          <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] animate-blink bg-neon align-middle" />
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {PROFILE.bio}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PopupAction delay={0.42}>
            <a
              href={SOCIALS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2.5 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110 hover:shadow-[0_0_22px_rgba(0,255,157,0.35)]"
            >
              <span>{SOCIALS.githubLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </PopupAction>

          <PopupAction delay={0.48}>
            <a
              href={SOCIALS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 font-mono text-xs font-medium text-sky-300 transition hover:border-sky-400/60 hover:bg-sky-400/15 hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </PopupAction>

          <PopupAction delay={0.54}>
            <button
              type="button"
              onClick={onOpenDm}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neon/35 bg-neon/10 px-4 py-2.5 font-mono text-xs font-medium text-neon transition hover:border-neon/60 hover:bg-neon/15 hover:shadow-[0_0_20px_rgba(0,255,157,0.28)]"
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>Send a DM</span>
            </button>
          </PopupAction>

          <PopupAction delay={0.6}>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-medium text-white transition hover:border-neon/50 hover:text-neon hover:shadow-[0_0_18px_rgba(0,255,157,0.2)]"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>Open Terminal</span>
            </button>
          </PopupAction>
        </div>
      </div>
    </div>
  );
}
