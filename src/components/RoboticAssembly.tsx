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
 * Wraps Visual Mode in overflow-x-hidden and renders the articulated
 * left/right neon-emerald SVG robotic arms fixed at vertical center.
 * No auto-scroll, no drone icons — pure blank-canvas origin rebuild.
 */
export function RoboticAssemblyStage({
  replayKey = 0,
  children,
}: RoboticAssemblyStageProps) {
  return (
    <MotionConfig reducedMotion="never">
      <div className="relative overflow-x-hidden">
        <RoboticArmsOverlay key={`arms-${replayKey}`} />
        {children}
      </div>
    </MotionConfig>
  );
}

/**
 * Sleek, minimal neon-emerald & zinc articulated SVG robotic arms fixed
 * at vertical center (`fixed top-1/2 -translate-y-1/2`, pointer-events-none).
 * Reach inward in sync with the origin-rebuild wave, flash weld sparks as
 * waves lock in, and retract smoothly off-screen once finished.
 */
function RoboticArmsOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* ==================== LEFT ARM ==================== */}
      {/* Desktop full-size arm */}
      <div className="fixed left-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={{
            x: ['-115%', '2%', '-4%', '6%', '-2%', '-115%'],
            opacity: [0, 0.96, 0.96, 0.96, 0.92, 0],
          }}
          transition={{
            duration: 2.9,
            times: [0, 0.16, 0.36, 0.58, 0.8, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg side="left" className="h-52 w-60 lg:h-60 lg:w-72" />
        </motion.div>
      </div>

      {/* Mobile compact edge-hugging mini-arm */}
      <div className="fixed left-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-left"
          initial={{ x: '-115%', opacity: 0 }}
          animate={{
            x: ['-115%', '-6%', '-14%', '-4%', '-115%'],
            opacity: [0, 0.8, 0.8, 0.78, 0],
          }}
          transition={{
            duration: 2.75,
            times: [0, 0.18, 0.45, 0.74, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg side="left" className="h-16 w-16" />
        </motion.div>
      </div>

      {/* ==================== RIGHT ARM ==================== */}
      {/* Desktop full-size arm */}
      <div className="fixed right-0 top-1/2 hidden -translate-y-1/2 md:block">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={{
            x: ['115%', '-2%', '4%', '-6%', '2%', '115%'],
            opacity: [0, 0.96, 0.96, 0.96, 0.92, 0],
          }}
          transition={{
            duration: 2.95,
            delay: 0.08,
            times: [0, 0.16, 0.36, 0.58, 0.8, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg side="right" className="h-52 w-60 lg:h-60 lg:w-72" />
        </motion.div>
      </div>

      {/* Mobile compact edge-hugging mini-arm */}
      <div className="fixed right-0 top-1/2 block -translate-y-1/2 md:hidden">
        <motion.div
          className="origin-right"
          initial={{ x: '115%', opacity: 0 }}
          animate={{
            x: ['115%', '6%', '14%', '4%', '115%'],
            opacity: [0, 0.8, 0.8, 0.78, 0],
          }}
          transition={{
            duration: 2.8,
            delay: 0.06,
            times: [0, 0.18, 0.45, 0.74, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SingleArmSvg side="right" className="h-16 w-16" />
        </motion.div>
      </div>
    </div>
  );
}

interface SingleArmSvgProps {
  side: 'left' | 'right';
  className?: string;
}

function SingleArmSvg({ side, className }: SingleArmSvgProps) {
  const isRight = side === 'right';
  const delayBase = isRight ? 0.08 : 0;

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

        {/* Upper arm strut */}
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

        {/* Articulated forearm & gripper */}
        <motion.g
          style={{ transformOrigin: '100px 55px' }}
          animate={{ rotate: [-8, 12, -5, 11, -9], x: [0, 8, 2, 10, 0] }}
          transition={{
            duration: 2.7,
            delay: delayBase,
            ease: [0.22, 1, 0.36, 1],
          }}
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
              animate={{ rotate: [-6, 12, -16, 10, -5] }}
              transition={{
                duration: 2.6,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Lower claw jaw */}
            <motion.path
              d="M12 6 L35 19 L49 9 L33 11 L14 1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="1.8"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px 4px' }}
              animate={{ rotate: [6, -12, 16, -10, 5] }}
              transition={{
                duration: 2.6,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Gripper weld spark starburst synced to lock waves */}
            <motion.g
              transform="translate(47, 0)"
              initial={{ opacity: 0, scale: 0.25 }}
              animate={{
                opacity: [0, 1, 0.1, 1, 0.12, 0.95, 0],
                scale: [0.25, 1.8, 0.35, 2.0, 0.4, 1.65, 0.2],
              }}
              transition={{
                duration: 2.45,
                delay: delayBase + 0.22,
                ease: 'easeOut',
              }}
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
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }}
            transition={{ duration: 0.9, repeat: 3, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Shoulder servo node */}
        <circle cx="17.5" cy="88" r="12.5" fill="#111118" stroke="#00ff9d" strokeOpacity="0.9" strokeWidth="2" />
        <motion.circle
          cx="17.5"
          cy="88"
          r="5.5"
          fill="#00ff9d"
          animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }}
          transition={{ duration: 0.95, repeat: 3, ease: 'easeInOut' }}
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
  /** Use whileInView for lower cards so every card snaps in as the user scrolls */
  inView?: boolean;
  /** Additional grid/layout classes */
  className?: string;
  children: ReactNode;
}

/**
 * Starts every card hidden/scattered from origin (`opacity: 0`, `scale: 0.72`,
 * `x: ±40..120`, `y: -80..+60`, `rotate: ±8..18°`), springs cleanly into its
 * exact grid slot, and flashes a subtle neon-emerald border pulse on lock.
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
