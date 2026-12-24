import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Github, Globe, Layers, Monitor } from 'lucide-react';
import { builtPlatforms, type PlatformItem } from '../data/portfolio';
import {
  BuiltToOrchestrateMotion,
  DevOpsCheatsheetsMotion,
  DevOpsPracticeMotion,
} from './PlatformShowcaseMotion';
import { SectionMeshCanvas } from './three/SectionMeshCanvas';
import { ViewportWebGLGate } from './three/ViewportWebGLGate';
import { KineticReveal } from './MotionChoreography';

type ViewMode = 'screenshot' | 'motion';

function getAccentConfig(accent: PlatformItem['accent']) {
  if (accent === 'emerald') {
    return { hex: '#10B981', buttonText: '#FFFFFF' };
  }
  if (accent === 'amber') {
    return { hex: '#F59E0B', buttonText: '#161114' };
  }
  return { hex: '#FF4D2E', buttonText: '#FFFFFF' };
}

function renderPlatformMotion(id: string) {
  if (id === 'built-to-orchestrate') {
    return <BuiltToOrchestrateMotion />;
  }
  if (id === 'devops-reference') {
    return <DevOpsCheatsheetsMotion />;
  }
  return <DevOpsPracticeMotion />;
}

export function PlatformsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewModes, setViewModes] = useState<Record<string, ViewMode>>({});

  const getMode = (id: string): ViewMode => viewModes[id] ?? 'screenshot';
  const setMode = (id: string, mode: ViewMode) =>
    setViewModes((prev) => ({ ...prev, [id]: mode }));

  const [featured, ...secondary] = builtPlatforms;
  const featuredAccent = getAccentConfig(featured.accent);
  const featuredMode = getMode(featured.id);

  return (
    <section
      id="platforms"
      className="relative overflow-hidden bg-[#21131B] py-24 text-[#FAF5F2] md:py-32 stripe-angle-band"
    >
      {/* Keep live Kubernetes rolling-lanes Three.js background untouched */}
      <ViewportWebGLGate className="pointer-events-none absolute inset-0 z-0">
        <SectionMeshCanvas mode="platforms" className="opacity-90" />
      </ViewportWebGLGate>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 border-b border-white/14 pb-8 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <p className="font-mono text-xs font-semibold text-[#FFC978]">
              Live Platforms &amp; Open Source
            </p>
            <KineticReveal delay={0.05}>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                Three engineering platforms, shipped live.
              </h2>
            </KineticReveal>
          </div>
          <p className="max-w-[38ch] text-sm leading-relaxed text-[#DECBD4] md:col-span-4 md:justify-self-end">
            Actual captures from each repository — toggle any showcase between the real site screenshot and its animated workflow.
          </p>
        </motion.div>

        {/* Asymmetrical Broadsheet Feature Spread: 01 Built to Orchestrate */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Chamfered dark hardware viewport */}
          <div className="chamfer-shadow-warm lg:col-span-7">
            <div className="chamfer-frame-dark">
              <div className="chamfer-panel overflow-hidden bg-[#2B1923]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-[#1A0F15] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 bg-[#FF4D2E]" />
                      <span className="h-2 w-2 bg-[#F59E0B]" />
                      <span className="h-2 w-2 bg-[#10B981]" />
                    </div>
                    <span className="ml-1 inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] font-semibold text-white/90">
                      <Globe className="h-3 w-3 shrink-0" style={{ color: featuredAccent.hex }} aria-hidden="true" />
                      <span className="truncate">{featured.displayUrl}</span>
                    </span>
                  </div>

                  <div
                    role="group"
                    aria-label={`Preview mode for ${featured.name}`}
                    className="flex items-center gap-1 border border-white/12 bg-[#2B1923] p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setMode(featured.id, 'screenshot')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                        featuredMode === 'screenshot'
                          ? 'bg-white text-[#161114]'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                      Real site
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode(featured.id, 'motion')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                        featuredMode === 'motion'
                          ? ''
                          : 'text-white/75 hover:text-white'
                      }`}
                      style={
                        featuredMode === 'motion'
                          ? { backgroundColor: featuredAccent.hex, color: featuredAccent.buttonText }
                          : undefined
                      }
                    >
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      Animated
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1118]">
                  <AnimatePresence mode="wait" initial={false}>
                    {featuredMode === 'screenshot' ? (
                      <motion.div
                        key="featured-real"
                        initial={{ opacity: 0.25, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        className="h-full w-full"
                      >
                        <img
                          src={featured.image}
                          alt={featured.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain object-center"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="featured-motion"
                        initial={{ opacity: 0.25, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="h-full w-full"
                      >
                        {renderPlatformMotion(featured.id)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Open unboxed editorial monograph column floating directly over the burgundy canvas */}
          <div className="relative flex flex-col justify-between lg:col-span-5">
            <span
              aria-hidden="true"
              className="ghost-numeral-warm pointer-events-none select-none font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em]"
            >
              01
            </span>

            <div className="-mt-4">
              <p className="font-mono text-[11px] font-semibold text-[#FFC978]">
                Featured · {featured.category}
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#DECBD4]">
                {featured.tagline}
              </p>

              {/* Flush hairline stat ledger */}
              <div className="mt-6 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-3.5">
                {featured.stats.map((stat) => (
                  <div key={stat.label} className="px-2 text-center first:pl-0 first:text-left last:pr-0">
                    <p
                      className="font-display text-xl font-extrabold tabular-nums"
                      style={{ color: featuredAccent.hex }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[9.5px] text-[#CFC2C8]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5">
                {featured.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: featuredAccent.hex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-white/15 pt-5">
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chamfer-sm inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: featuredAccent.hex,
                  color: featuredAccent.buttonText,
                }}
              >
                Open platform
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {featured.repoUrl && (
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-[#FFC978]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  Source repo
                </a>
              )}
            </div>
          </div>
        </motion.article>

        {/* Staggered Asymmetric Duo: 02 & 03 */}
        <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {secondary.map((platform, idx) => {
            const isExpanded = expandedId === platform.id;
            const mode = getMode(platform.id);
            const accent = getAccentConfig(platform.accent);
            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={idx === 1 ? 'lg:mt-14' : ''}
              >
                <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-white/14 pb-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold tabular-nums" style={{ color: accent.hex }}>
                      0{idx + 2}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-white/70">
                      {platform.category}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-white/55">{platform.displayUrl}</span>
                </div>

                <div className="chamfer-shadow-warm">
                  <div className="chamfer-frame-dark">
                    <article className="chamfer-panel flex h-full flex-col overflow-hidden bg-[#2B1923]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1A0F15] px-4 py-2.5">
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2 w-2 bg-[#FF4D2E]" />
                            <span className="h-2 w-2 bg-[#F59E0B]" />
                            <span className="h-2 w-2 bg-[#10B981]" />
                          </div>
                          <span className="ml-1 inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] font-semibold text-white/90">
                            <Globe className="h-3 w-3 shrink-0" style={{ color: accent.hex }} aria-hidden="true" />
                            <span className="truncate">{platform.displayUrl}</span>
                          </span>
                        </div>

                        <div
                          role="group"
                          aria-label={`Preview mode for ${platform.name}`}
                          className="flex items-center gap-1 border border-white/12 bg-[#2B1923] p-0.5"
                        >
                          <button
                            type="button"
                            onClick={() => setMode(platform.id, 'screenshot')}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                              mode === 'screenshot'
                                ? 'bg-white text-[#161114]'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            <Monitor className="h-3 w-3" aria-hidden="true" />
                            Real site
                          </button>
                          <button
                            type="button"
                            onClick={() => setMode(platform.id, 'motion')}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                              mode === 'motion'
                                ? ''
                                : 'text-white/75 hover:text-white'
                            }`}
                            style={
                              mode === 'motion'
                                ? { backgroundColor: accent.hex, color: accent.buttonText }
                                : undefined
                            }
                          >
                            <Layers className="h-3 w-3" aria-hidden="true" />
                            Animated
                          </button>
                        </div>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1118]">
                        <AnimatePresence mode="wait" initial={false}>
                          {mode === 'screenshot' ? (
                            <motion.div
                              key="real-screenshot"
                              initial={{ opacity: 0.25, scale: 0.99 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.99 }}
                              transition={{ duration: 0.2 }}
                              className="h-full w-full"
                            >
                              <img
                                src={platform.image}
                                alt={platform.imageAlt}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover object-top"
                              />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="animated-design"
                              initial={{ opacity: 0.25, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                              className="h-full w-full"
                            >
                              {renderPlatformMotion(platform.id)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10 bg-[#1A0F15]">
                        {platform.stats.map((stat) => (
                          <div key={stat.label} className="px-4 py-3 text-center">
                            <p
                              className="font-display text-lg font-extrabold tabular-nums"
                              style={{ color: accent.hex }}
                            >
                              {stat.value}
                            </p>
                            <p className="font-mono text-[10px] text-[#CFC2C8]">{stat.label}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                        <div>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                            {platform.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#CFC2C8]">
                            {platform.tagline}
                          </p>

                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className="mt-4 space-y-3 border-t border-white/12 pt-4"
                            >
                              <p className="text-sm leading-relaxed text-white/80">
                                {platform.description}
                              </p>
                              <ul className="space-y-2">
                                {platform.highlights.map((item) => (
                                  <li key={item} className="flex items-start gap-2 text-xs text-white/90">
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
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setExpandedId(isExpanded ? null : platform.id)}
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-white"
                            >
                              {isExpanded ? 'Hide details' : 'View highlights'}
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            {platform.repoUrl && (
                              <a
                                href={platform.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-white/70 transition-colors hover:text-white"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                Repo
                              </a>
                            )}
                          </div>

                          <a
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chamfer-sm inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                            style={{ backgroundColor: accent.hex, color: accent.buttonText }}
                          >
                            Open platform
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
