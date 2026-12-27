'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

type BuildPhase = 'building' | 'pausing' | 'complete' | 'cancelled';

const BUILD_STEP_LABELS = [
  '[01/04] Spinning up layout grid...',
  '[02/04] Robotic arms placing Bento modules...',
  '[03/04] Mounting projects & Offenso tracks...',
  '[04/04] Build complete — TK9157 online.',
] as const;

const SCROLL_START_DELAY_MS = 280;
const AUTO_SCROLL_DURATION_MS = 4400;
const BOTTOM_PAUSE_MS = 420;
const HUD_COMPLETE_HOLD_MS = 950;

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

interface RoboticAssemblyStageProps {
  replayKey: number;
  children: ReactNode;
}

/**
 * Live assembly-line orchestrator:
 * - Resets to top on every reload / Replay click
 * - Smoothly auto-scrolls top -> bottom via requestAnimationFrame (~4.4s)
 * - Cancels instantly if the user manually scrolls or interacts
 * - Keeps fixed left/right robotic arms anchored vertically at center
 *   so cards pass through them, drop, balance, and get welded
 * - Pauses briefly at bottom, retracts arms, hides HUD, scrolls back to top
 */
export function RoboticAssemblyStage({
  replayKey,
  children,
}: RoboticAssemblyStageProps) {
  const [phase, setPhase] = useState<BuildPhase>('building');
  const [progress, setProgress] = useState(0);
  const [hudVisible, setHudVisible] = useState(true);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    setPhase('building');
    setProgress(0);
    setHudVisible(true);

    // Jump straight to top before starting the conveyor pass
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let rafId = 0;
    let startTimer = 0;
    let bottomPauseTimer = 0;
    let hudHideTimer = 0;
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
      window.clearTimeout(hudHideTimer);
      cleanupListeners();
      setPhase('cancelled');
      setHudVisible(false);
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

      setProgress(rawProgress);

      if (rawProgress < 1) {
        rafId = window.requestAnimationFrame(stepFrame);
      } else {
        // Reached bottom — pause briefly so Footer finishes locking in
        setPhase('pausing');
        bottomPauseTimer = window.setTimeout(() => {
          if (cancelledRef.current) return;
          cleanupListeners();
          setPhase('complete');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          hudHideTimer = window.setTimeout(() => {
            setHudVisible(false);
          }, HUD_COMPLETE_HOLD_MS);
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
      window.clearTimeout(hudHideTimer);
      cleanupListeners();
    };
  }, [replayKey]);

  const isRetracted = phase === 'complete' || phase === 'cancelled';

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative overflow-x-hidden">
        <AgenticBuildHud
          visible={hudVisible}
          phase={phase}
          progress={progress}
        />
        <RoboticArmsOverlay
          key={`arms-${replayKey}`}
          retracted={isRetracted}
        />
        {children}
      </div>
    </MotionConfig>
  );
}

interface AgenticBuildHudProps {
  visible: boolean;
  phase: BuildPhase;
  progress: number;
}

/**
 * Top-center floating status pill synced directly with the auto-scroll
 * assembly progress and fading out cleanly once the build completes.
 */
