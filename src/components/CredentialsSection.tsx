import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolio';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education */}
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
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)]">
              Credentials &amp; degree.
            </h2>

            <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--canvas)] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171216] text-white dark:bg-[#FF4D2E]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>

              <p className="mt-5 font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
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
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold text-[var(--emerald)]">
              Oracle Cloud Certifications · 2025
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--canvas)] p-5 transition-colors hover:border-[var(--coral)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${
                        idx === 0
                          ? 'bg-[#FF4D2E]'
                          : idx === 1
                            ? 'bg-[#D91B5C]'
                            : 'bg-[#059669]'
                      }`}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink)]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                        {cert.issuer}
                        <span aria-hidden="true"> · </span>
                        {cert.track}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[var(--ink)] tabular-nums sm:pl-4">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
