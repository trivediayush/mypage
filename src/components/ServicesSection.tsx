import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { serviceScopes } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectScope: (scopeName: string) => void;
}

const ACCENT_THEME = {
  coral: {
    activeBg: 'bg-[#FF4D2E]',
    badge: 'text-[#C93318] dark:text-[#FF9D8A]',
    check: '#FF4D2E',
  },
  crimson: {
    activeBg: 'bg-[#D91B5C]',
    badge: 'text-[#A61146] dark:text-[#FDA4AF]',
    check: '#D91B5C',
  },
  emerald: {
    activeBg: 'bg-[#059669]',
    badge: 'text-[#047857] dark:text-[#6EE7B7]',
    check: '#059669',
  },
};

export function ServicesSection({ onSelectScope }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(serviceScopes[0].id);
  const current = serviceScopes.find((item) => item.id === activeId) ?? serviceScopes[0];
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
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
            Selected infrastructure support.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Infrastructure support areas"
            className="flex flex-col gap-3 lg:col-span-5"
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
                  className={`rounded-2xl border p-5 text-left transition-all duration-150 ${
                    selected
                      ? `${style.activeBg} border-transparent text-white shadow-lg -translate-y-0.5`
                      : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--coral)]'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      selected ? 'text-white/80' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    0{index + 1}.
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight">
                    {service.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      selected ? 'text-white/90' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {service.scope}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm md:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <p className={`text-xs font-semibold ${theme.badge}`}>Best for</p>
                  <p className="mt-1 text-base font-semibold text-[var(--ink)]">
                    {current.bestFor}
                  </p>

                  <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                    Deliverables
                  </h3>

                  <ul className="mt-4 space-y-3 border-t border-[var(--line)] pt-5">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)]"
                      >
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

                <div className="mt-8 border-t border-[var(--line)] pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectScope(current.name)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--surface)] transition-all duration-150 hover:bg-[var(--coral)] hover:text-white hover:-translate-y-0.5"
                  >
                    Ask about this work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
