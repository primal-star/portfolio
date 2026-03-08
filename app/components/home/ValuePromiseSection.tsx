"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FloatingCard from "../motion/FloatingCard";

interface ValueCard {
  icon: React.ReactNode;
  metric: string;
  title: string;
  description: string;
}

const values: ValueCard[] = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4v10l6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    metric: "Instant",
    title: "Your site loads before they blink",
    description: "No waiting. No spinning wheels. Your customers see your product the moment they arrive.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 6v16M6 14h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    metric: "Always On",
    title: "Never miss a customer",
    description: "Whether it's 3am or Black Friday, your site stays up. Every visitor matters.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20l6-6 4 4 10-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 8h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    metric: "Limitless",
    title: "Grows with your dreams",
    description: "Built for where you're going, not just where you are. From 10 users to 10 million.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M12 14l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="4" y="6" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 2v4M20 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    metric: "Converts",
    title: "Visitors become customers",
    description: "Every detail designed to guide people from curious to convinced. Then to loyal.",
  },
];

function ValueCardComponent({ value, index }: { value: ValueCard; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.12,
      }}
    >
      <FloatingCard intensity={6}>
        <div
          style={{
            padding: "clamp(28px, 4vw, 40px)",
            background: "rgba(255,255,255,0.015)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.50)",
            }}
          >
            {value.icon}
          </div>

          {/* Metric */}
          <div
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(36px, 4vw, 48px)",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#fff",
            }}
          >
            {value.metric}
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 600,
              fontSize: "clamp(16px, 1.4vw, 20px)",
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              color: "rgba(255,255,255,0.85)",
              margin: 0,
            }}
          >
            {value.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(13px, 1.1vw, 15px)",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.40)",
              margin: 0,
            }}
          >
            {value.description}
          </p>
        </div>
      </FloatingCard>
    </motion.div>
  );
}

export default function ValuePromiseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "clamp(100px, 14vw, 180px) clamp(20px, 5vw, 80px)",
        background: "#000",
        overflow: "hidden",
      }}
    >
      {/* Subtle ambient glow */}
      <motion.div
        style={{ opacity: bgOpacity }}
        aria-hidden
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "120%",
            height: "80%",
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.018) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </motion.div>

      {/* Section header */}
      <div style={{ maxWidth: "700px", marginBottom: "clamp(60px, 10vw, 100px)" }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.42em",
            color: "rgba(255,255,255,0.28)",
            textTransform: "uppercase",
            marginBottom: "22px",
          }}
        >
          What You Get
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 56px)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#fff",
            margin: 0,
          }}
        >
          Products that work
          <br />
          <span style={{ color: "rgba(255,255,255,0.35)" }}>as hard as you do</span>
        </motion.h2>
      </div>

      {/* Value cards grid */}
      <div
        className="value-promise-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "clamp(16px, 2.5vw, 28px)",
          alignItems: "stretch",
        }}
      >
        {values.map((value, i) => (
          <ValueCardComponent key={value.metric} value={value} index={i} />
        ))}
      </div>

      {/* Bottom accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{
          width: "100%",
          maxWidth: "200px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
          margin: "clamp(60px, 10vw, 100px) auto 0",
          transformOrigin: "center",
        }}
      />
    </section>
  );
}
