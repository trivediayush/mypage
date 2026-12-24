import type { SkillDomain, SkillId, SkillItem } from '../data/portfolio';

export type StackLayerId = 'foundation' | 'delivery' | 'signals';

export interface StackLayerMeta {
  id: StackLayerId;
  index: '01' | '02' | '03';
  label: string;
  shortLabel: string;
  radius: number;
  domains: Exclude<SkillDomain, 'All'>[];
}

export interface SkillDetail {
  layer: StackLayerId;
  roleSummary: string;
  contexts: string[];
  relatedIds: SkillId[];
}

export interface OrbitalNode {
  skill: SkillItem;
  layer: StackLayerId;
  layerIndex: string;
  ringIndex: number;
  angleDeg: number;
  radius: number;
  x: number;
  y: number;
  isHighlighted: boolean;
}

export interface TopologyLink {
  id: string;
  from: SkillId;
  to: SkillId;
  path: string;
  primary: boolean;
}

export const RADAR_SIZE = 640;
export const RADAR_CENTER = RADAR_SIZE / 2;

export const STACK_LAYERS: StackLayerMeta[] = [
  {
    id: 'foundation',
    index: '01',
    label: 'Cloud & Orchestration',
    shortLabel: 'Cloud · K8s',
    radius: 146,
    domains: ['Cloud', 'Kubernetes'],
  },
  {
    id: 'delivery',
    index: '02',
    label: 'IaC & Delivery Pipelines',
    shortLabel: 'IaC · CI/CD',
    radius: 218,
    domains: ['IaC', 'CI/CD'],
  },
  {
    id: 'signals',
    index: '03',
    label: 'Observability, Security & Systems',
    shortLabel: 'Ops · Sec · Sys',
    radius: 288,
    domains: ['Observability', 'Security', 'Systems'],
  },
];

