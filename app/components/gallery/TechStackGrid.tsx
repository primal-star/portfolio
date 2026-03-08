"use client";

import { motion } from "framer-motion";
import { techStack } from "./projectData";

const categoryColors: Record<string, string> = {
  Frontend: "rgba(120, 160, 255, 0.18)",
  Backend:  "rgba(100, 220, 150, 0.16)",
  Database: "rgba(255, 180, 80,  0.15)",
  DevOps:   "rgba(255, 120, 100, 0.15)",
  Tools:    "rgba(180, 130, 255, 0.14)",
};

const categoryDots: Record<string, string> = {
  Frontend: "rgba(120, 160, 255, 0.60)",
  Backend:  "rgba(100, 220, 150, 0.60)",
  Database: "rgba(255, 180, 80,  0.60)",
  DevOps:   "rgba(255, 120, 100, 0.60)",
  Tools:    "rgba(180, 130, 255, 0.60)",
};

interface TechPillProps {
  name: string;
  categoryColor: string;
  dotColor: string;
  delay: number;
}

function TechPill({ name, categoryColor, dotColor, delay }: TechPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{
        default: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay },
        scale: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "9px 16px",
        background: categoryColor,
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "100px",
        cursor: "default",
      }}
    >
      <span
        style={{
          width: "5px",
          height: "5px",
          borderRadius: "50%",
          background: dotColor,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "11px",
          letterSpacing: "0.14em",
          color: "rgba(255,255,255,0.62)",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>
    </motion.div>
  );
}

export default function TechStackGrid() {
  return (
    <section
      style={{
        padding: "clamp(60px, 8vw, 100px) clamp(20px, 5vw, 80px)",
        position: "relative",
        borderTop: "1px solid rgba(255,255,255,0.05)",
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
          marginBottom: "20px",
        }}
      >
        The Toolkit
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 800,
          fontSize: "clamp(28px, 4vw, 52px)",
          letterSpacing: "-0.04em",
          lineHeight: 0.95,
          color: "#ffffff",
          textTransform: "uppercase",
          marginBottom: "clamp(40px, 6vw, 72px)",
          maxWidth: "600px",
        }}
      >
        TECH I TRUST
        <br />
        <span style={{ color: "rgba(255,255,255,0.22)" }}>IN PRODUCTION</span>
      </motion.h2>

      {/* Categories */}
      <div className="tech-stack-grid">
        {Object.entries(techStack).map(([category, techs], catIdx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: catIdx * 0.08 }}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Category label */}
            <div
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "11px",
                letterSpacing: "0.22em",
                color: "rgba(255,255,255,0.32)",
                textTransform: "uppercase",
                paddingBottom: "14px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {category}
            </div>

            {/* Tech pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {techs.map((tech, techIdx) => (
                <TechPill
                  key={tech}
                  name={tech}
                  categoryColor={categoryColors[category] ?? "rgba(255,255,255,0.06)"}
                  dotColor={categoryDots[category] ?? "rgba(255,255,255,0.40)"}
                  delay={catIdx * 0.08 + techIdx * 0.04}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
