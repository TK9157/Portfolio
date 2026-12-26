'use client';

import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  COURSES,
  EDUCATION,
  FREELANCE_HIGHLIGHTS,
  OFFENSO_META,
  PROFILE,
  PROJECTS,
  SETUP_SPECS,
  SKILL_GROUPS,
  SOCIALS,
  TERMINAL_QUICK_COMMANDS,
} from '@/data/portfolio';

interface TerminalEntry {
  id: number;
  command?: string;
  output: ReactNode;
}

interface TerminalViewProps {
  onExit: () => void;
  onOpenDm: () => void;
}

const ALL_COMMANDS = [
  'help',
  'whoami',
  'edu',
  'courses',
  'projects',
  'skills',
  'setup',
  'socials',
  'dm',
  'freelance',
  'clear',
  'sudo',
  'flag',
  'date',
  'ls',
  'exit',
  'gui',
];

function createWelcomeEntry(): TerminalEntry {
  return {
    id: 0,
    output: (
      <div className="space-y-1">
        <p className="text-zinc-300">
          <span className="font-semibold text-neon">{PROFILE.terminalVersion}</span>{' '}
          — {PROFILE.statusBadge}
        </p>
        <p className="text-zinc-400">
          Type <span className="text-neon">help</span> to list available commands
          or tap a quick chip below.
        </p>
      </div>
    ),
  };
}

