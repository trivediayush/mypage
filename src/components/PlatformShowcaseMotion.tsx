import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Globe, Lock, Search, ShieldCheck, ShoppingBag } from 'lucide-react';

const CHEATSHEET_TRACKS = [
  { name: 'Kubernetes', count: 14, query: 'kubectl rollout status deploy/api', color: '#FF4D2E' },
  { name: 'AI-ML & llm-d', count: 13, query: 'helm install inference-pool llm-d', color: '#F59E0B' },
  { name: 'DevSecOps', count: 11, query: 'trivy fs --severity HIGH,CRITICAL .', color: '#D91B5C' },
  { name: 'Monitoring', count: 11, query: 'sum(rate(http_requests_total[5m]))', color: '#FF4D2E' },
  { name: 'CI-CD', count: 10, query: 'gh workflow run release.yml --ref main', color: '#F59E0B' },
  { name: 'Containerization', count: 9, query: 'docker buildx build --target runner .', color: '#10B981' },
  { name: 'Platform Eng', count: 7, query: 'crossplane beta trace claim.yaml', color: '#D91B5C' },
  { name: 'SRE & Ops', count: 7, query: 'slo burn-rate --window 1h --budget 2%', color: '#10B981' },
];

export function DevOpsCheatsheetsMotion() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CHEATSHEET_TRACKS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const current = CHEATSHEET_TRACKS[activeIdx];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#161114] p-5 text-[#FAF5F2]">
      {/* Animated Ctrl+K Search Bar */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#231B20] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Search className="h-3.5 w-3.5 shrink-0 text-[#FF6246]" aria-hidden="true" />
          <motion.span
            key={current.query}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28 }}
            className="truncate font-mono text-xs text-white"
          >
            {current.query}
          </motion.span>
        </div>
        <span className="shrink-0 rounded border border-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white/75">
          Ctrl+K
        </span>
      </div>

      {/* Interactive cycling 21-track matrix sample */}
      <div className="my-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {CHEATSHEET_TRACKS.map((track, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={track.name}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative overflow-hidden rounded-lg border px-2.5 py-2 text-left transition-all duration-200 ${
                active
                  ? 'border-white/50 bg-[#2C2127] -translate-y-0.5'
                  : 'border-white/10 bg-[#1F171C] hover:border-white/25'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cs-track-highlight"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-[2.5px]"
                  style={{ backgroundColor: track.color }}
                />
              )}
              <span className="block truncate text-[11px] font-bold text-white">
                {track.name}
              </span>
              <span className="mt-0.5 block font-mono text-[10px] text-[#CFC2C8] tabular-nums">
                {track.count} guides
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom verified summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono text-[11px] text-[#CFC2C8]">
        <span>VitePress · 155 Markdown files</span>
        <span style={{ color: current.color }} className="font-semibold">
          21 auto-indexed domains
        </span>
      </div>
    </div>
  );
}

const PRACTICE_TRACKS = [
  { years: '1 Yr', count: 535, pct: 25, label: 'Beginner / Entry', focus: 'Linux (290) · Docker (140) · Git & CI', color: '#F59E0B' },
  { years: '2 Yrs', count: 974, pct: 45, label: 'Junior–Mid', focus: 'CI/CD (217) · Terraform (142) · K8s (209)', color: '#FF4D2E' },
  { years: '3 Yrs', count: 426, pct: 20, label: 'Mid-Level', focus: 'AWS (165) · Azure & GCP (179) · Cilium', color: '#D91B5C' },
  { years: '4 Yrs', count: 169, pct: 8, label: 'Mid–Senior', focus: 'Platform & GitOps (41) · DevSecOps (38)', color: '#10B981' },
  { years: '5+ Yrs', count: 47, pct: 2, label: 'Senior / Staff', focus: 'Incident & SRE (49) · AI Infra & FinOps', color: '#34D399' },
];

