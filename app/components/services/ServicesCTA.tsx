"use client";

import { motion } from "framer-motion";
import OrganicBlob from "../motion/OrganicBlob";
import MagneticElement from "../motion/MagneticElement";
import TextReveal from "../motion/TextReveal";

export default function ServicesCTA() {
  return (
    <section
      style={{
        position: "relative",
        padding: "clamp(100px, 14vw, 180px) clamp(20px, 5vw, 80px)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Converging ambient blobs */}
      <OrganicBlob size={520} x="-8%" y="8%" duration={17} color="rgba(255,255,255,0.013)" blur={95} />
      <OrganicBlob size={400} x="58%" y="38%" duration={14} color="rgba(255,255,255,0.011)" blur={85} />
      <OrganicBlob size={290} x="28%" y="-8%" duration={21} color="rgba(255,255,255,0.010)" blur={70} />

      {/* Ghost ambient word */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-sora)",
          fontWeight: 800,
          fontSize: "clamp(80px, 18vw, 220px)",
          color: "rgba(255,255,255,0.012)",
          letterSpacing: "-0.06em",
          userSelect: "none",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        BUILD
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label"
          style={{ display: "block", marginBottom: "24px" }}
        >
          Ready to start
        </motion.span>

        <TextReveal
          text="Ready to build something great?"
          as="h2"
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(30px, 4.5vw, 58px)",
            letterSpacing: "-0.03em",
            color: "#ffffff",
            marginBottom: "0",
            textTransform: "uppercase",
          }}
          delay={0.1}
          stagger={0.04}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.3vw, 18px)",
            lineHeight: 1.82,
            color: "rgba(255,255,255,0.38)",
            maxWidth: "440px",
            margin: "24px auto 52px",
          }}
        >
          Tell me about your project. I'll respond within 24 hours
          with thoughts on how I can help.
        </motion.p>

        {/* Primary CTA — magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.32 }}
          style={{ marginBottom: "28px" }}
        >
          <MagneticElement strength={0.28}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <div className="cta-pulse-ring" />
              <a href="/contact">
                <button
                  className="cta-btn"
                  style={{
                    border: "1px solid rgba(255,255,255,0.22)",
                    background: "transparent",
                    color: "rgba(255,255,255,0.70)",
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 400,
                    fontSize: "10px",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    padding: "20px 52px",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,255,255,0.50)";
                    el.style.color = "#ffffff";
                    el.style.background = "rgba(255,255,255,0.03)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,255,255,0.22)";
                    el.style.color = "rgba(255,255,255,0.70)";
                    el.style.background = "transparent";
                  }}
                >
                  START A CONVERSATION
                </button>
              </a>
            </div>
          </MagneticElement>
        </motion.div>

        {/* Secondary: email */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <MagneticElement strength={0.15}>
            <a
              href="mailto:santoscerenic@kondoverse.com"
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "13px",
                letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.28)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.55)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.28)")
              }
            >
              Or email santoscerenic@kondoverse.com
            </a>
          </MagneticElement>
        </motion.div>
      </div>
    </section>
  );
}
