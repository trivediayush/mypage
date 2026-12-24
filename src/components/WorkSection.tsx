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
import { SectionMeshCanvas } from './three/SectionMeshCanvas';
import { ViewportWebGLGate } from './three/ViewportWebGLGate';
import { KineticReveal } from './MotionChoreography';

const ACCENT_STYLES = {
  coral: {
    text: 'text-[#C93318] dark:text-[#FF8E77]',
    bg: 'bg-[#FF4D2E]',
  },
  amber: {
    text: 'text-[#B45309] dark:text-[#FCD34D]',
    bg: 'bg-[#F59E0B]',
  },
  crimson: {
    text: 'text-[#A61146] dark:text-[#FDA4AF]',
    bg: 'bg-[#D91B5C]',
  },
  emerald: {
    text: 'text-[#047857] dark:text-[#6EE7B7]',
    bg: 'bg-[#059669]',
  },
};

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const visibleProjects = filterProjectsByCategory(projects, selectedCategory);
  const [activeId, setActiveId] = useState<string>(projects[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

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
  const activeIdx = visibleProjects.findIndex((p) => p.id === activeProject.id);

  return (
    <section id="work" className="relative overflow-hidden bg-[var(--canvas)] py-20 md:py-28">
      {/* Keep live Terraform/IaC coordinate grid Three.js background untouched */}
      <ViewportWebGLGate className="pointer-events-none absolute inset-0 z-0">
        <SectionMeshCanvas mode="work" className="opacity-85" />
      </ViewportWebGLGate>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Editorial Header + Sharp Hairline Filter Bar */}
        <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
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
            <KineticReveal delay={0.04}>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
                Systems shipped for real workloads.
              </h2>
            </KineticReveal>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap sm:flex-nowrap lg:shrink-0 items-center border border-[var(--line)] bg-[var(--surface)]"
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
                  className={`relative px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--surface)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Out-of-the-box Open Typographic Index + Chamfered Dossier Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Open exposed-rule ledger (no boxed SaaS cards!) */}
          <div className="divide-y divide-[var(--line)] border-b border-[var(--line)] lg:col-span-5">
            {visibleProjects.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              const style = ACCENT_STYLES[project.accent];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`group relative w-full py-5 pl-5 pr-2 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] ${
                    isSelected ? 'bg-[var(--surface)]/95' : 'hover:pl-6'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] transition-opacity ${
                      isSelected ? `${style.bg} opacity-100` : 'bg-[var(--line)] opacity-0 group-hover:opacity-100'
                    }`}
                  />
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex items-center gap-2 text-xs font-medium text-[var(--ink-muted)]">
                      <span className="font-mono font-bold tabular-nums">0{idx + 1}</span>
                      <span aria-hidden="true">/</span>
                      <span className={`font-semibold ${style.text}`}>{project.category}</span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? `${style.text} translate-x-0.5 -translate-y-0.5`
                          : 'text-[var(--ink-muted)] opacity-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className={`mt-2 font-display text-xl font-bold tracking-tight transition-colors ${
                      isSelected ? 'text-[var(--ink)]' : 'text-[var(--ink)]/75 group-hover:text-[var(--ink)]'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {project.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Chamfered Architectural Breakdown Dossier */}
          <div className="chamfer-shadow lg:col-span-7">
            <div className="chamfer-frame">
              <div className="chamfer-panel bg-[var(--surface)] p-6 md:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
                      <div>
                        <p className={`font-mono text-xs font-semibold ${activeAccent.text}`}>
                          {activeProject.context}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] md:text-3xl">
                          {activeProject.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="ghost-numeral hidden shrink-0 select-none font-display text-6xl font-extrabold leading-none tracking-[-0.06em] sm:block"
                      >
                        0{activeIdx + 1}
                      </span>
                    </div>

                    {/* Exposed ruled 3-row breakdown table (zero nested pill boxes!) */}
                    <div className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-5">
                        <p className="font-mono text-xs font-bold text-[var(--crimson)] sm:col-span-3">
                          01. Challenge
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:col-span-9">
                          {activeProject.problem}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-5">
                        <p className="font-mono text-xs font-bold text-[var(--coral)] sm:col-span-3">
                          02. Approach
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:col-span-9">
                          {activeProject.approach}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-5">
                        <p className="font-mono text-xs font-bold text-[var(--emerald)] sm:col-span-3">
                          03. Outcome
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--ink)] sm:col-span-9">
                          {activeProject.result}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <p className="font-mono text-xs text-[var(--ink-muted)]">
                        {formatInlineMetadata(activeProject.stack)}
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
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

                        <button
                          type="button"
                          onClick={() => setModalProject(activeProject)}
                          className="chamfer-sm inline-flex items-center gap-1.5 bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-[var(--surface)] transition-colors hover:bg-[var(--coral)] hover:text-white"
                        >
                          Read case study
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case study modal (solid dim backdrop, chamfered architectural panel) */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#180E14]/84 p-4 md:p-6"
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
              className="chamfer-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--line)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl md:p-9"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setModalProject(null)}
                className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] bg-[var(--surface-alt)] text-[var(--ink)] transition-colors hover:bg-[var(--coral)] hover:text-white"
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

              <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                {formatInlineMetadata(modalProject.stack)}
              </p>

              <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div className="py-5">
                  <h4 className="font-mono text-xs font-bold text-[var(--crimson)]">
                    01. Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {modalProject.problem}
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-xs font-bold text-[var(--coral)]">
                    02. Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {modalProject.approach}
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-xs font-bold text-[var(--emerald)]">
                    03. Result
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                    {modalProject.result}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                {modalProject.repoUrl ? (
                  <a
                    href={modalProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chamfer-sm inline-flex items-center gap-2 bg-[var(--coral)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--coral-deep)]"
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
                  className="chamfer-sm border border-[var(--line)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-alt)]"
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