export function DevOpsPracticeMotion() {
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PRACTICE_TRACKS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const current = PRACTICE_TRACKS[activeIdx];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#141A18] p-5 text-[#FAF5F2]">
      {/* Live bank readout */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#6EE7B7]">
            Experience Track Simulator
          </p>
          <p className="mt-0.5 font-display text-lg font-extrabold text-white tabular-nums">
            2,151 Q&amp;As · 139 2026 Scenarios
          </p>
        </div>
        <span
          className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-[#141A18] tabular-nums"
          style={{ backgroundColor: current.color }}
        >
          {current.years}
        </span>
      </div>

      {/* Animated distribution bar */}
      <div className="my-4 space-y-3">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
          {PRACTICE_TRACKS.map((track, idx) => (
            <motion.div
              key={track.years}
              animate={{
                opacity: idx === activeIdx ? 1 : 0.35,
                scaleY: idx === activeIdx ? 1.25 : 1,
              }}
              transition={{ duration: 0.25 }}
              style={{ width: `${Math.max(track.pct, 6)}%`, backgroundColor: track.color }}
              className="mx-[1px] h-full rounded-full"
            />
          ))}
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {PRACTICE_TRACKS.map((track, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={track.years}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-lg border px-1.5 py-2 text-center transition-all duration-200 ${
                  active
                    ? 'border-white/50 bg-white/12 -translate-y-0.5'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <span className="block font-mono text-[10px] font-bold text-white">
                  {track.years}
                </span>
                <span className="block font-mono text-[9px] text-white/70 tabular-nums">
                  {track.count} Qs
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.years}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-white/12 bg-black/25 px-3.5 py-2.5"
        >
          <p className="text-xs font-bold text-white">
            {current.label} — <span style={{ color: current.color }}>{current.count} questions</span>
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#CFC2C8]">{current.focus}</p>
        </motion.div>
      </div>

      {/* Bottom verified feature strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono text-[11px] text-[#CFC2C8]">
        <span>16 Topic Banks · Mock Interview</span>
        <span className="font-semibold text-[#6EE7B7]">Saved Q&amp;As · / Search</span>
      </div>
    </div>
  );
}

const JASHODA_STEPS = [
  { label: 'Visitor', sub: 'Shop · Cart', icon: ShoppingBag, color: '#FF4D2E' },
  { label: 'Domain', sub: 'DNS Route', icon: Globe, color: '#F59E0B' },
  { label: 'HTTPS', sub: 'TLS Lock', icon: Lock, color: '#D91B5C' },
  { label: 'AWS Host', sub: 'Deploy', icon: ShieldCheck, color: '#10B981' },
  { label: 'Storefront', sub: '925 Silver', icon: CheckCircle2, color: '#34D399' },
];

export function JashodaAwsFlowMotion() {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % JASHODA_STEPS.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[#161114] p-4 text-[#FAF5F2]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[#FBBF24]">
          AWS Hosting &amp; HTTPS Delivery Path
        </span>
        <span className="font-mono text-[10px] text-[#6EE7B7]">
          BIS Hallmarked Storefront
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {JASHODA_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const active = idx === pulseIdx;
          return (
            <motion.div
              key={step.label}
              animate={{
                borderColor: active ? step.color : 'rgba(255,255,255,0.12)',
                y: active ? -3 : 0,
              }}
              transition={{ duration: 0.25 }}
              className="relative flex min-w-0 flex-col items-start overflow-hidden rounded-xl border bg-[#221A1F] p-2.5"
            >
              <div className="flex w-full items-center justify-between">
                <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: step.color }} aria-hidden="true" />
                {idx < JASHODA_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-3 w-3 shrink-0 text-white/30 sm:block" aria-hidden="true" />
                )}
              </div>
              <p className="mt-2 w-full truncate text-[11px] font-bold text-white">{step.label}</p>
              <p className="w-full truncate font-mono text-[9.5px] text-[#CFC2C8]">{step.sub}</p>
              {active && (
                <motion.span
                  layoutId="jashoda-aws-pulse"
                  className="mt-2 h-[2px] w-full rounded-full"
                  style={{ backgroundColor: step.color }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const BTO_LABS = [
  {
    key: 'cluster',
    title: 'Cluster Lab',
    sub: 'maxSurge=1 · maxUnavailable=0',
    badge: 'Zero Downtime',
    detail: 'Pod scaling, OOMKill self-healing & v1 → v2 rolling updates.',
    color: '#F59E0B',
  },
  {
    key: 'yaml',
    title: 'YAML Studio',
    sub: '19 prod templates + diff',
    badge: 'Diff Viewer',
    detail: 'Deployment, StatefulSet, HTTPRoute, RBAC, NetworkPolicy & Helm.',
    color: '#FF4D2E',
  },
  {
    key: 'challenges',
    title: 'CKA/CKS Labs',
    sub: '5 guided missions',
    badge: 'Pass / Fail',
    detail: 'Fix probes, selectors, PSS hardening, OOM limits & traffic spikes.',
    color: '#D91B5C',
  },
  {
    key: 'lb',
    title: 'Load Balancer',
    sub: 'L4/L7 · 4 algorithms',
    badge: 'Failover',
    detail: 'Round Robin, Weighted RR, Least Connections & Consistent Hash.',
    color: '#10B981',
  },
];

export function BuiltToOrchestrateMotion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [rollIdx, setRollIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % BTO_LABS.length);
      setRollIdx((prev) => (prev + 1) % 5);
    }, 2100);
    return () => window.clearInterval(id);
  }, []);

  const current = BTO_LABS[activeIdx];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#191410] p-4 text-[#FAF5F2] md:p-5">
      {/* Header row with real EN · HI · ES language chips */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#FBBF24]">
            Interactive Harbor · Live Labs
          </p>
          <p className="mt-0.5 font-display text-lg font-extrabold leading-tight text-white tabular-nums">
            14 Modules · 65 Visual Lessons
          </p>
        </div>
        <span className="rounded-lg border border-white/15 bg-white/8 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FDE68A]">
          EN · HI · ES
        </span>
      </div>

      {/* Zero-downtime v1 -> v2 rolling update pod strip */}
      <div className="my-2 rounded-xl border border-white/12 bg-black/25 px-3 py-2">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] text-white/75">
          <span>Rolling Update · {current.sub}</span>
          <span style={{ color: current.color }} className="font-bold">
            {current.badge}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {Array.from({ length: 5 }).map((_, idx) => {
            const isV2 = idx <= rollIdx;
            const isTransition = idx === rollIdx;
            return (
              <motion.div
                key={idx}
                animate={{
                  backgroundColor: isTransition ? '#F59E0B' : isV2 ? '#10B981' : '#3C2F27',
                  scale: isTransition ? 1.05 : 1,
                }}
                transition={{ duration: 0.25 }}
                className="flex h-6 items-center justify-center rounded font-mono text-[9.5px] font-bold"
              >
                <span className={isV2 ? 'text-[#140F0C]' : 'text-white/80'}>
                  {isV2 ? 'v2 Ready' : 'v1 Live'}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 4 interactive lab selector cards */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {BTO_LABS.map((lab, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={lab.key}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`min-w-0 rounded-lg border px-2.5 py-1.5 text-left transition-all duration-200 ${
                active
                  ? 'border-white/50 bg-[#2C231C] -translate-y-0.5'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25'
              }`}
            >
              <span className="block truncate text-[11px] font-bold text-white">{lab.title}</span>
              <span
                className="mt-0.5 block truncate font-mono text-[9.5px]"
                style={{ color: active ? lab.color : 'rgba(255,255,255,0.62)' }}
              >
                {lab.badge}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 truncate border-t border-white/10 pt-2 font-mono text-[10.5px] text-[#CFC2C8]">
        {current.detail}
      </p>
    </div>
  );
}
