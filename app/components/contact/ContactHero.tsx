"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import OrganicBlob from "../motion/OrganicBlob";

const floatingWords = [
  { word: "Hello",   x: "72%", y: "14%", delay: 0.0, size: 13, opacity: 0.08 },
  { word: "Bonjour", x: "6%",  y: "22%", delay: 0.4, size: 11, opacity: 0.06 },
  { word: "Hola",    x: "80%", y: "52%", delay: 0.8, size: 14, opacity: 0.07 },
  { word: "你好",    x: "8%",  y: "62%", delay: 0.2, size: 16, opacity: 0.06 },
  { word: "مرحبا",  x: "54%", y: "10%", delay: 1.0, size: 12, opacity: 0.05 },
  { word: "Ciao",    x: "40%", y: "78%", delay: 0.6, size: 11, opacity: 0.07 },
  { word: "Olá",     x: "18%", y: "82%", delay: 1.2, size: 12, opacity: 0.05 },
  { word: "Привет",  x: "64%", y: "70%", delay: 0.3, size: 10, opacity: 0.06 },
];

const headlineLines = ["LET'S BUILD", "SOMETHING."];

export default function ContactHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY  = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "88vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        padding: "0 clamp(20px, 5vw, 80px) clamp(72px, 11vw, 130px)",
      }}
    >
      {/* Ambient blobs */}
      <OrganicBlob size={760} x="-18%" y="-25%" duration={30} color="rgba(255,255,255,0.013)" blur={100} />
      <OrganicBlob size={420} x="55%"  y="40%"  duration={24} color="rgba(255,255,255,0.010)" blur={80}  />

      {/* Grain overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.032,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating language words */}
      {floatingWords.map((w) => (
        <motion.span
          key={w.word}
          initial={{ opacity: 0 }}
          animate={{
            opacity: w.opacity,
            y: [0, -14, 0],
          }}
          transition={{
            opacity: { duration: 1.4, delay: w.delay },
            y: { duration: 7 + w.delay * 2, repeat: Infinity, ease: "easeInOut", delay: w.delay },
          }}
          style={{
            position: "absolute",
            left: w.x,
            top: w.y,
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: `${w.size}px`,
            letterSpacing: "0.12em",
            color: "#ffffff",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
          }}
        >
          {w.word}
        </motion.span>
      ))}

      {/* Hero content */}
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
          Contact
        </motion.div>

        {/* Kinetic headline */}
        <h1
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(52px, 8vw, 118px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            marginBottom: "44px",
          }}
        >
          {headlineLines.map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.span
                style={{
                  display: "block",
                  color: i === 1 ? "rgba(255,255,255,0.18)" : "#ffffff",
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

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.60, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.3vw, 18px)",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.38)",
            maxWidth: "460px",
          }}
        >
          I typically respond within 24 hours. Whether you have a project
          in mind or just want to explore, I&apos;m all ears.
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.9 }}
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
