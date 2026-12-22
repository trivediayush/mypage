import { ArrowUpRight, GitBranch } from "lucide-react";
import { projects } from "@/content/portfolio";
import { Section } from "./Section";
import { ToolIcon } from "./ToolIcon";

const projectTools: Record<string, string[]> = {
  "GCP High Availability & Disaster Recovery Infrastructure": ["Google Cloud", "Terraform", "Ansible"],
  "Kubernetes Microservices Delivery Platform": ["Microsoft Azure", "Kubernetes", "Azure DevOps", "Helm"],
  "DevSecOps CI/CD Pipeline": ["GitHub Actions", "SonarQube", "Trivy", "Snyk", "Gitleaks"],
  "Golden AMI Pipeline Pattern": ["AWS", "Terraform", "Jenkins"],
};

export function Projects() {
  return (
    <Section id="work" index={3} title="Selected work" abstract="Infrastructure patterns, delivery systems and automation built around real operational constraints.">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <article key={project.title} className="project-card group flex min-h-[25rem] flex-col rounded-xl border border-border/80 bg-background p-6 md:p-7">
            <div className="flex items-center justify-between gap-3"><span className="font-mono text-[0.62rem] tracking-[0.16em] text-primary uppercase">0{i + 1} / {project.status ?? "Project"}</span><GitBranch className="h-4 w-4 text-muted-foreground" /></div>
            <h3 className="mt-6 max-w-lg text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{project.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">{(projectTools[project.title] ?? []).map((tool) => <span key={tool} className="tech-chip"><ToolIcon name={tool} className="h-3.5 w-3.5" />{tool}</span>)}</div>
            <div className="mt-6 space-y-4">
              <div><p className="font-mono text-[0.58rem] tracking-[0.14em] text-[#d7654d] uppercase">The constraint</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{project.problem}</p></div>
              <div><p className="font-mono text-[0.58rem] tracking-[0.14em] text-primary uppercase">The approach</p><p className="mt-1 text-sm leading-6 text-foreground/90">{project.approach}</p></div>
              <div><p className="font-mono text-[0.58rem] tracking-[0.14em] text-[#13796c] uppercase">The outcome</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{project.result}</p></div>
            </div>
            <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-6 mt-7">
              <span className="font-mono text-[0.6rem] leading-5 tracking-[0.08em] text-muted-foreground uppercase">{project.stack}</span>
              {project.href ? <a href={project.href} target="_blank" rel="noreferrer noopener" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary">Repo <ArrowUpRight className="h-3.5 w-3.5" /></a> : <span className="shrink-0 font-mono text-[0.58rem] text-muted-foreground uppercase">Case study</span>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
