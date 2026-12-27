'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';

type BuildPhase = 'building' | 'pausing' | 'complete' | 'cancelled';

const SCROLL_START_DELAY_MS = 280;
const AUTO_SCROLL_DURATION_MS = 4900;
const BOTTOM_PAUSE_MS = 420;

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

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

interface RoboticAssemblyStageProps {
  replayKey?: number;
  children: ReactNode;
}

/**
 * Blank-start auto-scroll origin rebuild orchestrator:
 * - Resets immediately to top (`behavior: "instant"`) on reload & Replay
 * - Auto-scrolls top -> bottom via requestAnimationFrame (~4.9s)
 * - Cancels instantly on manual wheel/touchmove/pointerdown/scroll keys
 * - Keeps left/right SVG robotic arms steady at vertical center welding
 * - Pauses ~420ms at bottom, retracts arms, smoothly scrolls back to top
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
        <RoboticArmsOverlay
          key={`arms-${replayKey}`}
          retracted={isRetracted}
        />
        {children}
      </div>
    </MotionConfig>
  );
}

interface RoboticArmsOverlayProps {
  retracted: boolean;
}

/**
 * Steady fixed-center articulated SVG robotic arms (`fixed top-1/2 -translate-y-1/2`).
 * Base mounts never sweep vertically; forearms & grippers articulate inward
 * with neon-emerald weld sparks while the page scrolls past, then retract.
 */
function RoboticArmsOverlay({ retracted }: RoboticArmsOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* ==================== LEFT ARM ==================== */}
      <div className="fixed left-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={
            retracted ? { x: '-115%', opacity: 0 } : { x: '0%', opacity: 0.96 }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <SingleArmSvg
            side="left"
            active={!retracted}
            className="h-52 w-60 lg:h-60 lg:w-72"
          />
        </motion.div>
      </div>

      {/* Mobile compact edge-hugging mini-arm */}
      <div className="fixed left-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={
            retracted ? { x: '-115%', opacity: 0 } : { x: '-6%', opacity: 0.8 }
          }
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SingleArmSvg
            side="left"
            active={!retracted}
            className="h-16 w-16"
          />
        </motion.div>
      </div>

      {/* ==================== RIGHT ARM ==================== */}
      <div className="fixed right-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={
            retracted ? { x: '115%', opacity: 0 } : { x: '0%', opacity: 0.96 }
          }
          transition={{
            duration: 0.48,
            delay: retracted ? 0.05 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg
            side="right"
            active={!retracted}
            className="h-52 w-60 lg:h-60 lg:w-72"
          />
        </motion.div>
      </div>

      {/* Mobile compact edge-hugging mini-arm */}
      <div className="fixed right-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={
            retracted ? { x: '115%', opacity: 0 } : { x: '6%', opacity: 0.8 }
          }
          transition={{
            duration: 0.45,
            delay: retracted ? 0.04 : 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg
            side="right"
            active={!retracted}
            className="h-16 w-16"
          />
        </motion.div>
      </div>
    </div>
  );
}

interface SingleArmSvgProps {
  side: 'left' | 'right';
  active: boolean;
  className?: string;
}

function SingleArmSvg({ side, active, className }: SingleArmSvgProps) {
  const isRight = side === 'right';
  const phaseDelay = isRight ? 0.2 : 0;

  return (
    <div className={`${className ?? ''} ${isRight ? '-scale-x-100' : ''}`}>
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_22px_rgba(0,255,157,0.52)]"
      >
        {/* Fixed wall-mounted rail */}
        <rect
          x="0"
          y="46"
          width="17"
          height="88"
          rx="5"
          fill="#161621"
          stroke="#00ff9d"
          strokeOpacity="0.85"
          strokeWidth="2"
        />
        <line
          x1="8.5"
          y1="54"
          x2="8.5"
          y2="126"
          stroke="#00ff9d"
          strokeOpacity="0.55"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />

        {/* Steady upper arm strut */}
        <g>
          <path
            d="M17 77 L99 47 L105 62 L23 97 Z"
            fill="#1f2030"
            stroke="#00ff9d"
            strokeOpacity="0.5"
            strokeWidth="1.75"
          />
          <line
            x1="28"
            y1="82"
            x2="95"
            y2="56"
            stroke="#00ff9d"
            strokeOpacity="0.92"
            strokeWidth="2"
          />
          <line
            x1="19"
            y1="109"
            x2="89"
            y2="68"
            stroke="#a1a1aa"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
        </g>

        {/* Articulated forearm reaching inward subtly */}
        <motion.g
          style={{ transformOrigin: '100px 55px' }}
          animate={
            active
              ? { rotate: [-6, 10, -4, 12, -6], x: [0, 8, 2, 10, 0] }
              : { rotate: -8, x: 0 }
          }
          transition={
            active
              ? {
                  duration: 1.45,
                  delay: phaseDelay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.35 }
          }
        >
          <path
            d="M96 47 L193 79 L188 95 L92 64 Z"
            fill="#191b28"
            stroke="#00ff9d"
            strokeOpacity="0.55"
            strokeWidth="1.75"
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
              strokeWidth="1.8"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px -4px' }}
              animate={active ? { rotate: [-6, 12, -16, -6] } : { rotate: -4 }}
              transition={
                active
                  ? {
                      duration: 0.95,
                      delay: phaseDelay,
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
              strokeWidth="1.8"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px 4px' }}
              animate={active ? { rotate: [6, -12, 16, 6] } : { rotate: 4 }}
              transition={
                active
                  ? {
                      duration: 0.95,
                      delay: phaseDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.25 }
              }
            />

            {/* Repeating weld spark starburst at gripper tip */}
            <motion.g
              transform="translate(47, 0)"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={
                active
                  ? {
                      opacity: [0, 1, 0.15, 0],
                      scale: [0.25, 1.85, 0.65, 0.25],
                    }
                  : { opacity: 0, scale: 0.2 }
              }
              transition={
                active
                  ? {
                      duration: 0.95,
                      delay: phaseDelay + 0.12,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }
                  : { duration: 0.2 }
              }
            >
              <circle cx="0" cy="0" r="13" fill="#00ff9d" opacity="0.34" />
              <circle cx="0" cy="0" r="18" stroke="#00ff9d" strokeWidth="1.5" opacity="0.6" />
              <circle cx="0" cy="0" r="4.5" fill="#ecfdf5" />
              <line x1="-20" y1="0" x2="20" y2="0" stroke="#00ff9d" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="0" y1="-20" x2="0" y2="20" stroke="#00ff9d" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="-13" y1="-13" x2="13" y2="13" stroke="#a7f3d0" strokeWidth="1.7" strokeLinecap="round" />
              <line x1="13" y1="-13" x2="-13" y2="13" stroke="#a7f3d0" strokeWidth="1.7" strokeLinecap="round" />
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
        <circle cx="17.5" cy="88" r="12.5" fill="#111118" stroke="#00ff9d" strokeOpacity="0.9" strokeWidth="2" />
        <motion.circle
          cx="17.5"
          cy="88"
          r="5.5"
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
 * exact grid slot, and flashes a brief neon-emerald border pulse on lock.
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
  const lockFlashDelay = baseDelay + 0.28;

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

      {/* Brief neon-emerald border lock flash */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-neon/85 shadow-[inset_0_0_22px_rgba(0,255,157,0.22)]"
        initial={{ opacity: 0 }}
        {...(inView
          ? {
              whileInView: { opacity: [0, 0.9, 0] },
              viewport: { once: true, amount: 'some' as const },
            }
          : {
              animate: { opacity: [0, 0.9, 0] },
            })}
        transition={{
          duration: 0.54,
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
