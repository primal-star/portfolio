"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
// import CountUpNumber from "../motion/CountUpNumber";
import ParallaxLayer from "../motion/ParallaxLayer";
import TextReveal from "../motion/TextReveal";

// const metrics = [
//   {
//     value: 40,
//     suffix: "%",
//     label: "Average latency reduction",
//     subtext: "across backend optimization engagements",
//   },
//   {
//     value: 200,
//     suffix: "k+",
//     label: "Monthly active users served",
//     subtext: "across platforms I've built or improved",
//   },
//   {
//     value: 3,
//     suffix: "×",
//     label: "Faster time-to-market",
//     subtext: "compared to client's previous development pace",
//   },
//   {
//     value: 0,
//     suffix: "",
//     label: "Critical bugs post-launch",
//     subtext: "across all production deployments in 2024",
//   },
// ];

const caseStudies = [
  {
    type: "Event Discovery Platform for Benin",
    challenge:
      "Event information in Benin is highly fragmented across social networks and messaging platforms, making it difficult for citizens to discover reliable and detailed event listings.",
    solution:
      "Built a full-stack event aggregation platform that collects, verifies, and distributes event data. Implemented background processing with BullMQ and Redis, automated workflows with n8n and Make, and integrated WhatsApp messaging using Baileys to distribute event information.",
    result:
      "Created a centralized event hub where users can easily discover verified events while automated pipelines handle event ingestion, processing, and messaging workflows.",
    tags: ["Next.js", "NestJS", "Redis", "Docker", "BullMQ", "Baileys", "n8n", "Make"],
  },
  {
    type: "Warehouse Visualization System",
    challenge:
      "Warehouse operators had no intuitive way to locate packages across hundreds of shelves, causing slow retrieval and operational inefficiencies.",
    solution:
      "Built a real-time 3D warehouse visualization displayed on a TV dashboard using Three.js. Integrated backend APIs to map packages to shelves and dynamically render their positions inside the warehouse.",
    result:
      "Operators could instantly visualize package locations, significantly reducing the time needed to identify and retrieve items.",
    tags: ["React Native", "Expo", "Three.js", "React Three Fiber", "Spring Boot", "MongoDB"],
  },
  {
    type: "Accessible Carpooling Mobile App",
    challenge:
      "Traditional carpooling apps often overlook accessibility needs and lack reliable mechanisms to verify that drivers and passengers actually follow planned journeys.",
    solution:
      "Developed a cross-platform mobile application with map-based journey discovery and real-time location tracking using WebSockets. The system periodically verifies user locations to ensure trip compliance.",
    result:
      "Users can easily find rides for specific dates and visualize routes on maps while the system maintains journey reliability through continuous location verification.",
    tags: ["React Native", "Expo", "Google Maps", "WebSockets", "Docker"],
  }
];

function CaseStudyCard({ study, index }: { study: (typeof caseStudies)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -40px 0px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.12,
      }}
    >
      <ParallaxLayer speed={index % 2 === 0 ? 18 : 26}>
        <div
          style={{
            padding: "clamp(24px, 3vw, 36px)",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            height: "100%",
            transition: "border-color 0.3s ease, background 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            e.currentTarget.style.background = "rgba(255,255,255,0.025)";
          }}
        >
          {/* Project type */}
          <div
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 400,
              fontSize: "10px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase",
              marginBottom: "18px",
            }}
          >
            {study.type}
          </div>

          {/* Challenge */}
          <div style={{ marginBottom: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "10px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.22)",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Challenge
            </span>
            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "clamp(13px, 1.1vw, 15px)",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.48)",
              }}
            >
              {study.challenge}
            </p>
          </div>

          {/* Solution */}
          <div style={{ marginBottom: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "10px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.22)",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Approach
            </span>
            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "clamp(13px, 1.1vw, 15px)",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.38)",
              }}
            >
              {study.solution}
            </p>
          </div>

          {/* Result */}
          <div
            style={{
              padding: "14px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px",
              marginBottom: "18px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "clamp(13px, 1.2vw, 15px)",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.82)",
              }}
            >
              {study.result}
            </p>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {study.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-ubuntu)",
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.30)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "100px",
                  padding: "3px 10px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </ParallaxLayer>
    </motion.div>
  );
}

export default function ResultsSection() {
  return (
    <section
      style={{
        padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      {/* <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Proven Results
      </motion.span>

      <TextReveal
        text="Numbers that tell the story."
        as="h2"
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 700,
          fontSize: "clamp(26px, 3.5vw, 48px)",
          letterSpacing: "-0.025em",
          color: "#ffffff",
          marginBottom: "clamp(48px, 7vw, 80px)",
        }}
        delay={0.05}
        stagger={0.05}
      /> */}

      {/* Metrics — large count-up numbers */}
      {/* <div className="results-metrics">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
              delay: i * 0.1,
            }}
            style={{
              padding: "clamp(24px, 3vw, 40px) clamp(16px, 2.5vw, 36px)",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              borderRight:
                i < metrics.length - 1
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "none",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 800,
                fontSize: "clamp(48px, 6vw, 80px)",
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
                color: "#ffffff",
                marginBottom: "10px",
              }}
            >
              <CountUpNumber
                target={metric.value}
                suffix={metric.suffix}
              />
            </div>

            <p
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "clamp(13px, 1.2vw, 16px)",
                color: "rgba(255,255,255,0.65)",
                letterSpacing: "-0.01em",
                marginBottom: "4px",
              }}
            >
              {metric.label}
            </p>

            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "12px",
                color: "rgba(255,255,255,0.28)",
                letterSpacing: "0.02em",
              }}
            >
              {metric.subtext}
            </p>
          </motion.div>
        ))}
      </div> */}

      {/* Case Studies */}
      <div style={{ marginTop: "clamp(60px, 8vw, 100px)" }}>
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-label"
        >
          Case Studies
        </motion.p>

        <div className="case-studies-grid">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.type} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
