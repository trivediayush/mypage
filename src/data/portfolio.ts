export type ProjectCategory =
  | 'All'
  | 'Cloud & IaC'
  | 'Kubernetes & CI/CD'
  | 'Security & Automation';

export type SkillDomain =
  | 'All'
  | 'Cloud'
  | 'Kubernetes'
  | 'CI/CD'
  | 'IaC'
  | 'Observability'
  | 'Security'
  | 'Systems';

export type SkillId =
  | 'aws'
  | 'azure'
  | 'gcp'
  | 'azure-devops'
  | 'kubernetes'
  | 'helm'
  | 'argocd'
  | 'docker'
  | 'jenkins'
  | 'github-actions'
  | 'gitlab-ci'
  | 'terraform'
  | 'ansible'
  | 'grafana'
  | 'prometheus'
  | 'opentelemetry'
  | 'elk'
  | 'sonarqube'
  | 'trivy'
  | 'snyk'
  | 'python'
  | 'bash'
  | 'git'
  | 'linux';

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  tool: string;
  headline: string;
  detail: string;
  accent: 'coral' | 'crimson' | 'emerald' | 'amber';
  checks: string[];
  snippet: string;
}

export interface RoleItem {
  id: string;
  title: string;
  company: string;
  period: string;
  employmentType: string;
  current?: boolean;
  summary: string;
  details: string[];
  focusAreas: string[];
}

export interface PlatformItem {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  stats: Array<{ label: string; value: string }>;
  repoUrl?: string;
  image: string;
  imageAlt: string;
  accent: 'coral' | 'emerald' | 'amber';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  context: string;
  summary: string;
  stack: string[];
  problem: string;
  approach: string;
  result: string;
  repoUrl?: string;
  repoImage?: string;
  repoImageAlt?: string;
  accent: 'coral' | 'crimson' | 'emerald' | 'amber';
  codeHint: string;
}

export interface SkillItem {
  id: SkillId;
  name: string;
  domain: Exclude<SkillDomain, 'All'>;
  brandColor: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  track: string;
}

export interface ServiceScope {
  id: string;
  name: string;
  scope: string;
  bestFor: string;
  deliverables: string[];
  accent: 'coral' | 'crimson' | 'emerald';
}

export interface ArticleItem {
  id: string;
  title: string;
  summary: string;
  href: string;
  topic: string;
  date: string;
  readTime: string;
  takeaways: string[];
}

export const SITE_DOMAIN = 'atrivedi.online';

export const profile = {
  name: 'Ayush Trivedi',
  role: 'DevOps & Platform Engineer',
  location: 'India',
  tel: '+91-7987788900',
  telHref: '+917987788900',
  email: 'ayushtrivedi11jan@gmail.com',
  domainUrl: 'https://atrivedi.online/',
  links: {
    linkedin: 'https://www.linkedin.com/in/ayush-trivedi-in/',
    github: 'https://github.com/trivediayush',
    medium: 'https://medium.com/@ayushtrivedi11jan',
  },
  kicker: 'atrivedi.online · DevOps & Platform Engineering',
  headline: 'Multi-cloud, K8s & CI/CD automation in production.',
  abstract:
    'Operating multi-region GCP HA/DR, AKS microservices, modular Terraform IaC, immutable Golden AMIs, and shift-left DevSecOps pipelines.',
  facts: [
    {
      label: 'Current Role',
      value: 'DevOps & Cloud Engineer',
      subvalue: 'System Level Solutions (SLS)',
    },
    {
      label: 'Cloud Footprint',
      value: 'AWS · Azure · GCP',
      subvalue: 'Multi-region HA, DR & FinOps',
    },
    {
      label: 'Core Stack',
      value: 'Kubernetes · Terraform',
      subvalue: 'Ansible · Jenkins · DevSecOps',
    },
    {
      label: 'Live Platforms',
      value: '3 Engineering Portals',
      subvalue: 'cheatsheets · practice · orchestrate',
    },
  ],
};

