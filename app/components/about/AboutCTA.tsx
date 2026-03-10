"use client";

import { motion } from "framer-motion";
import OrganicBlob from "../motion/OrganicBlob";
import MagneticElement from "../motion/MagneticElement";

export default function AboutCTA() {
  return (
    <section
      style={{
        position: "relative",
        padding: "clamp(100px, 14vw, 180px) clamp(20px, 5vw, 80px)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Ambient blobs that converge toward center */}
      <OrganicBlob size={500} x="-5%" y="10%" duration={16} color="rgba(255,255,255,0.014)" blur={90} />
      <OrganicBlob size={400} x="60%" y="40%" duration={13} color="rgba(255,255,255,0.012)" blur={80} />
      <OrganicBlob size={280} x="30%" y="-10%" duration={20} color="rgba(255,255,255,0.010)" blur={70} />

      {/* Ghost ambient text behind everything */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-sora)",
          fontWeight: 800,
          fontSize: "clamp(70px, 16vw, 200px)",
          color: "rgba(255,255,255,0.013)",
          letterSpacing: "-0.05em",
          userSelect: "none",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        CONNECT
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(32px, 5vw, 56px)",
            letterSpacing: "-0.03em",
            color: "#ffffff",
            marginBottom: "20px",
          }}
        >
          LET'S WORK TOGETHER
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.3vw, 18px)",
            lineHeight: 1.82,
            color: "rgba(255,255,255,0.40)",
            maxWidth: "440px",
            margin: "0 auto 52px",
          }}
        >
          Have a project in mind or just want to connect?
          <br />
          I'm always open to new collaborations and conversations.
        </motion.p>

        {/* Magnetic CTA button with pulse ring */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
        >
          <MagneticElement strength={0.28}>
            <div style={{ position: "relative", display: "inline-block" }}>
              {/* Pulse ring */}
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
                  GET IN TOUCH
                </button>
              </a>
            </div>
          </MagneticElement>
        </motion.div>
      </div>
    </section>
  );
}
