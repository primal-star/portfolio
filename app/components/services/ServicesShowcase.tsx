"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Layers,
  Monitor,
  Server,
  GitBranch,
  Zap,
  Users,
  ChevronDown,
} from "lucide-react";
import FloatingCard from "../motion/FloatingCard";
import TextReveal from "../motion/TextReveal";

interface Service {
  icon: React.ElementType;
  title: string;
  tagline: string;
  forNonTech: string;
  forTech: string;
  deliverables: string[];
  tags: string[];
}

const services: Service[] = [
  {
    icon: Layers,
    title: "Full-Stack Development",
    tagline: "End-to-end products, built to last.",
    forNonTech:
      "Complete web applications — from what your users see to how your data is stored. One person, full ownership.",
    forTech:
      "React/Next.js frontends, Node.js backends, PostgreSQL/MongoDB, REST & GraphQL APIs, serverless & containerized deployments.",
    deliverables: [
      "Web applications & dashboards",
      "Customer portals & internal tools",
      "SaaS products & MVPs",
      "E-commerce platforms",
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
  },
  {
    icon: Monitor,
    title: "Frontend Engineering",
    tagline: "Interfaces people enjoy using.",
    forNonTech:
      "Beautiful, fast interfaces that delight your users — responsive on every device, accessible to everyone.",
    forTech:
      "React, TypeScript, performance optimization (Core Web Vitals), WCAG accessibility, animation systems, design-system implementation.",
    deliverables: [
      "Component libraries & design systems",
      "Interactive data visualizations",
      "Landing pages & marketing sites",
      "Progressive Web Apps",
    ],
    tags: ["React", "TypeScript", "Framer Motion", "Tailwind"],
  },
  {
    icon: Server,
    title: "API & Backend Systems",
    tagline: "The invisible engine that powers scale.",
    forNonTech:
      "The part users never see — but always feel. Fast, secure, reliable infrastructure that grows with your business.",
    forTech:
      "REST & GraphQL design, microservices architecture, database modeling & query optimization, Redis caching, JWT/OAuth auth, event-driven patterns.",
    deliverables: [
      "API architecture & documentation",
      "Authentication & authorization systems",
      "Third-party integrations",
      "Data pipelines & ETL",
    ],
    tags: ["Node.js", "GraphQL", "Redis", "PostgreSQL"],
  },
  {
    icon: GitBranch,
    title: "Technical Architecture",
    tagline: "A blueprint that scales with ambition.",
    forNonTech:
      "Strategic planning for your tech foundation — so you don't hit walls six months in. Build it right the first time.",
    forTech:
      "System design, infrastructure planning, tech stack selection, scalability patterns, code audits, migration strategies, ADR documentation.",
    deliverables: [
      "Architecture documents & diagrams",
      "Tech stack recommendations",
      "Code & security audits",
      "Migration & refactor plans",
    ],
    tags: ["System Design", "AWS", "Docker", "Terraform"],
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    tagline: "Every second lost is a user lost.",
    forNonTech:
      "Making slow software fast. Measurable, proven improvements in speed, reliability, and user experience.",
    forTech:
      "Frontend bundle analysis, lazy loading, CDN strategies, database indexing, query profiling, N+1 elimination, Core Web Vitals tuning.",
    deliverables: [
      "Performance audits & reports",
      "Optimization sprints",
      "Monitoring & alerting setup",
      "Load testing & benchmarks",
    ],
    tags: ["Profiling", "Lighthouse", "k6", "Datadog"],
  },
  {
    icon: Users,
    title: "Technical Leadership",
    tagline: "Elevating teams, not just codebases.",
    forNonTech:
      "Guidance for your engineering team — building culture, processes, and confidence that outlast any sprint.",
    forTech:
      "Code review culture, CI/CD pipeline design, testing strategy (unit/integration/e2e), documentation standards, PR workflows, hiring support.",
    deliverables: [
      "Team coaching & mentorship",
      "Engineering process design",
      "Fractional CTO engagement",
      "Hiring & technical interviews",
    ],
    tags: ["Mentorship", "CI/CD", "Testing", "Process"],
  },
];

// Anti-grid offsets — break visual monotony
const cardOffsets = [
  { marginTop: 0, from: { x: -52, y: 28, rotate: -1.2 } },
  { marginTop: 56, from: { x: 52, y: -32, rotate: 1.0 } },
  { marginTop: -28, from: { x: -44, y: 44, rotate: 0.8 } },
  { marginTop: 40, from: { x: 48, y: -24, rotate: -1.4 } },
  { marginTop: -16, from: { x: -48, y: 32, rotate: 1.2 } },
  { marginTop: 24, from: { x: 52, y: 28, rotate: -0.9 } },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <FloatingCard
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        height: "100%",
        cursor: "pointer",
      }}
      intensity={10}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ padding: "clamp(24px, 3vw, 36px)" }}
      >
        {/* Icon */}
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
          }}
        >
          <Icon size={20} />
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "clamp(16px, 1.4vw, 19px)",
            color: "rgba(255,255,255,0.92)",
            letterSpacing: "-0.01em",
            marginBottom: "6px",
          }}
        >
          {service.title}
        </h3>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 400,
            fontSize: "12px",
            color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.04em",
            marginBottom: "16px",
          }}
        >
          {service.tagline}
        </p>

        {/* Non-tech description — always visible */}
        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(13px, 1.1vw, 15px)",
            lineHeight: 1.78,
            color: "rgba(255,255,255,0.45)",
            marginBottom: "20px",
          }}
        >
          {service.forNonTech}
        </p>

        {/* Expand toggle */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 400,
            fontSize: "11px",
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.28)",
            textTransform: "uppercase",
            padding: 0,
          }}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Hide" : "Show"} technical details for ${service.title}`}
        >
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ChevronDown size={13} />
          </motion.span>
          {expanded ? "Less detail" : "Technical detail"}
        </button>

        {/* Expandable: tech details + deliverables */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: "hidden" }}
            >
              {/* Tech description */}
              <div
                style={{
                  marginTop: "20px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "13px",
                    lineHeight: 1.75,
                    color: "rgba(255,255,255,0.38)",
                    marginBottom: "18px",
                    fontStyle: "italic",
                  }}
                >
                  {service.forTech}
                </p>

                {/* Deliverables */}
                <p
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 600,
                    fontSize: "10px",
                    letterSpacing: "0.22em",
                    color: "rgba(255,255,255,0.25)",
                    textTransform: "uppercase",
                    marginBottom: "10px",
                  }}
                >
                  Deliverables
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px" }}>
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      style={{
                        fontFamily: "var(--font-ubuntu)",
                        fontWeight: 300,
                        fontSize: "13px",
                        color: "rgba(255,255,255,0.40)",
                        paddingLeft: "14px",
                        position: "relative",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: "rgba(255,255,255,0.20)",
                        }}
                      >
                        —
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "var(--font-ubuntu)",
                        fontWeight: 400,
                        fontSize: "11px",
                        letterSpacing: "0.06em",
                        color: "rgba(255,255,255,0.35)",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.10)",
                        borderRadius: "100px",
                        padding: "4px 10px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FloatingCard>
  );
}

