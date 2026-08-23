"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp, EASE } from "@/lib/motion";

/**
 * Animated analytics showcase.
 *
 * Charts are hand-rolled SVG rather than a charting library: the shapes are
 * simple, and this keeps ~100KB of JS off a marketing page that needs to score
 * well on Lighthouse. Everything animates on scroll-in and respects
 * reduced-motion.
 */
export function Analytics() {
  const a = theme.analytics;

  return (
    <section id="analytics" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="BarChart3" className="h-3.5 w-3.5" /> {a.eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {a.heading}
        </h2>
        <p className="mt-3 text-muted">{a.subhead}</p>
      </Reveal>

      <RevealGroup className="mt-14 grid gap-4 lg:grid-cols-3">
        {/* Calorie trend */}
        <Reveal variants={revealUp} className="lg:col-span-2">
          <div className="card h-full p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="font-bold tracking-tight">Calorie trend</h3>
              <span className="text-[12px] text-muted">Last 14 days</span>
            </div>
            <AreaChart
              data={a.calories}
              target={a.calorieTarget}
              className="mt-6"
            />
          </div>
        </Reveal>

        {/* Score + metrics */}
        <Reveal variants={revealUp}>
          <div className="card flex h-full flex-col p-6">
            <h3 className="font-bold tracking-tight">Nutrition score</h3>

            <div className="mt-5 flex justify-center">
              <ScoreRing value={a.score} />
            </div>

            <div className="mt-7 grid gap-4">
              {a.metrics.map((m) => (
                <Metric key={m.label} label={m.label} value={m.value} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Weekly macros */}
        <Reveal variants={revealUp} className="lg:col-span-3">
          <div className="card p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="font-bold tracking-tight">Weekly macros</h3>
              <div className="flex gap-4 text-[12px] text-muted">
                <Legend color="rgb(var(--c-accent-rgb))" label="Protein" />
                <Legend color="rgb(var(--c-accent-2-rgb))" label="Carbs" />
                <Legend color="rgb(var(--c-muted-rgb))" label="Fat" />
              </div>
            </div>
            <MacroBars data={a.weeklyMacros} className="mt-6" />
          </div>
        </Reveal>
      </RevealGroup>
    </section>
  );
}

/* ------------------------------------------------------------------ charts -- */

function AreaChart({
  data,
  target,
  className = "",
}: {
  data: readonly number[];
  target: number;
  className?: string;
}) {
  const gid = useId();
  const reduce = useReducedMotion();

  const W = 560;
  const H = 180;
  // Zoom the y-axis to the data band so the trend is legible instead of flat.
  const lo = Math.min(...data) * 0.82;
  const hi = Math.max(target, ...data) * 1.04;
  const span = hi - lo;

  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - lo) / span) * H;
    return [x, y] as const;
  });

  // Smooth the line with a simple mid-point cubic.
  const line = pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M ${x} ${y}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `${d} C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`;
  }, "");
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;
  const targetY = H - ((target - lo) / span) * H;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full ${className}`}
      role="img"
      aria-label={`Calorie intake over the last ${data.length} days against a ${target} calorie target`}
      preserveAspectRatio="none"
      style={{ height: 200 }}
    >
      <defs>
        <linearGradient id={`fill-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="rgb(var(--c-accent-rgb))"
            stopOpacity="0.28"
          />
          <stop
            offset="100%"
            stopColor="rgb(var(--c-accent-rgb))"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      {/* Target line */}
      <line
        x1="0"
        x2={W}
        y1={targetY}
        y2={targetY}
        stroke="rgb(var(--c-border-rgb))"
        strokeDasharray="5 5"
        strokeWidth="1.5"
      />

      <motion.path
        d={area}
        fill={`url(#fill-${gid})`}
        initial={reduce ? undefined : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="rgb(var(--c-accent-rgb))"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? undefined : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.3, ease: EASE }}
      />
    </svg>
  );
}

function MacroBars({
  data,
  className = "",
}: {
  data: readonly { day: string; p: number; c: number; f: number }[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const max = Math.max(...data.map((d) => d.p + d.c + d.f));

  return (
    <div className={`flex items-end justify-between gap-3 ${className}`}>
      {data.map((d, i) => {
        const total = d.p + d.c + d.f;
        const h = (total / max) * 100;
        return (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              className="flex w-full max-w-[52px] flex-col-reverse overflow-hidden rounded-lg"
              style={{ height: 160 }}
              initial={reduce ? undefined : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.7,
                ease: EASE,
                delay: i * 0.06,
              }}
            >
              <div style={{ height: `${(100 - h) * 1.6}px` }} />
              <div
                className="bg-[rgb(var(--c-accent-rgb))]"
                style={{ height: `${(d.p / total) * h * 1.6}px` }}
              />
              <div
                className="bg-[rgb(var(--c-accent-2-rgb))]"
                style={{ height: `${(d.c / total) * h * 1.6}px` }}
              />
              <div
                className="bg-[rgb(var(--c-muted-rgb))] opacity-45"
                style={{ height: `${(d.f / total) * h * 1.6}px` }}
              />
            </motion.div>
            <span className="text-[11px] text-faint">{d.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function ScoreRing({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const size = 148;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          className="stroke-surface-2"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          stroke="rgb(var(--c-accent-rgb))"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={
            reduce ? undefined : { strokeDashoffset: circumference }
          }
          whileInView={{
            strokeDashoffset: circumference - (value / 100) * circumference,
          }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: EASE }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-3xl font-extrabold tracking-tight">
          <CountUp value={value} />
        </span>
        <span className="text-[11px] text-faint">out of 100</span>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="flex items-center justify-between text-[13px]">
        <span className="text-muted">{label}</span>
        <span className="font-bold tabular-nums">{value}%</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={reduce ? undefined : { width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: color }}
        aria-hidden
      />
      {label}
    </span>
  );
}
