"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import theme from "@/config/theme";
import { Phone, Swing } from "@/components/Phone";
import { Title } from "@/components/Title";
import { useSafeReducedMotion } from "@/lib/hooks";

const s = theme.insights;
const LINE = "M-20 34 C90 52 150 20 260 70 S400 96 500 168 S650 214 760 236 S930 232 1040 276 S1230 296 1460 352";

/** Light section. A thick trend line draws across the full width as you scroll. */
export function Insights() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 75%"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="insights" ref={ref} className="insights">
      <svg className="trend" viewBox="0 0 1440 400" preserveAspectRatio="none" fill="none" aria-hidden>
        <motion.path
          d={LINE}
          style={{ pathLength: reduced ? 1 : draw, stroke: "var(--kcal-a)" }}
          strokeWidth="24"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
      <div className="wrap insights-grid">
        <Swing from={26} to={-10}>
          <Phone src={s.screen} alt={s.screenAlt} onLight />
        </Swing>
        <div className="grid gap-7">
          <Title text={s.title} />
          <p className="lead">{s.sub}</p>
          <ul className="points">
            {s.points.map((x) => (
              <li key={x.label}>
                <p className="num">{x.value}</p>
                <p className="mt-1 font-semibold">{x.label}</p>
              </li>
            ))}
          </ul>
          <p className="max-w-[44ch]">{s.list}</p>
        </div>
      </div>
    </section>
  );
}
