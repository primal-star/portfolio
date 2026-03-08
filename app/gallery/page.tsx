"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CurvedNavMenu } from "../components/ui/curved-menu";
import SmoothScrollProvider from "../providers/SmoothScrollProvider";
import GalleryHero from "../components/gallery/GalleryHero";
import FeaturedProjects from "../components/gallery/FeaturedProjects";
import ProjectGrid from "../components/gallery/ProjectGrid";
import TechStackGrid from "../components/gallery/TechStackGrid";
import GalleryCTA from "../components/gallery/GalleryCTA";
import ProjectModal from "../components/gallery/ProjectModal";
import { Project, projects } from "../components/gallery/projectData";

export default function GalleryPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openModal = (project: Project) => setActiveProject(project);
  const closeModal = () => setActiveProject(null);
  const navigateModal = (project: Project) => setActiveProject(project);

  return (
    <SmoothScrollProvider>
      <div
        style={{
          background: "#000000",
          color: "#ffffff",
          minHeight: "100dvh",
          overflowX: "hidden",
        }}
      >
        {/* ── Header nav ──────────────────────────────────────────────────────── */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "26px clamp(20px, 5vw, 80px)",
            background: "rgba(0,0,0,0.72)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Back link */}
          <a
            href="/"
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.30em",
              color: "rgba(255,255,255,0.40)",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.40)")
            }
          >
            ← Home
          </a>

          {/* Logo mark */}
          <div
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 600,
              fontSize: "13px",
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.50)",
            }}
          >
            ///
          </div>

          {/* Menu button */}
          <button
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.18)",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.45)",
              transition: "border-color 0.2s ease, background 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.40)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.color = "rgba(255,255,255,0.80)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "rgba(255,255,255,0.45)";
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </nav>

        {/* ── Page content ──────────────────────────────────────────────────── */}
        <main style={{ paddingTop: "88px" }}>
          <GalleryHero />
          <FeaturedProjects onOpenModal={openModal} />
          <ProjectGrid onOpenModal={openModal} />
          <TechStackGrid />
          <GalleryCTA />
        </main>
      </div>

      <CurvedNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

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
    </SmoothScrollProvider>
  );
}
