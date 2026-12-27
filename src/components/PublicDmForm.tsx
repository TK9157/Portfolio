'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react';

const MAX_MESSAGE_LEN = 1500;

export function PublicDmForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name or handle.');
      return;
    }

    if (!message.trim()) {
      setError('Please enter a message before sending.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/dm-public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            'Could not send your message right now. Please try again later.'
        );
        return;
      }

      setSent(true);
      setName('');
      setContact('');
      setMessage('');
      setWebsite('');
    } catch {
      setError('Network error while sending. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="mt-6 rounded-2xl border border-neon/35 bg-neon/10 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-neon" />
        <h2 className="mt-3 text-lg font-semibold text-white">
          Message delivered!
        </h2>
        <p className="mt-1.5 text-sm text-zinc-300">
          Your message has been sent straight to Discord. If you included a reply
          contact, I&apos;ll get back to you soon.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-medium text-white transition hover:border-neon/45 hover:text-neon"
          >
            Send Another DM
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2.5 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      {/* Hidden bot honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="public-dm-website">Website</label>
        <input
          id="public-dm-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="public-dm-name"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
        >
          Name / Handle <span className="text-neon">*</span>
        </label>
        <input
          id="public-dm-name"
          type="text"
          required
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Anonymous or @yourhandle"
          className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/55 focus:ring-2 focus:ring-neon/15"
        />
      </div>

      <div>
        <label
          htmlFor="public-dm-contact"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
        >
          Reply Contact{' '}
          <span className="normal-case text-zinc-500">
            (optional — Instagram / Email / Discord)
          </span>
        </label>
        <input
          id="public-dm-contact"
          type="text"
          maxLength={120}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Optional — only if you want a reply"
          className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/55 focus:ring-2 focus:ring-neon/15"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="public-dm-message"
            className="font-mono text-[11px] uppercase tracking-wider text-zinc-400"
          >
            Message <span className="text-neon">*</span>
          </label>
          <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
            {message.length}/{MAX_MESSAGE_LEN}
          </span>
        </div>
        <textarea
          id="public-dm-message"
          required
          rows={6}
          maxLength={MAX_MESSAGE_LEN}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="w-full resize-y rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm leading-relaxed text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/55 focus:ring-2 focus:ring-neon/15"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-300"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-neon"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-neon px-5 py-2.5 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110 hover:shadow-[0_0_22px_rgba(0,255,157,0.35)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Private DM</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
