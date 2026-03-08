"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "./projectData";

interface Props {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

function ImageCarousel({ images, gradient }: { images: Project["images"]; gradient: string }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <div style={{ position: "relative", width: "100%", height: "clamp(240px, 38vh, 460px)", overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute",
            inset: 0,
            background: images[current].gradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Decorative grid overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />
          {/* Screen label */}
          <div style={{ textAlign: "center", position: "relative", zIndex: 1, padding: "20px" }}>
            <div
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "clamp(14px, 1.5vw, 18px)",
                color: "rgba(255,255,255,0.60)",
                letterSpacing: "-0.01em",
                marginBottom: "8px",
              }}
            >
              {images[current].label}
            </div>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(255,255,255,0.20)",
                margin: "0 auto",
              }}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous screenshot"
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.18)",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              color: "rgba(255,255,255,0.65)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <ChevronLeft size={15} />
          </button>

          <button
            onClick={next}
            aria-label="Next screenshot"
            style={{
              position: "absolute",
              right: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.18)",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              color: "rgba(255,255,255,0.65)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <ChevronRight size={15} />
          </button>

          {/* Dot indicators */}
          <div
            style={{
              position: "absolute",
              bottom: "16px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "6px",
              zIndex: 2,
            }}
          >
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? "20px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background: i === current ? "rgba(255,255,255,0.70)" : "rgba(255,255,255,0.22)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectModal({ project, projects, onClose, onNavigate }: Props) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        const idx = projects.findIndex((p) => p.id === project.id);
        const next = projects[(idx + 1) % projects.length];
        onNavigate(next);
      }
      if (e.key === "ArrowLeft") {
        const idx = projects.findIndex((p) => p.id === project.id);
        const prev = projects[(idx - 1 + projects.length) % projects.length];
        onNavigate(prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, projects, onClose, onNavigate]);

  const currentIdx = projects.findIndex((p) => p.id === project?.id);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.88)",
              backdropFilter: "blur(12px)",
              zIndex: 50,
            }}
          />

          {/* Modal centering shell */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 51,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(16px, 4vw, 48px)",
              pointerEvents: "none",
            }}
          >
          {/* Modal panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            style={{
              width: "min(90vw, 860px)",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#0a0a0a",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "20px",
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(255,255,255,0.12) transparent",
              pointerEvents: "auto",
            }}
          >
            {/* Image carousel */}
            <ImageCarousel images={project.images} gradient={project.gradient} />

            {/* Content */}
            <div style={{ padding: "clamp(24px, 4vw, 48px)" }}>
              {/* Meta row */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginBottom: "20px",
                }}
              >
                {[project.year, project.role, project.category].map((meta) => (
                  <span
                    key={meta}
                    style={{
                      fontFamily: "var(--font-ubuntu)",
                      fontSize: "10px",
                      letterSpacing: "0.20em",
                      color: "rgba(255,255,255,0.28)",
                      textTransform: "uppercase",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "100px",
                      padding: "4px 12px",
                    }}
                  >
                    {meta}
                  </span>
                ))}
              </div>

              {/* Title & tagline */}
              <h2
                style={{
                  fontFamily: "var(--font-sora)",
                  fontWeight: 700,
                  fontSize: "clamp(22px, 3vw, 36px)",
                  letterSpacing: "-0.025em",
                  color: "#ffffff",
                  marginBottom: "8px",
                }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 300,
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.7,
                  marginBottom: "32px",
                }}
              >
                {project.tagline}
              </p>

              {/* Case study content */}
              {[
                { label: "The Challenge", content: project.challenge },
                { label: "The Approach", content: project.approach },
                { label: "The Results",  content: project.results  },
              ].map(({ label, content }) => (
                <div key={label} style={{ marginBottom: "28px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-sora)",
                      fontWeight: 600,
                      fontSize: "10px",
                      letterSpacing: "0.24em",
                      color: "rgba(255,255,255,0.28)",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    {label}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-ubuntu)",
                      fontWeight: 300,
                      fontSize: "clamp(14px, 1.2vw, 16px)",
                      lineHeight: 1.82,
                      color: "rgba(255,255,255,0.48)",
                    }}
                  >
                    {content}
                  </p>
                </div>
              ))}

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "rgba(255,255,255,0.08)",
                  margin: "28px 0",
                }}
              />

              {/* Tech stack */}
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 600,
                    fontSize: "10px",
                    letterSpacing: "0.24em",
                    color: "rgba(255,255,255,0.28)",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  Tech Stack
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontFamily: "var(--font-ubuntu)",
                        fontWeight: 400,
                        fontSize: "12px",
                        letterSpacing: "0.06em",
                        color: "rgba(255,255,255,0.55)",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: "100px",
                        padding: "5px 14px",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.liveUrl || project.githubUrl) && (
                <div style={{ display: "flex", gap: "12px" }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontFamily: "var(--font-ubuntu)",
                        fontWeight: 400,
                        fontSize: "12px",
                        letterSpacing: "0.14em",
                        color: "rgba(255,255,255,0.50)",
                        textDecoration: "none",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        textTransform: "uppercase",
                        transition: "border-color 0.2s, color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.30)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.80)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.50)";
                      }}
                    >
                      <ExternalLink size={12} /> Live Site
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontFamily: "var(--font-ubuntu)",
                        fontWeight: 400,
                        fontSize: "12px",
                        letterSpacing: "0.14em",
                        color: "rgba(255,255,255,0.50)",
                        textDecoration: "none",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        textTransform: "uppercase",
                        transition: "border-color 0.2s, color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.30)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.80)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.50)";
                      }}
                    >
                      <Github size={12} /> GitHub
                    </a>
                  )}
                </div>
              )}

              {/* Prev / Next navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "40px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <button
                  onClick={() => onNavigate(prevProject)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "12px",
                    letterSpacing: "0.12em",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    padding: 0,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                >
                  <ChevronLeft size={14} /> {prevProject.title}
                </button>

                <button
                  onClick={() => onNavigate(nextProject)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "12px",
                    letterSpacing: "0.12em",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    padding: 0,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                >
                  {nextProject.title} <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close project"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(0,0,0,0.70)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,0.55)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 3,
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.40)";
                e.currentTarget.style.color = "rgba(255,255,255,0.90)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                e.currentTarget.style.color = "rgba(255,255,255,0.55)";
              }}
            >
              <X size={15} />
            </button>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
