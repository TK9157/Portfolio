'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';

type BuildPhase = 'building' | 'pausing' | 'complete' | 'cancelled';

const SCROLL_START_DELAY_MS = 280;
const AUTO_SCROLL_DURATION_MS = 4900;
const BOTTOM_PAUSE_MS = 450;

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function useIsMobileViewport(): boolean {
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
 * and every card flies in from balanced origin directions.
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

interface ArmBayConfig {
  id: string;
  side: 'left' | 'right';
  topClass: string;
  delay: number;
  cycleDuration: number;
  desktopSize: string;
  reachX: number;
}

/** 6 coordinated arms (3 left, 3 right) staggered across the viewport */
const ARM_SWARM: ArmBayConfig[] = [
  {
    id: 'left-top',
    side: 'left',
    topClass: 'top-[22%]',
    delay: 0,
    cycleDuration: 1.35,
    desktopSize: 'h-40 w-48 lg:h-48 lg:w-56',
    reachX: 9,
  },
  {
    id: 'right-top',
    side: 'right',
    topClass: 'top-[26%]',
    delay: 0.14,
    cycleDuration: 1.42,
    desktopSize: 'h-40 w-48 lg:h-48 lg:w-56',
    reachX: 9,
  },
  {
    id: 'left-mid',
    side: 'left',
    topClass: 'top-1/2',
    delay: 0.24,
    cycleDuration: 1.28,
    desktopSize: 'h-44 w-52 lg:h-52 lg:w-64',
    reachX: 12,
  },
  {
    id: 'right-mid',
    side: 'right',
    topClass: 'top-[54%]',
    delay: 0.34,
    cycleDuration: 1.38,
    desktopSize: 'h-44 w-52 lg:h-52 lg:w-64',
    reachX: 12,
  },
  {
    id: 'left-low',
    side: 'left',
    topClass: 'top-[78%]',
    delay: 0.44,
    cycleDuration: 1.5,
    desktopSize: 'h-36 w-44 lg:h-44 lg:w-52',
    reachX: 8,
  },
  {
    id: 'right-low',
    side: 'right',
    topClass: 'top-[80%]',
    delay: 0.54,
    cycleDuration: 1.46,
    desktopSize: 'h-36 w-44 lg:h-44 lg:w-52',
    reachX: 8,
  },
];

interface RoboticAssemblyStageProps {
  replayKey?: number;
  children: ReactNode;
}

/**
 * Blank-start swarm robotic-arm assembly orchestrator:
 * - Resets immediately to top (`behavior: "instant"`) on reload & Replay
 * - Auto-scrolls top -> bottom via requestAnimationFrame (~4.9s)
 * - Cancels instantly on manual wheel/touchmove/pointerdown/scroll keys
 * - Coordinates 6 articulated SVG robotic arms (3 left, 3 right) welding
 *   and laser-writing cards & buttons as the page passes through
 * - Pauses briefly at bottom, retracts the swarm, smoothly returns to top
 */
export function RoboticAssemblyStage({
  replayKey = 0,
  children,
}: RoboticAssemblyStageProps) {
  const [phase, setPhase] = useState<BuildPhase>('building');
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    setPhase('building');

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let rafId = 0;
    let startTimer = 0;
    let bottomPauseTimer = 0;
    let scrollStartTime = 0;

    const cleanupListeners = () => {
      window.removeEventListener('wheel', handleUserCancel);
      window.removeEventListener('touchmove', handleUserCancel);
      window.removeEventListener('pointerdown', handleUserCancel);
      window.removeEventListener('keydown', handleKeyCancel);
    };

    const handleUserCancel = () => {
      if (cancelledRef.current) return;
      cancelledRef.current = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(startTimer);
      window.clearTimeout(bottomPauseTimer);
      cleanupListeners();
      setPhase('cancelled');
    };

    const handleKeyCancel = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        handleUserCancel();
      }
    };

    window.addEventListener('wheel', handleUserCancel, { passive: true });
    window.addEventListener('touchmove', handleUserCancel, { passive: true });
    window.addEventListener('pointerdown', handleUserCancel, { passive: true });
    window.addEventListener('keydown', handleKeyCancel, { passive: true });

    const stepFrame = (timestamp: number) => {
      if (cancelledRef.current) return;
      if (!scrollStartTime) scrollStartTime = timestamp;

      const elapsed = timestamp - scrollStartTime;
      const rawProgress = Math.min(1, elapsed / AUTO_SCROLL_DURATION_MS);
      const eased = easeInOutSine(rawProgress);

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      if (maxScroll > 0) {
        window.scrollTo({
          top: eased * maxScroll,
          behavior: 'instant' as ScrollBehavior,
        });
      }

      if (rawProgress < 1) {
        rafId = window.requestAnimationFrame(stepFrame);
      } else {
        setPhase('pausing');
        bottomPauseTimer = window.setTimeout(() => {
          if (cancelledRef.current) return;
          cleanupListeners();
          setPhase('complete');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, BOTTOM_PAUSE_MS);
      }
    };

    startTimer = window.setTimeout(() => {
      if (cancelledRef.current) return;
      rafId = window.requestAnimationFrame(stepFrame);
    }, SCROLL_START_DELAY_MS);

    return () => {
      cancelledRef.current = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(startTimer);
      window.clearTimeout(bottomPauseTimer);
      cleanupListeners();
    };
  }, [replayKey]);

  const isRetracted = phase === 'complete' || phase === 'cancelled';

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative overflow-x-hidden">
        <RoboticArmSwarmOverlay
          key={`swarm-${replayKey}`}
          retracted={isRetracted}
        />
        {children}
      </div>
    </MotionConfig>
  );
}

