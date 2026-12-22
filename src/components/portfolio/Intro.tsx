import { ArrowDown, ArrowUpRight, Cloud, GitBranch, Terminal } from "lucide-react";
import { profile } from "@/content/portfolio";
import { useReveal } from "@/hooks/use-reveal";

const focus = ["AWS", "Azure", "Google Cloud", "Kubernetes", "Terraform", "CI/CD"];

export function Intro() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section id="intro" aria-labelledby="intro-title" className="intro-section scroll-mt-24">
      <div ref={ref} className="mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
        <div className="intro-kicker">
          <span className="intro-kicker-dot" />
          <span>DEVOPS / PLATFORM ENGINEERING</span>
          <span className="intro-kicker-line" />
          <span>INDIA · WORKING GLOBALLY</span>
        </div>

        <div className="intro-layout">
          <div className="intro-copy">
            <p className="intro-eyebrow">Hello, I'm {profile.name}</p>
            <h1 id="intro-title" className={shown ? "intro-title is-visible" : "intro-title"}>
              I build the systems<br />
              <span>that ship the work.</span>
            </h1>
            <p className="intro-description">{profile.abstract}</p>
            <div className="intro-actions">
              <a href="#work" className="action-primary">Explore selected work <ArrowUpRight size={17} /></a>
              <a href="#contact" className="action-secondary">Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="intro-focus">
              <span className="intro-focus-label">WORKING ACROSS</span>
              <div className="intro-tags">{focus.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </div>

          <div className="intro-console" aria-label="Engineering focus areas">
            <div className="console-top">
              <div className="console-lights"><i /><i /><i /></div>
              <span>operating-principles.md</span>
              <Terminal size={15} />
            </div>
            <div className="console-body">
              <div className="console-index">01 — 03</div>
              <div className="console-item">
                <span className="console-icon"><Cloud size={19} /></span>
                <div><strong>Infrastructure as code</strong><p>Reproducible environments. Clear ownership.</p></div>
              </div>
              <div className="console-item">
                <span className="console-icon console-icon-teal"><GitBranch size={19} /></span>
                <div><strong>Delivery automation</strong><p>Build, validate, secure, deploy.</p></div>
              </div>
              <div className="console-item">
                <span className="console-icon console-icon-coral"><Terminal size={19} /></span>
                <div><strong>Operational clarity</strong><p>Systems teams can understand and run.</p></div>
              </div>
              <div className="console-foot"><span className="console-pulse" /> LESS MANUAL WORK / MORE REPEATABLE SYSTEMS</div>
            </div>
          </div>
        </div>

        <div className="intro-bottom">
          <div><span className="intro-bottom-label">CURRENT ROLE</span><strong>DevOps &amp; Cloud Engineer</strong><span>System Level Solutions</span></div>
          <div><span className="intro-bottom-label">CORE PRACTICE</span><strong>Cloud · Kubernetes · CI/CD</strong><span>Automation, reliability &amp; security</span></div>
          <a href="#experience" className="intro-scroll">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
        </div>
      </div>
    </section>
  );
}
