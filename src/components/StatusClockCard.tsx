'use client';

import { useEffect, useState } from 'react';
import { Clock, Radio } from 'lucide-react';
import { PROFILE, SOCIALS } from '@/data/portfolio';

interface ClockSnapshot {
  time: string;
  date: string;
}

export function StatusClockCard() {
  const [snapshot, setSnapshot] = useState<ClockSnapshot>({
    time: '--:--:--',
    date: 'Syncing IST...',
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setSnapshot({
        time: now.toLocaleTimeString('en-IN', {
          timeZone: PROFILE.timezone,
          hour12: false,
        }),
        date: now.toLocaleDateString('en-IN', {
          timeZone: PROFILE.timezone,
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      });
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="glass glass-hover flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-500">
            <Clock className="h-3.5 w-3.5 text-neon" />
            <span>Local Time (IST)</span>
          </p>
          <span className="inline-flex items-center gap-1 rounded-full border border-neon/25 bg-neon/10 px-2 py-0.5 font-mono text-[10px] text-neon">
            <Radio className="h-3 w-3 animate-pulse-glow" />
            LIVE
          </span>
        </div>

        <p
          className="mt-3 font-mono text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl"
          suppressHydrationWarning
        >
          {snapshot.time}
        </p>
        <p className="mt-1 font-mono text-xs text-zinc-400" suppressHydrationWarning>
          {snapshot.date} · Trivandrum
        </p>
      </div>

      <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 font-mono text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-zinc-500">LINKEDIN</span>
          <a
            href={SOCIALS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate text-sky-400 transition hover:underline"
          >
            rj-roshan-dev
          </a>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-zinc-500">GITHUB</span>
          <a
            href={SOCIALS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition hover:text-neon hover:underline"
          >
            @{PROFILE.handle}
          </a>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-zinc-500">INSTA (MAIN)</span>
          <a
            href={SOCIALS.instagramMainUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon transition hover:underline"
          >
            {SOCIALS.instagramMainHandle}
          </a>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-zinc-500">INSTA (ALT)</span>
          <a
            href={SOCIALS.instagramAltUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon transition hover:underline"
          >
            {SOCIALS.instagramAltHandle}
          </a>
        </div>
      </div>
    </div>
  );
}
