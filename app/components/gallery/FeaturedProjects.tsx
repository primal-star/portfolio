"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { featuredProjects, Project } from "./projectData";

interface FeaturedCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

function FeaturedCard({ project, index, onOpen }: FeaturedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      initial={{ y: 60 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className="gallery-featured-card"
    >
      <div
        className="gallery-featured-inner"
        style={{ flexDirection: isEven ? "row" : "row-reverse" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image side */}
        <div className="gallery-featured-image-wrap">
          <motion.div
            style={{
              y: imageY,
              background: project.gradient,
              width: "100%",
              height: "100%",
              borderRadius: "inherit",
            }}
          />

          {/* Image grid overlay — abstract screenshot placeholders */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              gridTemplateRows: "1fr 1fr",
              gap: "1px",
              padding: "24px",
              pointerEvents: "none",
            }}
          >
            {project.images.map((img, i) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: img.gradient,
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    bottom: "10px",
                    left: "14px",
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "9px",
                    letterSpacing: "0.22em",
                    color: "rgba(255,255,255,0.28)",
                    textTransform: "uppercase",
                  }}
                >
                  {img.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hover shimmer veil */}
          <motion.div
            animate={{ opacity: hovered ? 0.06 : 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #fff 0%, transparent 60%)",
              borderRadius: "inherit",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Content side */}
        <motion.div className="gallery-featured-content" style={{ y: contentY }}>
          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            {[project.year, project.role, project.category].map((meta) => (
              <span
                key={meta}
                style={{
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 300,
                  fontSize: "10px",
                  letterSpacing: "0.28em",
                  color: "rgba(255,255,255,0.28)",
                  textTransform: "uppercase",
                }}
              >
                {meta}
              </span>
            ))}
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
          >
            <div style={{ overflow: "hidden" }}>
              <h3
                style={{
                  fontFamily: "var(--font-sora)",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 3.5vw, 52px)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.95,
                  color: "#ffffff",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                }}
              >
                {project.title}
              </h3>
            </div>
            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "clamp(14px, 1.2vw, 17px)",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.45)",
                marginBottom: "28px",
                maxWidth: "380px",
              }}
            >
              {project.tagline}
            </p>
          </motion.div>

          {/* Tech tags */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "36px" }}
          >
            {project.stack.map((tech) => (
              <span
                key={tech}
                style={{
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 400,
                  fontSize: "10px",
                  letterSpacing: "0.18em",
                  color: "rgba(255,255,255,0.38)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  padding: "5px 12px",
                  borderRadius: "100px",
                  textTransform: "uppercase",
                }}
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
          >
            <button
              onClick={() => onOpen(project)}
              className="gallery-case-study-btn"
            >
              <span>View Case Study</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

interface FeaturedProjectsProps {
  onOpenModal: (project: Project) => void;
}

export default function FeaturedProjects({ onOpenModal }: FeaturedProjectsProps) {
  return (
    <section
      style={{
        padding: "clamp(60px, 8vw, 120px) clamp(20px, 5vw, 80px)",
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
          marginBottom: "clamp(48px, 7vw, 90px)",
        }}
      >
        Featured Work
      </motion.div>

      {/* Featured cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(60px, 10vw, 130px)" }}>
        {featuredProjects.map((project, i) => (
          <FeaturedCard
            key={project.id}
            project={project}
            index={i}
            onOpen={onOpenModal}
          />
        ))}
      </div>
    </section>
  );
}