// All descriptions strictly grounded in Ayush Trivedi's portfolio roles, projects, and live platforms.
export const SKILL_DETAILS: Record<SkillId, SkillDetail> = {
  aws: {
    layer: 'foundation',
    roleSummary:
      'Production hosting for Jashoda Jewels, immutable Golden AMI Image Builder pipelines in eu-west-2, Terraform infrastructure, and FinOps idle-resource audits.',
    contexts: ['SLS', 'Golden AMI Pipeline', 'Jashoda Jewels'],
    relatedIds: ['terraform', 'trivy', 'linux', 'ansible'],
  },
  azure: {
    layer: 'foundation',
    roleSummary:
      'Cloud infrastructure backing Azure Kubernetes Service (AKS) production environments across multi-stage application delivery workflows.',
    contexts: ['Aviasole Technologies', 'K8s Microservices Delivery'],
    relatedIds: ['kubernetes', 'azure-devops', 'helm', 'docker'],
  },
  gcp: {
    layer: 'foundation',
    roleSummary:
      'Multi-region development, high-availability, and disaster-recovery environments provisioned declaratively with reusable Terraform modules.',
    contexts: ['SLS', 'GCP Multi-Region HA & DR'],
    relatedIds: ['terraform', 'ansible', 'linux', 'grafana'],
  },
  kubernetes: {
    layer: 'foundation',
    roleSummary:
      'Operated AKS clusters running 23+ containerized microservices with zero-downtime rolling updates, troubleshooting, and interactive Cluster Lab lessons.',
    contexts: ['Aviasole Technologies', 'Built to Orchestrate'],
    relatedIds: ['helm', 'docker', 'argocd', 'azure', 'prometheus'],
  },
  docker: {
    layer: 'foundation',
    roleSummary:
      'Multi-stage container image builds, immutable digest packaging, and standardized runtime environments across CI/CD and Kubernetes workloads.',
    contexts: ['DevSecOps CI Pipeline', 'K8s Microservices Delivery', 'PearlThoughts'],
    relatedIds: ['kubernetes', 'helm', 'trivy', 'github-actions'],
  },
  helm: {
    layer: 'foundation',
    roleSummary:
      'Chart-based Kubernetes release packaging and atomic rollouts enabling repeatable promotion and safe rollback across 23+ microservices.',
    contexts: ['K8s Microservices Delivery', 'Built to Orchestrate'],
    relatedIds: ['kubernetes', 'argocd', 'azure-devops', 'docker'],
  },
  argocd: {
    layer: 'foundation',
    roleSummary:
      'GitOps-oriented cluster reconciliation and declarative deployment workflows documented across platform engineering guides and delivery stages.',
    contexts: ['DevOps Cheatsheets', 'Deploy Stage'],
    relatedIds: ['kubernetes', 'helm', 'git', 'github-actions'],
  },
  terraform: {
    layer: 'delivery',
    roleSummary:
      'Modular Infrastructure as Code managing AWS, GCP multi-region HA/DR topologies, and private-VPC EC2 Image Builder pipelines with strict remote state boundaries.',
    contexts: ['SLS', 'Golden AMI Pipeline', 'GCP Multi-Region HA & DR'],
    relatedIds: ['aws', 'gcp', 'ansible', 'git', 'jenkins'],
  },
  ansible: {
    layer: 'delivery',
    roleSummary:
      'Declarative configuration management standardizing server baselines, operational workflows, and repeatable host setup across cloud and on-prem environments.',
    contexts: ['SLS', 'GCP Multi-Region HA & DR'],
    relatedIds: ['terraform', 'linux', 'aws', 'gcp'],
  },
  'azure-devops': {
    layer: 'delivery',
    roleSummary:
      'Multi-stage build and release pipelines governing validation, approval gates, and artifact promotion across Azure Kubernetes workloads.',
    contexts: ['Aviasole Technologies', 'Medium Writing'],
    relatedIds: ['azure', 'kubernetes', 'helm', 'sonarqube'],
  },
  jenkins: {
    layer: 'delivery',
    roleSummary:
      'Automated CI/CD pipelines supporting hybrid on-premises infrastructure, EV engineering workloads, and repeatable application deployments.',
    contexts: ['SLS', 'VKAPS IT Solutions'],
    relatedIds: ['terraform', 'docker', 'git', 'bash'],
  },
  'github-actions': {
    layer: 'delivery',
    roleSummary:
      'Six-stage Python DevSecOps CI workflows running Pytest, SonarCloud, Gitleaks, Snyk, and Docker build stages on every pull request.',
    contexts: ['Aviasole Technologies', 'DevSecOps CI Pipeline'],
    relatedIds: ['python', 'sonarqube', 'snyk', 'docker'],
  },
  'gitlab-ci': {
    layer: 'delivery',
    roleSummary:
      'Automated build, test, and security-integrated delivery pipelines covered in technical cheatsheets and CI/CD engineering references.',
    contexts: ['DevOps Cheatsheets', 'CI/CD Delivery'],
    relatedIds: ['docker', 'git', 'trivy', 'kubernetes'],
  },
  grafana: {
    layer: 'signals',
    roleSummary:
      'Operational dashboards surfacing cluster health, workload SLO baselines, and infrastructure utilization trends before incidents affect users.',
    contexts: ['Observe Stage', 'DevOps Cheatsheets'],
    relatedIds: ['prometheus', 'opentelemetry', 'elk', 'kubernetes'],
  },
  prometheus: {
    layer: 'signals',
    roleSummary:
      'Time-series metrics collection and alerting baselines for containerized microservices, node health, and Kubernetes autoscaling readiness.',
    contexts: ['Observe Stage', 'AKS Operations'],
    relatedIds: ['grafana', 'kubernetes', 'opentelemetry', 'linux'],
  },
  opentelemetry: {
    layer: 'signals',
    roleSummary:
      'Unified tracing, metrics, and telemetry instrumentation patterns connecting application performance back to underlying infrastructure.',
    contexts: ['Observe Stage', 'DevOps Cheatsheets'],
    relatedIds: ['grafana', 'prometheus', 'elk', 'kubernetes'],
  },
  elk: {
    layer: 'signals',
    roleSummary:
      'Centralized log aggregation and diagnostics supporting faster root-cause analysis across distributed cloud and server environments.',
    contexts: ['Observe Stage', 'DevOps Cheatsheets'],
    relatedIds: ['grafana', 'opentelemetry', 'linux', 'bash'],
  },
  sonarqube: {
    layer: 'signals',
    roleSummary:
      'Shift-left static code quality and SAST gates blocking risky merges inside Azure DevOps and GitHub Actions pipelines prior to rollout.',
    contexts: ['Aviasole Technologies', 'DevSecOps CI Pipeline'],
    relatedIds: ['github-actions', 'azure-devops', 'trivy', 'snyk'],
  },
  trivy: {
    layer: 'signals',
    roleSummary:
      'Automated HIGH/CRITICAL container and Golden AMI vulnerability scanning enforcing fail-fast security gates before image promotion.',
    contexts: ['Aviasole Technologies', 'Golden AMI Pipeline'],
    relatedIds: ['docker', 'aws', 'sonarqube', 'snyk'],
  },
  snyk: {
    layer: 'signals',
    roleSummary:
      'Automated dependency and license vulnerability audits embedded inside CI workflows so issues surface during pull requests.',
    contexts: ['Aviasole Technologies', 'DevSecOps CI Pipeline'],
    relatedIds: ['github-actions', 'python', 'sonarqube', 'trivy'],
  },
  linux: {
    layer: 'signals',
    roleSummary:
      'Production server operations, CIS Level 1 hardening baselines, kernel/networking internals, and hands-on guides inside DevOps Cheatsheets.',
    contexts: ['VKAPS IT Solutions', 'Built to Orchestrate', 'DevOps Cheatsheets'],
    relatedIds: ['bash', 'ansible', 'aws', 'docker'],
  },
  python: {
    layer: 'signals',
    roleSummary:
      'Automation scripting, Pytest-backed CI pipelines, and operational utility tooling supporting cloud delivery and FinOps workflows.',
    contexts: ['DevSecOps CI Pipeline', 'DevOps Practice'],
    relatedIds: ['github-actions', 'snyk', 'aws', 'bash'],
  },
  bash: {
    layer: 'signals',
    roleSummary:
      'Shell automation, pipeline step scripting, server diagnostics, and repeatable runbook execution across Linux infrastructure.',
    contexts: ['VKAPS IT Solutions', 'PearlThoughts', 'DevOps Cheatsheets'],
    relatedIds: ['linux', 'jenkins', 'git', 'python'],
  },
  git: {
    layer: 'signals',
    roleSummary:
      'Branch protection, signed release tags, versioned Terraform modules, and GitOps-aligned delivery hygiene across every repository.',
    contexts: ['Commit Stage', 'All Engineering Projects'],
    relatedIds: ['github-actions', 'gitlab-ci', 'terraform', 'argocd'],
  },
};

