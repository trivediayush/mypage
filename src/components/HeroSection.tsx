import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Moon,
  Pause,
  Play,
  Sun,
} from 'lucide-react';
import { heroPipelineStages, profile } from '../data/portfolio';
import type { ThemeMode } from '../utils/portfolioLogic';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const ACCENT_MAP = {
  coral: {
    bar: 'bg-[#FF4D2E]',
    badge: 'bg-[#FF4D2E]/12 text-[#C93318] dark:bg-[#FF6246]/20 dark:text-[#FF9D8A]',
    border: 'border-[#FF4D2E]',
    hex: '#FF4D2E',
  },
  amber: {
    bar: 'bg-[#F59E0B]',
    badge: 'bg-[#F59E0B]/15 text-[#B45309] dark:bg-[#FBBF24]/20 dark:text-[#FCD34D]',
    border: 'border-[#F59E0B]',
    hex: '#D97706',
  },
  crimson: {
    bar: 'bg-[#D91B5C]',
    badge: 'bg-[#D91B5C]/12 text-[#A61146] dark:bg-[#F03E78]/20 dark:text-[#FDA4AF]',
    border: 'border-[#D91B5C]',
    hex: '#D91B5C',
  },
  emerald: {
    bar: 'bg-[#059669]',
    badge: 'bg-[#059669]/12 text-[#047857] dark:bg-[#10B981]/20 dark:text-[#6EE7B7]',
    border: 'border-[#059669]',
    hex: '#059669',
  },
};

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Stripe-signature scroll parallax on the angled silk ribbon and floating explorer card
  const ribbonY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroPipelineStages.length);
    }, 3400);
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
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Clean utility line below header keeping Top Bar strictly 3 zones */}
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
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)]/95 px-3 py-1.5 text-xs font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:border-[var(--coral)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)]"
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

        {/* Split-screen hero with dynamic floating interactive explorer */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Stripe-scale typography sitting cleanly on luminous warm white canvas */}
          <div className="flex flex-col justify-between lg:col-span-6">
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
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-[var(--surface)] whitespace-nowrap shrink-0 shadow-lg transition-all duration-150 hover:bg-[var(--coral)] hover:text-white hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore work
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#platforms"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)]/95 px-5 py-3.5 text-sm font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:border-[var(--crimson)] hover:-translate-y-0.5"
              >
                Live platforms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right: Floating Stripe-style Live Interactive Delivery Explorer with scoped angled silk backdrop */}
          <div className="relative lg:col-span-6">
            <motion.div
              aria-hidden="true"
              style={{ y: ribbonY }}
              className="pointer-events-none absolute -inset-x-6 -top-6 -bottom-6 overflow-hidden rounded-3xl opacity-95 dark:opacity-80 stripe-angle-hero-panel lg:-inset-x-auto lg:-left-6 lg:-top-12 lg:-bottom-10 lg:w-[calc(100%+36vw)] lg:rounded-none"
            >
              <div className="stripe-mesh-ribbon h-[130%] w-[130%] -translate-x-[10%] -translate-y-[10%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              style={{ y: cardY }}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full flex-col justify-between rounded-2xl border border-white/70 bg-[var(--surface)]/97 p-6 shadow-[0_32px_70px_-24px_rgba(23,18,22,0.34)] backdrop-blur-xl dark:border-white/15 dark:shadow-[0_32px_70px_-24px_rgba(0,0,0,0.78)] md:p-7"
            >
              <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]">
                  <span>Live delivery walkthrough</span>
                  <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                  <span className="font-mono font-semibold text-[var(--ink-muted)] tabular-nums">
                    {activeStage.step} / 06
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--surface)]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      Auto-play
                    </>
                  )}
                </button>
              </div>

              {/* 6-Stage Interactive Selector */}
              <div
                role="tablist"
                aria-label="Delivery pipeline stages"
                className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6"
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
                      className={`relative rounded-xl border px-2 py-2.5 text-left transition-all duration-150 ${
                        selected
                          ? `${st.border} bg-[var(--surface-alt)] text-[var(--ink)] -translate-y-0.5 shadow-sm`
                          : 'border-[var(--line)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--ink)]/35 hover:text-[var(--ink)]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] font-semibold tabular-nums ${
                          selected ? 'text-[var(--ink)]' : 'opacity-85'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-bold tracking-tight whitespace-nowrap">
                        {stage.label}
                      </span>
                      {selected && (
                        <motion.span
                          layoutId="hero-stage-accent"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className={`absolute inset-x-2 bottom-1 h-[3px] rounded-full ${st.bar}`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Smooth animated progress bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                <motion.div
                  key={`stage-fill-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: isPlaying ? 3.3 : 0.35, ease: 'linear' }}
                  className={`h-full origin-left rounded-full ${accent.bar}`}
                />
              </div>

              {/* Morphing stage detail + crisp terminal readout */}
              <div className="min-h-[268px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0.2, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5"
                  >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className={`rounded-md px-2.5 py-1 ${accent.badge}`}>
                      {activeStage.label}
                    </span>
                    <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                    <span className="font-mono text-[var(--ink-muted)]">
                      {activeStage.tool}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {activeStage.headline}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {activeStage.detail}
                  </p>

                  {/* Live animated snippet readout */}
                  <div className="mt-4 overflow-x-auto rounded-xl bg-[#161114] px-4 py-3 font-mono text-[11px] leading-relaxed text-[#FAF5F2]">
                    <pre className="whitespace-pre-wrap">{activeStage.snippet}</pre>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {activeStage.checks.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 rounded-lg bg-[var(--surface-alt)] px-2.5 py-2 text-[11px] font-semibold text-[var(--ink)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: accent.hex }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            </motion.div>
          </div>
        </div>

        {/* Full-width 4-column fact strip cleanly anchored below split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] shadow-[0_14px_34px_-22px_rgba(23,18,22,0.18)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {profile.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className="group bg-[var(--surface)] px-5 py-5 transition-colors hover:bg-[var(--surface-alt)]"
            >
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
              <p className="mt-1.5 font-display text-lg font-bold tracking-tight text-[var(--ink)]">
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