export function TerminalView({ onExit, onOpenDm }: TerminalViewProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    createWelcomeEntry(),
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextIdRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const buildCommandOutput = (raw: string): ReactNode | 'CLEAR' | 'EXIT' => {
    const parts = raw.trim().split(/\s+/);
    const cmd = (parts[0] ?? '').toLowerCase();

    switch (cmd) {
      case 'clear':
        return 'CLEAR';
      case 'exit':
      case 'gui':
        return 'EXIT';
      case 'help':
        return (
          <div className="space-y-1">
            <p className="font-semibold text-neon">Available commands:</p>
            <div className="grid gap-x-6 gap-y-0.5 pl-2 sm:grid-cols-2">
              <p><span className="text-white">whoami</span>     - Identity, role &amp; status</p>
              <p><span className="text-white">edu</span>        - School, SSLC &amp; Little KITEs</p>
              <p><span className="text-white">courses</span>    - Offenso Hackers Academy tracks</p>
              <p><span className="text-white">projects</span>   - All 10 builds &amp; live links</p>
              <p><span className="text-white">skills</span>     - Full tech, IoT &amp; media stack</p>
              <p><span className="text-white">setup</span>      - Homelab, hardware &amp; media rig</p>
              <p><span className="text-white">socials</span>    - GitHub, LinkedIn, IG &amp; DM</p>
              <p><span className="text-white">dm</span>         - Open private Send a DM modal</p>
              <p><span className="text-white">freelance</span>  - Client &amp; creative highlights</p>
              <p><span className="text-white">date</span>       - Live IST time (Trivandrum)</p>
              <p><span className="text-white">ls</span>         - List portfolio nodes</p>
              <p><span className="text-white">clear</span>      - Clear terminal screen</p>
              <p><span className="text-white">exit</span>       - Return to Visual Mode</p>
            </div>
            <p className="pt-1 text-xs text-zinc-500">
              Hint: curious hackers might try <span className="text-zinc-300">sudo</span> or <span className="text-zinc-300">flag</span>...
            </p>
          </div>
        );
      case 'whoami':
        return (
          <div className="space-y-1">
            <p>
              <span className="font-semibold text-white">{PROFILE.name}</span>{' '}
              (<span className="text-neon">{PROFILE.handle}</span>) —{' '}
              <span className="text-zinc-300">{PROFILE.statusBadge}</span>
            </p>
            <p className="text-sky-300">{PROFILE.roleSummary}</p>
            <p className="text-zinc-400">{EDUCATION.school}, {EDUCATION.city}</p>
            <p className="text-zinc-300">Little KITEs — State Level</p>
            <p className="text-zinc-300">{PROFILE.tagline}</p>
          </div>
        );
      case 'edu':
        return (
          <div className="space-y-1.5">
            <p className="font-semibold text-neon">Education &amp; Activities:</p>
            {EDUCATION.highlights.map((item) => (
              <p key={item.label} className="pl-2">
                <span className="text-zinc-400">{item.label}:</span>{' '}
                <span className="text-zinc-100">{item.detail}</span>
              </p>
            ))}
          </div>
        );
      case 'freelance':
        return (
          <div className="space-y-2">
            <p className="font-semibold text-amber-400">
              Freelance &amp; Creative Highlights:
            </p>
            {FREELANCE_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="pl-2">
                <p className="font-semibold text-white">• {item.title}</p>
                <p className="pl-3 text-xs text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        );
      case 'courses':
        return (
          <div className="space-y-1.5">
            <p className="font-semibold text-neon">
              {OFFENSO_META.academy} — {OFFENSO_META.badge}
            </p>
            {COURSES.map((c) => (
              <div key={c.id} className="pl-2">
                <p className="text-zinc-100">
                  • <span className="font-semibold">{c.title}</span>{' '}
                  <span className="text-zinc-500">[{c.tag}]</span>{' '}
                  <span
                    className={
                      c.status === 'Active Focus'
                        ? 'text-neon'
                        : 'text-sky-300'
                    }
                  >
                    ({c.status})
                  </span>
                </p>
                <p className="pl-3 text-xs text-zinc-400">{c.focus}</p>
              </div>
            ))}
          </div>
        );
      case 'projects':
        return (
          <div className="space-y-2.5">
            <p className="font-semibold text-neon">
              Featured Projects ({PROJECTS.length}):
            </p>
            {PROJECTS.map((p) => (
              <div key={p.id} className="pl-2">
                <p>
                  • <span className="font-semibold text-white">{p.title}</span>{' '}
                  <span className="text-zinc-500">({p.category})</span>
                </p>
                <p className="pl-3 text-xs text-zinc-400">{p.summary}</p>
                <p className="pl-3 text-xs text-neon/80">
                  stack: {p.stack.join(' · ')}
                </p>
                {(p.liveUrl || p.mirrorUrl || p.repoUrl) && (
                  <p className="flex flex-wrap gap-x-3 gap-y-0.5 pl-3 text-xs">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-400 underline hover:text-sky-300"
                      >
                        {p.liveUrl.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                    {p.mirrorUrl && (
                      <a
                        href={p.mirrorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-400 underline hover:text-sky-300"
                      >
                        {p.mirrorUrl.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neon underline hover:brightness-110"
                      >
                        {p.repoUrl.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        );
      case 'skills': {
        const accentColor: Record<string, string> = {
          neon: 'font-semibold text-neon',
          cyan: 'font-semibold text-cyan-400',
          sky: 'font-semibold text-sky-400',
          violet: 'font-semibold text-violet-400',
          amber: 'font-semibold text-amber-400',
        };
        return (
          <div className="space-y-2">
            {SKILL_GROUPS.map((g) => (
              <p key={g.id}>
                <span className={accentColor[g.accent] ?? accentColor.neon}>
                  {g.category}:
                </span>{' '}
                <span className="text-zinc-200">{g.items.join(', ')}</span>
              </p>
            ))}
          </div>
        );
      }
      case 'setup':
        return (
          <div className="space-y-1.5">
            <p className="font-semibold text-neon">
              Homelab, Hardware &amp; Media Rig:
            </p>
            {SETUP_SPECS.map((spec) => (
              <p key={spec.label} className="pl-2">
                <span className="text-zinc-400">{spec.label}:</span>{' '}
                <span className="text-zinc-100">{spec.value}</span>
              </p>
            ))}
          </div>
        );
      case 'socials':
        return (
          <div className="space-y-1">
            <p>
              <span className="text-zinc-400">GitHub:    </span>
              <a
                href={SOCIALS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon underline hover:brightness-110"
              >
                {SOCIALS.githubUrl}
              </a>
            </p>
            <p>
              <span className="text-zinc-400">LinkedIn:  </span>
              <a
                href={SOCIALS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline hover:text-sky-300"
              >
                {SOCIALS.linkedinUrl}
              </a>
            </p>
            <p>
              <span className="text-zinc-400">Insta 1:   </span>
              <a
                href={SOCIALS.instagramMainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon underline hover:brightness-110"
              >
                {SOCIALS.instagramMainHandle} ({SOCIALS.instagramMainUrl})
              </a>
            </p>
            <p>
              <span className="text-zinc-400">Insta 2:   </span>
              <a
                href={SOCIALS.instagramAltUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon underline hover:brightness-110"
              >
                {SOCIALS.instagramAltHandle} ({SOCIALS.instagramAltUrl})
              </a>
            </p>
            <p>
              <span className="text-zinc-400">Private DM:</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDm();
                }}
                className="text-neon underline hover:brightness-110"
              >
                Open Send a DM composer
              </button>
            </p>
          </div>
        );
      case 'dm':
        onOpenDm();
        return (
          <p className="text-neon">
            Opening private DM composer (relayed server-side with zero exposure)...
          </p>
        );
      case 'date': {
        const now = new Date();
        const formatted = now.toLocaleString('en-IN', {
          timeZone: PROFILE.timezone,
          dateStyle: 'full',
          timeStyle: 'medium',
          hour12: false,
        });
        return (
          <p className="text-zinc-200">
            <span className="text-neon">IST</span> · {formatted}
          </p>
        );
      }
      case 'ls':
        return (
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sky-300">
            <span>whoami.txt</span>
            <span>edu.md</span>
            <span>courses/</span>
            <span>projects/</span>
            <span>skills.json</span>
            <span>setup.conf</span>
            <span>freelance.txt</span>
            <span>socials.md</span>
            <span>dm.sh</span>
            <span className="text-zinc-500">.secret_flag</span>
          </p>
        );
      case 'sudo':
        return (
          <div className="space-y-1">
            <p>
              <span className="font-semibold text-red-400">Nice try!</span>{' '}
              This incident has been logged (just kidding). Here&apos;s your flag:
            </p>
            <p className="inline-block rounded border border-neon/30 bg-neon/10 px-2.5 py-0.5 font-semibold text-neon">
              {PROFILE.easterEggFlag}
            </p>
          </div>
        );
      case 'flag':
        return (
          <div className="space-y-1">
            <p className="inline-block rounded border border-neon/30 bg-neon/10 px-2.5 py-0.5 font-semibold text-neon">
              {PROFILE.easterEggFlag}
            </p>
            <p className="text-zinc-400">
              Flag captured — thanks for inspecting the shell!
            </p>
          </div>
        );
      default:
        return (
          <p>
            <span className="text-red-400">Command not found:</span> {cmd}. Type{' '}
            <span className="text-neon">help</span> for available commands.
          </p>
        );
    }
  };

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIndex(-1);

    const result = buildCommandOutput(trimmed);

    if (result === 'CLEAR') {
      setEntries([]);
    } else if (result === 'EXIT') {
      onExit();
    } else {
      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        { id, command: trimmed, output: result },
      ]);
    }
    setInput('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <section
      aria-label="Interactive portfolio terminal"
      className="animate-fade-in-up"
    >
      <div
        className="glass term-scanlines overflow-hidden rounded-2xl border-neon/25 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Window Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-black/50 px-4 py-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-zinc-400">
              {PROFILE.promptHost}: ~
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExit();
            }}
            className="rounded px-2 py-0.5 text-zinc-400 transition hover:bg-white/10 hover:text-neon"
          >
            [exit]
          </button>
        </div>

        {/* Output Buffer */}
        <div
          ref={scrollRef}
          className="term-scroll h-[56vh] min-h-[320px] max-h-[600px] overflow-y-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-3.5 last:mb-0">
              {entry.command && (
                <div className="mb-1 flex items-center gap-2">
                  <span className="shrink-0 text-neon">
                    {PROFILE.promptHost}:~$
                  </span>
                  <span className="break-all text-white">{entry.command}</span>
                </div>
              )}
              <div className="whitespace-pre-wrap break-words">
                {entry.output}
              </div>
            </div>
          ))}
        </div>

        {/* Quick-Command Chips */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] bg-black/25 px-4 py-2.5 font-mono text-[11px]">
          <span className="mr-1 text-zinc-500">quick:</span>
          {TERMINAL_QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
              }}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-zinc-300 transition hover:border-neon/40 hover:bg-neon/10 hover:text-neon"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-black/45 px-4 py-3.5 font-mono text-xs sm:px-5 sm:text-sm"
        >
          <span className="shrink-0 text-neon">{PROFILE.promptHost}:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="type 'help' and press Enter..."
            aria-label="Terminal command input"
            className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
          />
        </form>
      </div>
    </section>
  );
}
