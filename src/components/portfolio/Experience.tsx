import { Building2 } from "lucide-react";
import { roles } from "@/content/portfolio";
import { Section } from "./Section";
import { ToolIcon } from "./ToolIcon";

const roleTools: Record<string, string[]> = {
  "System Level Solutions (SLS)": ["Jenkins", "Terraform", "Ansible", "AWS", "Google Cloud"],
  "Aviasole Technologies": ["GitHub Actions", "Azure DevOps", "Kubernetes", "Microsoft Azure", "SonarQube", "Trivy"],
  "VKAPS IT Solutions Pvt. Ltd.": ["Jenkins", "Git", "Linux"],
  PearlThoughts: ["Docker", "AWS", "Jenkins"],
  "Allsoft Solutions and Services Pvt. Ltd.": ["Jenkins", "GitLab CI", "Docker", "Kubernetes", "AWS", "Microsoft Azure"],
};

export function Experience() {
  return (
    <Section id="experience" index={1} title="Experience" abstract="Roles, responsibilities and the engineering work behind them.">
      <div className="grid gap-4">
        {roles.map((role, index) => (
          <article key={role.company} className="experience-card rounded-xl border border-border bg-background p-5 md:p-7">
            <div className="grid gap-5 md:grid-cols-[10rem_minmax(0,1fr)]">
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.12em] text-muted-foreground uppercase">{role.period}</p>
                {role.current && <span className="mt-3 inline-flex rounded-sm bg-[#e4f1eb] px-2 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-[#13796c] uppercase">Current role</span>}
                <p className="mt-5 font-mono text-xs text-muted-foreground">0{index + 1} / 0{roles.length}</p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2"><Building2 className="h-4 w-4 text-primary" /><h3 className="text-lg font-semibold tracking-tight">{role.title}</h3></div>
                <p className="mt-1 text-sm font-semibold text-primary">{role.company}</p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{role.summary}</p>
                <ul className="mt-5 grid gap-2">
                  {role.details.map((detail) => <li key={detail} className="flex gap-3 text-sm leading-6 text-foreground/85"><span className="mt-[.62rem] h-1.5 w-1.5 shrink-0 bg-[#e56e52]" /><span>{detail}</span></li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">{(roleTools[role.company] ?? []).map((tool) => <span key={tool} className="tech-chip"><ToolIcon name={tool} className="h-3.5 w-3.5" />{tool}</span>)}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
