"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { gridProjects, Project } from "./projectData";
import MediaItem from "./MediaItem";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  delay: number;
}

function ProjectCard({ project, onOpen, delay }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className={`bento-card bento-card--${project.bentoSize ?? "small"}`}
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer", position: "relative", overflow: "hidden" }}
    >
      {/* Background media or gradient */}
      <motion.div
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          overflow: "hidden",
        }}
      >
        {project.media[0]?.src ? (
          <MediaItem
            media={project.media[0]}
            style={{ borderRadius: "inherit" }}
          />
        ) : (
          <>
            <div style={{ position: "absolute", inset: 0, background: project.gradient }} />
            {/* Pattern overlay for gradient fallback */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `repeating-linear-gradient(
                  -45deg,
                  transparent,
                  transparent 20px,
                  rgba(255,255,255,0.012) 20px,
                  rgba(255,255,255,0.012) 21px
                )`,
                pointerEvents: "none",
              }}
            />
          </>
        )}
      </motion.div>

      {/* Hover overlay — expanded info */}
      <motion.div
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 12,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 50%, transparent 100%)",
          borderRadius: "inherit",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "clamp(16px, 2.5vw, 24px)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(12px, 1vw, 14px)",
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.60)",
            marginBottom: "12px",
          }}
        >
          {project.tagline}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 400,
                fontSize: "9px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.35)",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "3px 10px",
                borderRadius: "100px",
                textTransform: "uppercase",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Title bar — always visible */}
      <motion.div
        animate={{ y: hovered ? -4 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(14px, 2vw, 20px) clamp(16px, 2.5vw, 24px)",
          background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)",
          borderRadius: "0 0 inherit inherit",
          zIndex: 3,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(14px, 1.4vw, 18px)",
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          {project.title}
        </div>
        <div
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "9px",
            letterSpacing: "0.28em",
            color: "rgba(255,255,255,0.28)",
            textTransform: "uppercase",
            marginTop: "4px",
          }}
        >
          {project.year} · {project.category}
        </div>
      </motion.div>

      {/* Border glow on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.18)",
          pointerEvents: "none",
          zIndex: 4,
        }}
      />

      {/* Click hint */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.20)",
          background: "rgba(0,0,0,0.40)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 4,
          pointerEvents: "none",
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="rgba(255,255,255,0.70)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </motion.div>
  );
}

interface ProjectGridProps {
  onOpenModal: (project: Project) => void;
}

export default function ProjectGrid({ onOpenModal }: ProjectGridProps) {
  return (
    <section
      style={{
        padding: "clamp(60px, 8vw, 100px) clamp(20px, 5vw, 80px)",
        position: "relative",
      }}
    >
      {/* Section overline */}
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 300,
          fontSize: "11px",
          letterSpacing: "0.42em",
          color: "rgba(255,255,255,0.26)",
          textTransform: "uppercase",
          marginBottom: "clamp(32px, 5vw, 56px)",
        }}
      >
        More Work
      </motion.div>

      {/* Bento grid */}
      <div className="bento-grid">
        {gridProjects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={onOpenModal}
            delay={i * 0.08}
          />
        ))}
      </div>
    </section>
  );
}
