import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { filterProjectsByCategory, formatInlineMetadata } from '../utils/portfolioLogic';
import { ProjectDiagram } from './ProjectDiagram';

type StageTab = 'architecture' | 'diagram' | 'breakdown' | 'config';

const ACCENT_STYLES = {
  coral: {
    text: 'text-[#C93318] dark:text-[#FF8E77]',
    bg: 'bg-[#FF4D2E]',
    ring: 'border-[#FF4D2E]',
  },
  amber: {
    text: 'text-[#B45309] dark:text-[#FCD34D]',
    bg: 'bg-[#F59E0B]',
    ring: 'border-[#F59E0B]',
  },
  crimson: {
    text: 'text-[#A61146] dark:text-[#FDA4AF]',
    bg: 'bg-[#D91B5C]',
    ring: 'border-[#D91B5C]',
  },
  emerald: {
    text: 'text-[#047857] dark:text-[#6EE7B7]',
    bg: 'bg-[#059669]',
    ring: 'border-[#059669]',
  },
};

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const visibleProjects = filterProjectsByCategory(projects, selectedCategory);
  const [activeId, setActiveId] = useState<string>(projects[0].id);
  const [stageTab, setStageTab] = useState<StageTab>('architecture');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  // Keep active selection valid when filtering
  const activeProject =
    visibleProjects.find((item) => item.id === activeId) ?? visibleProjects[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalProject]);

  const activeAccent = ACCENT_STYLES[activeProject.accent];

  return (
    <section id="work" className="warm-dot-matrix bg-[var(--canvas)] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header + Single-line Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <p className="font-mono text-xs font-semibold text-[var(--crimson)]">
              Architecture Case Studies
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Systems shipped for real workloads.
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap sm:flex-nowrap lg:shrink-0 items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] ${
                    active ? 'text-white' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--coral)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stripe-style Interactive Split Stage */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left selector rail */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {visibleProjects.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              const style = ACCENT_STYLES[project.accent];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setActiveId(project.id);
                    setStageTab('architecture');
                  }}
                  className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] ${
                    isSelected
                      ? `${style.ring} bg-[var(--surface)] shadow-[0_18px_40px_-20px_rgba(23,18,22,0.22)] -translate-y-0.5`
                      : 'border-[var(--line)] bg-[var(--surface)]/70 hover:bg-[var(--surface)] hover:border-[var(--ink)]/30'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-selected-stripe"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-x-0 top-0 h-[3px] ${style.bg}`}
                    />
                  )}
                  <p className="flex items-center gap-2 text-xs font-medium text-[var(--ink-muted)]">
                    <span className="font-mono font-semibold tabular-nums">0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${style.text}`}>{project.category}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {project.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right animated showcase stage */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_-28px_rgba(23,18,22,0.22)] md:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                    <div>
                      <p className={`text-xs font-semibold ${activeAccent.text}`}>
                        {activeProject.context}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] md:text-[28px]">
                        {activeProject.title}
                      </h3>
                    </div>

                    {/* Inner mode switch */}
                    <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1">
                      {(activeProject.repoImage
                        ? (['architecture', 'diagram', 'breakdown', 'config'] as StageTab[])
                        : (['architecture', 'breakdown', 'config'] as StageTab[])
                      ).map((tab) => {
                        const selected = stageTab === tab;
                        const label =
                          tab === 'architecture'
                            ? 'Animated'
                            : tab === 'diagram'
                              ? 'Repo photo'
                              : tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setStageTab(tab)}
                            className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                              selected
                                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated inner stage content */}
                  <div className="mt-6 min-h-[210px]">
                    <AnimatePresence mode="wait">
                      {stageTab === 'architecture' && (
                        <motion.div
                          key="tab-arch"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="min-h-[168px] w-full overflow-hidden rounded-xl">
                            <ProjectDiagram id={activeProject.id} />
                          </div>
                          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                            {activeProject.approach}
                          </p>
                        </motion.div>
                      )}

                      {stageTab === 'diagram' && activeProject.repoImage && (
                        <motion.div
                          key="tab-diagram"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white p-3">
                            <img
                              src={activeProject.repoImage}
                              alt={activeProject.repoImageAlt ?? activeProject.title}
                              referrerPolicy="no-referrer"
                              className="h-auto w-full rounded-lg object-contain"
                            />
                          </div>
                          <p className="mt-3 font-mono text-[11px] text-[var(--ink-muted)]">
                            Original workflow image from {activeProject.repoUrl?.replace('https://', '')}
                          </p>
                        </motion.div>
                      )}

                      {stageTab === 'breakdown' && (
                        <motion.div
                          key="tab-break"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-4"
                        >
                          <div className="rounded-xl bg-[var(--surface-alt)] p-4">
                            <p className="font-display text-xs font-bold text-[var(--crimson)]">
                              01. Challenge
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                              {activeProject.problem}
                            </p>
                          </div>
                          <div className="rounded-xl bg-[var(--surface-alt)] p-4">
                            <p className="font-display text-xs font-bold text-[var(--emerald)]">
                              02. Outcome
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                              {activeProject.result}
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {stageTab === 'config' && (
                        <motion.div
                          key="tab-config"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="rounded-xl bg-[#161114] p-5 font-mono text-xs leading-relaxed text-[#FAF5F2]"
                        >
                          <p className="mb-3 text-[10px] font-semibold text-[#FBBF24]">
                            Declarative summary
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap">
                            {activeProject.codeHint}
                          </pre>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <p className="mt-5 font-mono text-xs text-[var(--ink-muted)]">
                    {formatInlineMetadata(activeProject.stack)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                  <button
                    type="button"
                    onClick={() => setModalProject(activeProject)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-[var(--surface)] transition-all hover:bg-[var(--coral)] hover:text-white"
                  >
                    Read case study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--coral)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Source repo
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Case study modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#120E11]/75 p-4 backdrop-blur-sm md:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl md:p-8"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setModalProject(null)}
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-alt)] text-[var(--ink)] transition-colors hover:bg-[var(--coral)] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="pr-12 text-xs font-medium text-[var(--ink-muted)]">
                <span className={`font-semibold ${ACCENT_STYLES[modalProject.accent].text}`}>
                  {modalProject.category}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{modalProject.context}</span>
              </p>

              <h3
                id="case-study-title"
                className="mt-2 pr-12 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] md:text-3xl"
              >
                {modalProject.title}
              </h3>

              <div className="mt-5 min-h-[168px] w-full overflow-hidden rounded-xl">
                <ProjectDiagram id={modalProject.id} />
              </div>

              {modalProject.repoImage && (
                <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)] bg-white p-3">
                  <img
                    src={modalProject.repoImage}
                    alt={modalProject.repoImageAlt ?? modalProject.title}
                    referrerPolicy="no-referrer"
                    className="h-auto w-full rounded-lg object-contain"
                  />
                </div>
              )}

              <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                {formatInlineMetadata(modalProject.stack)}
              </p>

              <div className="mt-6 space-y-5 border-t border-[var(--line)] pt-6">
                <div>
                  <h4 className="font-display text-sm font-bold text-[var(--crimson)]">
                    01. Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {modalProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[var(--coral)]">
                    02. Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {modalProject.approach}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[var(--emerald)]">
                    03. Result
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                    {modalProject.result}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                {modalProject.repoUrl ? (
                  <a
                    href={modalProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--coral)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--coral-deep)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--ink-muted)]">
                    Production architecture summary
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-alt)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
