import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { articles, profile } from '../data/portfolio';
import { formatInlineMetadata } from '../utils/portfolioLogic';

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
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Writing on Medium.
            </h2>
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
              <div key={article.id} className="group">
                <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center md:gap-6">
                  <div className="md:col-span-2">
                    <span className="font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                      0{index + 1}. {article.date}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      {formatInlineMetadata([article.topic, article.readTime])}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--coral)] md:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:justify-end">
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
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-all duration-150 hover:border-[var(--coral)] hover:bg-[var(--coral)] hover:text-white whitespace-nowrap shrink-0"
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
                      <ul className="grid grid-cols-1 gap-3 pb-6 md:grid-cols-3 md:pl-[16.66%]">
                        {article.takeaways.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 rounded-xl bg-[var(--canvas)] p-3.5 text-xs leading-relaxed text-[var(--ink)]"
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