export const navLinks = [
  { href: '#platforms', label: 'Platforms' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#writing', label: 'Writing' },
];

export const marqueeItems = [
  'Kubernetes & AKS',
  'Terraform IaC',
  'AWS · Azure · GCP',
  'Shift-Left DevSecOps',
  'Multi-Region HA & DR',
  'Jenkins & GitHub Actions',
  'Ansible Automation',
  'FinOps Governance',
  'OpenTelemetry & Grafana',
  'Golden AMI Pipelines',
];

export const heroPipelineStages: PipelineStage[] = [
  {
    id: 'commit',
    step: '01',
    label: 'Commit',
    tool: 'Git · Branch Policy',
    headline: 'Signed changes enter versioned delivery.',
    detail: 'Pull requests trigger automated validation before infrastructure or application code touches staging.',
    accent: 'coral',
    checks: ['PR review rules', 'Gitleaks secret guard', 'Immutable artifact tags'],
    snippet: `git tag -s v2.4.1 -m "Release promoted"\n✓ signature verified · branch protected`,
  },
  {
    id: 'build',
    step: '02',
    label: 'Build',
    tool: 'Docker · Jenkins · Actions',
    headline: 'Repeatable builds across identical images.',
    detail: 'Multi-stage pipelines package microservices and base images consistently across dev, staging, and prod.',
    accent: 'amber',
    checks: ['Multi-stage Docker builds', 'Helm chart packaging', 'Promotion-ready artifacts'],
    snippet: `docker buildx build --target runner .\n✓ immutable digest sha256:9f2c...b4a1`,
  },
  {
    id: 'scan',
    step: '03',
    label: 'Scan',
    tool: 'SonarQube · Trivy · Snyk',
    headline: 'Security gates fail fast in CI.',
    detail: 'Static analysis, dependency audits, and container CVE checks block risky builds before rollout.',
    accent: 'crimson',
    checks: ['SAST code quality', 'Container layer CVEs', 'Dependency license audit'],
    snippet: `trivy image --exit-code 1 app:v2.4.1\n✓ 0 critical · 0 high CVEs detected`,
  },
  {
    id: 'provision',
    step: '04',
    label: 'Provision',
    tool: 'Terraform · Ansible',
    headline: 'Declarative cloud across regions.',
    detail: 'AWS, Azure, and GCP environments provisioned from reusable modules with zero manual drift.',
    accent: 'coral',
    checks: ['Remote state boundaries', 'Multi-region HA/DR', 'CIS baseline hardening'],
    snippet: `terraform plan -var-file=prod.tfvars\n✓ 0 drift · HA & DR modules aligned`,
  },
  {
    id: 'deploy',
    step: '05',
    label: 'Deploy',
    tool: 'AKS · Helm · ArgoCD',
    headline: 'Controlled rollouts with safe rollback.',
    detail: 'Automated promotion across 23+ Kubernetes microservices with deterministic rollback runbooks.',
    accent: 'emerald',
    checks: ['Rolling & blue/green safety', 'Zero manual SSH steps', 'Instance refresh AMIs'],
    snippet: `helm upgrade --atomic core ./charts/app\n✓ 23/23 services healthy · rollback ready`,
  },
  {
    id: 'observe',
    step: '06',
    label: 'Observe',
    tool: 'Grafana · Prometheus · OTel',
    headline: 'Signals surface issues before users do.',
    detail: 'Dashboards, logs, traces, and FinOps utilization checks keep reliability and cloud spend in focus.',
    accent: 'emerald',
    checks: ['SLO & alert baselines', 'ELK log diagnostics', 'AWS idle-cost audits'],
    snippet: `finops audit --region ap-south-1\n✓ idle volumes flagged · SLO green`,
  },
];

export const builtPlatforms: PlatformItem[] = [
  {
    id: 'built-to-orchestrate',
    name: 'Built to Orchestrate',
    url: 'https://built-to-orchestrate.vercel.app/',
    displayUrl: 'built-to-orchestrate.vercel.app',
    category: 'Visual Systems & K8s Learning App',
    tagline: 'See how modern apps, networks & Kubernetes run — 14 modules, 65 visual lessons & live labs.',
    description:
      'Interactive visual platform covering Linux internals, L4/L7 load balancing, containers, Kubernetes (CKA), and security (CKS) with Cluster Lab zero-downtime rolling updates (maxSurge=1, maxUnavailable=0), YAML Studio with 19 production templates & diff viewer, 5 guided CKA/CKS challenges, runtime comparisons across 8 platforms, and live EN/HI/ES translation.',
    highlights: [
      '14 modules & 65 animated lessons with Simple Analogies & Engineer views',
      'Cluster Lab, L4/L7 Load Balancer Lab & YAML Studio (19 templates + diff)',
      '5 CKA/CKS challenges, 8 runtime comparisons & live EN · HI · ES translation',
    ],
    stats: [
      { label: 'Lessons', value: '65' },
      { label: 'Modules', value: '14' },
      { label: 'YAML Templates', value: '19' },
    ],
    repoUrl: 'https://github.com/trivediayush/built-to-orchestrate',
    image: '/src/assets/screenshots/bto_real.png',
    imageAlt: 'Screenshot of Built to Orchestrate showing the Interactive Harbor Doodle, 14 modules, 65 interactive lessons, Start Guided Lessons and Try Live Simulator actions',
    accent: 'amber',
  },
  {
    id: 'devops-reference',
    name: 'DevOps Cheatsheets & Reference',
    url: 'https://devops.atrivedi.online/',
    displayUrl: 'devops.atrivedi.online',
    category: 'VitePress Reference Site',
    tagline: 'Every tool. Every level. Interview-ready — 155 cheatsheets across 21 domains.',
    description:
      'Command-and-concept cheatsheet library built on VitePress covering Linux, YAML, PostgreSQL, Redis, Supabase, Firebase, Kubernetes, Backstage, Crossplane, Cilium eBPF, HolmesGPT AIOps, Gateway API Inference (llm-d), and GPU clusters with instant Ctrl+K search and light/dark mode.',
    highlights: [
      '155 Markdown cheatsheets across 21 auto-indexed engineering folders',
      'Instant Ctrl+K / ⌘K search with interactive Git-to-K8s pipeline diagram',
      'Covers Fundamentals through Platform Engineering, DevSecOps & AI Infra',
    ],
    stats: [
      { label: 'Cheatsheets', value: '155' },
      { label: 'Tracks', value: '21' },
      { label: 'Search', value: 'Ctrl+K' },
    ],
    repoUrl: 'https://github.com/trivediayush/devops-cheatsheets',
    image: '/src/assets/screenshots/devops_real.png',
    imageAlt: 'Screenshot of devops.atrivedi.online showing DevOps Cheatsheets hero, interactive pipeline widget, Ctrl+K search, and 21 domain tracks',
    accent: 'coral',
  },
  {
    id: 'devops-practice',
    name: 'DevOps Practice — Interview Q&A Handbook',
    url: 'https://practice.atrivedi.online/',
    displayUrl: 'practice.atrivedi.online',
    category: 'Interactive Q&A Web App',
    tagline: '2,151 structured DevOps, Cloud & SRE questions across 1–5+ year tracks.',
    description:
      'Interactive React & TypeScript practice bank covering 16 topic areas and 139 2026 trend scenarios — with 1 to 5+ year experience tracks, Mock Interview mode, progress tracking, saved Q&As for revision, and instant "/" search.',
    highlights: [
      '2,151 Q&As across 16 banks including Kubernetes (209), Linux (290) & CI/CD (217)',
      '139 trend scenarios across 1 Yr (535) to 5+ Yrs (47) experience tracks',
      'Built-in Mock Interview mode, learned progress tracker & Saved Q&As',
    ],
    stats: [
      { label: 'Questions', value: '2,151' },
      { label: '2026 Scenarios', value: '139' },
      { label: 'Topic Banks', value: '16' },
    ],
    repoUrl: 'https://github.com/trivediayush/devops-practice',
    image: '/src/assets/screenshots/practice_real.png',
    imageAlt: 'Screenshot of practice.atrivedi.online showing 2,151 Q&As, 139 2026 trend scenarios, 1 to 5+ year experience tracks, and 16 topic banks sidebar',
    accent: 'emerald',
  },
];

export const projectCategories: ProjectCategory[] = [
  'All',
  'Cloud & IaC',
  'Kubernetes & CI/CD',
  'Security & Automation',
];

export const projects: ProjectItem[] = [
  {
    id: 'golden-ami',
    title: 'Golden AMI Pipeline Pattern',
    category: 'Security & Automation',
    context: 'Amazon Linux 2023 · AWS eu-west-2',
    summary: 'Private-VPC EC2 Image Builder pipeline with CIS Level 1 subset, Trivy gate, SSM & ASG Instance Refresh.',
    stack: ['AWS eu-west-2', 'Terraform', 'EC2 Image Builder', 'Trivy', 'Lambda', 'SSM'],
    problem:
      'Generic base AMIs configured via user data or post-launch tooling drift over time, leaving EC2 fleets running inconsistent patch and hardening baselines.',
    approach:
      'Built an immutable Amazon Linux 2023 pipeline in Terraform using EventBridge, EC2 Image Builder inside a private VPC (no NAT Gateway), CIS Level 1 hardening subset, SSM & CloudWatch agents, automated Trivy HIGH/CRITICAL validation, SSM Parameter Store publishing, Launch Template versioning, and a Lambda Rollout Controller triggering ASG Instance Refresh.',
    result:
      'Every newly launched EC2 instance boots from the same validated, versioned Golden AMI without mutating running production instances.',
    repoUrl: 'https://github.com/trivediayush/golden-ami',
    accent: 'coral',
    codeHint: `region: eu-west-2 # London (no NAT GW)\nbase_os: amazon-linux-2023\ngates: [cis-level-1-subset, trivy-high-crit]\noutput: ssm:/golden-ami/... -> launch-template\nrollout: lambda -> asg-instance-refresh`,
  },
  {
    id: 'gcp-ha-dr',
    title: 'GCP Multi-Region HA & DR',
    category: 'Cloud & IaC',
    context: 'Multi-Region Topology · Production',
    summary: 'Declarative GCP dev, high-availability, and disaster-recovery environments via Terraform & Ansible.',
    stack: ['Google Cloud', 'Terraform', 'Ansible'],
    problem:
      'Development, high-availability, and disaster-recovery environments require strict parity and repeatable provisioning so failover topology never diverges from production.',
    approach:
      'Designed and provisioned multi-region Google Cloud environments declaratively with Terraform, paired with Ansible playbooks governing consistent server configuration and operational readiness.',
    result:
      'Infrastructure is version-controlled as code, allowing regional environments to be provisioned, updated, and audited through a single repeatable workflow.',
    accent: 'amber',
    codeHint: `module "regional_ha" {\n  source  = "./modules/gcp-env"\n  regions = ["primary", "failover"]\n  config  = "ansible/baseline.yml"\n}`,
  },
  {
    id: 'k8s-microservices',
    title: 'Kubernetes Microservices Delivery',
    category: 'Kubernetes & CI/CD',
    context: 'Production Operations · 23+ Microservices',
    summary: 'Standardized AKS workloads, Helm releases, and multi-stage Azure DevOps pipelines at scale.',
    stack: ['Microsoft Azure', 'AKS', 'Azure DevOps', 'Helm', 'Docker'],
    problem:
      'Operating more than twenty interconnected microservices requires standardized packaging, predictable rollout mechanics, and minimal manual intervention during releases.',
    approach:
      'Maintained Azure Kubernetes Service workloads, Helm-backed release workflows, and multi-stage Azure DevOps pipelines supporting automated validation and deployment across 23+ services.',
    result:
      'Delivered a consistent, production-oriented Kubernetes release workflow that improved deployment reliability and lowered day-to-day operational friction.',
    accent: 'emerald',
    codeHint: `release: microservices-suite\nservices: 23+\nstrategy: helm rolling --atomic\npipeline: azure-devops multi-stage`,
  },
  {
    id: 'devsecops-pipeline',
    title: 'DevSecOps CI Pipeline',
    category: 'Security & Automation',
    context: 'Python CI · GitHub Actions',
    summary: 'Six-stage GitHub Actions workflow integrating Pytest, SonarCloud, Gitleaks, and Snyk checks in CI.',
    stack: ['GitHub Actions', 'Python', 'Pytest', 'SonarCloud', 'Gitleaks', 'Snyk', 'Docker'],
    problem:
      'Code-quality defects, accidentally committed secrets, and vulnerable Python dependencies are far harder to remediate when left until release time.',
    approach:
      'Implemented a GitHub Actions CI pipeline for Python covering checkout, environment setup, Pytest unit tests, SonarCloud static code-quality analysis, Gitleaks secret detection (.gitleaks.toml), and Snyk dependency vulnerability scanning alongside a Dockerfile and workflow notification stage.',
    result:
      'Moves automated testing, code-quality checks, secret scanning, and dependency audits directly into every pull-request and CI build cycle.',
    repoUrl: 'https://github.com/trivediayush/devsecops-ci-pipeline',
    repoImage: '/src/assets/screenshots/devsecops_real.png',
    repoImageAlt: 'Workflow diagram from trivediayush/devsecops-ci-pipeline showing GitHub push, CI trigger, unit tests, code quality analysis, secrets scan, dependency scan, Docker build, and Slack notification',
    accent: 'crimson',
    codeHint: `ci: github-actions (python)\nstages:\n  1. checkout + pip install -r requirements.txt\n  2. pytest tests/\n  3. sonarcloud code quality\n  4. gitleaks detect --config .gitleaks.toml\n  5. snyk test`,
  },
];

export const roles: RoleItem[] = [
  {
    id: 'sls',
    title: 'DevOps & Cloud Engineer',
    company: 'System Level Solutions (SLS)',
    period: 'Apr 2026 — Present',
    employmentType: 'Full-time',
    current: true,
    summary:
      'Hybrid cloud & on-prem CI/CD, multi-region GCP HA/DR, Terraform, Ansible, and AWS FinOps.',
    details: [
      'Develop and maintain Jenkins CI/CD pipelines supporting on-premises infrastructure and EV engineering workloads.',
      'Provision and manage AWS and Google Cloud environments using modular Terraform configurations.',
      'Standardize server configuration and operational workflows across environments using Ansible.',
      'Designed and provisioned multi-region GCP environments covering development, high availability, and disaster recovery.',
      'Apply FinOps practices across AWS workloads to identify idle capacity and reduce recurring cloud spend.',
    ],
    focusAreas: ['AWS', 'Google Cloud', 'Terraform', 'Ansible', 'Jenkins', 'FinOps'],
  },
  {
    id: 'aviasole',
    title: 'DevOps Engineer',
    company: 'Aviasole Technologies',
    period: 'Nov 2025 — Apr 2026',
    employmentType: 'Full-time',
    summary:
      'Managed AKS clusters running 23+ microservices with shift-left DevSecOps pipelines on Azure.',
    details: [
      'Built and maintained automated CI/CD pipelines using GitHub Actions and Azure DevOps.',
      'Integrated shift-left DevSecOps validation with SonarQube, Trivy, and Snyk prior to deployment.',
      'Managed Azure Kubernetes Service (AKS) environments hosting 23+ containerized microservices.',
      'Provisioned and maintained Azure cloud infrastructure across application environments.',
      'Supported day-to-day Kubernetes release operations, troubleshooting, and workload stability.',
    ],
    focusAreas: ['Microsoft Azure', 'AKS', 'GitHub Actions', 'Azure DevOps', 'SonarQube', 'Trivy'],
  },
  {
    id: 'vkaps',
    title: 'DevOps Engineer Intern',
    company: 'VKAPS IT Solutions Pvt. Ltd.',
    period: 'Jun 2025 — Oct 2025',
    employmentType: 'Engineering Internship',
    summary:
      'Jenkins deployment workflows, Linux server operations, and cross-stack database diagnostics.',
    details: [
      'Developed and maintained Jenkins pipelines automating repeatable application deployment workflows.',
      'Maintained and troubleshot server infrastructure supporting active application environments.',
      'Investigated database-related operational issues across application and infrastructure layers.',
      'Supported CI/CD release coordination across development and operational environments.',
    ],
    focusAreas: ['Jenkins', 'Linux', 'CI/CD', 'Server Operations', 'Database Diagnostics'],
  },
  {
    id: 'pearlthoughts',
    title: 'DevOps Intern',
    company: 'PearlThoughts',
    period: 'May 2025',
    employmentType: 'Engineering Internship',
    summary:
      'Cut manual deployment steps by 60% through automation workflows and standardized runbooks.',
    details: [
      'Designed deployment automation workflows that reduced manual release steps by 60%.',
      'Documented CI/CD architecture and operational recovery procedures through standardized runbooks.',
      'Worked across containerized workloads and cloud provisioning in production-oriented setups.',
    ],
    focusAreas: ['Deployment Automation', 'Docker', 'Runbooks', 'Cloud Workflows'],
  },
];

export const skillDomains: SkillDomain[] = [
  'All',
  'Cloud',
  'Kubernetes',
  'CI/CD',
  'IaC',
  'Observability',
  'Security',
  'Systems',
];

export const skills: SkillItem[] = [
  { id: 'aws', name: 'AWS', domain: 'Cloud', brandColor: '#FF9900' },
  { id: 'azure', name: 'Microsoft Azure', domain: 'Cloud', brandColor: '#0078D4' },
  { id: 'gcp', name: 'Google Cloud', domain: 'Cloud', brandColor: '#4285F4' },
  { id: 'azure-devops', name: 'Azure DevOps', domain: 'CI/CD', brandColor: '#0078D7' },
  { id: 'kubernetes', name: 'Kubernetes', domain: 'Kubernetes', brandColor: '#326CE5' },
  { id: 'docker', name: 'Docker', domain: 'Kubernetes', brandColor: '#2496ED' },
  { id: 'helm', name: 'Helm', domain: 'Kubernetes', brandColor: '#0F1689' },
  { id: 'argocd', name: 'ArgoCD', domain: 'Kubernetes', brandColor: '#EF7B4D' },
  { id: 'terraform', name: 'Terraform', domain: 'IaC', brandColor: '#7B42BC' },
  { id: 'ansible', name: 'Ansible', domain: 'IaC', brandColor: '#EE0000' },
  { id: 'jenkins', name: 'Jenkins', domain: 'CI/CD', brandColor: '#D24939' },
  { id: 'github-actions', name: 'GitHub Actions', domain: 'CI/CD', brandColor: '#2088FF' },
  { id: 'gitlab-ci', name: 'GitLab CI', domain: 'CI/CD', brandColor: '#FC6D26' },
  { id: 'grafana', name: 'Grafana', domain: 'Observability', brandColor: '#F46800' },
  { id: 'prometheus', name: 'Prometheus', domain: 'Observability', brandColor: '#E6522C' },
  { id: 'opentelemetry', name: 'OpenTelemetry', domain: 'Observability', brandColor: '#F5A800' },
  { id: 'elk', name: 'ELK Stack', domain: 'Observability', brandColor: '#005571' },
  { id: 'sonarqube', name: 'SonarQube', domain: 'Security', brandColor: '#4E9BCD' },
  { id: 'trivy', name: 'Trivy', domain: 'Security', brandColor: '#1904DA' },
  { id: 'snyk', name: 'Snyk', domain: 'Security', brandColor: '#4C4A73' },
  { id: 'linux', name: 'Linux', domain: 'Systems', brandColor: '#FCC624' },
  { id: 'python', name: 'Python', domain: 'Systems', brandColor: '#3776AB' },
  { id: 'bash', name: 'Bash', domain: 'Systems', brandColor: '#4EAA25' },
  { id: 'git', name: 'Git', domain: 'Systems', brandColor: '#F05032' },
];

export const clientWork = {
  name: 'Jashoda Jewels',
  type: 'Freelance AWS Client · Live Storefront',
  url: 'https://www.jashodajewels.com/',
  displayUrl: 'jashodajewels.com',
  cloud: 'Amazon Web Services (AWS)',
  image: '/src/assets/screenshots/jashoda_real.png',
  imageAlt: 'Live screenshot of jashodajewels.com showing the pure sterling silver jewellery storefront, search bar, collections, and Explore Now hero',
  summary:
    'AWS hosting, domain routing, HTTPS hardening, and handover for a live BIS-hallmarked pure sterling 925 & 999 silver jewellery storefront.',
  details: [
    'Production hosting on Amazon Web Services (AWS) for jashodajewels.com — a BIS Hallmarked pure sterling 925 & 999 silver jewellery store (collections including Banaras Mist & Premium Silver Coins).',
    'Configured cloud hosting, domain routing, HTTPS security, and repeatable deployment workflows supporting storefront search, wishlist, and cart traffic.',
    'Delivered operational handover documentation for ongoing independent AWS maintenance.',
  ],
};

export const education = {
  degree: 'Bachelor of Technology (B.Tech), Computer Science',
  institution: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
  period: 'Jul 2021 — Jul 2025',
  note: 'Computer science fundamentals applied directly toward cloud infrastructure, Linux systems, automation, and software delivery.',
};

export const certifications: CertificationItem[] = [
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    issuer: 'Oracle',
    year: '2025',
    track: 'DevOps',
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Architect Associate',
    issuer: 'Oracle',
    year: '2025',
    track: 'Architecture',
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    track: 'Foundations',
  },
];