export default function ServicesShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -60px 0px",
  });

  return (
    <section
      style={{ padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)" }}
    >
      {/* Header */}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        What I Do
      </motion.span>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "24px",
          marginBottom: "clamp(40px, 6vw, 72px)",
          flexWrap: "wrap",
        }}
      >
        <TextReveal
          text="Services built around your goals."
          as="h2"
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(26px, 3.5vw, 48px)",
            letterSpacing: "-0.025em",
            color: "#ffffff",
            maxWidth: "600px",
          }}
          delay={0.05}
          stagger={0.04}
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.2vw, 16px)",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.35)",
            maxWidth: "320px",
            flexShrink: 0,
          }}
        >
          Click any card to see the technical depth behind each offering.
        </motion.p>
      </div>

      {/* Constellation grid — anti-grid layout */}
      <div ref={ref} className="services-grid">
        {services.map((service, i) => {
          const config = cardOffsets[i];
          return (
            <motion.div
              key={service.title}
              initial={{
                x: config.from.x,
                y: config.from.y,
                opacity: 0,
                rotate: config.from.rotate,
              }}
              animate={
                isInView ? { x: 0, y: 0, opacity: 1, rotate: 0 } : {}
              }
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.05 + i * 0.09,
              }}
              style={{ marginTop: config.marginTop }}
            >
              <ServiceCard service={service} index={i} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
