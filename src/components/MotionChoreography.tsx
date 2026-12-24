import { useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';

interface BlueprintCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Grounded architectural card wrapper with solid offset shadow elevation
 * and a crisp left-to-right top hairline trace on hover.
 * Zero 3D tilting, zero cursor sheen, zero glassmorphism.
 */
export function BlueprintCard({
  children,
  className = '',
}: BlueprintCardProps) {
  return (
    <div className={`blueprint-card ${className}`}>
      <div aria-hidden="true" className="blueprint-card-accent" />
      {children}
    </div>
  );
}

interface KineticRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial masked upward slide reveal for section headings and feature bands.
 */
export function KineticReveal({ children, delay = 0, className = '' }: KineticRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.25 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticFrameProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor pull wrapper for primary CTAs.
 */
export function MagneticFrame({ children, className = '', strength = 0.2 }: MagneticFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
