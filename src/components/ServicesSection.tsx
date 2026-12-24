import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { serviceScopes } from '../data/portfolio';
import { KineticReveal, MagneticFrame } from './MotionChoreography';

interface ServicesSectionProps {
  onSelectScope: (scopeName: string) => void;
}

const ACCENT_THEME = {
  coral: {
    bar: 'bg-[#FF4D2E]',
    badge: 'text-[#C93318] dark:text-[#FF9D8A]',
    check: '#FF4D2E',
  },
  crimson: {
    bar: 'bg-[#D91B5C]',
    badge: 'text-[#A61146] dark:text-[#FDA4AF]',
    check: '#D91B5C',
  },
  emerald: {
    bar: 'bg-[#059669]',
    badge: 'text-[#047857] dark:text-[#6EE7B7]',
    check: '#059669',
  },
};

export function ServicesSection({ onSelectScope }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(serviceScopes[0].id);
  const current = serviceScopes.find((item) => item.id === activeId) ?? serviceScopes[0];
  const currentIndex = serviceScopes.findIndex((item) => item.id === current.id);
  const theme = ACCENT_THEME[current.accent];

  return (
    <section id="services" className="bg-[var(--canvas)] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-semibold text-[var(--amber)]">
            Advisory &amp; Freelance
          </p>
          <KineticReveal>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Selected infrastructure support.
            </h2>
          </KineticReveal>
        </motion.div>

        {/* Horizontal monumental top tab bar (distinct from Work's vertical ledger!) */}
        <div
          role="tablist"
          aria-label="Infrastructure support areas"
          className="mt-12 grid grid-cols-1 border-y border-[var(--line)] md:grid-cols-3 md:divide-x md:divide-[var(--line)]"
        >
          {serviceScopes.map((service, index) => {
            const selected = service.id === activeId;
            const style = ACCENT_THEME[service.accent];
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveId(service.id)}
                className={`group relative border-b border-[var(--line)] p-6 text-left transition-colors last:border-b-0 md:border-b-0 ${
                  selected
                    ? 'bg-[var(--surface)]'
                    : 'bg-transparent hover:bg-[var(--surface)]/65'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[3px] transition-opacity ${
                    selected ? `${style.bar} opacity-100` : 'opacity-0'
                  }`}
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                    0{index + 1}.
                  </span>
                  <span
                    className={`h-2 w-2 rotate-45 transition-colors ${
                      selected ? style.bar : 'bg-[var(--line)]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className={`mt-3 font-display text-xl font-bold tracking-tight ${
                    selected ? 'text-[var(--ink)]' : 'text-[var(--ink)]/70 group-hover:text-[var(--ink)]'
                  }`}
                >
                  {service.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {service.scope}
                </p>
              </button>
            );
          })}
        </div>

        {/* Full-width architectural specification sheet */}
        <div className="mt-0 border-b border-[var(--line)] bg-[var(--surface)] p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span
                    aria-hidden="true"
                    className="ghost-numeral select-none font-display text-6xl font-extrabold leading-none tracking-[-0.06em]"
                  >
                    0{currentIndex + 1}
                  </span>
                  <p className={`mt-4 font-mono text-xs font-semibold ${theme.badge}`}>
                    Best for
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-[var(--ink)]">
                    {current.bestFor}
                  </p>
                </div>

                <div className="mt-8">
                  <MagneticFrame>
                    <button
                      type="button"
                      onClick={() => onSelectScope(current.name)}
                      className="chamfer-sm inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--surface)] transition-colors hover:bg-[var(--coral)] hover:text-white"
                    >
                      Ask about this work
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </MagneticFrame>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                  Deliverables
                </p>
                <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {current.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 text-sm leading-relaxed text-[var(--ink)]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                        0{idx + 1}
                      </span>
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.check }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
