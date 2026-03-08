"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type TagName = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface Props {
  text: string;
  style?: React.CSSProperties;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: TagName;
}

export default function TextReveal({
  text,
  style,
  className,
  delay = 0,
  stagger = 0.05,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "0px 0px -60px 0px",
  });

  const words = text.split(" ");

  return (
    <Tag ref={ref as React.Ref<any>} className={className} style={style}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: "0.28em",
            verticalAlign: "baseline",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : {}}
            transition={{
              duration: 0.78,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
