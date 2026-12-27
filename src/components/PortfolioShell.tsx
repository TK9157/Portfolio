'use client';

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArsenalCard } from '@/components/ArsenalCard';
import { ContactFooter } from '@/components/ContactFooter';
import { DmModal } from '@/components/DmModal';
import { EducationCard } from '@/components/EducationCard';
import { FreelanceCard } from '@/components/FreelanceCard';
import { HeroCard } from '@/components/HeroCard';
import { Navbar, type PortfolioMode } from '@/components/Navbar';
import { OffensoCard } from '@/components/OffensoCard';
import { ProjectModal } from '@/components/ProjectModal';
import { ProjectsGrid } from '@/components/ProjectsGrid';
import {
  DropBlock,
  RoboticAssemblyStage,
} from '@/components/RoboticAssembly';
import { StatusClockCard } from '@/components/StatusClockCard';
import { TerminalView } from '@/components/TerminalView';
import type { ProjectItem } from '@/data/portfolio';

export function PortfolioShell() {
  const [mode, setMode] = useState<PortfolioMode>('visual');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isDmOpen, setIsDmOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Trigger a clean state bump right after client hydration so Next.js SSR
  // never skips or swallows the initial robotic assembly animation frame.
  useEffect(() => {
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleReplayAssembly = () => {
    setMode('visual');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setReplayKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen overflow-x-hidden">
        <Navbar
          mode={mode}
          onChangeMode={setMode}
          onReplayAssembly={handleReplayAssembly}
        />

        <main className="mx-auto max-w-6xl overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10">
          {mode === 'visual' ? (
            <RoboticAssemblyStage key={replayKey} replayKey={replayKey}>
              <div className="space-y-5">
                {/* Row 1: Hero + Live IST Status (immediate drop on load) */}
                <div className="grid gap-5 lg:grid-cols-3">
                  <DropBlock
                    index={0}
                    tilt={-5}
                    className="h-full lg:col-span-2"
                  >
                    <HeroCard
                      onOpenTerminal={() => setMode('terminal')}
                      onOpenDm={() => setIsDmOpen(true)}
                    />
                  </DropBlock>
                  <DropBlock index={1} tilt={6} className="h-full">
                    <StatusClockCard />
                  </DropBlock>
                </div>

                {/* Row 2: Education & Activities + Freelance & Creative Services */}
                <div className="grid gap-5 lg:grid-cols-2">
                  <DropBlock index={2} tilt={-5} className="h-full">
                    <EducationCard />
                  </DropBlock>
                  <DropBlock index={3} tilt={5} className="h-full">
                    <FreelanceCard />
                  </DropBlock>
                </div>

                {/* Row 3: Offenso Hackers Academy + Full Core Arsenal */}
                <div className="grid gap-5 lg:grid-cols-2">
                  <DropBlock index={4} tilt={-4} inView className="h-full">
                    <OffensoCard />
                  </DropBlock>
                  <DropBlock index={5} tilt={4} inView className="h-full">
                    <ArsenalCard />
                  </DropBlock>
                </div>

                {/* Row 4: Featured Projects Grid (all 10 cards including OSINT Workshop) */}
                <ProjectsGrid onSelectProject={setSelectedProject} />

                {/* Row 5: Contact Footer */}
                <DropBlock index={1} tilt={-3} inView>
                  <ContactFooter
                    onOpenDm={() => setIsDmOpen(true)}
                    onReplayAssembly={handleReplayAssembly}
                  />
                </DropBlock>
              </div>
            </RoboticAssemblyStage>
          ) : (
            <TerminalView
              onExit={() => setMode('visual')}
              onOpenDm={() => setIsDmOpen(true)}
            />
          )}
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <DmModal open={isDmOpen} onClose={() => setIsDmOpen(false)} />
      </div>
    </MotionConfig>
  );
}
