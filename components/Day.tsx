"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import theme from "@/config/theme";
import { LiveRing, type Tone } from "@/components/Rings";
import { Title } from "@/components/Title";
import { smooth } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

const { meals, target } = theme.day;
type Key = keyof typeof target;
const MACROS: { key: Exclude<Key, "kcal">; label: string }[] = [
  { key: "protein", label: "Protein" },
  { key: "carbs", label: "Carbs" },
  { key: "fat", label: "Fat" },
];
const SKY = ["#141726", "#1d1409", "#21100a", "#0d0c1c"];

/** How much has been eaten at time t, where meal i lands around t = i. */
const eaten = (t: number, key: Key) => meals.reduce((sum, m, i) => sum + m[key] * smooth(t, i - 0.12, i + 0.34), 0);

function Plate({ t, i }: { t: MotionValue<number>; i: number }) {
  const last = i === meals.length - 1;
  // -1 waiting on the right, 0 on the dial, 1 gone to the left
  const pos = useTransform(t, (v) => smooth(v, i - 0.42, i + 0.02) - 1 + (last ? 0 : smooth(v, i + 0.58, i + 1.02)));
  const x = useTransform(pos, (v) => `${v * -115}%`);
  const rotate = useTransform(pos, (v) => v * -170);
  const scale = useTransform(pos, (v) => 1 - Math.abs(v) * 0.35);
  const opacity = useTransform(pos, (v) => 1 - smooth(Math.abs(v), 0.55, 1));
  return (
    <motion.div className="day-plate" style={{ x, scale, opacity }}>
      <motion.div style={{ rotate }}>
        <Image src={meals[i].plate} alt="" width={700} height={500} sizes="(max-width: 900px) 66vw, 32vw" />
      </motion.div>
    </motion.div>
  );
}

function Macro({ t, k, label }: { t: MotionValue<number>; k: Tone; label: string }) {
  const scaleX = useTransform(t, (v) => eaten(v, k) / target[k]);
  const num = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(t, "change", (v) => {
    if (num.current) num.current.textContent = `${Math.round(eaten(v, k))}`;
  });
  return (
    <div className="macro" style={{ "--a": `var(--${k}-a)`, "--b": `var(--${k}-b)` } as React.CSSProperties}>
      <span>{label}</span>
      <span className="tabular-nums">
        <span ref={num}>0</span> / {target[k]} g
      </span>
      <i>
        <motion.span style={{ scaleX }} />
      </i>
    </div>
  );
}

export function Day() {
  const ref = useRef<HTMLElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(scrollYProgress, [0, 0.94], [-0.3, meals.length - 0.55]);
  const ring = useTransform(t, (v) => eaten(v, "kcal") / target.kcal);
  const sky = useTransform(t, [0, 1, 2, 3], SKY);
  const background = useTransform(sky, (c) => `radial-gradient(70% 80% at 50% 60%, ${c}, #08080a 100%)`);

  useMotionValueEvent(t, "change", (v) => {
    if (left.current) left.current.textContent = Math.round(target.kcal - eaten(v, "kcal")).toLocaleString("en-IN");
    setActive(Math.max(0, Math.min(meals.length - 1, Math.floor(v + 0.2))));
  });

  if (reduced) {
    return (
      <section id="day" className="wrap" style={{ paddingTop: "7rem" }}>
        <Title text={theme.day.title} />
        <ul className="day-static">
          {meals.map((m) => (
            <li key={m.time}>
              <Image src={m.plate} alt="" width={700} height={500} sizes="(max-width: 900px) 90vw, 22vw" className="h-auto w-full" />
              <p className="num mt-5 text-4xl">{m.time}</p>
              <p className="mt-2 text-xl font-semibold">{m.name}</p>
              <p className="text-[color:var(--muted)]">
                {m.kcal} kcal. Protein {m.protein} g, carbs {m.carbs} g, fat {m.fat} g
              </p>
            </li>
          ))}
        </ul>
        <p className="lead pb-24">{theme.day.done}</p>
      </section>
    );
  }

  return (
    <section id="day" ref={ref} className="day" aria-label={theme.day.title}>
      <div className="day-pin">
        <motion.div className="day-sky" style={{ background }} aria-hidden />
        <div className="wrap day-head">
          <Title text={theme.day.title} />
          <p className="lead pb-2 text-[color:var(--muted)]">{theme.day.sub}</p>
        </div>
        <div className="wrap day-grid">
          <ol className="day-meals hide-sm">
            {meals.map((m, i) => (
              <li key={m.time} data-on={i === active}>
                <span className="num">{m.time}</span>
                <b>{m.name}</b>
                <span className="text-[color:var(--muted)]">
                  {m.slot}, {m.kcal} kcal
                </span>
              </li>
            ))}
          </ol>
          <div className="day-dial" aria-hidden>
            <LiveRing value={ring} tone="kcal" width={60} />
            {meals.map((m, i) => (
              <Plate key={m.time} t={t} i={i} />
            ))}
          </div>
          <div className="day-left">
            <div>
              <div ref={left} className="num">
                {target.kcal.toLocaleString("en-IN")}
              </div>
              <p className="mt-2 text-lg font-semibold">{theme.day.leftLabel}</p>
            </div>
            <div className="day-bars hide-sm mt-10 grid max-w-sm gap-6">
              {MACROS.map((m) => (
                <Macro key={m.key} t={t} k={m.key} label={m.label} />
              ))}
            </div>
          </div>
          <div className="day-foot min-[901px]:hidden" aria-hidden>
            <ol className="day-meals">
              {meals.map((m, i) => (
                <li key={m.time} data-on={i === active}>
                  <span className="num">{m.time}</span>
                  <b>{m.name}</b>
                </li>
              ))}
            </ol>
            <div className="day-bars mt-3 grid">
              {MACROS.map((m) => (
                <Macro key={m.key} t={t} k={m.key} label={m.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
