'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Lock,
  MessageSquareText,
  Send,
  X,
} from 'lucide-react';

interface DmModalProps {
  open: boolean;
  onClose: () => void;
}

const MAX_MESSAGE_LEN = 1500;

export function DmModal({ open, onClose }: DmModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const resetAndClose = () => {
    setError(null);
    setSent(false);
    onClose();
  };

  if (!open) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name or handle.');
      return;
    }

    if (!message.trim()) {
      setError('Please write a message before sending.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/dm', {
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
        message?: string;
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dm-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="glass animate-modal-in max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-neon/25 p-6 shadow-2xl term-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neon">
              <Lock className="h-3.5 w-3.5" />
              <span>Direct Message</span>
            </div>
            <h3
              id="dm-modal-title"
              className="mt-1 flex items-center gap-2 text-xl font-bold text-white"
            >
              <MessageSquareText className="h-5 w-5 text-neon" />
              <span>Send a DM</span>
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Delivered directly to RJ Roshan Dev — no phone number or email exposed.
            </p>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close Send a DM modal"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-400 transition hover:border-neon/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-6 rounded-xl border border-neon/30 bg-neon/10 p-5 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-neon" />
            <p className="mt-3 text-base font-semibold text-white">
              Message delivered privately!
            </p>
            <p className="mt-1 text-xs text-zinc-300">
              Thanks for reaching out. If you left a reply handle, I&apos;ll get back to you soon.
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setSent(false)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white transition hover:border-neon/40 hover:text-neon"
              >
                Send Another
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-xl bg-neon px-4 py-2 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Hidden bot honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="dm-website">Website</label>
              <input
                id="dm-website"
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
                htmlFor="dm-name"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Name / Handle <span className="text-neon">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="dm-name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex / @alexdev"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/50 focus:ring-2 focus:ring-neon/15"
              />
            </div>

            <div>
              <label
                htmlFor="dm-contact"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Contact{' '}
                <span className="normal-case text-zinc-500">
                  (optional — Instagram / Email / Discord)
                </span>
              </label>
              <input
                id="dm-contact"
                type="text"
                maxLength={120}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="So I can reply back to you"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/50 focus:ring-2 focus:ring-neon/15"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="dm-message"
                  className="font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Message <span className="text-neon">*</span>
                </label>
                <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                  {message.length}/{MAX_MESSAGE_LEN}
                </span>
              </div>
              <textarea
                id="dm-message"
                required
                rows={4}
                maxLength={MAX_MESSAGE_LEN}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Project idea, collab, question, or just say hi..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-neon/50 focus:ring-2 focus:ring-neon/15"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 font-mono text-xs text-red-300"
              >
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-zinc-300 transition hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
