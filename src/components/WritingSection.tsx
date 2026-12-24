import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { articles, profile } from '../data/portfolio';
import { formatInlineMetadata } from '../utils/portfolioLogic';
import { KineticReveal } from './MotionChoreography';

export function WritingSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="writing"
      className="border-t border-[var(--line)] bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--crimson)]">
              Notes &amp; Articles
            </p>
            <KineticReveal>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
                Writing on Medium.
              </h2>
            </KineticReveal>
          </div>

          <a
            href={profile.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--coral)] hover:underline whitespace-nowrap shrink-0"
          >
            All articles on Medium
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {articles.map((article, index) => {
            const isOpen = openId === article.id;
            return (
              <div
                key={article.id}
                className="group relative transition-colors hover:bg-[var(--canvas)]/60"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 bg-gradient-to-b from-[#FF4D2E] via-[#F59E0B] to-[#D91B5C] transition-transform duration-200 group-hover:scale-y-100"
                />
                <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center md:gap-6 md:px-4">
                  <div className="flex items-baseline gap-3 md:col-span-2 md:flex-col md:gap-1">
                    <span className="ghost-numeral select-none font-display text-5xl font-extrabold leading-none tracking-[-0.06em]">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
                      {article.date}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      {formatInlineMetadata([article.topic, article.readTime])}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--coral)] md:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 md:col-span-3 md:justify-end">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : article.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                    >
                      Takeaways
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={article.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-[var(--line)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors duration-150 hover:border-[var(--coral)] hover:bg-[var(--coral)] hover:text-white whitespace-nowrap shrink-0"
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 divide-y divide-[var(--line)] border-t border-[var(--line)] md:grid-cols-3 md:divide-x md:divide-y-0">
                        {article.takeaways.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 bg-[var(--canvas)] p-5 text-xs leading-relaxed text-[var(--ink)]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--emerald)]" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