export function getSkillLayer(id: SkillId): StackLayerId {
  return SKILL_DETAILS[id].layer;
}

export function getLayerMeta(layer: StackLayerId): StackLayerMeta {
  return STACK_LAYERS.find((item) => item.id === layer) ?? STACK_LAYERS[0];
}

export function computeOrbitalNodes(
  items: SkillItem[],
  selectedDomain: SkillDomain
): OrbitalNode[] {
  const result: OrbitalNode[] = [];

  STACK_LAYERS.forEach((layerMeta, ringIndex) => {
    const ringItems = items.filter((item) => SKILL_DETAILS[item.id].layer === layerMeta.id);
    // Offset each ring's starting phase so nodes never line up awkwardly along the same spoke.
    const startAngleDeg = ringIndex === 0 ? -90 : ringIndex === 1 ? -60 : -78;
    const stepDeg = ringItems.length > 0 ? 360 / ringItems.length : 0;

    ringItems.forEach((skill, idx) => {
      const angleDeg = startAngleDeg + idx * stepDeg;
      const rad = (angleDeg * Math.PI) / 180;
      const x = Math.round((RADAR_CENTER + Math.cos(rad) * layerMeta.radius) * 100) / 100;
      const y = Math.round((RADAR_CENTER + Math.sin(rad) * layerMeta.radius) * 100) / 100;

      result.push({
        skill,
        layer: layerMeta.id,
        layerIndex: layerMeta.index,
        ringIndex,
        angleDeg,
        radius: layerMeta.radius,
        x,
        y,
        isHighlighted: selectedDomain === 'All' || skill.domain === selectedDomain,
      });
    });
  });

  return result;
}

export function computeActiveLinks(
  activeSkillId: SkillId,
  nodes: OrbitalNode[]
): TopologyLink[] {
  const byId = new Map<SkillId, OrbitalNode>(nodes.map((node) => [node.skill.id, node]));
  const origin = byId.get(activeSkillId);
  if (!origin) return [];

  const detail = SKILL_DETAILS[activeSkillId];
  const links: TopologyLink[] = [];

  detail.relatedIds.forEach((targetId, idx) => {
    if (targetId === activeSkillId) return;
    const target = byId.get(targetId);
    if (!target) return;

    // Gentle orbital curve pulled subtly toward center for clean non-cluttered architectural routing.
    const midX = (origin.x + target.x) * 0.5;
    const midY = (origin.y + target.y) * 0.5;
    const pull = idx % 2 === 0 ? 0.28 : 0.16;
    const ctrlX = Math.round((midX + (RADAR_CENTER - midX) * pull) * 100) / 100;
    const ctrlY = Math.round((midY + (RADAR_CENTER - midY) * pull) * 100) / 100;

    links.push({
      id: `${activeSkillId}->${targetId}`,
      from: activeSkillId,
      to: targetId,
      path: `M ${origin.x} ${origin.y} Q ${ctrlX} ${ctrlY} ${target.x} ${target.y}`,
      primary: target.skill.domain === origin.skill.domain,
    });
  });

  return links;
}

export function groupSkillsByLayer(
  items: SkillItem[]
): Array<{ meta: StackLayerMeta; skills: SkillItem[] }> {
  return STACK_LAYERS.map((meta) => ({
    meta,
    skills: items.filter((item) => SKILL_DETAILS[item.id].layer === meta.id),
  }));
}

export function pickFallbackSkillId(
  items: SkillItem[],
  currentId: SkillId,
  domain: SkillDomain
): SkillId {
  if (domain === 'All') {
    return currentId;
  }
  const current = items.find((item) => item.id === currentId);
  if (current && current.domain === domain) {
    return currentId;
  }
  const firstMatch = items.find((item) => item.domain === domain);
  return firstMatch ? firstMatch.id : currentId;
}
