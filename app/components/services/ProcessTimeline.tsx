"use client";

import { useRef } from "react";
import { motion, useScroll, useInView } from "framer-motion";
import { MessageCircle, FileText, Code2, Rocket } from "lucide-react";
import TextReveal from "../motion/TextReveal";

const steps = [
  {
    icon: MessageCircle,
    title: "Discovery Call",
    duration: "30 min",
    description:
      "We talk about your project, goals, and challenges. No commitment — just clarity on whether we're a fit.",
    number: "01",
  },
  {
    icon: FileText,
    title: "Proposal & Scope",
    duration: "2–3 days",
    description:
      "I document the approach, timeline, and investment. You know exactly what to expect before we start.",
    number: "02",
  },
  {
    icon: Code2,
    title: "Build & Iterate",
    duration: "Varies",
    description:
      "I code, you review. Regular check-ins, transparent progress, zero surprises. We iterate until it's right.",
    number: "03",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    duration: "Ongoing",
    description:
      "Deployment, monitoring, and continued partnership. I don't disappear after delivery.",
    number: "04",
  },
];

function ProcessStep({
  step,
  index,
  isAbove,
}: {
  step: (typeof steps)[0];
  index: number;
  isAbove: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -40px 0px",
  });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: isAbove ? -32 : 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.12,
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        flex: "1 1 0",
        position: "relative",
        paddingBottom: isAbove ? 0 : 0,
      }}
    >
      {/* Content — above or below the path */}
      <div
        style={{
          order: isAbove ? 0 : 2,
          maxWidth: "200px",
          paddingBottom: isAbove ? "32px" : 0,
          paddingTop: isAbove ? 0 : "32px",
        }}
      >
        {/* Step number */}
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "11px",
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          {step.number}
        </div>

        <h3
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "clamp(14px, 1.3vw, 17px)",
            color: "rgba(255,255,255,0.88)",
            letterSpacing: "-0.01em",
            marginBottom: "8px",
          }}
        >
          {step.title}
        </h3>

        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(12px, 1vw, 14px)",
            lineHeight: 1.72,
            color: "rgba(255,255,255,0.38)",
          }}
        >
          {step.description}
        </p>
      </div>

      {/* Center: station dot + icon + duration */}
      <div
        style={{
          order: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Station node */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            background: "rgba(0,0,0,1)",
            border: "1px solid rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <Icon size={20} />
        </motion.div>

        {/* Duration badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.4 }}
          style={{
            marginTop: "8px",
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "0.16em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "100px",
            padding: "3px 10px",
          }}
        >
          {step.duration}
        </motion.div>
      </div>
    </motion.div>
  );
}

// Mobile: vertical step
function MobileStep({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -40px 0px",
  });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -28 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      style={{
        display: "flex",
        gap: "20px",
        paddingBottom: index < steps.length - 1 ? "40px" : "0",
      }}
    >
      {/* Left: icon + line */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.50)",
            flexShrink: 0,
          }}
        >
          <Icon size={18} />
        </div>
        {index < steps.length - 1 && (
          <div
            style={{
              flex: 1,
              width: "1px",
              background: "rgba(255,255,255,0.10)",
              marginTop: "8px",
            }}
          />
        )}
      </div>

      {/* Right: content */}
      <div style={{ paddingTop: "6px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "6px",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 600,
              fontSize: "16px",
              color: "rgba(255,255,255,0.88)",
              letterSpacing: "-0.01em",
            }}
          >
            {step.title}
          </h3>
          <span
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontSize: "10px",
              letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "100px",
              padding: "2px 9px",
              textTransform: "uppercase",
            }}
          >
            {step.duration}
          </span>
        </div>

        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "14px",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.38)",
          }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProcessTimeline() {
  const pathRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ["start 75%", "end 30%"],
  });

  return (
    <section
      style={{
        padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        How We Work
      </motion.span>

      <TextReveal
        text="A process built for clarity, not complexity."
        as="h2"
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 700,
          fontSize: "clamp(24px, 3.2vw, 44px)",
          letterSpacing: "-0.025em",
          color: "#ffffff",
          maxWidth: "600px",
          marginBottom: "clamp(48px, 7vw, 88px)",
        }}
        delay={0.05}
        stagger={0.042}
      />

      {/* ── Desktop: horizontal path layout ─────────────────────────────────── */}
      <div className="process-timeline-desktop" ref={pathRef}>
        <div style={{ position: "relative" }}>
          {/* SVG wave path connecting the steps */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              height: "60px",
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <svg
              viewBox="0 0 1000 60"
              preserveAspectRatio="none"
              style={{ width: "100%", height: "100%" }}
            >
              {/* Ghost path */}
              <path
                d="M 0,30 C 120,10 180,50 330,30 C 480,10 520,50 670,30 C 820,10 880,50 1000,30"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
              {/* Animated draw */}
              <motion.path
                d="M 0,30 C 120,10 180,50 330,30 C 480,10 520,50 670,30 C 820,10 880,50 1000,30"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", position: "relative", zIndex: 1 }}>
            {steps.map((step, i) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={i}
                isAbove={i % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile: vertical stack ───────────────────────────────────────────── */}
      <div className="process-timeline-mobile">
        {steps.map((step, i) => (
          <MobileStep key={step.number} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}
