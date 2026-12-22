"use client";

import { useState } from "react";
import type { ProjectItem, Vertente } from "@/types/portfolio";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ReachSection } from "./ReachSection";
import { TrajectorySection } from "./TrajectorySection";
import { ProjectsSection } from "./ProjectsSection";
import { CommunitySection } from "./CommunitySection";
import { MethodSection } from "./MethodSection";
import { ContactSection } from "./ContactSection";
import { ProjectDrawer } from "./ProjectDrawer";
import { Footer } from "./Footer";

export function PortfolioApp() {
  const [activeVertente, setActiveVertente] = useState<Vertente>("todos");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar
        activeVertente={activeVertente}
        onChangeVertente={setActiveVertente}
      />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection
          activeVertente={activeVertente}
          onSelectVertente={setActiveVertente}
        />
        <AboutSection activeVertente={activeVertente} />
        <ReachSection activeVertente={activeVertente} />
        <TrajectorySection activeVertente={activeVertente} />
        <ProjectsSection
          activeVertente={activeVertente}
          onSelectProject={setSelectedProject}
        />
        <CommunitySection activeVertente={activeVertente} />
        <MethodSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
