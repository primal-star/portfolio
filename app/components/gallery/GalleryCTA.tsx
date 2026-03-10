"use client";

import { motion } from "framer-motion";
import OrganicBlob from "../motion/OrganicBlob";
import MagneticElement from "../motion/MagneticElement";
import TextReveal from "../motion/TextReveal";

export default function GalleryCTA() {
  return (
    <section
      style={{
        position: "relative",
        padding: "clamp(100px, 14vw, 180px) clamp(20px, 5vw, 80px)",
        textAlign: "center",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      {/* Ambient blobs */}
      <OrganicBlob size={540} x="-10%" y="5%" duration={20} color="rgba(255,255,255,0.012)" blur={100} />
      <OrganicBlob size={380} x="62%" y="30%" duration={17} color="rgba(255,255,255,0.010)" blur={80} />
      <OrganicBlob size={260} x="32%" y="-12%" duration={24} color="rgba(255,255,255,0.009)" blur={65} />

      {/* Ghost word */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-sora)",
          fontWeight: 800,
          fontSize: "clamp(80px, 20vw, 240px)",
          color: "rgba(255,255,255,0.011)",
          letterSpacing: "-0.06em",
          userSelect: "none",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        NEXT
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            display: "block",
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.42em",
            color: "rgba(255,255,255,0.26)",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}
        >
          Your project
        </motion.span>

        <TextReveal
          text="YOUR PROJECT COULD BE NEXT"
          as="h2"
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 800,
            fontSize: "clamp(28px, 4.5vw, 60px)",
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: "#ffffff",
            textTransform: "uppercase",
            marginBottom: "0",
          }}
          delay={0.08}
          stagger={0.035}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.3vw, 18px)",
            lineHeight: 1.82,
            color: "rgba(255,255,255,0.38)",
            maxWidth: "440px",
            margin: "28px auto 52px",
          }}
        >
          I&apos;m selective about what I take on — but when it&apos;s a fit,
          I go all in. Let&apos;s talk about your vision.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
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
          transition={{ duration: 0.7, delay: 0.52 }}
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
