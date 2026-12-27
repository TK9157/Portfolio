import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Lock, MessageSquareText } from 'lucide-react';
import { PublicDmForm } from '@/components/PublicDmForm';
import { PROFILE } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Send a Private DM to TK9157 | RJ Roshan Dev',
  description:
    'No phone number or email exposed — send a private message directly to TK9157.',
  openGraph: {
    title: 'Send a Private DM to RJ Roshan Dev',
    description:
      'No phone number or email exposed — delivered straight to Discord.',
    url: 'https://tk9157-portfolio.vercel.app/dm',
    type: 'website',
  },
};

export default function DmPage() {
  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Minimal top nav */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-sm font-semibold text-white transition hover:text-neon"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_10px_#00ff9d]" />
            </span>
            <span>{PROFILE.handle}</span>
            <span className="text-zinc-500">/ dm</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-neon/45 hover:text-neon"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        {/* Main DM Card */}
        <main className="glass animate-fade-in-up relative overflow-hidden rounded-2xl border-neon/25 p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-neon/10 blur-3xl"
          />

          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-neon/30 bg-neon/10 px-3 py-1 font-mono text-[11px] text-neon">
              <Lock className="h-3.5 w-3.5" />
              <span>Anonymous Friendly</span>
            </div>

            <h1 className="mt-4 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              <MessageSquareText className="h-6 w-6 shrink-0 text-neon" />
              <span>Send a Private DM to RJ Roshan Dev</span>
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              No phone number or email exposed — delivered straight to Discord.
            </p>

            <PublicDmForm />
          </div>
        </main>

        <p className="mt-6 text-center font-mono text-[11px] text-zinc-600">
          {PROFILE.name} · {PROFILE.handle} · {PROFILE.location}
        </p>
      </div>
    </div>
  );
}
