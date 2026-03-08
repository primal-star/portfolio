"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CityMapBackground from "./CityMapBackground";
import FormSuccess from "./FormSuccess";

// ── Types ─────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  types: string[];
  message: string;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECT_TYPES = ["Web App", "Mobile", "Platform", "Consulting", "Other"];

const CHANNELS = [
  {
    label: "Email",
    value: "hello@wylisse.com",
    href: "mailto:hello@wylisse.com",
    icon: (
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
        <rect x="1" y="2.5" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
        <path d="M1 4.5L6.5 8L12 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/wylisse",
    href: "https://linkedin.com/in/wylisse",
    icon: (
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
        <rect x="1" y="1" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.1"/>
        <path d="M3.5 5.5v4M3.5 4v.01M6.5 9.5V7c0-.83.42-1.5 1.25-1.5S9 6.17 9 7v2.5"
          stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/wylisse",
    href: "https://github.com/wylisse",
    icon: (
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path d="M6.5 1C3.46 1 1 3.46 1 6.5c0 2.43 1.57 4.49 3.75 5.22.27.05.37-.12.37-.26v-.93
          c-1.52.33-1.84-.74-1.84-.74-.25-.63-.61-.8-.61-.8-.5-.34.04-.33.04-.33.55.04.84.57.84.57
          .49.84 1.28.6 1.6.46.05-.36.19-.6.35-.74-1.21-.14-2.49-.61-2.49-2.7 0-.6.21-1.08.56-1.47
          -.06-.14-.24-.7.05-1.45 0 0 .46-.15 1.5.56A5.2 5.2 0 016.5 4.52c.46 0 .93.06 1.37.18
          1.04-.71 1.5-.56 1.5-.56.3.75.11 1.31.05 1.45.35.39.56.87.56 1.47 0 2.1-1.28 2.56-2.5 2.7
          .2.17.37.51.37 1.02v1.52c0 .15.1.32.38.26A5.502 5.502 0 0012 6.5C12 3.46 9.54 1 6.5 1z"
          fill="currentColor"/>
      </svg>
    ),
  },
];

// ── Box input ─────────────────────────────────────────────────────────────────

interface BoxInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  delay?: number;
}

function BoxInput({
  id, label, value, onChange, type = "text",
  error, multiline, rows = 5, maxLength, delay = 0,
}: BoxInputProps) {
  const [focused, setFocused] = useState(false);

  const fieldStyle: React.CSSProperties = {
    width: "100%",
    background: focused ? "rgba(255,255,255,0.11)" : "rgba(255,255,255,0.07)",
    border: `1px solid ${
      error
        ? "rgba(255, 80, 80, 0.65)"
        : focused
        ? "rgba(255,255,255,0.40)"
        : "rgba(255,255,255,0.18)"
    }`,
    borderRadius: "10px",
    padding: "14px 18px",
    fontFamily: "var(--font-ubuntu)",
    fontWeight: 300,
    fontSize: "15px",
    color: "rgba(255,255,255,0.90)",
    outline: "none",
    resize: "none" as const,
    display: "block",
    transition: "border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
    boxShadow: focused
      ? "0 0 0 3px rgba(255,255,255,0.05)"
      : error
      ? "0 0 0 3px rgba(255,80,80,0.06)"
      : "none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }}
      style={{ display: "flex", flexDirection: "column", gap: "8px" }}
    >
      <label
        htmlFor={id}
        style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "10px",
          letterSpacing: "0.26em",
          color: error ? "rgba(255,90,90,0.90)" : "rgba(255,255,255,0.55)",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          value={value}
          rows={rows}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={fieldStyle}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={fieldStyle}
          autoComplete={type === "email" ? "email" : "off"}
        />
      )}

      <div style={{ display: "flex", justifyContent: "space-between", minHeight: "16px" }}>
        {error ? (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "11px",
              color: "rgba(255,90,90,0.90)",
              letterSpacing: "0.04em",
            }}
          >
            {error}
          </motion.span>
        ) : <span />}
        {multiline && maxLength && (
          <span style={{
            fontFamily: "var(--font-ubuntu)",
            fontSize: "10px",
            color: "rgba(255,255,255,0.28)",
            letterSpacing: "0.06em",
          }}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </motion.div>
  );
}

// ── Pill group ─────────────────────────────────────────────────────────────────

