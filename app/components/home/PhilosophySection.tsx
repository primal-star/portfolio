"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "../motion/TextReveal";
import OrganicBlob from "../motion/OrganicBlob";

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(80px, 12vw, 160px) clamp(20px, 5vw, 80px)",
        background: "#000",
        overflow: "hidden",
      }}
    >
      {/* Atmospheric blobs */}
      <OrganicBlob size={800} color="rgba(255,255,255,0.012)" x="-20%" y="10%" duration={35} blur={140} />
      <OrganicBlob size={600} color="rgba(255,255,255,0.018)" x="65%" y="50%" duration={28} blur={120} />

      {/* Decorative frame lines */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          left: "clamp(20px, 5vw, 80px)",
          top: "15%",
          bottom: "15%",
          width: "1px",
          background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.08), transparent)",
          transformOrigin: "top",
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{
          position: "absolute",
          right: "clamp(20px, 5vw, 80px)",
          top: "15%",
          bottom: "15%",
          width: "1px",
          background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.08), transparent)",
          transformOrigin: "top",
        }}
      />

      {/* Main content */}
      <motion.div
        style={{ scale, opacity }}
      >
        <div
          style={{
            maxWidth: "900px",
            textAlign: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Overline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.5em",
              color: "rgba(255,255,255,0.25)",
              textTransform: "uppercase",
              marginBottom: "clamp(28px, 4vw, 48px)",
            }}
          >
            My Promise
          </motion.div>

          {/* Main statement */}
          <TextReveal
            text="Your vision deserves more than code."
            as="h2"
            delay={0.1}
            stagger={0.06}
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(28px, 4.5vw, 56px)",
              lineHeight: 1.2,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: "12px",
            }}
          />

          <TextReveal
            text="It deserves craft."
            as="h2"
            delay={0.5}
            stagger={0.08}
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(28px, 4.5vw, 56px)",
              lineHeight: 1.2,
              letterSpacing: "-0.03em",
              color: "rgba(255,255,255,0.40)",
              marginBottom: "clamp(40px, 6vw, 64px)",
            }}
          />

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.4vw, 19px)",
              lineHeight: 1.85,
              color: "rgba(255,255,255,0.50)",
              maxWidth: "620px",
              margin: "0 auto",
            }}
          >
            I don't just build websites. I build the place where your customers
            fall in love with what you've created. Every pixel, every interaction,
            every moment is designed to help your dream connect with the people
            who need it most.
          </motion.p>

          {/* Quote marks decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 }}
            style={{
              marginTop: "clamp(48px, 7vw, 80px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(20px, 3vw, 40px)",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(255,255,255,0.12)",
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 300,
                fontSize: "clamp(10px, 0.9vw, 12px)",
                letterSpacing: "0.35em",
                color: "rgba(255,255,255,0.30)",
                textTransform: "uppercase",
              }}
            >
              Because your idea matters
            </div>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(255,255,255,0.12)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