function AgenticBuildHud({
  visible,
  phase,
  progress,
}: AgenticBuildHudProps) {
  let stepIndex = 0;
  if (phase === 'complete') {
    stepIndex = 3;
  } else if (progress >= 0.64) {
    stepIndex = 2;
  } else if (progress >= 0.28) {
    stepIndex = 1;
  }

  const label = BUILD_STEP_LABELS[stepIndex] ?? BUILD_STEP_LABELS[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -16, x: '-50%', scale: 0.94 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: -12, x: '-50%', scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed left-1/2 top-[72px] z-40 w-[calc(100vw-2rem)] max-w-md rounded-2xl border border-neon/55 bg-obsidian/92 px-4 py-2.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.9),0_0_28px_rgba(0,255,157,0.28)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs">
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_10px_#00ff9d]" />
            </span>

            <motion.span
              key={label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`truncate font-medium ${
                stepIndex === 3 ? 'text-neon' : 'text-zinc-100'
              }`}
            >
              {label}
            </motion.span>
          </div>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-neon-dim via-neon to-emerald-200 shadow-[0_0_12px_#00ff9d] transition-transform duration-100 ease-linear"
              style={{
                transform: `scaleX(${phase === 'complete' ? 1 : Math.max(0.03, progress)})`,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface RoboticArmsOverlayProps {
  retracted: boolean;
}

/**
 * Steady fixed-anchor articulated SVG robotic arms centered vertically
 * on the viewport (`fixed top-1/2 -translate-y-1/2`). Only the forearms
 * and grippers reach inward slightly to weld passing cards; base mounts
 * never sweep up and down.
 */
function RoboticArmsOverlay({ retracted }: RoboticArmsOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* ==================== LEFT ARM (FIXED VERTICAL CENTER) ==================== */}
      <div className="fixed left-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={
            retracted
              ? { x: '-115%', opacity: 0 }
              : { x: '0%', opacity: 1 }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <SingleArmSvg
            side="left"
            active={!retracted}
            className="h-56 w-64 lg:h-64 lg:w-80"
          />
        </motion.div>
      </div>

      {/* Mobile compact mini-arm hugging left edge */}
      <div className="fixed left-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={
            retracted
              ? { x: '-115%', opacity: 0 }
              : { x: '-6%', opacity: 0.82 }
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

      {/* ==================== RIGHT ARM (FIXED VERTICAL CENTER) ==================== */}
      <div className="fixed right-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={
            retracted
              ? { x: '115%', opacity: 0 }
              : { x: '0%', opacity: 1 }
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
            className="h-56 w-64 lg:h-64 lg:w-80"
          />
        </motion.div>
      </div>

      {/* Mobile compact mini-arm hugging right edge */}
      <div className="fixed right-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={
            retracted
              ? { x: '115%', opacity: 0 }
              : { x: '6%', opacity: 0.82 }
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
        className="h-full w-full drop-shadow-[0_0_24px_rgba(0,255,157,0.58)]"
      >
        {/* Steady wall-mounted base rail */}
        <rect
          x="0"
          y="44"
          width="18"
          height="92"
          rx="5"
          fill="#161621"
          stroke="#00ff9d"
          strokeOpacity="0.9"
          strokeWidth="2"
        />
        <line
          x1="9"
          y1="52"
          x2="9"
          y2="128"
          stroke="#00ff9d"
          strokeOpacity="0.6"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />

        {/* Steady upper arm strut */}
        <g>
          <path
            d="M18 76 L100 46 L106 62 L24 98 Z"
            fill="#1f2030"
            stroke="#00ff9d"
            strokeOpacity="0.5"
            strokeWidth="1.75"
          />
          <line
            x1="28"
            y1="81"
            x2="96"
            y2="55"
            stroke="#00ff9d"
            strokeOpacity="0.95"
            strokeWidth="2.2"
          />
          <line
            x1="20"
            y1="110"
            x2="90"
            y2="68"
            stroke="#a1a1aa"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Articulated forearm reaching inward subtly as cards pass */}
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
            d="M96 46 L194 79 L188 96 L92 64 Z"
            fill="#191b28"
            stroke="#00ff9d"
            strokeOpacity="0.55"
            strokeWidth="1.75"
          />
          <line
            x1="104"
            y1="56"
            x2="182"
            y2="82"
            stroke="#00ff9d"
            strokeWidth="2.4"
          />

          {/* Wrist & animated gripper jaws */}
          <g transform="translate(190, 87)">
            <rect
              x="-8"
              y="-12"
              width="21"
              height="24"
              rx="4"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="2"
            />

            {/* Upper claw jaw */}
            <motion.path
              d="M13 -6 L36 -20 L51 -9 L34 -12 L15 -1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="2"
              strokeLinejoin="round"
              style={{ transformOrigin: '13px -4px' }}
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
              d="M13 6 L36 20 L51 9 L34 12 L15 1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="2"
              strokeLinejoin="round"
              style={{ transformOrigin: '13px 4px' }}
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
              transform="translate(48, 0)"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={
                active
                  ? {
                      opacity: [0, 1, 0.15, 0],
                      scale: [0.25, 1.9, 0.7, 0.25],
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
              <circle cx="0" cy="0" r="14" fill="#00ff9d" opacity="0.35" />
              <circle cx="0" cy="0" r="19" stroke="#00ff9d" strokeWidth="1.5" opacity="0.65" />
              <circle cx="0" cy="0" r="5" fill="#ecfdf5" />
              <line x1="-22" y1="0" x2="22" y2="0" stroke="#00ff9d" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="-22" x2="0" y2="22" stroke="#00ff9d" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#a7f3d0" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="14" y1="-14" x2="-14" y2="14" stroke="#a7f3d0" strokeWidth="1.8" strokeLinecap="round" />
            </motion.g>
          </g>

          {/* Elbow servo node */}
          <circle cx="100" cy="55" r="12" fill="#111118" stroke="#00ff9d" strokeOpacity="0.85" strokeWidth="2.2" />
          <motion.circle
            cx="100"
            cy="55"
            r="5.5"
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
        <circle cx="18" cy="88" r="13.5" fill="#111118" stroke="#00ff9d" strokeOpacity="0.9" strokeWidth="2.2" />
        <motion.circle
          cx="18"
          cy="88"
          r="6"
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
  /** Stagger index determining sequential build order */
  index?: number;
  /** Desktop tilt angle in degrees (halved automatically on mobile) */
  tilt?: number;
  /** Use whileInView for cards further down the page as they scroll past the arms */
  inView?: boolean;
  /** Additional grid/layout classes */
  className?: string;
  children: ReactNode;
}

/**
 * Drops a Bento card/box from above its slot using spring physics,
 * briefly balances/wobbles like weight landing on a shelf, then flashes
 * a bright emerald scanline & weld border glow as it locks into place.
 */
export function DropBlock({
  index = 0,
  tilt,
  inView = false,
  className = '',
  children,
}: DropBlockProps) {
  const isMobile = useIsMobileViewport();

  const defaultTilt = index % 2 === 0 ? -5 : 5;
  const desktopTilt = tilt ?? defaultTilt;
  const effectiveTilt = isMobile ? desktopTilt * 0.5 : desktopTilt;
  const dropOffset = isMobile ? -60 : -120;
  const baseDelay = inView
    ? Math.min((index % 3) * 0.1, 0.25)
    : Math.min(index * 0.14, 0.6);
  const weldDelay = baseDelay + 0.16;

  const targetState = {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: [effectiveTilt, -effectiveTilt * 0.4, effectiveTilt * 0.1, 0],
  };

  const transition = {
    y: {
      type: 'spring' as const,
      stiffness: 165,
      damping: 14,
      mass: 1.05,
      delay: baseDelay,
    },
    scale: {
      type: 'spring' as const,
      stiffness: 185,
      damping: 16,
      mass: 1,
      delay: baseDelay,
    },
    opacity: {
      duration: 0.26,
      delay: baseDelay,
      ease: 'easeOut' as const,
    },
    rotate: {
      duration: 0.66,
      delay: baseDelay + 0.06,
      times: [0, 0.45, 0.76, 1],
      ease: 'easeOut' as const,
    },
  };

  const weldAnimation = inView
    ? {
        whileInView: { opacity: [0, 1, 0] },
        viewport: { once: true, amount: 'some' as const },
      }
    : {
        animate: { opacity: [0, 1, 0] },
      };

  const scanAnimation = inView
    ? {
        whileInView: { y: ['-120%', '340%'], opacity: [0, 1, 0] },
        viewport: { once: true, amount: 'some' as const },
      }
    : {
        animate: { y: ['-120%', '340%'], opacity: [0, 1, 0] },
      };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{
        opacity: 0,
        y: dropOffset,
        rotate: effectiveTilt,
        scale: 0.96,
      }}
      {...(inView
        ? {
            whileInView: targetState,
            viewport: { once: true, amount: 'some' as const },
          }
        : {
            animate: targetState,
          })}
      transition={transition}
    >
      {children}

      {/* Weld lock flash: emerald border pulse + top-to-bottom scanline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
      >
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-neon/85 shadow-[inset_0_0_24px_rgba(0,255,157,0.3)]"
          initial={{ opacity: 0 }}
          {...weldAnimation}
          transition={{
            duration: 0.58,
            delay: weldDelay,
            ease: 'easeOut',
          }}
        />
        <motion.div
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-neon/35 to-transparent"
          initial={{ y: '-120%', opacity: 0 }}
          {...scanAnimation}
          transition={{
            duration: 0.54,
            delay: weldDelay,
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
  /** Delay in seconds so buttons pop in right after their parent card locks */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Crisp fade-out → fade-in popup entrance for action buttons and badges,
 * with a tactile hover/tap dip + pop pulse for mouse and mobile touch.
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
        opacity: [1, 0.85, 1],
        scale: 1.045,
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      whileTap={{
        opacity: 0.85,
        scale: 0.94,
        transition: { duration: 0.1 },
      }}
      transition={{
        duration: 0.38,
        delay,
        times: [0, 0.65, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.span>
  );
}
