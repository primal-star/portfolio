"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Wylisse has an exceptional ability to translate complex requirements into clean, performant code. The product shipped ahead of schedule and the codebase was a joy to maintain.",
    author: "Marie Dupont",
    role: "CTO",
    company: "TechLabs",
  },
  {
    quote:
      "Working with Wylisse felt like having a senior engineer and a product thinker in one. The attention to detail — from micro-interactions to database indexing — is rare.",
    author: "James Okafor",
    role: "Head of Product",
    company: "PixelCraft Agency",
  },
  {
    quote:
      "Our platform's performance doubled after Wylisse refactored the core APIs. Beyond the technical excellence, the communication and ownership mindset made every sprint smooth.",
    author: "Sofia Reyes",
    role: "Engineering Manager",
    company: "StartupX",
  },
];

// Word-by-word animated quote
function AnimatedQuote({ text, id }: { text: string; id: number }) {
  const words = text.split(" ");
  return (
    <blockquote
      style={{
        fontFamily: "var(--font-sora)",
        fontWeight: 300,
        fontSize: "clamp(18px, 2.4vw, 27px)",
        lineHeight: 1.65,
        color: "rgba(255,255,255,0.85)",
        fontStyle: "italic",
        marginBottom: "36px",
        textAlign: "center",
      }}
    >
      "
      {words.map((word, i) => (
        <motion.span
          key={`${id}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.05 + i * 0.022,
          }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
      "
    </blockquote>
  );
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 70 : -70, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? 70 : -70, opacity: 0 }),
};

export default function TestimonialCarousel() {
  const [[current, direction], setPage] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = (newDir: number) => {
    const next =
      ((current + newDir) % testimonials.length + testimonials.length) %
      testimonials.length;
    setPage([next, newDir]);
  };

  const goTo = (index: number) => {
    setPage([index, index > current ? 1 : -1]);
  };

  // Auto-rotate — functional setState avoids stale closure on `current`
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setPage(([prev]) => {
        const next = (prev + 1) % testimonials.length;
        return [next, 1];
      });
    }, 5200);
    return () => clearInterval(id);
  }, [isPaused]);

  const t = testimonials[current];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        padding: "0 clamp(20px, 5vw, 80px) clamp(60px, 10vw, 120px)",
        textAlign: "center",
      }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{ display: "block" }}
        className="section-label"
      >
        Client Testimonials
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 600,
          fontSize: "clamp(24px, 3vw, 40px)",
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.90)",
          marginBottom: "0",
        }}
      >
        What people say
      </motion.h2>

      {/* Carousel container with morphing border */}
      <div
        style={{
          maxWidth: "820px",
          margin: "52px auto 0",
          position: "relative",
        }}
      >
        {/* Progress bar — resets on slide change */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.08)",
            marginBottom: "48px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <motion.div
            key={`progress-${current}`}
            initial={{ scaleX: 0 }}
            animate={!isPaused ? { scaleX: 1 } : {}}
            transition={{ duration: 5.2, ease: "linear" }}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(255,255,255,0.32)",
              transformOrigin: "left",
            }}
          />
        </div>

        {/* Morphing organic card */}
        <motion.div
          animate={{
            borderRadius: [
              "20px 40px 20px 40px / 40px 20px 40px 20px",
              "40px 20px 40px 20px / 20px 40px 20px 40px",
              "28px 28px 28px 28px",
              "20px 40px 20px 40px / 40px 20px 40px 20px",
            ],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          style={{
            padding: "clamp(32px, 5vw, 60px)",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            position: "relative",
            overflow: "hidden",
            minHeight: "280px",
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              <AnimatedQuote text={t.quote} id={current} />

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.88)",
                  }}
                >
                  {t.author}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-ubuntu)",
                    fontWeight: 300,
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.35)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {t.role}, {t.company}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        <div
          className="testimonial-nav"
          style={{ marginTop: "36px" }}
        >
          <button
            className="testimonial-arrow"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot${i === current ? " active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="testimonial-arrow"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
