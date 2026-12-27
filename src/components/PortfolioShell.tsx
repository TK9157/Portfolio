'use client';

import { useState } from 'react';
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
  RoboticAssemblyStage,
  RoboticDropCard,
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
  const [forcePlay, setForcePlay] = useState(false);

  const handleReplayAssembly = () => {
    setMode('visual');
    setForcePlay(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setReplayKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden">
        <Navbar
          mode={mode}
          onChangeMode={setMode}
          onReplayAssembly={handleReplayAssembly}
        />

        <main className="mx-auto max-w-6xl overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10">
          {mode === 'visual' ? (
            <RoboticAssemblyStage
              key={replayKey}
              replayKey={replayKey}
              forcePlay={forcePlay}
            >
              <div className="space-y-5">
                {/* Row 1: Hero + Live IST Status */}
                <div className="grid gap-5 lg:grid-cols-3">
                  <RoboticDropCard
                    index={0}
                    tilt={-5}
                    className="h-full lg:col-span-2"
                  >
                    <HeroCard
                      onOpenTerminal={() => setMode('terminal')}
                      onOpenDm={() => setIsDmOpen(true)}
                    />
                  </RoboticDropCard>
                  <RoboticDropCard index={1} tilt={6} className="h-full">
                    <StatusClockCard />
                  </RoboticDropCard>
                </div>

                {/* Row 2: Education & Activities + Freelance & Creative Services */}
                <div className="grid gap-5 lg:grid-cols-2">
                  <RoboticDropCard index={2} tilt={-5} className="h-full">
                    <EducationCard />
                  </RoboticDropCard>
                  <RoboticDropCard index={3} tilt={5} className="h-full">
                    <FreelanceCard />
                  </RoboticDropCard>
                </div>

                {/* Row 3: Offenso Hackers Academy + Full Core Arsenal */}
                <div className="grid gap-5 lg:grid-cols-2">
                  <RoboticDropCard index={4} tilt={-4} className="h-full">
                    <OffensoCard />
                  </RoboticDropCard>
                  <RoboticDropCard index={5} tilt={4} className="h-full">
                    <ArsenalCard />
                  </RoboticDropCard>
                </div>

                {/* Row 4: Featured Projects Grid with filter tabs */}
                <ProjectsGrid onSelectProject={setSelectedProject} />

                {/* Row 5: Contact Footer */}
                <RoboticDropCard index={8} tilt={-3}>
                  <ContactFooter
                    onOpenDm={() => setIsDmOpen(true)}
                    onReplayAssembly={handleReplayAssembly}
                  />
                </RoboticDropCard>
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
