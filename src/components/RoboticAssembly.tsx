'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

const BUILD_STEPS = [
  { text: '[01/04] Spinning up layout grid...', atMs: 0 },
  { text: '[02/04] Robotic arms placing Bento modules...', atMs: 1200 },
  { text: '[03/04] Mounting projects & Offenso tracks...', atMs: 2650 },
  { text: '[04/04] Build complete — TK9157 online.', atMs: 4100 },
] as const;

const HUD_HIDE_AFTER_MS = 5150;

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
 * Always plays the live robotic arm build sequence on every mount/reload
 * and whenever Replay is clicked. Uses MotionConfig reducedMotion="never"
 * so neither SSR nor OS animation flags swallow the build sequence.
 */
export function RoboticAssemblyStage({
  replayKey,
  children,
}: RoboticAssemblyStageProps) {
  return (
    <MotionConfig reducedMotion="never">
      <div className="relative overflow-x-hidden">
        <AgenticBuildHud key={`hud-${replayKey}`} />
        <RoboticArmsOverlay key={`arms-${replayKey}`} />
        {children}
      </div>
    </MotionConfig>
  );
}

/**
 * Top-center floating status pill cycling through the 4 agentic build
 * steps with a pulsing emerald dot and GPU-accelerated progress bar.
 */
