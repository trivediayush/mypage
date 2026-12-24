import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ViewportWebGLGateProps {
  children: ReactNode;
  className?: string;
  rootMargin?: string;
  fallback?: ReactNode;
}

/**
 * Lazily mounts/unmounts WebGL2 scenes as they enter or leave an expanded
 * viewport window so the browser only holds 2-3 active GPU contexts at a time.
 * Keeps desktop, mobile, and software-WebGL rendering fast and lossless.
 */
export function ViewportWebGLGate({
  children,
  className = '',
  rootMargin = '180px 0px',
  fallback = null,
}: ViewportWebGLGateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const isNear = entries.some((entry) => entry.isIntersecting);
        setActive(isNear);
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {active ? children : fallback}
    </div>
  );
}
