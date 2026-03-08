"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  intensity?: number;
}

export default function FloatingCard({ children, className, style, intensity = 12 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ rotateX: (y - 0.5) * -intensity, rotateY: (x - 0.5) * intensity });
    setGlow({ x: x * 100, y: y * 100 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setHovered(false);
      }}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, scale: hovered ? 1.025 : 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 35 }}
      style={{ transformStyle: "preserve-3d", perspective: 900, position: "relative", ...style }}
      className={className}
    >
      {/* Mouse-tracking specular glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.07) 0%, transparent 60%)`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {children}
    </motion.div>
  );
}
