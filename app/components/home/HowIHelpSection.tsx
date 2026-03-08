"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticElement from "../motion/MagneticElement";

interface HelpItem {
  number: string;
  title: string;
  description: string;
  outcomes: string[];
}

const helpItems: HelpItem[] = [
  {
    number: "01",
    title: "Get Found",
    description: "People can't buy what they can't find. I build products that search engines love and people remember.",
    outcomes: ["Appear in search results", "Stand out from competitors", "Make unforgettable first impressions"],
  },
  {
    number: "02",
    title: "Win Trust",
    description: "The moment someone lands on your site, they decide if you're worth their time. I make sure you are.",
    outcomes: ["Professional, polished presence", "Clear message that resonates", "Design that builds confidence"],
  },
  {
    number: "03",
    title: "Keep Them Coming Back",
    description: "Getting a customer once is hard. Keeping them is everything. I create experiences people want to return to.",
    outcomes: ["Delightful to use, every time", "Fast, reliable, trustworthy", "Grows with their needs"],
  },
];

function HelpCard({ item, index }: { item: HelpItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -60 : 60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ x, opacity }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "clamp(28px, 4vw, 48px)",
          padding: "clamp(32px, 5vw, 56px) 0",
          borderBottom: index < helpItems.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        {/* Number */}
        <div
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 200,
            fontSize: "clamp(48px, 7vw, 80px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "rgba(255,255,255,0.08)",
            minWidth: "clamp(60px, 10vw, 100px)",
          }}
        >
          {item.number}
        </div>

        {/* Content */}
        <div>
          <h3
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#fff",
              margin: "0 0 16px 0",
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(14px, 1.2vw, 17px)",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.45)",
              maxWidth: "520px",
              margin: "0 0 clamp(20px, 3vw, 32px) 0",
            }}
          >
            {item.description}
          </p>

          {/* Outcomes */}
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              padding: 0,
              margin: 0,
              listStyle: "none",
            }}
          >
            {item.outcomes.map((outcome, i) => (
              <motion.li
                key={outcome}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.3 + i * 0.1,
                }}
                style={{
                  fontFamily: "var(--font-ubuntu)",
                  fontWeight: 400,
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.50)",
                  padding: "8px 14px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: "100px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ color: "rgba(255,255,255,0.30)" }}>→</span>
                {outcome}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function HowIHelpSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 140px) clamp(20px, 5vw, 80px)",
        background: "#000",
        overflow: "hidden",
      }}
    >
      {/* Ambient gradient */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
        }}
      />

      {/* Section header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px, 8vw, 100px)",
          alignItems: "end",
          marginBottom: "clamp(48px, 8vw, 80px)",
        }}
        className="how-help-header"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.42em",
              color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase",
              marginBottom: "22px",
            }}
          >
            How I Help
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 800,
              fontSize: "clamp(28px, 4.5vw, 52px)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#fff",
              margin: 0,
            }}
          >
            From idea to
            <br />
            <span style={{ color: "rgba(255,255,255,0.35)" }}>income</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "clamp(14px, 1.2vw, 17px)",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.42)",
            maxWidth: "420px",
            margin: 0,
          }}
        >
          A beautiful product means nothing if it doesn't bring results.
          Here's how I turn your vision into something that actually grows your business.
        </motion.p>
      </div>

      {/* Help items */}
      <div style={{ maxWidth: "900px" }}>
        {helpItems.map((item, i) => (
          <HelpCard key={item.number} item={item} index={i} />
        ))}
      </div>

      {/* Bottom CTA teaser */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{
          marginTop: "clamp(60px, 10vw, 100px)",
          display: "flex",
          alignItems: "center",
          gap: "clamp(16px, 3vw, 32px)",
        }}
      >
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <MagneticElement strength={0.2}>
          <div
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase",
              padding: "14px 24px",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "100px",
              cursor: "default",
            }}
          >
            See The Proof Below
          </div>
        </MagneticElement>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "rgba(255,255,255,0.06)",
          }}
        />
      </motion.div>
    </section>
  );
}
