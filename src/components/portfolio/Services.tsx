import { ArrowUpRight, Cloud, GitPullRequest, ScanSearch } from "lucide-react";
import { profile, services } from "@/content/portfolio";
import { Section } from "./Section";

const serviceIcons = [Cloud, GitPullRequest, ScanSearch];

export function Services() {
  return (
    <Section id="services" index={6} title="Freelance" abstract="Focused DevOps engagements alongside my full-time engineering role." tone="shade">
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[index] ?? Cloud;
          return <article key={service.name} className="service-card flex flex-col border border-border bg-background p-6">
            <Icon className="h-5 w-5 text-primary" />
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{service.name}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.scope}</p>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-foreground/80"><span className="font-mono text-[0.56rem] tracking-[0.12em] text-primary uppercase">Best for</span><br />{service.bestFor}</p>
            <ul className="mt-4 grid gap-2">{service.deliverables.map((item) => <li key={item} className="flex gap-2 text-xs leading-5 text-muted-foreground"><span className="text-[#168b79]">+</span><span>{item}</span></li>)}</ul>
          </article>;
        })}
      </div>
      <a href={`mailto:${profile.email}?subject=DevOps%20freelance%20engagement`} className="mt-7 inline-flex items-center gap-2 border border-border px-4 py-2.5 text-sm font-medium hover:border-primary/40 hover:text-primary">Discuss a project <ArrowUpRight className="h-4 w-4" /></a>
    </Section>
  );
}
