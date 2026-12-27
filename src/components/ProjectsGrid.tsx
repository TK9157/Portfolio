'use client';

import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Globe } from 'lucide-react';
import { PopupAction, RoboticDropCard } from '@/components/RoboticAssembly';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterGroup,
  type ProjectItem,
} from '@/data/portfolio';

interface ProjectsGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <section aria-labelledby="projects-heading">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <FolderGit2 className="h-5 w-5 text-neon" />
          <h2 id="projects-heading" className="text-xl font-semibold text-white">
            Featured Projects
          </h2>
          <PopupAction delay={0.55}>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
              {visibleProjects.length}
            </span>
          </PopupAction>
        </div>

        {/* Category filter chips */}
        <div
          className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter, idx) => {
            const active = activeFilter === filter;
            return (
              <PopupAction key={filter} delay={0.56 + idx * 0.045}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg border px-2.5 py-1 transition hover:shadow-[0_0_14px_rgba(0,255,157,0.18)] ${
                    active
                      ? 'border-neon/40 bg-neon/15 font-semibold text-neon'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              </PopupAction>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => {
          const spanWide = activeFilter === 'All' && project.wide;
          const primaryLink = project.liveUrl ?? project.repoUrl;

          return (
            <RoboticDropCard
              key={project.id}
              index={Math.min(idx + 6, 11)}
              tilt={idx % 2 === 0 ? -4.5 : 4.5}
              className={`h-full ${
                spanWide ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="glass glass-hover group flex h-full w-full flex-col justify-between rounded-2xl p-5 text-left transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-neon">
                      {project.category}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {project.statusLabel}
                      <ArrowUpRight className="h-3 w-3 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neon" />
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-white transition group-hover:text-neon sm:text-lg">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {project.summary}
                  </p>

                  {spanWide && (
                    <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-mono text-[11px] text-zinc-300"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-neon" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  {primaryLink && (
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-sky-400/90">
                      <Globe className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        {primaryLink.replace(/^https?:\/\//, '')}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition group-hover:border-neon/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </RoboticDropCard>
          );
        })}
      </div>
    </section>
  );
}
