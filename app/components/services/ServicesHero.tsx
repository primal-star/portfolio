"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import OrganicBlob from "../motion/OrganicBlob";

// Floating service keywords — ambient, barely-visible
const floatingPills = [
  { label: "React / Next.js", x: "72%", y: "18%", delay: 0.0 },
  { label: "Node.js APIs", x: "8%", y: "28%", delay: 0.3 },
  { label: "TypeScript", x: "80%", y: "55%", delay: 0.6 },
  { label: "PostgreSQL", x: "5%", y: "62%", delay: 0.9 },
  { label: "System Design", x: "60%", y: "78%", delay: 0.4 },
  { label: "Performance", x: "20%", y: "82%", delay: 0.7 },
  { label: "GraphQL", x: "45%", y: "14%", delay: 1.0 },
  { label: "AWS / Cloud", x: "2%", y: "46%", delay: 0.2 },
];

const headlineWords = ["I TURN IDEAS", "INTO PRODUCTS", "THAT PERFORM."];

export default function ServicesHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "96vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        padding: "0 clamp(20px, 5vw, 80px) clamp(72px, 11vw, 140px)",
      }}
    >
      {/* Ambient blobs */}
      <OrganicBlob size={850} x="-18%" y="-30%" duration={36} color="rgba(255,255,255,0.015)" blur={115} />
      <OrganicBlob size={500} x="62%" y="30%" duration={28} color="rgba(255,255,255,0.010)" blur={90} />
      <OrganicBlob size={340} x="28%" y="52%" duration={22} color="rgba(255,255,255,0.013)" blur={65} />

      {/* Grain overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.035,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating service pills — ambient layer */}
      {floatingPills.map((pill) => (
        <motion.div
          key={pill.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 1.2, delay: pill.delay + 0.8 },
            y: { duration: 4 + pill.delay, repeat: Infinity, ease: "easeInOut", delay: pill.delay },
          }}
          style={{
            position: "absolute",
            left: pill.x,
            top: pill.y,
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.09)",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "6px 14px",
            borderRadius: "100px",
            pointerEvents: "none",
            zIndex: 0,
            whiteSpace: "nowrap",
          }}
        >
          {pill.label}
        </motion.div>
      ))}

      {/* Hero content — parallaxes out on scroll */}
      <motion.div style={{ y: textY, opacity, position: "relative", zIndex: 2 }}>
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.42em",
            color: "rgba(255,255,255,0.26)",
            textTransform: "uppercase",
            marginBottom: "30px",
          }}
        >
          Services
        </motion.div>

        {/* Kinetic headline */}
        <h1
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(44px, 7vw, 102px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            marginBottom: "48px",
          }}
        >
          {headlineWords.map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.span
                style={{
                  display: "block",
                  color: i === 1 ? "rgba(255,255,255,0.22)" : "#ffffff",
                }}
                initial={{ y: "104%", rotate: 1.2 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{
                  duration: 0.95,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.18 + i * 0.13,
                }}
              >
                {line}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(15px, 1.4vw, 19px)",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.40)",
            maxWidth: "480px",
          }}
        >
          From first commit to production scale — I build software that users
          love and teams can maintain.
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        style={{
          position: "absolute",
          bottom: "36px",
          right: "clamp(20px, 5vw, 80px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          zIndex: 2,
        }}
      >
        <motion.div
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "52px",
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.22))",
            transformOrigin: "top",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontSize: "9px",
            letterSpacing: "0.38em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