interface PillGroupProps {
  label: string;
  options: string[];
  selected: string | string[];
  multi?: boolean;
  onToggle: (v: string) => void;
  delay?: number;
}

function PillGroup({ label, options, selected, multi, onToggle, delay = 0 }: PillGroupProps) {
  const isActive = (opt: string) =>
    multi ? (selected as string[]).includes(opt) : selected === opt;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }}
      style={{ display: "flex", flexDirection: "column", gap: "12px" }}
    >
      <span style={{
        fontFamily: "var(--font-ubuntu)",
        fontWeight: 400,
        fontSize: "10px",
        letterSpacing: "0.26em",
        color: "rgba(255,255,255,0.55)",
        textTransform: "uppercase",
      }}>
        {label}
      </span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {options.map((opt) => (
          <motion.button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 400,
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: isActive(opt) ? "#ffffff" : "rgba(255,255,255,0.55)",
              background: isActive(opt) ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${isActive(opt) ? "rgba(255,255,255,0.38)" : "rgba(255,255,255,0.16)"}`,
              borderRadius: "100px",
              padding: "8px 16px",
              cursor: "pointer",
              transition: "color 0.18s, background 0.18s, border-color 0.18s",
            }}
          >
            {opt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

// ── Left card ─────────────────────────────────────────────────────────────────

function LeftCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      style={{
        background: "rgba(5,5,8,0.82)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: "20px",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "clamp(24px, 3.5vw, 36px)",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
      }}
    >
      {/* Availability */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "10px",
          letterSpacing: "0.32em",
          color: "rgba(255,255,255,0.40)",
          textTransform: "uppercase",
        }}>
          Status
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ position: "relative", width: "8px", height: "8px", flexShrink: 0 }}>
            <motion.div
              animate={{ scale: [1, 2.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                background: "rgba(100, 215, 120, 0.55)",
              }}
            />
            <div style={{
              position: "absolute", inset: "1.5px", borderRadius: "50%",
              background: "rgba(100, 215, 120, 0.95)",
            }} />
          </div>
          <span style={{
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "14px",
            color: "rgba(255,255,255,0.80)",
          }}>
            Available for new projects
          </span>
        </div>
      </div>

      {/* Response time */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <span style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "10px",
          letterSpacing: "0.32em",
          color: "rgba(255,255,255,0.40)",
          textTransform: "uppercase",
        }}>
          Response time
        </span>
        <span style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 700,
          fontSize: "clamp(22px, 2.5vw, 30px)",
          letterSpacing: "-0.03em",
          color: "rgba(255,255,255,0.88)",
        }}>
          &lt; 24 hours
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.10)" }} />

      {/* Channels */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 400,
          fontSize: "10px",
          letterSpacing: "0.32em",
          color: "rgba(255,255,255,0.40)",
          textTransform: "uppercase",
        }}>
          Or reach directly
        </span>
        {CHANNELS.map((ch) => (
          <a
            key={ch.label}
            href={ch.href}
            target={ch.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "rgba(255,255,255,0.55)",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.90)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
          >
            <span style={{
              width: "30px", height: "30px",
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.05)",
              flexShrink: 0,
            }}>
              {ch.icon}
            </span>
            <span style={{
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "13px",
              letterSpacing: "0.02em",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {ch.value}
            </span>
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none"
              style={{ marginLeft: "auto", opacity: 0.35, flexShrink: 0 }}>
              <path d="M1.5 7.5L7.5 1.5M7.5 1.5H3M7.5 1.5v4.5"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.10)" }} />

      {/* Personal note */}
      <p style={{
        fontFamily: "var(--font-ubuntu)",
        fontWeight: 300,
        fontStyle: "italic",
        fontSize: "13px",
        lineHeight: 1.82,
        color: "rgba(255,255,255,0.38)",
        margin: 0,
      }}>
        I&apos;m selective — I take on work I genuinely believe in.
        If we&apos;re a fit, I&apos;ll say so within the first message.
      </p>
    </motion.div>
  );
}

// ── Submit button ──────────────────────────────────────────────────────────────

function SubmitButton({ status }: { status: SubmitStatus }) {
  const [hovered, setHovered] = useState(false);
  const active = hovered && status === "idle";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.44 }}
      style={{ position: "relative", overflow: "hidden", borderRadius: "10px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Sweep fill */}
      <motion.div
        animate={{ x: active ? "0%" : "-101%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute", inset: 0,
          background: "#ffffff",
          borderRadius: "10px",
          pointerEvents: "none",
        }}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          position: "relative", zIndex: 1,
          width: "100%",
          padding: "18px 32px",
          background: "transparent",
          border: `1px solid ${active ? "transparent" : "rgba(255,255,255,0.22)"}`,
          borderRadius: "10px",
          fontFamily: "var(--font-ubuntu)",
          fontWeight: 500,
          fontSize: "11px",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: active ? "#000000" : status === "sending" ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.75)",
          cursor: status === "sending" ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          transition: "color 0.35s ease, border-color 0.35s ease",
        }}
      >
        {status === "sending" ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
              style={{
                width: "14px", height: "14px", borderRadius: "50%",
                border: "1.5px solid rgba(255,255,255,0.15)",
                borderTopColor: "rgba(255,255,255,0.70)",
                flexShrink: 0,
              }}
            />
            Sending…
          </>
        ) : (
          <>
            Send message
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M9 3l5 5-5 5"
                stroke="currentColor" strokeWidth="1.4"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </>
        )}
      </button>
    </motion.div>
  );
}

// ── Main export ────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "", email: "", types: [], message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [shake, setShake] = useState(false);

  const set = (field: keyof FormState) => (val: string) =>
    setForm((f) => ({ ...f, [field]: val }));

  const toggleType = (val: string) =>
    setForm((f) => ({
      ...f,
      types: f.types.includes(val) ? f.types.filter((t) => t !== val) : [...f.types, val],
    }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Tell me about your project";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setStatus("sending");
    // Replace with real API/Formspree call
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
  };

  const handleReset = () => {
    setForm({ name: "", email: "", types: [], message: "" });
    setErrors({});
    setStatus("idle");
  };

  return (
    <section style={{
      position: "relative",
      background: "#050508",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      overflow: "hidden",
    }}>
      {/* Full-bleed city map background */}
      <CityMapBackground />

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 1,
        padding: "clamp(60px, 8vw, 100px) clamp(20px, 5vw, 80px)",
      }}>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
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
            marginBottom: "clamp(40px, 6vw, 64px)",
          }}
        >
          Start here
        </motion.div>

        <div className="contact-split">

          {/* ── Left card ── */}
          <LeftCard />

          {/* ── Right: form panel / success ── */}
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: "rgba(5,5,8,0.82)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "24px",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  padding: "clamp(32px, 5vw, 56px)",
                }}
              >
                <FormSuccess name={form.name.split(" ")[0]} onReset={handleReset} />
              </motion.div>
            ) : (
              <motion.div
                key="form-panel"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={shake ? { x: [-10, 10, -7, 7, -4, 4, 0] } : { x: 0 }}
                transition={
                  shake
                    ? { duration: 0.45, ease: "easeOut" }
                    : { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }
                }
                style={{
                  background: "rgba(5,5,8,0.82)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "24px",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  padding: "clamp(32px, 5vw, 56px)",
                }}
              >
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(24px, 3.5vw, 34px)",
                  }}
                >
                  {/* Name + Email */}
                  <div className="contact-field-row">
                    <BoxInput
                      id="name" label="Your name"
                      value={form.name} onChange={set("name")}
                      error={errors.name} delay={0.18}
                    />
                    <BoxInput
                      id="email" label="Email address"
                      value={form.email} onChange={set("email")}
                      type="email" error={errors.email} delay={0.24}
                    />
                  </div>

                  {/* Project type */}
                  <PillGroup
                    label="What are you building?"
                    options={PROJECT_TYPES}
                    selected={form.types}
                    multi
                    onToggle={toggleType}
                    delay={0.30}
                  />

                  {/* Message */}
                  <BoxInput
                    id="message" label="Tell me about your project"
                    value={form.message} onChange={set("message")}
                    error={errors.message}
                    multiline rows={5} maxLength={1200}
                    delay={0.40}
                  />

                  {/* Submit */}
                  <SubmitButton status={status} />

                  {/* Error banner */}
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        style={{
                          fontFamily: "var(--font-ubuntu)",
                          fontWeight: 300,
                          fontSize: "13px",
                          color: "rgba(255,90,90,0.90)",
                          letterSpacing: "0.04em",
                          marginTop: "-16px",
                        }}
                      >
                        Something went wrong. Email directly: hello@wylisse.com
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
