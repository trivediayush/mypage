import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  Moon,
  Pause,
  Play,
  Sun,
} from 'lucide-react';
import { heroPipelineStages, profile } from '../data/portfolio';
import type { ThemeMode } from '../utils/portfolioLogic';
import { HeroOrbitalScene } from './three/HeroOrbitalScene';
import { ViewportWebGLGate } from './three/ViewportWebGLGate';
import { MagneticFrame } from './MotionChoreography';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const ACCENT_MAP = {
  coral: {
    bar: 'bg-[#FF4D2E]',
    text: 'text-[#C93318] dark:text-[#FF9D8A]',
  },
  amber: {
    bar: 'bg-[#F59E0B]',
    text: 'text-[#B45309] dark:text-[#FCD34D]',
  },
  crimson: {
    bar: 'bg-[#D91B5C]',
    text: 'text-[#A61146] dark:text-[#FDA4AF]',
  },
  emerald: {
    bar: 'bg-[#059669]',
    text: 'text-[#047857] dark:text-[#6EE7B7]',
  },
};

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroPipelineStages.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStage = heroPipelineStages[activeIndex];
  const accent = ACCENT_MAP[activeStage.accent];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-[var(--canvas)] pb-16 pt-8 md:pb-24 md:pt-12"
    >
      {/* Pure organic Three.js GLSL liquid-silk shader + luminous warm particle stream */}
      <ViewportWebGLGate className="pointer-events-none absolute inset-0" rootMargin="240px 0px">
        <HeroOrbitalScene activeStageIndex={activeIndex} isDark={theme === 'dark'} />
      </ViewportWebGLGate>

      {/* Soft directional canvas feather on the left so headline typography stays razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[62%] bg-gradient-to-r from-[var(--canvas)] via-[var(--canvas)]/96 to-transparent max-lg:inset-x-0 max-lg:bottom-auto max-lg:h-[64%] max-lg:w-full max-lg:bg-gradient-to-b max-lg:from-[var(--canvas)]/98 max-lg:via-[var(--canvas)]/90 max-lg:to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Clean utility line below header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-3.5"
        >
          <p className="font-mono text-xs font-semibold tracking-tight text-[var(--ink-muted)]">
            {profile.kicker}
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[var(--coral)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                Daylight
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#D91B5C]" aria-hidden="true" />
                Espresso
              </>
            )}
          </button>
        </motion.div>

        {/* Uncluttered editorial split: bold typography left, unobstructed live shader art right */}
        <div className="grid grid-cols-1 items-end gap-10 lg:min-h-[430px] lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Stripe-scale typography */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:self-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-sm font-bold text-[var(--crimson)]"
              >
                {profile.role} · SLS · {profile.location}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 font-display text-[clamp(2.3rem,4.3vw,3.8rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[var(--ink)]"
              >
                Multi-cloud, K8s
                <br />
                <span className="whitespace-nowrap">
                  &amp;{' '}
                  <span className="text-[#D91B5C] dark:text-[#FF6246]">
                    CI/CD automation
                  </span>
                </span>
                <br />
                in{' '}
                <span className="underline decoration-[#059669] decoration-[5px] underline-offset-[10px] [text-decoration-skip-ink:none] whitespace-nowrap">
                  production.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-[42ch] text-base leading-relaxed text-[var(--ink-muted)] md:text-[17px]"
              >
                {profile.abstract}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticFrame>
                <a
                  href="#work"
                  className="chamfer-sm group inline-flex items-center gap-2 bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-[var(--surface)] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[var(--coral)] hover:text-white active:translate-y-0"
                >
                  Explore work
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticFrame>

              <MagneticFrame strength={0.16}>
                <a
                  href="#platforms"
                  className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[var(--crimson)]"
                >
                  Live platforms
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticFrame>
            </motion.div>
          </div>

          {/* Right: Open unobstructed Three.js liquid-silk art with whisper-clean bottom stage selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[260px] flex-col justify-end lg:col-span-6 lg:min-h-[430px]"
          >
            {/* Precision chamfered architectural stage bezel (solid opaque, zero glass, zero tilt) */}
            <div className="chamfer-shadow">
            <div className="chamfer-frame">
            <div className="chamfer-panel relative bg-[var(--surface)] p-5 dark:bg-[#24141D] md:p-6">
              <div aria-hidden="true" className={`absolute inset-y-6 left-0 w-[3px] ${accent.bar}`} />
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--ink)]">
                  <span className="font-mono whitespace-nowrap shrink-0 tabular-nums text-[var(--ink-muted)]">
                    {activeStage.step} / 06
                  </span>
                  <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                  <span className={`whitespace-nowrap shrink-0 ${accent.text}`}>
                    {activeStage.label}
                  </span>
                  <span aria-hidden="true" className="hidden text-[var(--ink-muted)] sm:inline">·</span>
                  <span className="hidden truncate font-mono text-[11px] font-normal text-[var(--ink-muted)] sm:inline">
                    {activeStage.tool}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause mood cycle' : 'Play mood cycle'}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="mt-1 truncate font-mono text-[11px] text-[var(--ink-muted)] sm:hidden">
                {activeStage.tool}
              </p>

              <div className="mt-2.5 min-h-[48px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="font-display text-lg font-bold tracking-tight text-[var(--ink)] md:text-xl">
                      {activeStage.headline}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)] md:text-[13px]">
                      {activeStage.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean single-row hairline stage switcher */}
              <div
                role="tablist"
                aria-label="Delivery flow stages"
                className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-3 sm:grid-cols-6"
              >
                {heroPipelineStages.map((stage, index) => {
                  const selected = index === activeIndex;
                  const st = ACCENT_MAP[stage.accent];
                  return (
                    <button
                      key={stage.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveIndex(index);
                      }}
                      className={`group relative pb-1.5 text-left transition-colors ${
                        selected
                          ? 'text-[var(--ink)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="block font-mono text-[10px] font-semibold tabular-nums opacity-75">
                        {stage.step}
                      </span>
                      <span className="block text-[11px] font-bold tracking-tight whitespace-nowrap">
                        {stage.label}
                      </span>
                      <span
                        className={`mt-1.5 block h-[2px] w-full rounded-full transition-colors ${
                          selected ? st.bar : 'bg-[var(--line)] group-hover:bg-[var(--ink)]/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            </div>
            </div>
          </motion.div>
        </div>

        {/* Exposed architectural datum ticker strip (zero enclosing box, open 1px cross-rules) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 border-y border-[var(--line)] bg-[var(--canvas)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--line)]"
        >
          {profile.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className="group relative border-b border-[var(--line)] px-5 py-6 transition-colors last:border-b-0 hover:bg-[var(--surface)] sm:odd:border-r lg:border-b-0 lg:px-6 lg:odd:border-r-0"
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-xs font-semibold ${
                    idx === 0
                      ? 'text-[var(--coral)]'
                      : idx === 1
                        ? 'text-[var(--crimson)]'
                        : idx === 2
                          ? 'text-[var(--amber)]'
                          : 'text-[var(--emerald)]'
                  }`}
                >
                  {fact.label}
                </p>
                <span className="font-mono text-[10px] font-semibold tabular-nums text-[var(--ink-muted)] opacity-60">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-2 font-display text-lg font-bold tracking-tight text-[var(--ink)]">
                {fact.value}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                {fact.subvalue}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
