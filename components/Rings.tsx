"use client";

import { useId } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

export type Tone = "kcal" | "protein" | "carbs" | "fat";

function Gradient({ id, tone }: { id: string; tone: Tone }) {
  return (
    <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" style={{ stopColor: `var(--${tone}-a)` }} />
      <stop offset="1" style={{ stopColor: `var(--${tone}-b)` }} />
    </linearGradient>
  );
}

const useSvgId = () => useId().replace(/:/g, "");

/** Concentric rings at fixed values. `draw` sweeps them in on load with CSS only. */
export function Rings({
  rings,
  width = 58,
  gap = 14,
  draw = false,
  track = 0.2,
  className,
}: {
  rings: { tone: Tone; value: number }[];
  width?: number;
  gap?: number;
  draw?: boolean;
  track?: number;
  className?: string;
}) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden>
      <defs>
        {rings.map((r) => (
          <Gradient key={r.tone} id={`${id}${r.tone}`} tone={r.tone} />
        ))}
      </defs>
      <g fill="none" strokeWidth={width} transform="rotate(-90 300 300)">
        {rings.map((r, i) => {
          const radius = 300 - width / 2 - i * (width + gap);
          return (
            <g key={r.tone}>
              <circle cx="300" cy="300" r={radius} style={{ stroke: `var(--${r.tone}-a)` }} opacity={track} />
              <circle
                cx="300"
                cy="300"
                r={radius}
                stroke={`url(#${id}${r.tone})`}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${r.value} 2`}
                style={
                  draw
                    ? {
                        strokeDasharray: "1 1",
                        strokeDashoffset: 1 - r.value,
                        animation: `ring-in 1.7s cubic-bezier(.16,1,.3,1) ${0.1 + i * 0.13}s both`,
                      }
                    : undefined
                }
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** One ring whose sweep follows a motion value (0 to 1). */
export function LiveRing({
  value,
  tone,
  width = 58,
  track = 0.24,
}: {
  value: MotionValue<number>;
  tone: Tone;
  width?: number;
  track?: number;
}) {
  const id = useSvgId();
  const radius = 300 - width / 2;
  const opacity = useTransform(value, (v) => (v > 0.004 ? 1 : 0)); // a round cap shows as a dot at 0
  return (
    <svg viewBox="0 0 600 600" aria-hidden>
      <defs>
        <Gradient id={id} tone={tone} />
      </defs>
      <g fill="none" strokeWidth={width} transform="rotate(-90 300 300)">
        <circle cx="300" cy="300" r={radius} style={{ stroke: `var(--${tone}-a)` }} opacity={track} />
        <motion.circle cx="300" cy="300" r={radius} stroke={`url(#${id})`} strokeLinecap="round" style={{ pathLength: value, opacity }} />
      </g>
    </svg>
  );
}
