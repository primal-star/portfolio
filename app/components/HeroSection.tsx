"use client";

import { useState } from "react";
import { CurvedNavMenu } from "./ui/curved-menu";

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
  <>
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        background: "#000",
        overflow: "hidden",
      }}
    >
      {/* ── Background atmosphere ────────────────────────────────────────── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(ellipse 60% 55% at 70% 40%, rgba(50,50,50,0.60) 0%, transparent 100%),
            radial-gradient(ellipse 30% 28% at 68% 37%, rgba(140,140,140,0.14) 0%, transparent 100%)
          `,
        }}
      />

      {/* ── Top rule ─────────────────────────────────────────────────────── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "76px",
          left: 0,
          right: 0,
          height: "1px",
          background: "rgba(255,255,255,0.1)",
          pointerEvents: "none",
        }}
      />

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <nav
        style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "26px clamp(20px, 5vw, 80px)",
        }}
      >
        {/* Search */}
        <button
          aria-label="Search"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>

        {/* Logo mark */}
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "13px",
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.50)",
          }}
        >
          ///
        </div>

        {/* Menu button */}
        <button
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.45)",
            transition: "border-color 0.2s ease, background 0.2s ease, color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.40)";
            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            e.currentTarget.style.color = "rgba(255,255,255,0.80)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "rgba(255,255,255,0.45)";
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>

      {/* ── 3D Metallic Ring ─────────────────────────────────────────────── */}
      {/*
          Two separate wrappers:
          .ring-positioner → CSS class handles position + responsive size (var(--ring-size)).
                             NO animation on this element.
          .ring-float-wrap → float animation (translateY only) — never conflicts with
                             the positioning transform above.
      */}
      <div
        aria-hidden
        className="ring-positioner"
      >
        {/* float animation lives here */}
        <div className="ring-float-wrap">

          {/* Dramatic rim light — bright haze that bleeds into the bg */}
          <div
            style={{
              position: "absolute",
              top: "-2%",
              left: "5%",
              width: "90%",
              height: "62%",
              background:
                "radial-gradient(ellipse at 44% 30%, rgba(245,245,245,0.22) 0%, rgba(180,180,180,0.08) 28%, transparent 65%)",
              filter: "blur(55px)",
            }}
          />

          {/* Soft outer glow ring */}
          <div className="ring-glow" />

          {/* Main metallic ring */}
          <div className="ring" />

          {/* Inner rim highlight */}
          <div className="ring-inner-rim" />
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "calc(100% - 76px)",
          padding: "0 clamp(20px, 5vw, 80px)",
          marginTop: "-20px",
        }}
      >
        <div style={{ maxWidth: "560px" }}>
          {/* Overline */}
          <div
            className="hero-text hero-text-d1"
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.38em",
              color: "rgba(255,255,255,0.30)",
              textTransform: "uppercase",
              marginBottom: "22px",
            }}
          >
            Software Engineer
          </div>

          {/* Headline */}
          <h1
            className="hero-text hero-text-d2"
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 800,
              fontSize: "clamp(52px, 8vw, 108px)",
              lineHeight: 0.93,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              textTransform: "uppercase",
              marginBottom: "26px",
            }}
          >
            WYLISSE
            <br />
            SANTOS.
          </h1>

          {/* Tagline */}
          <p
            className="hero-text hero-text-d3"
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.45)",
              marginBottom: "50px",
            }}
          >
            Engineered for performance.
            <br />
            Building the future, one line at a time.
          </p>

          {/* CTA */}
          <div className="hero-text hero-text-d4">
            <button
              className="cta-btn"
              style={{
                border: "1px solid rgba(255,255,255,0.22)",
                background: "transparent",
                color: "rgba(255,255,255,0.70)",
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 400,
                fontSize: "10px",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                padding: "18px 46px",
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
              DISCOVER MY WORK
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px clamp(20px, 5vw, 80px)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontSize: "10px",
            letterSpacing: "0.32em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
          }}
        >
          EXPLORE THE WORK ↓
        </div>

        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.35)",
            }}
          />
        </div>
      </div>
    </section>

    {/* NavMenu is a sibling to <section>, NOT inside it.
        The section has overflow:hidden which traps position:fixed children
        in some browsers. Outside the section the fixed overlay works freely. */}
    <CurvedNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
  </>
  );
}
