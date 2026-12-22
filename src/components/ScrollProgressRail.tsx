import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[linear-gradient(90deg,#FF4D2E_0%,#F59E0B_35%,#D91B5C_68%,#059669_100%)] pointer-events-none"
    />
  );
}
