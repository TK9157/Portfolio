'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const BUILD_STEPS = [
  { text: '[01/04] Spinning up layout grid...', atMs: 0 },
  { text: '[02/04] Robotic arms placing Bento modules...', atMs: 650 },
  { text: '[03/04] Mounting projects & Offenso tracks...', atMs: 1350 },
  { text: '[04/04] Build complete — TK9157 online.', atMs: 2150 },
] as const;

const HUD_HIDE_AFTER_MS = 3050;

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
 * Wraps Visual Mode with overflow-x-hidden so tilted falling cards
 * never trigger horizontal scroll on mobile, shows the floating
 * Agentic Build status HUD, and renders articulated left/right SVG
 * robotic arms that reach in, weld cards steady, and retract.
 */
export function RoboticAssemblyStage({
  replayKey,
  children,
}: RoboticAssemblyStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative overflow-x-hidden">
      {!prefersReducedMotion && (
        <>
          <AgenticBuildHud key={`hud-${replayKey}`} />
          <RoboticArmsOverlay key={`arms-${replayKey}`} />
        </>
      )}
      {children}
    </div>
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
          className="pointer-events-none fixed left-1/2 top-[72px] z-40 w-[calc(100vw-2rem)] max-w-md rounded-2xl border border-neon/40 bg-obsidian/90 px-4 py-2.5 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85),0_0_24px_rgba(0,255,157,0.16)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon shadow-[0_0_8px_#00ff9d]" />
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
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-neon-dim via-neon to-emerald-200 shadow-[0_0_10px_#00ff9d]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 2.35,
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
 * Pure GPU-accelerated articulated SVG robotic arms anchored to the
 * left and right viewport edges. Pointer-events disabled so taps/clicks
 * always pass straight through to the portfolio.
 */
function RoboticArmsOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* ==================== LEFT ARM ==================== */}
      {/* Desktop full-size arm */}
      <motion.div
        className="absolute left-0 top-[20vh] hidden origin-left md:block"
        initial={{ x: '-105%', opacity: 0 }}
        animate={{
          x: ['-105%', '2%', '-8%', '4%', '-6%', '-112%'],
          y: [0, -14, 48, 138, 62, 0],
          opacity: [0, 0.96, 0.96, 0.94, 0.9, 0],
        }}
        transition={{
          duration: 3.15,
          times: [0, 0.16, 0.38, 0.6, 0.8, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="left" className="h-44 w-52 lg:h-52 lg:w-64" />
      </motion.div>

      {/* Mobile compact mini-arm hugging left edge */}
      <motion.div
        className="absolute left-0 top-[24vh] block origin-left md:hidden"
        initial={{ x: '-105%', opacity: 0 }}
        animate={{
          x: ['-105%', '-4%', '-12%', '-2%', '-112%'],
          y: [0, -8, 48, 102, 0],
          opacity: [0, 0.82, 0.82, 0.78, 0],
        }}
        transition={{
          duration: 2.95,
          times: [0, 0.18, 0.44, 0.74, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="left" className="h-16 w-16" />
      </motion.div>

      {/* ==================== RIGHT ARM ==================== */}
      {/* Desktop full-size arm */}
      <motion.div
        className="absolute right-0 top-[26vh] hidden origin-right md:block"
        initial={{ x: '105%', opacity: 0 }}
        animate={{
          x: ['105%', '-2%', '8%', '-4%', '6%', '112%'],
          y: [0, 12, -20, 112, 178, 0],
          opacity: [0, 0.96, 0.96, 0.94, 0.9, 0],
        }}
        transition={{
          duration: 3.25,
          delay: 0.1,
          times: [0, 0.16, 0.38, 0.62, 0.82, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="right" className="h-44 w-52 lg:h-52 lg:w-64" />
      </motion.div>

      {/* Mobile compact mini-arm hugging right edge */}
      <motion.div
        className="absolute right-0 top-[30vh] block origin-right md:hidden"
        initial={{ x: '105%', opacity: 0 }}
        animate={{
          x: ['105%', '4%', '12%', '2%', '112%'],
          y: [0, 8, -14, 86, 0],
          opacity: [0, 0.82, 0.82, 0.78, 0],
        }}
        transition={{
          duration: 3.0,
          delay: 0.08,
          times: [0, 0.18, 0.45, 0.74, 1],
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
  const delayBase = isRight ? 0.1 : 0;

  return (
    <motion.div
      className={`${className ?? ''} ${isRight ? '-scale-x-100' : ''}`}
      initial={{ rotate: -8 }}
      animate={{ rotate: [-8, 5, -3, 3, -6] }}
      transition={{
        duration: 2.9,
        delay: delayBase,
        ease: 'easeInOut',
      }}
      style={{ transformOrigin: '8% 50%' }}
    >
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_16px_rgba(0,255,157,0.24)]"
      >
        {/* Wall mount rail & shoulder housing */}
        <rect
          x="0"
          y="46"
          width="16"
          height="88"
          rx="4"
          fill="#18181f"
          stroke="#00ff9d"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <line
          x1="8"
          y1="54"
          x2="8"
          y2="126"
          stroke="#00ff9d"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Upper arm strut */}
        <g>
          <path
            d="M16 78 L98 48 L104 62 L22 96 Z"
            fill="#1f1f2b"
            stroke="#52525b"
            strokeWidth="1.5"
          />
          <line
            x1="28"
            y1="82"
            x2="94"
            y2="57"
            stroke="#00ff9d"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <line
            x1="18"
            y1="108"
            x2="88"
            y2="68"
            stroke="#71717a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Forearm articulated group */}
        <motion.g
          style={{ transformOrigin: '100px 55px' }}
          animate={{ rotate: [-10, 15, -6, 9, -12] }}
          transition={{
            duration: 2.95,
            delay: delayBase,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <path
            d="M96 48 L192 80 L187 94 L92 64 Z"
            fill="#181822"
            stroke="#52525b"
            strokeWidth="1.5"
          />
          <line
            x1="104"
            y1="57"
            x2="180"
            y2="82"
            stroke="#00ff9d"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />

          {/* Wrist & gripper jaws */}
          <g transform="translate(190, 87)">
            <rect
              x="-8"
              y="-11"
              width="20"
              height="22"
              rx="4"
              fill="#27272a"
              stroke="#00ff9d"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />

            {/* Upper claw jaw */}
            <motion.path
              d="M12 -6 L34 -18 L48 -8 L32 -11 L14 -1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px -4px' }}
              animate={{ rotate: [-8, 12, -16, 11, -5] }}
              transition={{
                duration: 2.75,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Lower claw jaw */}
            <motion.path
              d="M12 6 L34 18 L48 8 L32 11 L14 1 Z"
              fill="#27272a"
              stroke="#00ff9d"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ transformOrigin: '12px 4px' }}
              animate={{ rotate: [8, -12, 16, -11, 5] }}
              transition={{
                duration: 2.75,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Servo weld flash starburst at gripper tip */}
            <motion.g
              transform="translate(46, 0)"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{
                opacity: [0, 1, 0, 0.95, 0, 1, 0],
                scale: [0.2, 1.35, 0.3, 1.5, 0.3, 1.25, 0.2],
              }}
              transition={{
                duration: 2.5,
                delay: delayBase + 0.25,
                ease: 'easeOut',
              }}
            >
              <circle cx="0" cy="0" r="8" fill="#00ff9d" opacity="0.35" />
              <circle cx="0" cy="0" r="3" fill="#ecfdf5" />
              <line x1="-13" y1="0" x2="13" y2="0" stroke="#00ff9d" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="0" y1="-13" x2="0" y2="13" stroke="#00ff9d" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="-8" y1="-8" x2="8" y2="8" stroke="#a7f3d0" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="8" y1="-8" x2="-8" y2="8" stroke="#a7f3d0" strokeWidth="1.3" strokeLinecap="round" />
            </motion.g>
          </g>

          {/* Elbow servo node */}
          <circle cx="100" cy="55" r="10" fill="#111118" stroke="#52525b" strokeWidth="2" />
          <motion.circle
            cx="100"
            cy="55"
            r="4.5"
            fill="#00ff9d"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.0, repeat: 2, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Shoulder servo node */}
        <circle cx="18" cy="88" r="12" fill="#111118" stroke="#52525b" strokeWidth="2" />
        <motion.circle
          cx="18"
          cy="88"
          r="5"
          fill="#00ff9d"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.1, repeat: 2, ease: 'easeInOut' }}
        />
      </svg>
    </motion.div>
  );
}

interface RoboticDropCardProps {
  /** Stagger index determining drop order */
  index?: number;
  /** Desktop tilt angle in degrees (halved automatically on mobile) */
  tilt?: number;
  /** Additional grid/layout classes */
  className?: string;
  children: ReactNode;
}

/**
 * Drops a Bento card/box from above its slot using spring physics,
 * briefly balances/wobbles like weight landing on a shelf, then flashes
 * a quick emerald scanline & weld border glow as it locks into place.
 */
export function RoboticDropCard({
  index = 0,
  tilt,
  className = '',
  children,
}: RoboticDropCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const defaultTilt = index % 2 === 0 ? -5 : 5;
  const desktopTilt = tilt ?? defaultTilt;
  const effectiveTilt = isMobile ? desktopTilt * 0.5 : desktopTilt;
  const dropOffset = isMobile ? -60 : -120;
  const baseDelay = Math.min(index * 0.085, 0.9);
  const weldDelay = baseDelay + 0.16;

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{
        opacity: 0,
        y: dropOffset,
        rotate: effectiveTilt,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: [
          effectiveTilt,
          -effectiveTilt * 0.4,
          effectiveTilt * 0.1,
          0,
        ],
      }}
      transition={{
        y: {
          type: 'spring',
          stiffness: 160,
          damping: 14,
          mass: 1.1,
          delay: baseDelay,
        },
        scale: {
          type: 'spring',
          stiffness: 180,
          damping: 16,
          mass: 1,
          delay: baseDelay,
        },
        opacity: {
          duration: 0.28,
          delay: baseDelay,
          ease: 'easeOut',
        },
        rotate: {
          duration: 0.72,
          delay: baseDelay + 0.08,
          times: [0, 0.45, 0.76, 1],
          ease: 'easeOut',
        },
      }}
    >
      {children}

      {/* Weld lock flash: emerald border pulse + top-to-bottom scanline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
      >
        <motion.div
          className="absolute inset-0 rounded-2xl border border-neon/75 shadow-[inset_0_0_18px_rgba(0,255,157,0.22)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.95, 0] }}
          transition={{
            duration: 0.55,
            delay: weldDelay,
            ease: 'easeOut',
          }}
        />
        <motion.div
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-neon/25 to-transparent"
          initial={{ y: '-120%', opacity: 0 }}
          animate={{ y: ['-120%', '320%'], opacity: [0, 0.95, 0] }}
          transition={{
            duration: 0.52,
            delay: weldDelay,
            ease: 'easeOut',
          }}
        />
      </div>
    </motion.div>
  );
}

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
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{children}</span>;
  }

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
