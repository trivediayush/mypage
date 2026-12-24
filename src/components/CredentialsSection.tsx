import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolio';
import { KineticReveal } from './MotionChoreography';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Monumental Degree Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-semibold text-[var(--coral)]">
              Education
            </p>
            <KineticReveal>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] md:text-4xl">
                Credentials &amp; degree.
              </h2>
            </KineticReveal>

            <div className="chamfer-shadow mt-8">
              <div className="chamfer-frame">
                <div className="chamfer-panel relative border-l-[4px] border-[var(--coral)] bg-[var(--canvas)] p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#24141D] text-white dark:bg-[#FF4D2E]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="ghost-numeral select-none font-display text-5xl font-extrabold leading-none tracking-[-0.06em]"
                    >
                      B.Tech
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                    {education.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--crimson)]">
                    {education.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {education.note}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Open Accreditation Ledger with giant hairline year stamps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-end lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold text-[var(--emerald)]">
              Oracle Cloud Certifications · 2025
            </p>
            <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.name}
                  className="group flex flex-col gap-3 py-6 transition-all duration-150 hover:pl-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center text-white ${
                        idx === 0
                          ? 'bg-[#FF4D2E]'
                          : idx === 1
                            ? 'bg-[#D91B5C]'
                            : 'bg-[#E36647]'
                      }`}
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--coral)]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                        {cert.issuer}
                        <span aria-hidden="true"> · </span>
                        {cert.track}
                      </p>
                    </div>
                  </div>
                  <span className="ghost-numeral select-none font-display text-4xl font-extrabold leading-none tracking-[-0.05em] tabular-nums sm:pl-4">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
