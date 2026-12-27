'use client';

import {
  type ReactNode,
  useEffect,
  useState,
} from 'react';
import {
  motion,
  useReducedMotion,
} from 'framer-motion';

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
 * never trigger horizontal scroll on mobile, and renders articulated
 * left/right SVG robotic arms that catch, align, release, and retract.
 */
export function RoboticAssemblyStage({
  replayKey,
  children,
}: RoboticAssemblyStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative overflow-x-hidden">
      {!prefersReducedMotion && <RoboticArmsOverlay key={`arms-${replayKey}`} />}
      {children}
    </div>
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
        className="absolute left-0 top-[22vh] hidden origin-left md:block"
        initial={{ x: '-105%', opacity: 0 }}
        animate={{
          x: ['-105%', '0%', '-10%', '2%', '-4%', '-110%'],
          y: [0, -18, 36, 120, 48, 0],
          opacity: [0, 0.95, 0.95, 0.92, 0.88, 0],
        }}
        transition={{
          duration: 3.1,
          times: [0, 0.16, 0.36, 0.58, 0.78, 1],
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
          x: ['-105%', '-4%', '-12%', '-2%', '-110%'],
          y: [0, -10, 42, 92, 0],
          opacity: [0, 0.82, 0.82, 0.78, 0],
        }}
        transition={{
          duration: 2.8,
          times: [0, 0.18, 0.44, 0.72, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SingleArmSvg side="left" className="h-16 w-16" />
      </motion.div>

      {/* ==================== RIGHT ARM ==================== */}
      {/* Desktop full-size arm */}
      <motion.div
        className="absolute right-0 top-[28vh] hidden origin-right md:block"
        initial={{ x: '105%', opacity: 0 }}
        animate={{
          x: ['105%', '0%', '10%', '-2%', '4%', '110%'],
          y: [0, 12, -24, 96, 165, 0],
          opacity: [0, 0.95, 0.95, 0.92, 0.88, 0],
        }}
        transition={{
          duration: 3.25,
          delay: 0.12,
          times: [0, 0.16, 0.38, 0.6, 0.8, 1],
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
          x: ['105%', '4%', '12%', '2%', '110%'],
          y: [0, 8, -16, 78, 0],
          opacity: [0, 0.82, 0.82, 0.78, 0],
        }}
        transition={{
          duration: 2.9,
          delay: 0.1,
          times: [0, 0.18, 0.45, 0.72, 1],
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
      initial={{ rotate: isRight ? -6 : -8 }}
      animate={{ rotate: [-8, 4, -3, 2, -5] }}
      transition={{
        duration: 2.8,
        delay: delayBase,
        ease: 'easeInOut',
      }}
      style={{ transformOrigin: '8% 50%' }}
    >
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_14px_rgba(0,255,157,0.22)]"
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
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <line
          x1="8"
          y1="54"
          x2="8"
          y2="126"
          stroke="#00ff9d"
          strokeOpacity="0.25"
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
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Hydraulic piston accent */}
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
          animate={{ rotate: [-10, 14, -6, 8, -12] }}
          transition={{
            duration: 2.9,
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
            strokeOpacity="0.65"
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
              strokeOpacity="0.6"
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
              animate={{ rotate: [-8, 12, -16, 10, -4] }}
              transition={{
                duration: 2.7,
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
              animate={{ rotate: [8, -12, 16, -10, 4] }}
              transition={{
                duration: 2.7,
                delay: delayBase + 0.08,
                ease: 'easeInOut',
              }}
            />

            {/* Gripper pulse halo & spark dots */}
            <motion.circle
              cx="42"
              cy="0"
              r="7"
              fill="#00ff9d"
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{
                scale: [0.2, 1.5, 0.4, 1.8, 0.2],
                opacity: [0, 0.45, 0.1, 0.55, 0],
              }}
              transition={{
                duration: 2.4,
                delay: delayBase + 0.25,
                ease: 'easeOut',
              }}
            />
            <motion.circle
              cx="46"
              cy="-6"
              r="2.2"
              fill="#00ff9d"
              animate={{ opacity: [0, 1, 0, 0.9, 0], scale: [0.5, 1.3, 0.5, 1.2, 0] }}
              transition={{ duration: 1.8, delay: delayBase + 0.35 }}
            />
            <motion.circle
              cx="46"
              cy="6"
              r="2"
              fill="#a7f3d0"
              animate={{ opacity: [0, 0.9, 0, 1, 0], scale: [0.5, 1.2, 0.5, 1.2, 0] }}
              transition={{ duration: 1.9, delay: delayBase + 0.55 }}
            />
          </g>

          {/* Elbow servo node */}
          <circle cx="100" cy="55" r="10" fill="#111118" stroke="#52525b" strokeWidth="2" />
          <motion.circle
            cx="100"
            cy="55"
            r="4.5"
            fill="#00ff9d"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.1, repeat: 2, ease: 'easeInOut' }}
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
          transition={{ duration: 1.2, repeat: 2, ease: 'easeInOut' }}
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
 * briefly wobbles to balance like weight landing on a shelf, then locks steady.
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

  return (
    <motion.div
      className={className}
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
          -effectiveTilt * 0.36,
          effectiveTilt * 0.14,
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
    </motion.div>
  );
}

interface PopupActionProps {
  /** Delay in seconds so buttons pop in right after their parent card settles */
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
