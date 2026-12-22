import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { roles } from '../data/portfolio';
import { formatInlineMetadata } from '../utils/portfolioLogic';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIds, setOpenIds] = useState<string[]>(['sls']);
  const allExpanded = openIds.length === roles.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const toggleRole = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--coral)]">
              Career Timeline
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Production experience.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpenIds(allExpanded ? [] : roles.map((r) => r.id))}
            className="self-start sm:self-auto rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--coral)] hover:text-[var(--coral)]"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="relative mt-12 pl-7 md:pl-10">
          {/* Scroll-linked animated vertical career rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 top-2 bottom-2 w-[3px] rounded-full bg-[var(--surface-alt)]"
          >
            <motion.div
              style={{ scaleY: railScaleY }}
              className="h-full w-full origin-top rounded-full bg-[linear-gradient(180deg,#FF4D2E_0%,#F59E0B_35%,#D91B5C_70%,#059669_100%)]"
            />
          </div>

          <div className="space-y-4">
            {roles.map((role, index) => {
              const isOpen = openIds.includes(role.id);
              return (
                <div
                  key={role.id}
                  className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--canvas)] transition-colors hover:border-[var(--coral)]/45"
                >
                  <button
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-1 gap-3 p-5 text-left md:grid-cols-12 md:items-center md:gap-5 md:p-6"
                  >
                    <div className="md:col-span-3">
                      <p className="font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                        {role.period}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                        {role.current ? (
                          <span className="font-semibold text-[var(--emerald)]">Current role</span>
                        ) : (
                          role.employmentType
                        )}
                      </p>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                        {role.company}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--crimson)]">
                        {role.title}
                      </p>
                    </div>

                    <div className="md:col-span-4">
                      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                        {role.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-end md:col-span-1">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 ${
                          isOpen
                            ? 'border-[var(--coral)] bg-[var(--coral)] text-white rotate-180'
                            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-[var(--line)] bg-[var(--surface)]"
                      >
                        <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-12 md:p-6">
                          <div className="md:col-span-3">
                            <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
                              0{index + 1}. Focus areas
                            </span>
                            <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--ink)]">
                              {formatInlineMetadata(role.focusAreas)}
                            </p>
                          </div>

                          <ul className="space-y-2.5 md:col-span-9">
                            {role.details.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-muted)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--coral)]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
