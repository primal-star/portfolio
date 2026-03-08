"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TextReveal from "../motion/TextReveal";
import OrganicBlob from "../motion/OrganicBlob";

export default function VisionSection() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const isBodyInView = useInView(bodyRef as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  return (
    <section
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 160px) clamp(20px, 5vw, 80px)",
        overflow: "hidden",
      }}
    >
      <OrganicBlob size={450} x="65%" y="5%" duration={30} color="rgba(255,255,255,0.013)" blur={90} />

      {/* Section label */}
      <motion.span
        initial={{ opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="section-label"
      >
        My Vision
      </motion.span>

      {/* Asymmetric two-column layout */}
      <div className="vision-grid">
        {/* Left: pull-quote headline */}
        <div>
          <TextReveal
            text="Technology should feel inevitable, not intimidating."
            as="h2"
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(26px, 3.6vw, 52px)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
            delay={0.1}
            stagger={0.038}
          />

          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              marginTop: "36px",
              height: "1px",
              width: "56px",
              background: "rgba(255,255,255,0.18)",
              transformOrigin: "left",
            }}
          />
        </div>

        {/* Right: body paragraphs */}
        <div ref={bodyRef} style={{ paddingTop: "6px" }}>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={isBodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.3vw, 18px)",
              lineHeight: 1.9,
              color: "rgba(255,255,255,0.48)",
              marginBottom: "24px",
            }}
          >
            I believe the most powerful software is the kind that disappears into
            the background — tools so intuitive you forget they exist. My mission
            is to craft digital products that feel effortless for the people who
            use them and robust for the teams that maintain them.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={isBodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.3vw, 18px)",
              lineHeight: 1.9,
              color: "rgba(255,255,255,0.28)",
            }}
          >
            Whether working at the intersection of design and engineering or
            architecting scalable back-end systems, I bring the same obsession
            with quality, intentionality, and craft to every line of code.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
