"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ProjectMedia } from "@/app/data/projects";

interface MediaItemProps {
  media: ProjectMedia;
  className?: string;
  style?: React.CSSProperties;
  showLabel?: boolean;
}

export default function MediaItem({ media, className, style, showLabel = false }: MediaItemProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleMouseEnter = () => {
    if (media.type === "video" && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked, ignore error
      });
    }
  };

  const handleMouseLeave = () => {
    if (media.type === "video" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const containerStyle: React.CSSProperties = {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    background: media.gradient,
    ...style,
  };

  // No src provided - show gradient fallback with label
  if (!media.src) {
    return (
      <div className={className} style={containerStyle}>
        {/* Decorative grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        {showLabel && (
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "14px",
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "9px",
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase",
            }}
          >
            {media.label}
          </div>
        )}
      </div>
    );
  }

  // Video
  if (media.type === "video") {
    return (
      <div
        className={className}
        style={containerStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Gradient fallback while loading */}
        <motion.div
          animate={{ opacity: isLoaded ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute",
            inset: 0,
            background: media.gradient,
            pointerEvents: "none",
          }}
        />
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setIsLoaded(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {showLabel && (
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "14px",
              fontFamily: "var(--font-ubuntu)",
              fontWeight: 300,
              fontSize: "9px",
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase",
              zIndex: 1,
            }}
          >
            {media.label}
          </div>
        )}
      </div>
    );
  }

  // Image
  return (
    <div className={className} style={containerStyle}>
      {/* Gradient fallback while loading */}
      <motion.div
        animate={{ opacity: isLoaded ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          background: media.gradient,
          pointerEvents: "none",
        }}
      />
      <img
        src={media.src}
        alt={media.label}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {showLabel && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "14px",
            fontFamily: "var(--font-ubuntu)",
            fontWeight: 300,
            fontSize: "9px",
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.28)",
            textTransform: "uppercase",
            zIndex: 1,
          }}
        >
          {media.label}
        </div>
      )}
    </div>
  );
}