interface RoboticArmSwarmOverlayProps {
  retracted: boolean;
}

/**
 * 6-arm coordinated automated assembly bay mounted along the left & right
 * viewport edges (`fixed`, `pointer-events-none`, `z-30`).
 */
function RoboticArmSwarmOverlay({ retracted }: RoboticArmSwarmOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {ARM_SWARM.map((arm) => {
        const isLeft = arm.side === 'left';
        const offscreenX = isLeft ? '-115%' : '115%';
        const mobileRestX = isLeft ? '-6%' : '6%';

        return (
          <div key={arm.id}>
            {/* Desktop full-size arm */}
            <div
              className={`fixed ${isLeft ? 'left-0' : 'right-0'} ${arm.topClass} hidden -translate-y-1/2 md:block`}
            >
              <motion.div
                className={isLeft ? 'origin-left' : 'origin-right'}
                initial={{ x: offscreenX, opacity: 0 }}
                animate={
                  retracted
                    ? { x: offscreenX, opacity: 0 }
                    : { x: '0%', opacity: 0.94 }
                }
                transition={{
                  duration: retracted ? 0.45 : 0.42,
                  delay: retracted ? arm.delay * 0.25 : arm.delay * 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SingleArmSvg
                  side={arm.side}
                  active={!retracted}
                  delay={arm.delay}
                  cycleDuration={arm.cycleDuration}
                  reachX={arm.reachX}
                  className={arm.desktopSize}
                />
              </motion.div>
            </div>

            {/* Mobile compact edge-hugging mini-arm (w-14 opacity-80) */}
            <div
              className={`fixed ${isLeft ? 'left-0' : 'right-0'} ${arm.topClass} block -translate-y-1/2 md:hidden`}
            >
              <motion.div
                className={isLeft ? 'origin-left' : 'origin-right'}
                initial={{ x: offscreenX, opacity: 0 }}
                animate={
                  retracted
                    ? { x: offscreenX, opacity: 0 }
                    : { x: mobileRestX, opacity: 0.8 }
                }
                transition={{
                  duration: retracted ? 0.4 : 0.38,
                  delay: retracted ? arm.delay * 0.2 : arm.delay * 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SingleArmSvg
                  side={arm.side}
                  active={!retracted}
                  delay={arm.delay}
                  cycleDuration={arm.cycleDuration}
                  reachX={Math.round(arm.reachX * 0.6)}
                  className="h-14 w-14"
                />
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface SingleArmSvgProps {
  side: 'left' | 'right';
  active: boolean;
  delay: number;
  cycleDuration: number;
  reachX: number;
  className?: string;
}

function SingleArmSvg({
  side,
  active,
  delay,
  cycleDuration,
  reachX,
  className,
}: SingleArmSvgProps) {
  const isRight = side === 'right';

  return (
    <div className={`${className ?? ''} ${isRight ? '-scale-x-100' : ''}`}>
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_20px_rgba(0,255,157,0.48)]"
      >
        {/* Wall mount rail */}
        <rect
          x="0"
          y="46"
          width="16"
          height="88"
          rx="4"
          fill="#161621"
          stroke="#00ff9d"
          strokeOpacity="0.85"
          strokeWidth="2"
        />
        <line
          x1="8"
          y1="54"
          x2="8"
          y2="126"
          stroke="#00ff9d"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="5 5"
        />

        {/* Upper arm strut */}
        <g>
          <path
            d="M16 77 L99 47 L105 62 L22 97 Z"
            fill="#1f2030"
            stroke="#00ff9d"
            strokeOpacity="0.48"
            strokeWidth="1.6"
          />
          <line
            x1="28"
            y1="82"
            x2="95"
            y2="56"
            stroke="#00ff9d"
            strokeOpacity="0.9"
            strokeWidth="2"
          />
          <line
            x1="18"
            y1="109"
            x2="89"
            y2="68"
            stroke="#a1a1aa"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Articulated forearm & laser/gripper tip */}
        <motion.g
          style={{ transformOrigin: '100px 55px' }}
          animate={
            active
              ? {
                  rotate: [-7, 9, -4, 11, -7],
                  x: [0, reachX, 2, reachX + 3, 0],
                }
              : { rotate: -8, x: 0 }
          }
          transition={
            active
              ? {
                  duration: cycleDuration,
                  delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.3 }
          }
        >
          <path
            d="M96 47 L193 79 L188 95 L92 64 Z"
            fill="#191b28"
            stroke="#00ff9d"
            strokeOpacity="0.52"
            strokeWidth="1.6"
          />
          <line
            x1="104"
            y1="56"
            x2="181"
            y2="82"
            stroke="#00ff9d"
            strokeWidth="2.2"
          />

          <g transform="translate(190, 87)">
            <rect
              x="-8"
              y="-11"
              width="20"
              height="22"
              rx="4"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="2"
            />

            {/* Upper claw jaw */}
            <motion.path
              d="M12 -6 L35 -19 L49 -9 L33 -11 L14 -1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="1.75"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px -4px' }}
              animate={active ? { rotate: [-6, 12, -16, -6] } : { rotate: -4 }}
              transition={
                active
                  ? {
                      duration: 0.9,
                      delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.25 }
              }
            />

            {/* Lower claw jaw */}
            <motion.path
              d="M12 6 L35 19 L49 9 L33 11 L14 1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="1.75"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px 4px' }}
              animate={active ? { rotate: [6, -12, 16, 6] } : { rotate: 4 }}
              transition={
                active
                  ? {
                      duration: 0.9,
                      delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.25 }
              }
            />

            {/* Short laser-writer beam extending inward while welding */}
            <motion.line
              x1="46"
              y1="0"
              x2="68"
              y2="0"
              stroke="#00ff9d"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={
                active
                  ? {
                      opacity: [0, 0.9, 0.1, 0],
                      scaleX: [0.1, 1.15, 0.4, 0.1],
                    }
                  : { opacity: 0, scaleX: 0 }
              }
              style={{ transformOrigin: '46px 0px' }}
              transition={
                active
                  ? {
                      duration: 0.9,
                      delay: delay + 0.1,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }
                  : { duration: 0.2 }
              }
            />

            {/* Gripper weld spark starburst */}
            <motion.g
              transform="translate(47, 0)"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={
                active
                  ? {
                      opacity: [0, 1, 0.15, 0],
                      scale: [0.25, 1.8, 0.65, 0.25],
                    }
                  : { opacity: 0, scale: 0.2 }
              }
              transition={
                active
                  ? {
                      duration: 0.9,
                      delay: delay + 0.1,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }
                  : { duration: 0.2 }
              }
            >
              <circle cx="0" cy="0" r="12" fill="#00ff9d" opacity="0.34" />
              <circle cx="0" cy="0" r="17" stroke="#00ff9d" strokeWidth="1.4" opacity="0.6" />
              <circle cx="0" cy="0" r="4.2" fill="#ecfdf5" />
              <line x1="-19" y1="0" x2="19" y2="0" stroke="#00ff9d" strokeWidth="2.1" strokeLinecap="round" />
              <line x1="0" y1="-19" x2="0" y2="19" stroke="#00ff9d" strokeWidth="2.1" strokeLinecap="round" />
              <line x1="-12" y1="-12" x2="12" y2="12" stroke="#a7f3d0" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="12" y1="-12" x2="-12" y2="12" stroke="#a7f3d0" strokeWidth="1.6" strokeLinecap="round" />
            </motion.g>
          </g>

          {/* Elbow servo node */}
          <circle cx="100" cy="55" r="11" fill="#111118" stroke="#00ff9d" strokeOpacity="0.85" strokeWidth="2" />
          <motion.circle
            cx="100"
            cy="55"
            r="5"
            fill="#00ff9d"
            animate={
              active
                ? { opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }
                : { opacity: 0.5, scale: 1 }
            }
            transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Shoulder servo node */}
        <circle cx="17" cy="88" r="12" fill="#111118" stroke="#00ff9d" strokeOpacity="0.9" strokeWidth="2" />
        <motion.circle
          cx="17"
          cy="88"
          r="5.2"
          fill="#00ff9d"
          animate={
            active
              ? { opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }
              : { opacity: 0.5, scale: 1 }
          }
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

export interface DropBlockProps {
  /** Stagger index determining deterministic origin scatter & wave delay */
  index?: number;
  /** Optional custom desktop tilt override */
  tilt?: number;
  /** Use whileInView for lower cards so each snaps in as it scrolls past the arms */
  inView?: boolean;
  /** Additional grid/layout classes */
  className?: string;
  children: ReactNode;
}

/**
 * Starts every card hidden/scattered from origin (`opacity: 0`, `scale: 0.72`,
 * `x: ±40..120`, `y: -80..+60`, `rotate: ±8..18°`), springs cleanly into its
 * exact grid slot, and flashes a neon-emerald border + write-line on lock.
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
    ? Math.min((index % 3) * 0.085, 0.25)
    : Math.min(index * 0.11, 0.55);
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

  const flashTrigger = inView
    ? {
        whileInView: { opacity: [0, 0.92, 0] },
        viewport: { once: true, amount: 'some' as const },
      }
    : {
        animate: { opacity: [0, 0.92, 0] },
      };

  const writeLineTrigger = inView
    ? {
        whileInView: { scaleX: [0, 1, 0], opacity: [0, 1, 0] },
        viewport: { once: true, amount: 'some' as const },
      }
    : {
        animate: { scaleX: [0, 1, 0], opacity: [0, 1, 0] },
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

      {/* Brief neon-emerald border lock flash & top laser write-line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
      >
        <motion.div
          className="absolute inset-0 rounded-2xl border border-neon/85 shadow-[inset_0_0_22px_rgba(0,255,157,0.22)]"
          initial={{ opacity: 0 }}
          {...flashTrigger}
          transition={{
            duration: 0.54,
            delay: lockFlashDelay,
            ease: 'easeOut',
          }}
        />
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-neon shadow-[0_0_12px_#00ff9d]"
          initial={{ scaleX: 0, opacity: 0 }}
          {...writeLineTrigger}
          transition={{
            duration: 0.48,
            delay: lockFlashDelay,
            ease: 'easeOut',
          }}
        />
      </div>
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
