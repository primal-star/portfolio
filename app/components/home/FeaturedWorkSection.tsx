"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import FloatingCard from "../motion/FloatingCard";
import MagneticElement from "../motion/MagneticElement";

interface Project {
  id: string;
  title: string;
  tagline: string;
  stack: string[];
  gradient: string;
  year: string;
  category: string;
}

const featuredProjects: Project[] = [
  {
    id: "kondoverse",
    title: "Kondoverse",
    tagline: "Next-gen real estate platform handling 50k+ monthly property searches.",
    stack: ["Next.js", "PostgreSQL", "Redis"],
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #0d1a2e 40%, #081825 100%)",
    year: "2024",
    category: "Real Estate Platform",
  },
  {
    id: "saas-dashboard",
    title: "DataPulse",
    tagline: "Real-time analytics dashboard serving 200k+ monthly active users.",
    stack: ["React", "Supabase", "WebSocket"],
    gradient: "linear-gradient(135deg, #0f0a1a 0%, #1a1030 40%, #120a22 100%)",
    year: "2023",
    category: "SaaS / Analytics",
  },
  {
    id: "devdocs",
    title: "DevDocs",
    tagline: "Documentation platform that cut developer onboarding by 85%.",
    stack: ["TypeScript", "GraphQL", "MDX"],
    gradient: "linear-gradient(135deg, #0a1a0f 0%, #0f2218 40%, #0a1a0f 100%)",
    year: "2023",
    category: "Developer Tools",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  // Stagger based on index
  const xOffset = index % 2 === 0 ? -40 : 40;

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
    >
      <FloatingCard intensity={8}>
        <motion.div
          initial={{ x: xOffset, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            background: project.gradient,
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.06)",
            overflow: "hidden",
            position: "relative",
            cursor: "pointer",
          }}
        >
          {/* Gradient overlay on hover */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.03) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Top visual area */}
          <div
            style={{
              height: "clamp(180px, 25vw, 280px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Abstract shapes */}
            <motion.div
              animate={{ rotate: hovered ? 8 : 0, scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "70%",
                height: "70%",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.02)",
              }}
            />
            <motion.div
              animate={{ rotate: hovered ? -5 : 0, scale: hovered ? 1.08 : 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              style={{
                position: "absolute",
                top: "45%",
                left: "55%",
                transform: "translate(-50%, -50%)",
                width: "50%",
                height: "50%",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.05)",
                background: "rgba(255,255,255,0.015)",
              }}
            />

            {/* Year badge */}
            <div
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.30)",
                textTransform: "uppercase",
                padding: "6px 12px",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "100px",
                background: "rgba(0,0,0,0.3)",
                backdropFilter: "blur(8px)",
              }}
            >
              {project.year}
            </div>
          </div>

          {/* Content area */}
          <div style={{ padding: "clamp(24px, 4vw, 36px)" }}>
            {/* Category */}
            <div
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "10px",
                letterSpacing: "0.32em",
                color: "rgba(255,255,255,0.28)",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              {project.category}
            </div>

            {/* Title */}
            <h3
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 700,
                fontSize: "clamp(24px, 3vw, 36px)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "#fff",
                marginBottom: "12px",
              }}
            >
              {project.title}
            </h3>

            {/* Tagline */}
            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "clamp(13px, 1.1vw, 15px)",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.45)",
                marginBottom: "24px",
              }}
            >
              {project.tagline}
            </p>

            {/* Tech stack */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 400,
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    color: "rgba(255,255,255,0.35)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "5px 10px",
                    borderRadius: "100px",
                    textTransform: "uppercase",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Hover arrow */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              bottom: "28px",
              right: "28px",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </motion.div>
      </FloatingCard>
    </motion.div>
  );
}

export default function FeaturedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.5, 0.5, 0]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 160px) clamp(20px, 5vw, 80px)",
        background: "#000",
      }}
    >
      {/* Subtle background glow */}
      <motion.div
        style={{ opacity: bgOpacity }}
        aria-hidden
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "80%",
            height: "60%",
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.015) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
      </motion.div>

      {/* Section header */}
      <div style={{ marginBottom: "clamp(60px, 10vw, 120px)" }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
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
            marginBottom: "20px",
          }}
        >
          Selected Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 64px)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          Projects that
          <br />
          <span style={{ color: "rgba(255,255,255,0.40)" }}>move the needle</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.2vw, 17px)",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.40)",
            maxWidth: "480px",
          }}
        >
          From startups to scale-ups, I build software that performs under pressure and delights users.
        </motion.p>
      </div>

      {/* Projects grid — asymmetric layout */}
      <div
        className="home-projects-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "clamp(20px, 3vw, 40px)",
          alignItems: "start",
        }}
      >
        {featuredProjects.map((project, i) => (
          <Link
            key={project.id}
            href="/gallery"
            style={{ textDecoration: "none", display: "block" }}
          >
            <div style={{ marginTop: i === 1 ? "60px" : 0 }}>
              <ProjectCard project={project} index={i} />
            </div>
          </Link>
        ))}
      </div>

      {/* View all CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{
          textAlign: "center",
          marginTop: "clamp(60px, 10vw, 100px)",
        }}
      >
        <MagneticElement strength={0.15}>
          <Link
            href="/gallery"
            className="cta-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              border: "1px solid rgba(255,255,255,0.18)",
              background: "transparent",
              color: "rgba(255,255,255,0.65)",
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 400,
              fontSize: "10px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              padding: "18px 40px",
              textDecoration: "none",
              cursor: "pointer",
              transition: "border-color 0.3s, color 0.3s, background 0.3s",
            }}
          >
            <span>View All Projects</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </MagneticElement>
      </motion.div>
    </section>
  );
}
