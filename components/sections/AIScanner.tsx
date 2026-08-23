"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneFrame } from "@/components/phone/PhoneFrame";
import { ScannerScreen } from "@/components/phone/screens/ScannerScreen";
import { EASE } from "@/lib/motion";

/**
 * Scroll-driven walkthrough of the AI food scanner.
 *
 * The phone sticks while the step list scrolls past it. Each step lights up as
 * it becomes active, and a progress rail fills alongside. Reduced-motion users
 * still get the full content — only the parallax/scale is suppressed by
 * framer-motion's own `useReducedMotion` handling inside the child components.
 */
export function AIScanner() {
  const { eyebrow, heading, subhead, steps } = theme.scanner;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.6,
  });
  const railScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section id="scanner" className="relative overflow-hidden py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <Icon name="ScanLine" className="h-3.5 w-3.5" /> {eyebrow}
          </span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-muted">{subhead}</p>
        </Reveal>

        <div
          ref={ref}
          className="mt-16 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_auto]"
        >
          {/* Steps */}
          <ol className="relative order-2 lg:order-1">
            {/* Progress rail */}
            <div
              aria-hidden
              className="absolute bottom-2 left-[22px] top-2 hidden w-px bg-border sm:block"
            >
              <motion.div
                className="absolute inset-x-0 top-0 origin-top bg-accent"
                style={{ scaleY: railScale, height: "100%" }}
              />
            </div>

            {steps.map((step, i) => (
              <ScannerStep
                key={step.title}
                index={i}
                total={steps.length}
                progress={progress}
                icon={step.icon}
                title={step.title}
                body={step.body}
              />
            ))}
          </ol>

          {/* Sticky phone */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-28">
            <Reveal className="mx-auto w-[248px]">
              <PhoneFrame>
                <ScannerScreen />
              </PhoneFrame>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScannerStep({
  index,
  total,
  progress,
  icon,
  title,
  body,
}: {
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
  icon: string;
  title: string;
  body: string;
}) {
  // Each step owns a slice of the scroll range and fades up as it's reached.
  const start = index / total;
  const end = (index + 0.85) / total;

  // Only the marker fades. Body copy stays at full opacity so its contrast
  // ratio never drops below WCAG AA mid-animation.
  const markerOpacity = useTransform(
    progress,
    [start - 0.12, start, end],
    [0.4, 1, 1],
  );
  const x = useTransform(progress, [start - 0.12, start], [12, 0]);

  return (
    <motion.li
      style={{ x }}
      transition={{ ease: EASE }}
      className="relative flex gap-5 pb-10 last:pb-0"
    >
      <motion.span
        style={{ opacity: markerOpacity }}
        className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-bg text-accent shadow-soft"
      >
        <Icon name={icon} className="h-5 w-5" />
      </motion.span>
      <div className="pt-1.5">
        <h3 className="text-[1.02rem] font-bold tracking-tight">{title}</h3>
        <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">
          {body}
        </p>
      </div>
    </motion.li>
  );
}
