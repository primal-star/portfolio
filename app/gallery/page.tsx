"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import GalleryHero from "../components/gallery/GalleryHero";
import FeaturedProjects from "../components/gallery/FeaturedProjects";
import ProjectGrid from "../components/gallery/ProjectGrid";
import TechStackGrid from "../components/gallery/TechStackGrid";
import GalleryCTA from "../components/gallery/GalleryCTA";
import ProjectModal from "../components/gallery/ProjectModal";
import { Project, projects } from "../components/gallery/projectData";

export default function GalleryPage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openModal = (project: Project) => setActiveProject(project);
  const closeModal = () => setActiveProject(null);
  const navigateModal = (project: Project) => setActiveProject(project);

  return (
    <>
      <main style={{ paddingTop: "88px", background: "#000" }}>
        <GalleryHero />
        <FeaturedProjects onOpenModal={openModal} />
        <ProjectGrid onOpenModal={openModal} />
        <TechStackGrid />
        <GalleryCTA />
      </main>

      {/* Project modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            projects={projects}
            onClose={closeModal}
            onNavigate={navigateModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}
