'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return isMobile;
}

/**
 * Deterministic scatter vectors so SSR and client match identically
 * and every card flies in from a balanced variety of origin angles.
 */
const SCATTER_PRESETS = [
  { x: -110, y: -64, rotate: -14 },
  { x: 96, y: -74, rotate: 13 },
  { x: -84, y: 48, rotate: -11 },
  { x: 118, y: -38, rotate: 16 },
  { x: -102, y: -46, rotate: 10 },
  { x: 88, y: 56, rotate: -15 },
  { x: -68, y: -78, rotate: -17 },
  { x: 106, y: 36, rotate: 12 },
  { x: -116, y: 28, rotate: 14 },
  { x: 74, y: -60, rotate: -12 },
] as const;

interface RoboticAssemblyStageProps {
  replayKey?: number;
  children: ReactNode;
}

/**
 * Clean wrapper for Visual Mode with overflow-x-hidden so scattered
 * cards never cause horizontal scrollbars on mobile. Always plays on
 * reload and whenever Replay is clicked. No overlay arms or auto-scroll.
 */
export function RoboticAssemblyStage({
  children,
}: RoboticAssemblyStageProps) {
  return (
    <MotionConfig reducedMotion="never">
      <div className="relative overflow-x-hidden">{children}</div>
    </MotionConfig>
  );
}

export interface DropBlockProps {
  /** Stagger index determining deterministic origin scatter & wave delay */
  index?: number;
  /** Optional custom desktop tilt override */
  tilt?: number;
  /** Use whileInView for lower cards so every card snaps in as the user scrolls */
  inView?: boolean;
  /** Additional grid/layout classes */
  className?: string;
  children: ReactNode;
}

/**
 * Swarm-style origin rebuild block: starts scattered & tilted at scale 0.72,
 * springs smoothly into its exact grid position, and flashes a crisp
 * neon-emerald border pulse as it locks into place.
 */
export function DropBlock({
  index = 0,
  tilt,
  inView = false,
  className = '',
  children,
}: DropBlockProps) {
  const isMobile = useIsMobileViewport();
  const preset =
    SCATTER_PRESETS[Math.abs(index) % SCATTER_PRESETS.length] ??
    SCATTER_PRESETS[0];

  const desktopRotate = tilt !== undefined ? tilt * 2.2 : preset.rotate;
  const startX = isMobile ? Math.round(preset.x * 0.35) : preset.x;
  const startY = isMobile ? Math.round(preset.y * 0.5) : preset.y;
  const startRotate = isMobile
    ? Number((desktopRotate * 0.45).toFixed(1))
    : desktopRotate;
  const startScale = isMobile ? 0.82 : 0.72;

  const baseDelay = inView
    ? Math.min((index % 3) * 0.075, 0.22)
    : Math.min(index * 0.075, 0.42);
  const lockFlashDelay = baseDelay + 0.26;

  const targetState = {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
  };

  const springTransition = {
    type: 'spring' as const,
    stiffness: 120,
    damping: 16,
    mass: 0.9,
    delay: baseDelay,
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{
        x: startX,
        y: startY,
        rotate: startRotate,
        scale: startScale,
        opacity: 0,
      }}
      {...(inView
        ? {
            whileInView: targetState,
            viewport: { once: true, amount: 'some' as const },
          }
        : {
            animate: targetState,
          })}
      transition={{
        x: springTransition,
        y: springTransition,
        rotate: springTransition,
        scale: springTransition,
        opacity: {
          duration: 0.28,
          delay: baseDelay,
          ease: 'easeOut' as const,
        },
      }}
    >
      {children}

      {/* Subtle neon-emerald lock flash right as the card snaps home */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-neon/80 shadow-[inset_0_0_20px_rgba(0,255,157,0.2)]"
        initial={{ opacity: 0 }}
        {...(inView
          ? {
              whileInView: { opacity: [0, 0.85, 0] },
              viewport: { once: true, amount: 'some' as const },
            }
          : {
              animate: { opacity: [0, 0.85, 0] },
            })}
        transition={{
          duration: 0.52,
          delay: lockFlashDelay,
          ease: 'easeOut',
        }}
      />
    </motion.div>
  );
}

/** Alias kept for backward compatibility */
export const RoboticDropCard = DropBlock;

interface PopupActionProps {
  /** Delay in seconds so buttons bounce in right after their parent card settles */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Crisp scale bounce popup entrance for action buttons and badges,
 * with tactile hover/tap pulse feedback on desktop and mobile.
 */
export function PopupAction({
  delay = 0.25,
  className = 'inline-flex',
  children,
}: PopupActionProps) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{
        opacity: [0, 1],
        scale: [0.6, 1.08, 1],
      }}
      whileHover={{
        opacity: [1, 0.88, 1],
        scale: 1.045,
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      whileTap={{
        opacity: 0.85,
        scale: 0.94,
        transition: { duration: 0.1 },
      }}
      transition={{
        duration: 0.36,
        delay,
        times: [0, 0.65, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.span>
  );
}
