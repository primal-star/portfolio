"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import OrganicBlob from "../motion/OrganicBlob";

const words = ["ENGINEER.", "BUILDER.", "VISIONARY."];

export default function AboutHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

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
      {/* Organic ambient blobs */}
      <OrganicBlob size={900} x="-20%" y="-35%" duration={34} color="rgba(255,255,255,0.016)" blur={110} />
      <OrganicBlob size={550} x="58%" y="25%" duration={27} color="rgba(255,255,255,0.011)" blur={85} />
      <OrganicBlob size={320} x="25%" y="55%" duration={21} color="rgba(255,255,255,0.014)" blur={60} />

      {/* Grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.035,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Hero content — parallax out on scroll */}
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
          About Me
        </motion.div>

        {/* Kinetic headline — each word slides up from below */}
        <h1
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(52px, 8vw, 114px)",
            lineHeight: 0.88,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            marginBottom: "52px",
          }}
        >
          {words.map((word, i) => (
            <div key={word} style={{ overflow: "hidden" }}>
              <motion.span
                style={{
                  display: "block",
                  color: i === 1 ? "rgba(255,255,255,0.18)" : "#ffffff",
                }}
                initial={{ y: "102%", rotate: 1.5 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{
                  duration: 0.95,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.15 + i * 0.13,
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(15px, 1.4vw, 19px)",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.40)",
            maxWidth: "460px",
          }}
        >
          I'm Wylisse Santos — a software engineer who bridges the gap between
          elegant code and meaningful product experiences. I build for performance,
          clarity, and lasting impact.
        </motion.p>
      </motion.div>

      {/* Scroll cue — vertical line + label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.9 }}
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
