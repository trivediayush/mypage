import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Globe } from 'lucide-react';
import { clientWork } from '../data/portfolio';
import { JashodaAwsFlowMotion } from './PlatformShowcaseMotion';

export function ClientWorkSection() {
  const [showNotes, setShowNotes] = useState(false);

  return (
    <section
      id="clients"
      className="bg-[#F6EFEA] py-20 text-[#171216] md:py-24 dark:bg-[#1E171B] dark:text-[#FAF5F2]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Real live website capture inside crisp browser viewport */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[#191317] shadow-[0_24px_60px_-28px_rgba(23,18,22,0.38)] lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#161114] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D2E]/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/85" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-white/90">
                <Globe className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                <span>{clientWork.displayUrl}</span>
              </div>
              <span className="font-mono text-[10px] text-[#6EE7B7]">Live capture</span>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#1D1518]">
              <img
                src={clientWork.image}
                alt={clientWork.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--crimson)]">
                {clientWork.type}
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
                {clientWork.name}
              </h2>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {clientWork.summary}
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--ink-muted)]">
                {clientWork.cloud} · BIS Hallmarked (HM/C-7790594416)
              </p>

              {/* Animated AWS Hosting Delivery Flow matched to project description */}
              <JashodaAwsFlowMotion />

              {showNotes && (
                <motion.ul
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-5"
                >
                  {clientWork.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={clientWork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#171216] px-5 py-3 text-sm font-bold text-white transition-all duration-150 hover:bg-[#D91B5C] hover:-translate-y-0.5 whitespace-nowrap shrink-0 dark:bg-[#FF4D2E] dark:hover:bg-[#E11D62]"
              >
                Visit live site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setShowNotes((prev) => !prev)}
                aria-expanded={showNotes}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--crimson)] whitespace-nowrap shrink-0"
              >
                {showNotes ? 'Hide notes' : 'Delivery notes'}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showNotes ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
