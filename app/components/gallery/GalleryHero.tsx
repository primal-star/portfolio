"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import OrganicBlob from "../motion/OrganicBlob";
import { projects } from "./projectData";

// Floating project preview cards — abstract visual teasers
const floatingCards = projects.slice(0, 6).map((p, i) => ({
  gradient: p.gradient,
  title: p.title,
  positions: [
    { x: "68%", y: "12%", rotate: 8, scale: 0.82 },
    { x: "4%",  y: "22%", rotate: -6, scale: 0.72 },
    { x: "76%", y: "52%", rotate: 5, scale: 0.68 },
    { x: "6%",  y: "60%", rotate: -8, scale: 0.78 },
    { x: "48%", y: "8%",  rotate: -4, scale: 0.62 },
    { x: "58%", y: "72%", rotate: 7, scale: 0.65 },
  ][i],
}));

const headlineLines = ["IDEAS BUILT.", "PRODUCTS SHIPPED."];

export default function GalleryHero() {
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
      <OrganicBlob size={820} x="-15%" y="-28%" duration={32} color="rgba(255,255,255,0.014)" blur={110} />
      <OrganicBlob size={480} x="60%" y="35%"  duration={26} color="rgba(255,255,255,0.010)" blur={85} />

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

      {/* Floating project card previews */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: card.positions.scale,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { duration: 1.2, delay: 0.6 + i * 0.15 },
            scale:   { duration: 1.2, delay: 0.6 + i * 0.15 },
            y: {
              duration: 5 + i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            },
          }}
          style={{
            position: "absolute",
            left: card.positions.x,
            top: card.positions.y,
            width: "180px",
            height: "110px",
            background: card.gradient,
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.07)",
            rotate: card.positions.rotate,
            transformOrigin: "center",
            pointerEvents: "none",
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          {/* Subtle shimmer line */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "8px 12px",
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 600,
                fontSize: "9px",
                letterSpacing: "0.16em",
                color: "rgba(255,255,255,0.35)",
                textTransform: "uppercase",
              }}
            >
              {card.title}
            </div>
          </div>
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
          Gallery
        </motion.div>

        {/* Kinetic headline */}
        <h1
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(48px, 7.5vw, 110px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            marginBottom: "48px",
          }}
        >
          {headlineLines.map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.span
                style={{
                  display: "block",
                  color: i === 1 ? "rgba(255,255,255,0.20)" : "#ffffff",
                }}
                initial={{ y: "104%", rotate: 1.5 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{
                  duration: 0.95,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.18 + i * 0.14,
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
          transition={{ duration: 0.9, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(15px, 1.4vw, 19px)",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.40)",
            maxWidth: "460px",
          }}
        >
          A curated collection of projects where I took concepts from napkin
          sketches to production reality.
        </motion.p>
      </motion.div>

      {/* Project count badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          bottom: "clamp(36px, 6vw, 60px)",
          left: "clamp(20px, 5vw, 80px)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(28px, 3.5vw, 44px)",
            letterSpacing: "-0.04em",
            color: "rgba(255,255,255,0.90)",
          }}
        >
          {projects.length}
        </span>
        <span
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "12px",
            letterSpacing: "0.24em",
            color: "rgba(255,255,255,0.28)",
            textTransform: "uppercase",
          }}
        >
          Projects<br />shipped
        </span>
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
