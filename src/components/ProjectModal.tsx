'use client';

import { useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Layers,
  X,
} from 'lucide-react';
import { PopupAction } from '@/components/RoboticAssembly';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass animate-modal-in max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border-neon/25 p-6 shadow-2xl term-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neon">
                {project.category}
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                {project.statusLabel}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-400 transition hover:border-neon/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {project.details}
        </p>

        <div className="mt-5 rounded-xl border border-white/[0.08] bg-black/25 p-4">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Key Highlights
          </p>
          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-zinc-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-neon/25 bg-neon/10 px-2.5 py-1 font-mono text-xs text-neon"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 pt-4">
          {project.liveUrl && (
            <PopupAction delay={0.12}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neon/35 bg-neon/10 px-4 py-2 font-mono text-xs font-medium text-neon transition hover:bg-neon/20 hover:shadow-[0_0_18px_rgba(0,255,157,0.28)]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{project.liveLabel ?? 'Live Site'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </PopupAction>
          )}
          {project.mirrorUrl && (
            <PopupAction delay={0.17}>
              <a
                href={project.mirrorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2 font-mono text-xs font-medium text-sky-300 transition hover:bg-sky-400/20 hover:shadow-[0_0_18px_rgba(56,189,248,0.25)]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{project.mirrorLabel ?? 'Mirror'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </PopupAction>
          )}
          {project.repoUrl && (
            <PopupAction delay={0.22}>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white transition hover:border-neon/40 hover:text-neon hover:shadow-[0_0_18px_rgba(0,255,157,0.2)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{project.repoLabel ?? 'GitHub Repo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </PopupAction>
          )}
          <PopupAction delay={0.26}>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-neon px-4 py-2 font-mono text-xs font-semibold text-obsidian transition hover:brightness-110 hover:shadow-[0_0_20px_rgba(0,255,157,0.35)]"
            >
              Close
            </button>
          </PopupAction>
        </div>
      </div>
    </div>
  );
}
