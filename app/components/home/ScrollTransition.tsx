"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import OrganicBlob from "../motion/OrganicBlob";

export default function ScrollTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* Organic background blobs */}
      <OrganicBlob size={700} color="rgba(255,255,255,0.015)" x="-15%" y="10%" duration={30} blur={120} />
      <OrganicBlob size={500} color="rgba(255,255,255,0.02)" x="70%" y="20%" duration={25} blur={100} />
      <OrganicBlob size={400} color="rgba(255,255,255,0.012)" x="40%" y="60%" duration={35} blur={90} />

      {/* Scroll invitation text */}
      <motion.div
        style={{
          opacity,
          scale,
          y: textY,
          textAlign: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.5em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}
        >
          Scroll to explore
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(36px, 6vw, 72px)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#fff",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.35)" }}>Where</span>{" "}
          <span>vision</span>
          <br />
          <span style={{ color: "rgba(255,255,255,0.35)" }}>becomes</span>{" "}
          <span>reality</span>
        </motion.div>

        {/* Animated line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          style={{
            width: "80px",
            height: "1px",
            background: "rgba(255,255,255,0.18)",
            margin: "40px auto 0",
            transformOrigin: "center",
          }}
        />
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
          style={{
            position: "absolute",
            width: 3 + i * 0.5,
            height: 3 + i * 0.5,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.25)",
            left: `${15 + i * 14}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
        />
      ))}
    </section>
  );
}
