"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import MagneticElement from "../motion/MagneticElement";
import OrganicBlob from "../motion/OrganicBlob";

export default function HomeCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(80px, 12vw, 160px) clamp(20px, 5vw, 80px)",
        background: "#000",
        overflow: "hidden",
      }}
    >
      {/* Atmospheric elements */}
      <OrganicBlob size={700} color="rgba(255,255,255,0.015)" x="10%" y="20%" duration={30} blur={130} />
      <OrganicBlob size={500} color="rgba(255,255,255,0.02)" x="70%" y="60%" duration={25} blur={100} />

      {/* Top gradient line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)",
        }}
      />

      {/* Decorative corner accents */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: "clamp(40px, 8vw, 80px)",
          left: "clamp(40px, 8vw, 80px)",
          width: "60px",
          height: "60px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{
          position: "absolute",
          bottom: "clamp(40px, 8vw, 80px)",
          right: "clamp(40px, 8vw, 80px)",
          width: "60px",
          height: "60px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          borderRight: "1px solid rgba(255,255,255,0.08)",
        }}
      />

      {/* Main content */}
      <motion.div
        style={{ scale, opacity }}
      >
        <div
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 10,
            maxWidth: "800px",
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
              marginBottom: "clamp(24px, 4vw, 40px)",
            }}
          >
            Ready?
          </motion.div>

          {/* Main headline */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 800,
              fontSize: "clamp(32px, 5.5vw, 64px)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#fff",
              margin: "0 0 clamp(20px, 3vw, 32px) 0",
            }}
          >
            Let's build something
            <br />
            <span style={{ color: "rgba(255,255,255,0.40)" }}>extraordinary</span>
          </motion.h2>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.3vw, 18px)",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.45)",
              maxWidth: "500px",
              margin: "0 auto clamp(40px, 6vw, 64px)",
            }}
          >
            Tell me about your vision. I'll show you how we can bring it to life—and
            make it unforgettable.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(12px, 2vw, 20px)",
              flexWrap: "wrap",
            }}
          >
            <MagneticElement strength={0.15}>
              <Link
                href="/contact"
                className="cta-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "rgba(255,255,255,0.95)",
                  color: "#000",
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 500,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  padding: "18px 36px",
                  border: "none",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "background 0.3s ease, transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.95)";
                }}
              >
                <span>Start a Conversation</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </MagneticElement>

            <MagneticElement strength={0.15}>
              <Link
                href="/gallery"
                className="cta-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "transparent",
                  color: "rgba(255,255,255,0.65)",
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 400,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  padding: "18px 36px",
                  border: "1px solid rgba(255,255,255,0.18)",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "border-color 0.3s ease, color 0.3s ease, background 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.40)";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <span>View My Work</span>
              </Link>
            </MagneticElement>
          </motion.div>

          {/* Trust note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              marginTop: "clamp(48px, 7vw, 80px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "24px",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "12px",
                color: "rgba(255,255,255,0.28)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              No commitment required
            </div>
            <div
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "12px",
                color: "rgba(255,255,255,0.28)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1" />
                <path d="M7 4v3l2 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              Usually reply within 24h
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom decorative element */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{
          position: "absolute",
          bottom: "clamp(30px, 5vw, 50px)",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.15)",
          }}
        >
          SW
        </div>
      </motion.div>
    </section>
  );
}