function AgenticBuildHud() {
  const [stepIndex, setStepIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timers: number[] = [];

    BUILD_STEPS.forEach((step, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setStepIndex(idx);
        }, step.atMs)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setVisible(false);
      }, HUD_HIDE_AFTER_MS)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const currentStep = BUILD_STEPS[stepIndex] ?? BUILD_STEPS[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -16, x: '-50%', scale: 0.94 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: -12, x: '-50%', scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed left-1/2 top-[72px] z-40 w-[calc(100vw-2rem)] max-w-md rounded-2xl border border-neon/55 bg-obsidian/92 px-4 py-2.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.9),0_0_28px_rgba(0,255,157,0.28)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs">
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_10px_#00ff9d]" />
            </span>

            <motion.span
              key={currentStep.text}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`truncate font-medium ${
                stepIndex === BUILD_STEPS.length - 1
                  ? 'text-neon'
                  : 'text-zinc-100'
              }`}
            >
              {currentStep.text}
            </motion.span>
          </div>

          {/* Smooth GPU progress bar (scaleX only) */}
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-neon-dim via-neon to-emerald-200 shadow-[0_0_12px_#00ff9d]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 4.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Full ~5-second articulated SVG robotic arm sweep down the viewport.
 * Full-size on desktop (md+) and compact edge-hugging mini-arms (w-16)
 * on mobile so they never block taps or text.
 */
function RoboticArmsOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* ==================== LEFT ARM ==================== */}
      {/* Desktop full-size arm (~5.0s vertical sweep) */}
      <motion.div
        className="absolute left-0 top-[10vh] hidden origin-left md:block"
        initial={{ x: '-105%', y: 0, opacity: 0 }}
        animate={{
          x: ['-105%', '10%', '0%', '14%', '2%', '12%', '0%', '-112%'],
          y: [0, 0, 120, 230, 340, 440, 220, 80],
          opacity: [0, 1, 1, 1, 1, 1, 0.94, 0],
        }}
        transition={{
          duration: 5.0,
          times: [0, 0.1, 0.26, 0.42, 0.58, 0.74, 0.88, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="left" className="h-56 w-64 lg:h-64 lg:w-80" />
      </motion.div>

      {/* Mobile compact edge-hugging mini-arm (w-16, non-blocking) */}
      <motion.div
        className="absolute left-0 top-[14vh] block origin-left md:hidden"
        initial={{ x: '-105%', y: 0, opacity: 0 }}
        animate={{
          x: ['-105%', '0%', '-10%', '4%', '-8%', '2%', '-112%'],
          y: [0, 10, 110, 220, 340, 180, 40],
          opacity: [0, 0.9, 0.9, 0.9, 0.9, 0.82, 0],
        }}
        transition={{
          duration: 4.85,
          times: [0, 0.12, 0.28, 0.46, 0.66, 0.84, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="left" className="h-16 w-16" />
      </motion.div>

      {/* ==================== RIGHT ARM ==================== */}
      {/* Desktop full-size arm (~5.15s vertical sweep) */}
      <motion.div
        className="absolute right-0 top-[14vh] hidden origin-right md:block"
        initial={{ x: '105%', y: 0, opacity: 0 }}
        animate={{
          x: ['105%', '-10%', '0%', '-14%', '-2%', '-12%', '0%', '112%'],
          y: [0, 20, 150, 270, 370, 470, 250, 90],
          opacity: [0, 1, 1, 1, 1, 1, 0.94, 0],
        }}
        transition={{
          duration: 5.15,
          delay: 0.12,
          times: [0, 0.1, 0.26, 0.42, 0.58, 0.74, 0.88, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="right" className="h-56 w-64 lg:h-64 lg:w-80" />
      </motion.div>

      {/* Mobile compact edge-hugging mini-arm (w-16, non-blocking) */}
      <motion.div
        className="absolute right-0 top-[18vh] block origin-right md:hidden"
        initial={{ x: '105%', y: 0, opacity: 0 }}
        animate={{
          x: ['105%', '0%', '10%', '-4%', '8%', '-2%', '112%'],
          y: [0, 20, 130, 240, 360, 200, 60],
          opacity: [0, 0.9, 0.9, 0.9, 0.9, 0.82, 0],
        }}
        transition={{
          duration: 4.95,
          delay: 0.1,
          times: [0, 0.12, 0.28, 0.46, 0.66, 0.84, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="right" className="h-16 w-16" />
      </motion.div>
    </div>
  );
}

interface SingleArmSvgProps {
  side: 'left' | 'right';
  className?: string;
}

function SingleArmSvg({ side, className }: SingleArmSvgProps) {
  const isRight = side === 'right';
  const delayBase = isRight ? 0.12 : 0;

  return (
    <motion.div
      className={`${className ?? ''} ${isRight ? '-scale-x-100' : ''}`}
      initial={{ rotate: -8 }}
      animate={{ rotate: [-8, 6, -5, 5, -4, 4, -6] }}
      transition={{
        duration: 4.9,
        delay: delayBase,
        ease: 'easeInOut',
      }}
      style={{ transformOrigin: '8% 50%' }}
    >
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_24px_rgba(0,255,157,0.58)]"
      >
        {/* Wall mount rail & shoulder housing */}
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

        {/* Upper arm strut */}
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

        {/* Forearm articulated group */}
        <motion.g
          style={{ transformOrigin: '100px 55px' }}
          animate={{ rotate: [-10, 16, -8, 12, -9, 10, -12] }}
          transition={{
            duration: 4.9,
            delay: delayBase,
            ease: [0.22, 1, 0.36, 1],
          }}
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

          {/* Wrist & gripper jaws */}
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
              animate={{ rotate: [-8, 14, -18, 12, -16, 10, -5] }}
              transition={{
                duration: 4.8,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Lower claw jaw */}
            <motion.path
              d="M13 6 L36 20 L51 9 L34 12 L15 1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="2"
              strokeLinejoin="round"
              style={{ transformOrigin: '13px 4px' }}
              animate={{ rotate: [8, -14, 18, -12, 16, -10, 5] }}
              transition={{
                duration: 4.8,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Multi-pulse servo weld flash starburst & shockwave ring */}
            <motion.g
              transform="translate(48, 0)"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{
                opacity: [0, 1, 0.1, 1, 0.1, 1, 0.15, 1, 0],
                scale: [0.2, 1.9, 0.35, 2.1, 0.4, 1.95, 0.35, 1.75, 0.2],
              }}
              transition={{
                duration: 4.5,
                delay: delayBase + 0.25,
                ease: 'easeOut',
              }}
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
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }}
            transition={{ duration: 0.9, repeat: 5, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Shoulder servo node */}
        <circle cx="18" cy="88" r="13.5" fill="#111118" stroke="#00ff9d" strokeOpacity="0.9" strokeWidth="2.2" />
        <motion.circle
          cx="18"
          cy="88"
          r="6"
          fill="#00ff9d"
          animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.18, 0.9] }}
          transition={{ duration: 0.95, repeat: 5, ease: 'easeInOut' }}
        />
      </svg>
    </motion.div>
  );
}

export interface DropBlockProps {
  /** Stagger index determining sequential build order */
  index?: number;
  /** Desktop tilt angle in degrees (halved automatically on mobile) */
  tilt?: number;
  /** Use whileInView for cards further down the page so none animate off-screen unseen */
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
  // Tighter relative delay for inView cards so they respond immediately on scroll
  const baseDelay = inView
    ? Math.min((index % 3) * 0.14, 0.42)
    : Math.min(index * 0.18, 0.9);
  const weldDelay = baseDelay + 0.2;

  const targetState = {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: [effectiveTilt, -effectiveTilt * 0.4, effectiveTilt * 0.1, 0],
  };

  const transition = {
    y: {
      type: 'spring' as const,
      stiffness: 160,
      damping: 14,
      mass: 1.1,
      delay: baseDelay,
    },
    scale: {
      type: 'spring' as const,
      stiffness: 180,
      damping: 16,
      mass: 1,
      delay: baseDelay,
    },
    opacity: {
      duration: 0.3,
      delay: baseDelay,
      ease: 'easeOut' as const,
    },
    rotate: {
      duration: 0.72,
      delay: baseDelay + 0.08,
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
            duration: 0.6,
            delay: weldDelay,
            ease: 'easeOut',
          }}
        />
        <motion.div
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-neon/35 to-transparent"
          initial={{ y: '-120%', opacity: 0 }}
          {...scanAnimation}
          transition={{
            duration: 0.56,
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