export const serviceScopes: ServiceScope[] = [
  {
    id: 'cloud-setup',
    name: 'Cloud & Infrastructure Setup',
    scope:
      'Clean, reproducible AWS or Azure environments for teams moving away from manually configured servers.',
    bestFor: 'New products, scaling teams, or workloads needing structured IaC foundations',
    deliverables: [
      'Modular Terraform definitions for core cloud resources',
      'Networking, compute, storage, and least-privilege access setup',
      'Automated deployment workflow and operational documentation',
      'Clear handover notes so internal teams retain full ownership',
    ],
    accent: 'coral',
  },
  {
    id: 'cicd-automation',
    name: 'CI/CD & Delivery Automation',
    scope:
      'Multi-stage delivery pipelines that make releases repeatable, security-gated, and safe to roll back.',
    bestFor: 'Teams eliminating manual deployments or fragile release scripts',
    deliverables: [
      'End-to-end CI/CD pipeline architecture and implementation',
      'Automated build, test, security scanning, and promotion stages',
      'Environment parity improvements across staging and production',
      'Standardized deployment and rollback operational runbooks',
    ],
    accent: 'crimson',
  },
  {
    id: 'infra-review',
    name: 'Infrastructure & FinOps Review',
    scope:
      'An independent technical audit focused on reliability, security posture, and recurring cloud cost hygiene.',
    bestFor: 'Teams with live infrastructure seeking an objective remediation roadmap',
    deliverables: [
      'Prioritized technical findings ranked by operational risk',
      'CI/CD workflow and IAM access-hygiene assessment',
      'Cloud spend and unused resource optimization observations',
      'Actionable, phased remediation plan',
    ],
    accent: 'emerald',
  },
];

