import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { skillDomains, skills, type SkillDomain } from '../data/portfolio';
import { countUniqueSkills, filterSkillsByDomain } from '../utils/portfolioLogic';
import { SkillIcon } from './SkillIcon';

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomain>('All');
  const filteredSkills = filterSkillsByDomain(skills, selectedDomain);
  const totalTools = countUniqueSkills(skills);

  return (
    <section id="skills" className="bg-[var(--canvas)] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-[var(--emerald)] tabular-nums">
              Technical Stack · {totalTools} Tools
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Tools operated in production.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap md:flex-nowrap lg:shrink-0 items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm"
          >
            {skillDomains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedDomain(domain)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-white' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-domain-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--ink)]"
                    />
                  )}
                  <span className="relative z-10">{domain}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-start justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--coral)]/55 hover:shadow-[0_16px_32px_-20px_rgba(255,77,46,0.3)]"
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-alt)] transition-transform duration-200 group-hover:scale-110"
                  style={{ color: skill.brandColor }}
                >
                  <SkillIcon id={skill.id} className="h-5 w-5" />
                </div>

                <div className="mt-4">
                  <p className="text-sm font-bold text-[var(--ink)]">{skill.name}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                    {skill.domain}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
