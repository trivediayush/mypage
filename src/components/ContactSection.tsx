import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { profile, serviceScopes } from '../data/portfolio';
import {
  buildMailtoUrl,
  formatBriefText,
  validateContactDraft,
  type ContactDraft,
} from '../utils/portfolioLogic';
import { SectionMeshCanvas } from './three/SectionMeshCanvas';
import { ViewportWebGLGate } from './three/ViewportWebGLGate';
import { KineticReveal, MagneticFrame } from './MotionChoreography';

interface ContactSectionProps {
  prefilledScope: string;
}

const SCOPE_OPTIONS = [
  ...serviceScopes.map((s) => s.name),
  'Full-time Role / Team Opportunity',
  'General Engineering Inquiry',
];

export function ContactSection({ prefilledScope }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [draft, setDraft] = useState<ContactDraft>({
    name: '',
    email: '',
    scope: SCOPE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraft, string>>>({});
  const [submittedDraft, setSubmittedDraft] = useState<ContactDraft | null>(null);

  useEffect(() => {
    if (prefilledScope) {
      setDraft((prev) => ({ ...prev, scope: prefilledScope }));
      setSubmittedDraft(null);
    }
  }, [prefilledScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(formatBriefText(submittedDraft));
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedDraft(null);
      return;
    }
    setErrors({});
    setSubmittedDraft({ ...draft });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#FF4D2E] via-[#E11D62] to-[#9F1239] py-24 text-white md:py-32 stripe-angle-top"
    >
      {/* Live 3D GLSL flowing warm coral-crimson-amber silk field */}
      <ViewportWebGLGate className="pointer-events-none absolute inset-0 z-0">
        <SectionMeshCanvas mode="contact" className="opacity-95" />
      </ViewportWebGLGate>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-white/85">
                Get in touch · atrivedi.online
              </p>
              <KineticReveal>
                <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.6rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-white">
                  Open to roles &amp; reviews.
                </h2>
              </KineticReveal>
              <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-white/90">
                Available for DevOps and Platform Engineering roles, infrastructure reviews, and focused delivery automation work.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-white hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#24141D] px-3 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/25 pt-4 text-sm font-semibold text-white">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Medium
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="chamfer-shadow-warm">
              <div className="chamfer-frame-dark">
                <div className="chamfer-panel bg-[#24141D] p-6 text-white md:p-9">
            <h3 className="font-display text-2xl font-bold tracking-tight text-white">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-[#CFC2C8]">
              Draft a note below to open in your email client or copy as text.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-white/85">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={draft.name}
                    onChange={(event) => setDraft((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="Priya Mehta"
                    className="mt-1.5 w-full border-b border-white/25 bg-[#1A0F15] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FF4D2E] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-[#FCD34D]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-white/85">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={draft.email}
                    onChange={(event) => setDraft((prev) => ({ ...prev, email: event.target.value }))}
                    placeholder="priya@company.com"
                    className="mt-1.5 w-full border-b border-white/25 bg-[#1A0F15] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FF4D2E] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#FCD34D]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-scope" className="block text-xs font-semibold text-white/85">
                  Subject
                </label>
                <select
                  id="contact-scope"
                  value={draft.scope}
                  onChange={(event) => setDraft((prev) => ({ ...prev, scope: event.target.value }))}
                  className="mt-1.5 w-full border-b border-white/25 bg-[#1A0F15] px-3.5 py-2.5 text-sm text-white focus:border-[#FF4D2E] focus:outline-none"
                >
                  {SCOPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-white/85">
                  Context
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={draft.message}
                  onChange={(event) => setDraft((prev) => ({ ...prev, message: event.target.value }))}
                  placeholder="Share a quick note about your cloud setup, timeline, or role..."
                  className="mt-1.5 w-full resize-none border-b border-white/25 bg-[#1A0F15] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FF4D2E] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-[#FCD34D]">{errors.message}</p>
                )}
              </div>

              <MagneticFrame>
                <button
                  type="submit"
                  className="chamfer-sm inline-flex items-center gap-2 bg-[#10B981] px-5 py-3 text-sm font-bold text-[#120E11] transition-all duration-150 hover:bg-[#34D399]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Preview message
                </button>
              </MagneticFrame>
            </form>

            {submittedDraft && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-[#10B981]/50 bg-[#10B981]/12 p-4"
              >
                <p className="text-sm font-bold text-[#6EE7B7]">
                  Message ready for {submittedDraft.name}
                </p>
                <p className="mt-1 font-mono text-xs text-white/85 whitespace-pre-line">
                  {formatBriefText(submittedDraft)}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoUrl(profile.email, submittedDraft)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#161114] transition-transform hover:scale-[1.02]"
                  >
                    Open in email app
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:border-white"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                        Copied message
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy text
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
