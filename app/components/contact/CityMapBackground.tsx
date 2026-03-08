"use client";

import { motion } from "framer-motion";

// ── Street grid ───────────────────────────────────────────────────────────────
const COLS = [0, 120, 310, 490, 660, 820, 1010, 1190, 1370, 1400];
const ROWS = [0, 130, 270, 410, 540, 680, 820];

const MAJOR_COLS = [310, 820, 1190];
const MAJOR_ROWS = [270, 540];

// Block fill pairs [colIndex, rowIndex] → span [colSpan, rowSpan]
// Creates visual variety — some blocks span 2 grid cells
const SPECIAL_BLOCKS: [number, number, number, number][] = [
  [1, 0, 1, 2], // tall block
  [3, 1, 2, 1], // wide block
  [5, 3, 1, 2], // tall block
  [7, 0, 1, 1],
  [2, 3, 1, 2],
  [6, 1, 2, 1],
  [1, 4, 2, 1],
  [4, 4, 1, 1],
];

export default function CityMapBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Subtle vignette to fade edges */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(5,5,8,0.75) 100%),
            linear-gradient(to right, rgba(5,5,8,0.70) 0%, transparent 25%, transparent 75%, rgba(5,5,8,0.70) 100%)
          `,
          zIndex: 1,
        }}
      />

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1400 820"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Block fills ── */}
        {COLS.slice(0, -1).map((x, ci) =>
          ROWS.slice(0, -1).map((y, ri) => {
            // Skip if covered by a special block
            const skip = SPECIAL_BLOCKS.some(
              ([sc, sr, cspan, rspan]) =>
                ci >= sc && ci < sc + cspan && ri >= sr && ri < sr + rspan
            );
            if (skip) return null;
            const w = COLS[ci + 1] - x;
            const h = ROWS[ri + 1] - y;
            return (
              <rect
                key={`block-${ci}-${ri}`}
                x={x + 1} y={y + 1}
                width={w - 2} height={h - 2}
                fill="rgba(255,255,255,0.018)"
              />
            );
          })
        )}

        {/* ── Special blocks (parks / plazas / large buildings) ── */}
        {SPECIAL_BLOCKS.map(([ci, ri, cs, rs]) => {
          const x = COLS[ci];
          const y = ROWS[ri];
          const w = COLS[Math.min(ci + cs, COLS.length - 1)] - x;
          const h = ROWS[Math.min(ri + rs, ROWS.length - 1)] - y;
          return (
            <rect
              key={`special-${ci}-${ri}`}
              x={x + 1} y={y + 1}
              width={w - 2} height={h - 2}
              fill="rgba(255,255,255,0.030)"
            />
          );
        })}

        {/* ── Minor vertical streets ── */}
        {COLS.slice(1, -1).map((x) => {
          const isMajor = MAJOR_COLS.includes(x);
          if (isMajor) return null;
          return (
            <line
              key={`vcol-${x}`}
              x1={x} y1={0} x2={x} y2={820}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}

        {/* ── Minor horizontal streets ── */}
        {ROWS.slice(1, -1).map((y) => {
          const isMajor = MAJOR_ROWS.includes(y);
          if (isMajor) return null;
          return (
            <line
              key={`hrow-${y}`}
              x1={0} y1={y} x2={1400} y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          );
        })}

        {/* ── Major vertical avenues ── */}
        {MAJOR_COLS.map((x) => (
          <g key={`maj-v-${x}`}>
            <line
              x1={x - 4} y1={0} x2={x - 4} y2={820}
              stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            />
            <line
              x1={x + 4} y1={0} x2={x + 4} y2={820}
              stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            />
            {/* Road fill between the two lane lines */}
            <rect x={x - 3} y={0} width={6} height={820} fill="rgba(255,255,255,0.025)" />
          </g>
        ))}

        {/* ── Major horizontal avenues ── */}
        {MAJOR_ROWS.map((y) => (
          <g key={`maj-h-${y}`}>
            <line
              x1={0} y1={y - 4} x2={1400} y2={y - 4}
              stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            />
            <line
              x1={0} y1={y + 4} x2={1400} y2={y + 4}
              stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            />
            <rect x={0} y={y - 3} width={1400} height={6} fill="rgba(255,255,255,0.025)" />
          </g>
        ))}

        {/* ── Diagonal boulevard 1 (NW→SE) ── */}
        <g>
          <line
            x1={60} y1={0} x2={780} y2={820}
            stroke="rgba(255,255,255,0.07)" strokeWidth="1.5"
          />
          <line
            x1={88} y1={0} x2={808} y2={820}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1"
          />
        </g>

        {/* ── Diagonal boulevard 2 (NE→SW) ── */}
        <g>
          <line
            x1={1340} y1={0} x2={620} y2={820}
            stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"
          />
          <line
            x1={1312} y1={0} x2={592} y2={820}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
          />
        </g>

        {/* ── River / curved highway ── */}
        <motion.path
          d="M 0,560 C 180,520 340,620 520,580 S 820,480 1040,550 S 1280,640 1400,600"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3 }}
        />
        {/* River banks */}
        <path
          d="M 0,553 C 180,513 340,613 520,573 S 820,473 1040,543 S 1280,633 1400,593"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        {/* ── Animated traveling dots on river (signal/traffic) ── */}
        <motion.circle
          r="2.5"
          fill="rgba(255,255,255,0.35)"
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          style={{
            offsetPath:
              "path('M 0,560 C 180,520 340,620 520,580 S 820,480 1040,550 S 1280,640 1400,600')",
          } as React.CSSProperties}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          r="1.8"
          fill="rgba(255,255,255,0.22)"
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          style={{
            offsetPath:
              "path('M 0,560 C 180,520 340,620 520,580 S 820,480 1040,550 S 1280,640 1400,600')",
          } as React.CSSProperties}
          transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 3.5 }}
        />

        {/* ── Roundabout / plaza circles ── */}
        <circle cx={310} cy={270} r={18} stroke="rgba(255,255,255,0.07)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
        <circle cx={820} cy={540} r={22} stroke="rgba(255,255,255,0.07)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
        <circle cx={1190} cy={270} r={15} stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />

        {/* ── Location pin — where I'm at ── */}
        <motion.g
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Pin shadow */}
          <ellipse cx={310} cy={244} rx={6} ry={3} fill="rgba(0,0,0,0.40)" />
          {/* Pin body */}
          <path
            d="M310 220 C310 220 298 232 298 242 C298 249 303.4 254 310 254 C316.6 254 322 249 322 242 C322 232 310 220 310 220Z"
            fill="rgba(255,255,255,0.90)"
          />
          {/* Pin dot */}
          <circle cx={310} cy={242} r={3.5} fill="rgba(5,5,8,0.85)" />
        </motion.g>
      </svg>
    </div>
  );
}
