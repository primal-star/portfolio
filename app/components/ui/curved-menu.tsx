"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Linkedin, Github, Twitter, Mail, X } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface iNavItem {
  heading: string;
  href: string;
  subheading?: string;
}

interface iNavLinkProps extends iNavItem {
  setIsActive: (v: boolean) => void;
  index: number;
}

interface iCurvedNavbarProps {
  setIsActive: (v: boolean) => void;
  navItems: iNavItem[];
  footer?: React.ReactNode;
}

// ─── Portfolio nav items ──────────────────────────────────────────────────────

const portfolioNavItems: iNavItem[] = [
  { heading: "Home",     href: "#home",     subheading: "Back to the beginning" },
  { heading: "About",    href: "#about",    subheading: "Who I am"              },
  { heading: "Gallery",  href: "#gallery",  subheading: "Featured work"         },
  { heading: "Services", href: "#services", subheading: "What I offer"          },
  { heading: "Contact",  href: "#contact",  subheading: "Get in touch"          },
];

// ─── Slide animation ──────────────────────────────────────────────────────────

const MENU_SLIDE = {
  initial: { x: "calc(100% + 100px)" },
  enter:   { x: "0",                   transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
  exit:    { x: "calc(100% + 100px)",  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
};

// ─── Social links ─────────────────────────────────────────────────────────────
// Shared link data so both layouts use the same list.

const socialLinks = [
  { href: "https://linkedin.com",          label: "LinkedIn",   icon: Linkedin,  external: true  },
  { href: "https://github.com",            label: "GitHub",     icon: Github,    external: true  },
  { href: "https://twitter.com",           label: "Twitter / X", icon: Twitter,  external: true  },
  { href: "mailto:hello@wylissesantos.com", label: "Email",     icon: Mail,      external: false },
] as const;

// Bottom row — mobile only (md:hidden)
const MenuFooter: React.FC = () => (
  <div className="flex md:hidden w-full justify-between items-center px-10 py-5">
    {socialLinks.map(({ href, label, icon: Icon, external }) => (
      <a
        key={label}
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <Icon size={20} className="text-black/60 hover:text-black transition-colors" />
      </a>
    ))}
  </div>
);

// Left vertical column — desktop only (hidden md:flex)
const SideIcons: React.FC = () => (
  <div className="hidden md:flex flex-col items-center justify-end gap-6 pb-10 pl-8 pr-2">
    {socialLinks.map(({ href, label, icon: Icon, external }) => (
      <a
        key={label}
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <Icon size={18} className="text-black/40 hover:text-black transition-colors" />
      </a>
    ))}
  </div>
);

// ─── Individual nav link with letter-by-letter hover ─────────────────────────

const NavLink: React.FC<iNavLinkProps> = ({ heading, href, subheading, setIsActive, index }) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x   = useMotionValue(0);
  const y   = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect   = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };

  return (
    <motion.div
      initial="initial"
      whileHover="whileHover"
      className="group relative flex flex-col border-b border-black/20 py-5 md:py-7 transition-colors duration-500"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onClick={() => setIsActive(false)}
        className="flex items-start gap-3 uppercase"
      >
        {/* Index number */}
        <span className="text-black/30 text-3xl font-thin tabular-nums mt-0.5">
          {String(index).padStart(2, "0")}.
        </span>

        {/* Animated heading */}
        <div className="flex flex-col gap-1">
          <motion.span
            variants={{ initial: { x: 0 }, whileHover: { x: -12 } }}
            transition={{ type: "spring", staggerChildren: 0.04, delayChildren: 0.1 }}
            className="block text-3xl md:text-4xl font-extralight text-black"
          >
            {heading.split("").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ initial: { x: 0 }, whileHover: { x: 12 } }}
                transition={{ type: "spring" }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>

          {/* Subheading fades in on hover */}
          {subheading && (
            <motion.span
              variants={{ initial: { opacity: 0, y: 4 }, whileHover: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.2 }}
              className="text-xs text-black/40 font-light tracking-wider lowercase"
            >
              {subheading}
            </motion.span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

// ─── Curved SVG edge ─────────────────────────────────────────────────────────
// window.innerHeight is only available in the browser, so we defer to useEffect.

const Curve: React.FC = () => {
  const [h, setH] = useState(0);

  useEffect(() => {
    setH(window.innerHeight);
    const onResize = () => setH(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Don't render paths until we have real dimensions
  if (h === 0) return null;

  const initialPath = `M100 0 L200 0 L200 ${h} L100 ${h} Q-100 ${h / 2} 100 0`;
  const targetPath  = `M100 0 L200 0 L200 ${h} L100 ${h} Q100  ${h / 2} 100 0`;

  const curve = {
    initial: { d: initialPath },
    enter:   { d: targetPath,   transition: { duration: 1,   ease: [0.76, 0, 0.24, 1] } },
    exit:    { d: initialPath,  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
  };

  return (
    <svg
      className="absolute top-0 -left-[99px] w-[100px] h-full stroke-none"
      style={{ fill: "#ffffff" }}
    >
      <motion.path variants={curve} initial="initial" animate="enter" exit="exit" />
    </svg>
  );
};

// ─── Curved navbar panel ──────────────────────────────────────────────────────

const CurvedNavbar: React.FC<iCurvedNavbarProps> = ({ setIsActive, navItems, footer }) => (
  <motion.div
    variants={MENU_SLIDE}
    initial="initial"
    animate="enter"
    exit="exit"
    className="h-[100dvh] w-screen max-w-lg fixed right-0 top-0 z-40 bg-white"
  >
    {/* ── Two-column layout on desktop ── */}
    <div className="h-full flex flex-row">

      {/* Left column: vertical social icons (desktop only) */}
      <SideIcons />

      {/* Right column: nav items + mobile footer */}
      <div className="flex-1 pt-12 flex flex-col justify-between">
        <div className="flex flex-col gap-0 px-6 md:px-14">
          <div className="flex items-center justify-between border-b border-black/20 pb-4 mb-2">
            <p className="text-black/40 uppercase text-xs tracking-widest">
              Navigation
            </p>
            <button
              onClick={() => setIsActive(false)}
              aria-label="Close menu"
              className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center text-black/40 hover:text-black hover:border-black/40 transition-all duration-200"
            >
              <X size={14} />
            </button>
          </div>
          {navItems.map((item, i) => (
            <NavLink
              key={item.href}
              {...item}
              setIsActive={setIsActive}
              index={i + 1}
            />
          ))}
        </div>

        {/* Footer: mobile bottom row (hidden on desktop via MenuFooter itself) */}
        {footer}
      </div>
    </div>

    {/* Curved left edge */}
    <Curve />
  </motion.div>
);

// ─── Controlled export (used by HeroSection) ─────────────────────────────────
// Wrap with AnimatePresence so exit animations play when isOpen → false.

export const CurvedNavMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  // Escape key + body scroll lock
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <CurvedNavbar
          setIsActive={onClose}
          navItems={portfolioNavItems}
          footer={<MenuFooter />}
        />
      )}
    </AnimatePresence>
  );
};

// ─── Standalone Header export (self-contained with its own hamburger) ─────────

const Header: React.FC<{ navItems?: iNavItem[]; footer?: React.ReactNode }> = ({
  navItems = portfolioNavItems,
  footer   = <MenuFooter />,
}) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <>
      {/* Hamburger toggle */}
      <div
        onClick={() => setIsActive((v) => !v)}
        className="fixed right-0 top-0 m-5 z-50 w-12 h-12 flex items-center justify-center cursor-pointer bg-white"
        aria-label={isActive ? "Close menu" : "Open menu"}
        role="button"
        tabIndex={0}
      >
        <div className="relative w-8 h-6 flex flex-col justify-between items-center">
          <span className={`block h-[2px] w-7 bg-black transition-transform duration-300 ${isActive ? "rotate-45 translate-y-[11px]" : ""}`} />
          <span className={`block h-[2px] w-7 bg-black transition-opacity duration-300 ${isActive ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-7 bg-black transition-transform duration-300 ${isActive ? "-rotate-45 -translate-y-[11px]" : ""}`} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isActive && (
          <CurvedNavbar setIsActive={setIsActive} navItems={navItems} footer={footer} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
