"use client";

import { motion } from "framer-motion";

interface FormSuccessProps {
  name: string;
  onReset: () => void;
}

export default function FormSuccess({ name, onReset }: FormSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "28px",
        padding: "clamp(40px, 6vw, 64px) 0",
      }}
    >
      {/* SVG checkmark draw */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Pulse ring */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.18)",
            pointerEvents: "none",
          }}
        />
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <motion.path
            d="M4 11.5L9 16.5L18 6"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          />
        </svg>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 700,
            fontSize: "clamp(22px, 2.8vw, 34px)",
            letterSpacing: "-0.03em",
            color: "#ffffff",
            marginBottom: "12px",
          }}
        >
          Message received.
        </div>
        <p
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.2vw, 17px)",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.42)",
            maxWidth: "360px",
          }}
        >
          Thanks{name ? ` ${name}` : ""}. I&apos;ll be in touch within 24 hours —
          usually sooner.
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}
      >
        <button
          onClick={onReset}
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: "100px",
            padding: "10px 22px",
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 400,
            fontSize: "10px",
            letterSpacing: "0.20em",
            color: "rgba(255,255,255,0.45)",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
            e.currentTarget.style.color = "rgba(255,255,255,0.80)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
            e.currentTarget.style.color = "rgba(255,255,255,0.45)";
          }}
        >
          Send another
        </button>

        <a
          href="/gallery"
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "12px",
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.30)",
            textDecoration: "none",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.60)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.30)")
          }
        >
          Back to gallery
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </motion.div>
    </motion.div>
  );
}