export const articles: ArticleItem[] = [
  {
    id: 'aks-guide',
    title: 'Getting Started with Kubernetes on Azure',
    summary: 'Standing up and operating an AKS environment with production discipline.',
    href: 'https://medium.com/@ayushtrivedi11jan',
    topic: 'Kubernetes',
    date: '2026',
    readTime: '8 min read',
    takeaways: [
      'Cluster sizing and node-pool decisions that are costly to change after launch',
      'Ingress routing, DNS management, and TLS certificate automation',
      'Baseline metrics and alerts required before onboarding production workloads',
    ],
  },
  {
    id: 'terraform-lessons',
    title: 'Terraform Best Practices I Learned the Hard Way',
    summary: 'Field-tested lessons on remote state, module boundaries, naming, and maintainable IaC.',
    href: 'https://medium.com/@ayushtrivedi11jan',
    topic: 'Infrastructure as Code',
    date: '2026',
    readTime: '6 min read',
    takeaways: [
      'Structuring remote state and environment boundaries so blast radius stays contained',
      'Recognizing when a Terraform module reduces complexity versus adding indirection',
      'Enforcing consistent resource naming and FinOps tagging conventions',
    ],
  },
  {
    id: 'azure-devops-cicd',
    title: 'Building CI/CD Pipelines with Azure DevOps',
    summary: 'Multi-stage delivery workflows balancing velocity with safe environment promotion.',
    href: 'https://medium.com/@ayushtrivedi11jan',
    topic: 'CI/CD Engineering',
    date: '2025',
    readTime: '7 min read',
    takeaways: [
      'Decoupling build verification from environment-specific deployment responsibilities',
      'Designing approval gates that protect production without bottlenecking engineers',
      'Promoting identical immutable artifacts cleanly across environments',
    ],
  },
];
