import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ProjectDiagramProps {
  id: string;
}

const GOLDEN_AMI_STEPS = [
  { label: 'EventBridge', sub: 'Schedule', color: '#FF4D2E' },
  { label: 'Image Builder', sub: 'AL2023 · Private', color: '#F59E0B' },
  { label: 'CIS L1 + Agents', sub: 'SSM & CloudWatch', color: '#FF8042' },
  { label: 'Trivy Gate', sub: 'HIGH / CRIT', color: '#D91B5C' },
  { label: 'SSM + LT', sub: '/golden-ami/...', color: '#FBBF24' },
  { label: 'Lambda → ASG', sub: 'Instance Refresh', color: '#10B981' },
];

const DEVSECOPS_STEPS = [
  { label: 'Checkout', sub: 'GitHub Push', color: '#FF4D2E' },
  { label: 'Python Env', sub: 'requirements.txt', color: '#F59E0B' },
  { label: 'Pytest', sub: 'Unit Tests', color: '#FBBF24' },
  { label: 'SonarCloud', sub: 'Code Quality', color: '#D91B5C' },
  { label: 'Gitleaks', sub: '.gitleaks.toml', color: '#FF6246' },
  { label: 'Snyk', sub: 'Dep CVEs', color: '#10B981' },
];

function AnimatedStepPipeline({
  title,
  badge,
  steps,
  bg,
}: {
  title: string;
  badge: string;
  steps: Array<{ label: string; sub: string; color: string }>;
  bg: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, 1250);
    return () => window.clearInterval(timer);
  }, [steps.length]);

  return (
    <div
      className="flex h-full w-full flex-col justify-between rounded-xl p-4 text-white"
      style={{ backgroundColor: bg }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        <span className="font-semibold text-white/90">{title}</span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[#FBBF24]">{badge}</span>
      </div>

      {/* Animated connector progress track */}
      <div className="relative my-3 h-1 w-full overflow-hidden rounded-full bg-white/12">
        <motion.div
          animate={{ width: `${((activeIdx + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-[linear-gradient(90deg,#FF4D2E_0%,#F59E0B_35%,#D91B5C_70%,#10B981_100%)]"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {steps.map((step, idx) => {
          const active = idx === activeIdx;
          const passed = idx < activeIdx;
          return (
            <motion.button
              key={step.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              animate={{
                borderColor: active
                  ? step.color
                  : passed
                    ? 'rgba(16,185,129,0.5)'
                    : 'rgba(255,255,255,0.12)',
                y: active ? -2 : 0,
              }}
              transition={{ duration: 0.2 }}
              className="min-w-0 rounded-lg border bg-black/25 px-3 py-2.5 text-left"
            >
              <span
                className="block font-mono text-[9.5px] font-bold tabular-nums"
                style={{ color: active ? step.color : passed ? '#6EE7B7' : 'rgba(255,255,255,0.55)' }}
              >
                0{idx + 1}
              </span>
              <span className="mt-0.5 block text-[11.5px] font-bold leading-tight text-white">
                {step.label}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[9.5px] text-white/70">
                {step.sub}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function GcpMultiRegionMotion() {
  const [phase, setPhase] = useState<'active' | 'sync' | 'failover'>('active');

  useEffect(() => {
    const order: Array<'active' | 'sync' | 'failover'> = ['active', 'sync', 'failover'];
    let i = 0;
    const timer = window.setInterval(() => {
      i = (i + 1) % order.length;
      setPhase(order[i]);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl bg-[#201912] p-4 text-white">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold text-[#FDE68A]">GCP Multi-Region Topology</span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[#6EE7B7]">
          {phase === 'active'
            ? 'Serving Primary HA'
            : phase === 'sync'
              ? 'Terraform + Ansible Parity'
              : 'DR Failover Ready'}
        </span>
      </div>

      <div className="my-2 grid grid-cols-3 items-center gap-3">
        <motion.div
          animate={{
            borderColor: phase === 'active' ? '#F59E0B' : 'rgba(245,158,11,0.35)',
            scale: phase === 'active' ? 1.03 : 1,
          }}
          className="rounded-xl border-2 bg-[#302418] p-3 text-center"
        >
          <p className="text-xs font-bold text-white">Primary</p>
          <p className="font-mono text-[9.5px] text-[#FDE68A]">HA Region</p>
        </motion.div>

        <motion.div
          animate={{
            scale: phase === 'sync' ? 1.08 : 1,
            backgroundColor: phase === 'sync' ? '#FF4D2E' : '#3C261F',
          }}
          className="rounded-xl border border-[#FF4D2E]/60 px-2 py-3 text-center"
        >
          <p className="font-mono text-[10px] font-bold text-white">TF + ANS</p>
          <p className="mt-0.5 font-mono text-[8.5px] text-white/80">State Sync</p>
        </motion.div>

        <motion.div
          animate={{
            borderColor: phase === 'failover' ? '#10B981' : 'rgba(16,185,129,0.35)',
            scale: phase === 'failover' ? 1.03 : 1,
          }}
          className="rounded-xl border-2 bg-[#172A22] p-3 text-center"
        >
          <p className="text-xs font-bold text-white">Failover</p>
          <p className="font-mono text-[9.5px] text-[#A7F3D0]">DR Region</p>
        </motion.div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] text-white/65">
        <span>dev · ha · dr parity</span>
        <span>Zero manual drift</span>
      </div>
    </div>
  );
}

function AksMicroservicesMotion() {
  const [wave, setWave] = useState(0);
  const totalPods = 24; // represents 23+ microservices

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWave((prev) => (prev + 1) % totalPods);
    }, 320);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl bg-[#13221C] p-4 text-white">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold text-[#6EE7B7]">AKS Cluster · 23+ Microservices</span>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[#FDE68A]">
          Helm Rolling Update · Pod {String(wave + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="my-2 grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {Array.from({ length: totalPods }).map((_, idx) => {
          const isUpdating = idx === wave;
          const isNext = idx === (wave + 1) % totalPods;
          const bg = isUpdating ? '#F59E0B' : isNext ? '#FF4D2E' : '#10B981';
          return (
            <motion.div
              key={idx}
              animate={{
                backgroundColor: bg,
                scale: isUpdating ? 1.08 : 1,
                opacity: isUpdating ? 1 : 0.85,
              }}
              transition={{ duration: 0.18 }}
              className="flex h-6 items-center justify-center rounded font-mono text-[8.5px] font-bold text-[#0F1B16] tabular-nums"
            >
              svc{idx + 1}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] text-white/70">
        <span>Azure DevOps multi-stage CI/CD</span>
        <span className="text-[#6EE7B7]">Atomic Helm rollback ready</span>
      </div>
    </div>
  );
}

export function ProjectDiagram({ id }: ProjectDiagramProps) {
  if (id === 'golden-ami') {
    return (
      <AnimatedStepPipeline
        title="Golden AMI Factory · eu-west-2 (London)"
        badge="Private VPC · No NAT GW"
        steps={GOLDEN_AMI_STEPS}
        bg="#1F1517"
      />
    );
  }

  if (id === 'gcp-ha-dr') {
    return <GcpMultiRegionMotion />;
  }

  if (id === 'k8s-microservices') {
    return <AksMicroservicesMotion />;
  }

  return (
    <AnimatedStepPipeline
      title="GitHub Actions · Python DevSecOps CI"
      badge="6 Verified Stages"
      steps={DEVSECOPS_STEPS}
      bg="#23121A"
    />
  );
}
