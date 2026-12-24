import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BrandMarkProps {
  size?: number;
  className?: string;
  animateAmbient?: boolean;
}

/**
 * Futuristic zero-letter geometric orchestration emblem:
 * Machined hexagonal housing, interlocking 3-ribbon routing prism,
 * diamond core aperture, and perfectly concentric orbital beacon ring.
 */
export function BrandMark({
  size = 32,
  className = '',
  animateAmbient = true,
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const rimId = `bm-rim-${uid}`;
  const coreId = `bm-core-${uid}`;
  const aId = `bm-a-${uid}`;
  const bId = `bm-b-${uid}`;
  const cId = `bm-c-${uid}`;
  const ringId = `bm-ring-${uid}`;
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animateAmbient && !prefersReduced;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Dedicated concentric rotating orbit layer (avoids SVG origin bbox drift) */}
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        className={`pointer-events-none absolute inset-0 overflow-visible ${
          shouldAnimate ? 'animate-orbit-brand' : ''
        }`}
      >
        <defs>
          <linearGradient id={ringId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE4B8" />
            <stop offset="45%" stopColor="#FF5A36" />
            <stop offset="100%" stopColor="#D91B5C" />
          </linearGradient>
        </defs>
        <circle
          cx="32"
          cy="32"
          r="30.5"
          stroke={`url(#${ringId})`}
          strokeOpacity="0.52"
          strokeWidth="1.2"
          strokeDasharray="14 8 4 8"
        />
        <circle cx="32" cy="1.5" r="2.2" fill="#FFE4B8" />
      </svg>

      {/* Main machined hexagonal prism */}
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <linearGradient id={rimId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE4B8" />
            <stop offset="36%" stopColor="#FF5A36" />
            <stop offset="72%" stopColor="#D91B5C" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id={coreId} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2E1622" />
            <stop offset="100%" stopColor="#160B11" />
          </linearGradient>
          <linearGradient id={aId} x1="14" y1="12" x2="50" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE6BF" />
            <stop offset="100%" stopColor="#FF6238" />
          </linearGradient>
          <linearGradient id={bId} x1="12" y1="28" x2="42" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5436" />
            <stop offset="100%" stopColor="#C81A58" />
          </linearGradient>
          <linearGradient id={cId} x1="30" y1="20" x2="54" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FF4D2E" />
          </linearGradient>
        </defs>

        <polygon
          points="32,5 55.4,18.5 55.4,45.5 32,59 8.6,45.5 8.6,18.5"
          fill={`url(#${rimId})`}
        />
        <polygon
          points="32,8 52.8,20 52.8,44 32,56 11.2,44 11.2,20"
          fill={`url(#${coreId})`}
        />

        {/* Interlocking prism rotates cleanly on hover around exact viewBox center */}
        <g
          className="transition-transform duration-300 ease-out group-hover:rotate-[60deg]"
          style={{ transformOrigin: '32px 32px' }}
        >
          <polygon
            points="32,15 44.5,22.2 38.8,25.5 32,21.6 19.8,28.6 19.8,34.8 14.5,31.8 14.5,25"
            fill={`url(#${aId})`}
          />
          <polygon
            points="14.5,31.8 19.8,34.8 32,41.8 32,48.5 14.5,38.4"
            fill={`url(#${bId})`}
          />
          <polygon
            points="44.5,22.2 49.5,25.1 49.5,38.4 32,48.5 32,41.8 44.2,34.8 44.2,28.6 38.8,25.5"
            fill={`url(#${cId})`}
          />
        </g>

        {/* Diamond core aperture */}
        <polygon
          points="32,24.6 38.6,32 32,39.4 25.4,32"
          fill="#160B11"
          stroke="#FFE4B8"
          strokeOpacity="0.92"
          strokeWidth="1.4"
        />
        <motion.polygon
          points="32,28.4 35.2,32 32,35.6 28.8,32"
          fill="#FFE4B8"
          animate={shouldAnimate ? { opacity: [0.78, 1, 0.78] } : undefined}
          transition={
            shouldAnimate
              ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
        />
      </svg>
    </span>
  );
}
