"use client";

import { motion } from "framer-motion";

interface Props {
  size?: number;
  color?: string;
  x?: string | number;
  y?: string | number;
  duration?: number;
  blur?: number;
  style?: React.CSSProperties;
}

export default function OrganicBlob({
  size = 600,
  color = "rgba(255,255,255,0.025)",
  x = 0,
  y = 0,
  duration = 25,
  blur = 90,
  style,
}: Props) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
        background: color,
        filter: `blur(${blur}px)`,
        pointerEvents: "none",
        willChange: "border-radius, transform",
        zIndex: 0,
        ...style,
      }}
      animate={{
        borderRadius: [
          "60% 40% 30% 70% / 60% 30% 70% 40%",
          "30% 60% 70% 40% / 50% 60% 30% 60%",
          "50% 60% 40% 50% / 40% 50% 60% 50%",
          "70% 30% 50% 50% / 30% 70% 40% 60%",
          "60% 40% 30% 70% / 60% 30% 70% 40%",
        ],
        scale: [1, 1.06, 0.97, 1.03, 1],
        rotate: [0, 8, -5, 3, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
