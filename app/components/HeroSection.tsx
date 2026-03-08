'use client'
export default function HeroSection() {
  return (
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
          height: "calc(100% - 88px)",
          padding: "0 clamp(20px, 5vw, 80px)",
          marginTop: "88px",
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
  );
}
