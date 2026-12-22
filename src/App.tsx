import { MotionConfig } from "motion/react";
import { NavRail } from "./components/portfolio/NavRail";
import { Intro } from "./components/portfolio/Intro";
import { Experience } from "./components/portfolio/Experience";
import { Expertise } from "./components/portfolio/Expertise";
import { Projects } from "./components/portfolio/Projects";
import { ClientWork } from "./components/portfolio/ClientWork";
import { Credentials } from "./components/portfolio/Credentials";
import { Services } from "./components/portfolio/Services";
import { Writing } from "./components/portfolio/Writing";
import { Contact } from "./components/portfolio/Contact";
import { SiteFooter } from "./components/portfolio/SiteFooter";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell min-h-screen bg-background text-foreground">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <NavRail />
        <main id="main-content" className="relative z-10">
          <Intro />
          <Experience />
          <Expertise />
          <Projects />
          <ClientWork />
          <Credentials />
          <Services />
          <Writing />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
