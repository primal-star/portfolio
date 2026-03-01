"use client";

import { useEffect } from "react";

interface NavMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  {
    href: "#home",
    title: "Home",
    description: "Back to the beginning",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    href: "#about",
    title: "About",
    description: "Who I am",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    href: "#gallery",
    title: "Gallery",
    description: "Featured work",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    href: "#services",
    title: "Services",
    description: "What I offer",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    href: "#contact",
    title: "Contact",
    description: "Get in touch",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function NavMenu({ isOpen, onClose }: NavMenuProps) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      // Prevent body scroll while menu is open
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`nav-overlay${isOpen ? " open" : ""}`}
      aria-hidden={!isOpen}
      aria-modal="true"
      role="dialog"
      aria-label="Navigation menu"
      // Close when clicking the backdrop (not the cards)
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Close button */}
      <button
        className="nav-close"
        onClick={onClose}
        aria-label="Close menu"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Card grid */}
      <nav className="nav-grid" aria-label="Site navigation">
        {navItems.map((item, i) => (
          <a
            key={item.title}
            href={item.href}
            className="nav-card"
            style={{ animationDelay: `${i * 60}ms` }}
            onClick={onClose}
          >
            <div className="nav-card-icon">{item.icon}</div>
            <div className="nav-card-text">
              <span className="nav-card-title">{item.title}</span>
              <span className="nav-card-desc">{item.description}</span>
            </div>
          </a>
        ))}
      </nav>
    </div>
  );
}
