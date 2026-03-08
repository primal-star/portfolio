"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus } from "lucide-react";
import TextReveal from "../motion/TextReveal";

const faqs = [
  {
    q: "What's your typical engagement model?",
    a: "I work on project-based pricing for defined scopes, and weekly retainers for ongoing work. Before anything starts, you'll have a clear proposal with timeline and investment — no ambiguity. Rates vary by project complexity; reach out and we'll find something that works.",
  },
  {
    q: "How do you handle communication and updates?",
    a: "I prefer async-first: Slack, Linear, or whatever tool your team already uses. I send weekly written updates and hold short syncs when we need to align on decisions. I over-communicate by design — you'll never wonder what's happening.",
  },
  {
    q: "Can you embed with our existing engineering team?",
    a: "Absolutely. I've worked as an embedded engineer at startups and larger teams. I adapt to your git workflow, PR practices, and code review culture. I'm there to contribute and elevate the team, not disrupt it.",
  },
  {
    q: "What happens if the project scope changes?",
    a: "It happens — and it's normal. I handle scope changes with transparent change requests: we discuss the impact on timeline and cost before proceeding. There are no surprise invoices. Communication first, always.",
  },
  {
    q: "Do you offer support after the project launches?",
    a: "Yes. I offer post-launch retainers covering bug fixes, feature additions, monitoring, and general support. Many clients transition from project work to an ongoing retainer. I'd rather have a long-term partnership than a one-off engagement.",
  },
  {
    q: "What's your availability like?",
    a: "I take on a limited number of clients at a time to ensure quality. If I'm at capacity, I'll tell you honestly and we can schedule for when I'm available. Quality over volume — always.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -20px 0px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.07,
      }}
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          padding: "clamp(18px, 2.5vw, 26px) 0",
          textAlign: "left",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sora)",
            fontWeight: 600,
            fontSize: "clamp(15px, 1.3vw, 18px)",
            color: isOpen ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.65)",
            letterSpacing: "-0.01em",
            lineHeight: 1.4,
            transition: "color 0.25s ease",
          }}
        >
          {faq.q}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            flexShrink: 0,
            color: isOpen ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.22)",
            transition: "color 0.25s ease",
          }}
        >
          <Plus size={18} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                fontFamily: "var(--font-ubuntu)",
                fontWeight: 300,
                fontSize: "clamp(14px, 1.2vw, 16px)",
                lineHeight: 1.82,
                color: "rgba(255,255,255,0.42)",
                paddingBottom: "clamp(18px, 2.5vw, 26px)",
              }}
            >
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      style={{
        padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)",
        position: "relative",
      }}
    >
      <div className="faq-layout">
        {/* Left: header */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label"
          >
            FAQ
          </motion.span>

          <TextReveal
            text="Questions you're probably thinking."
            as="h2"
            style={{
              fontFamily: "var(--font-sora)",
              fontWeight: 700,
              fontSize: "clamp(24px, 3vw, 40px)",
              letterSpacing: "-0.025em",
              color: "#ffffff",
              marginBottom: "20px",
            }}
            delay={0.05}
            stagger={0.04}
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "clamp(14px, 1.2vw, 16px)",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.35)",
              maxWidth: "300px",
            }}
          >
            Transparency matters. If there's something I haven't covered, just ask.
          </motion.p>
        </div>

        {/* Right: accordion */}
        <div>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
