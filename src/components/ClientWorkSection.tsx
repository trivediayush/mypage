import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Globe } from 'lucide-react';
import { clientWork } from '../data/portfolio';
import { JashodaAwsFlowMotion } from './PlatformShowcaseMotion';
import { KineticReveal, MagneticFrame } from './MotionChoreography';

export function ClientWorkSection() {
  const [showNotes, setShowNotes] = useState(false);

  return (
    <section
      id="clients"
      className="border-y border-[var(--line)] bg-[#F6EFEA] py-20 text-[#171216] md:py-28 dark:bg-[#1E171B] dark:text-[#FAF5F2]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Chamfered dark-plum frame with crisp offset coral architectural shadow */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="chamfer-shadow">
              <div className="chamfer-frame-dark">
                <div className="chamfer-panel overflow-hidden bg-[#24141D]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/12 bg-[#1A0F15] px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 bg-[#FF4D2E]" />
                      <span className="h-2 w-2 bg-[#F59E0B]" />
                      <span className="h-2 w-2 bg-[#10B981]" />
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-white/90">
                      <Globe className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                      <span>{clientWork.displayUrl}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#6EE7B7]">Live capture</span>
                  </div>

                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1D1118]">
                    <img
                      src={clientWork.image}
                      alt={clientWork.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Open editorial monograph column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                <p className="font-mono text-xs font-semibold text-[var(--crimson)]">
                  {clientWork.type}
                </p>
                <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                  Production Storefront
                </span>
              </div>

              <KineticReveal>
                <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                  {clientWork.name}
                </h2>
              </KineticReveal>

              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {clientWork.summary}
              </p>

              <p className="mt-3 border-l-2 border-[var(--coral)] pl-3 font-mono text-xs text-[var(--ink-muted)]">
                {clientWork.cloud} · BIS Hallmarked (HM/C-7790594416)
              </p>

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

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <MagneticFrame>
                <a
                  href={clientWork.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chamfer-sm inline-flex items-center gap-2 bg-[#24141D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--coral)] dark:bg-[#FF4D2E] dark:hover:bg-[#E03B1D]"
                >
                  Visit live store
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticFrame>

              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                aria-expanded={showNotes}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {showNotes ? 'Hide delivery notes' : 'View delivery notes'}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showNotes ? 'rotate-180' : ''}`}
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
