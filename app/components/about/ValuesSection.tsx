"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Shield, Layers, Users } from "lucide-react";
import FloatingCard from "../motion/FloatingCard";
import TextReveal from "../motion/TextReveal";

const values = [
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Speed is a feature. I architect every system with performance as a constraint, not an afterthought — from bundle size to database queries.",
  },
  {
    icon: Layers,
    title: "Thoughtful Craft",
    description:
      "I care deeply about the quality of what I build. Clean APIs, readable code, and sensible abstractions are non-negotiable in my workflow.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description:
      "Software that breaks under pressure is not ready. I build systems that handle edge cases gracefully and fail with dignity when they must.",
  },
  {
    icon: Users,
    title: "Human-Centered",
    description:
      "Technology exists to serve people. I keep the end user in mind at every stage — from system design to the final pixel on screen.",
  },
];

// Anti-grid: each card has unique vertical offset + entrance direction
const cardConfig = [
  { marginTop: 0, from: { x: -56, y: 32, rotate: -1.5 } },
  { marginTop: 48, from: { x: 56, y: -28, rotate: 1.2 } },
  { marginTop: -24, from: { x: -44, y: 40, rotate: 1.0 } },
  { marginTop: 32, from: { x: 52, y: 24, rotate: -1.8 } },
];

export default function ValuesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  return (
    <section style={{ padding: "0 clamp(20px, 5vw, 80px) clamp(60px, 10vw, 120px)" }}>
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-label"
      >
        Core Values
      </motion.span>

      <TextReveal
        text="What I stand for"
        as="h2"
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "clamp(24px, 3vw, 40px)",
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.90)",
          marginBottom: "0",
        }}
        delay={0.05}
        stagger={0.07}
      />

      <div ref={ref} className="values-antigrid">
        {values.map((value, i) => {
          const config = cardConfig[i];
          const Icon = value.icon;
          return (
            <motion.div
              key={value.title}
              initial={{
                x: config.from.x,
                y: config.from.y,
                opacity: 0,
                rotate: config.from.rotate,
              }}
              animate={
                isInView
                  ? { x: 0, y: 0, opacity: 1, rotate: 0 }
                  : {}
              }
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.08 + i * 0.11,
              }}
              style={{ marginTop: config.marginTop }}
            >
              <FloatingCard
                style={{
                  padding: "clamp(24px, 3vw, 40px)",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.055)",
                    border: "1px solid rgba(255,255,255,0.09)",
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: "20px",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 600,
                    fontSize: "clamp(15px, 1.3vw, 18px)",
                    color: "rgba(255,255,255,0.90)",
                    marginBottom: "12px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {value.title}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "clamp(13px, 1.1vw, 15px)",
                    lineHeight: 1.78,
                    color: "rgba(255,255,255,0.38)",
                  }}
                >
                  {value.description}
                </p>
              </FloatingCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
