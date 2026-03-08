"use client";

import { useRef } from "react";
import { motion, useScroll, useInView } from "framer-motion";

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
}

const timelineData: TimelineItem[] = [
  {
    year: "2024 – Present",
    title: "Senior Software Engineer",
    company: "Kondoverse",
    description:
      "Leading architecture decisions for a next-generation real-estate platform. Driving engineering culture and mentoring junior devs.",
  },
  {
    year: "2022 – 2024",
    title: "Full-Stack Engineer",
    company: "TechLabs",
    description:
      "Built high-traffic APIs and React frontends serving 200k+ monthly users. Reduced p99 latency by 40%.",
  },
  {
    year: "2020 – 2022",
    title: "Frontend Engineer",
    company: "PixelCraft Agency",
    description:
      "Delivered polished web experiences for a range of clients — from startups to Fortune 500 brands.",
  },
  {
    year: "2018 – 2020",
    title: "Junior Developer",
    company: "StartupX",
    description:
      "First professional role. Learned fast, shipped often, and fell in love with the craft of building software.",
  },
];

// Desktop: alternating left/right entry
function DesktopEntry({
  item,
  isRight,
}: {
  item: TimelineItem;
  isRight: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -60px 0px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isRight ? 50 : -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      style={{
        width: "calc(50% - 52px)",
        paddingLeft: isRight ? "clamp(24px, 4vw, 64px)" : 0,
        paddingRight: isRight ? 0 : "clamp(24px, 4vw, 64px)",
        textAlign: isRight ? "left" : "right",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "10px",
          letterSpacing: "0.24em",
          color: "rgba(255,255,255,0.26)",
          textTransform: "uppercase",
          display: "block",
          marginBottom: "10px",
        }}
      >
        {item.year}
      </span>

      <h3
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "clamp(16px, 1.5vw, 20px)",
          color: "rgba(255,255,255,0.90)",
          marginBottom: "4px",
          letterSpacing: "-0.01em",
        }}
      >
        {item.title}
      </h3>

      <span
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "13px",
          color: "rgba(255,255,255,0.38)",
          display: "block",
          marginBottom: "12px",
        }}
      >
        {item.company}
      </span>

      <p
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 300,
          fontSize: "13px",
          lineHeight: 1.72,
          color: "rgba(255,255,255,0.28)",
          maxWidth: "280px",
          marginLeft: isRight ? 0 : "auto",
        }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

// Mobile: simple stacked entry
function MobileEntry({ item }: { item: TimelineItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -40px 0px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -28 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ paddingLeft: "28px", paddingBottom: "48px", position: "relative" }}
    >
      {/* Dot */}
      <div
        style={{
          position: "absolute",
          left: "-1px",
          top: "7px",
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.16)",
          border: "2px solid rgba(255,255,255,0.38)",
        }}
      />

      <span
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "10px",
          letterSpacing: "0.22em",
          color: "rgba(255,255,255,0.26)",
          textTransform: "uppercase",
          display: "block",
          marginBottom: "8px",
        }}
      >
        {item.year}
      </span>

      <h3
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "17px",
          color: "rgba(255,255,255,0.90)",
          marginBottom: "4px",
        }}
      >
        {item.title}
      </h3>

      <span
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontSize: "13px",
          color: "rgba(255,255,255,0.38)",
          display: "block",
          marginBottom: "10px",
        }}
      >
        {item.company}
      </span>

      <p
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 300,
          fontSize: "13px",
          lineHeight: 1.72,
          color: "rgba(255,255,255,0.28)",
        }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

export default function WorkTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 25%"],
  });

  return (
    <section style={{ padding: "0 0 clamp(60px, 10vw, 120px)" }}>
      {/* Header */}
      <div style={{ padding: "0 clamp(20px, 5vw, 80px)", marginBottom: "72px" }}>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label"
        >
          Work History
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "clamp(24px, 3vw, 40px)",
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.90)",
          }}
        >
          Where I've been
        </motion.h2>
      </div>

      {/* ── Desktop path layout ──────────────────────────────────────────────── */}
      <div className="path-timeline-desktop">
        <div
          ref={sectionRef}
          style={{ position: "relative" }}
        >
          {/* SVG curved spine — absolutely fills the container height */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <div style={{ width: 80 }}>
              <svg
                viewBox="0 0 80 1000"
                preserveAspectRatio="none"
                style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
              >
                {/* Ghost track */}
                <path
                  d="M 40,0 C 75,130 5,270 40,430 C 75,590 5,730 40,870 C 68,940 12,980 40,1000"
                  stroke="rgba(255,255,255,0.055)"
                  strokeWidth="1"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Scroll-driven draw */}
                <motion.path
                  d="M 40,0 C 75,130 5,270 40,430 C 75,590 5,730 40,870 C 68,940 12,980 40,1000"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="1"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  style={{ pathLength: scrollYProgress }}
                />

                {/* Dot markers at each milestone — cy in 0-1000 viewBox coords */}
                {[200, 430, 680, 900].map((cy, i) => (
                  <motion.circle
                    key={i}
                    cx={40}
                    cy={cy}
                    r={3.5}
                    fill="rgba(0,0,0,1)"
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Timeline entry rows */}
          <div style={{ padding: "0 clamp(20px, 5vw, 80px)" }}>
            {timelineData.map((item, i) => {
              const isRight = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  style={{
                    position: "relative",
                    display: "flex",
                    justifyContent: isRight ? "flex-end" : "flex-start",
                    paddingBottom: i < timelineData.length - 1 ? "clamp(60px, 8vw, 100px)" : 0,
                    zIndex: 1,
                  }}
                >
                  <DesktopEntry item={item} isRight={isRight} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Mobile vertical list ─────────────────────────────────────────────── */}
      <div
        className="path-timeline-mobile"
        style={{ padding: "0 clamp(20px, 5vw, 80px)", position: "relative" }}
      >
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: "calc(clamp(20px, 5vw, 80px) + 4px)",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "rgba(255,255,255,0.10)",
          }}
        />
        {timelineData.map((item) => (
          <MobileEntry key={item.year} item={item} />
        ))}
      </div>
    </section>
  );
}
