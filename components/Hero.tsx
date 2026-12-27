"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import theme from "@/config/theme";
import { Phone } from "@/components/Phone";
import { Rings } from "@/components/Rings";
import { Stores } from "@/components/Stores";
import { useSafeReducedMotion } from "@/lib/hooks";

/**
 * The entrance is plain CSS, so the headline paints without waiting for
 * JavaScript. Scroll and pointer movement are layered on top of it.
 */
export function Hero() {
  const h = theme.hero;
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, px, py]);

  const rotateY = useTransform(() => -17 + p.get() * 34 + px.get() * 16);
  const rotateX = useTransform(() => 7 - p.get() * 10 - py.get() * 12);
  const rotateZ = useTransform(p, [0, 1], [3, -4]);
  const phoneY = useTransform(p, [0, 1], [0, -70]);
  const ringScale = useTransform(p, [0, 1], [1, 1.5]);
  const ringTurn = useTransform(p, [0, 1], [0, 80]);
  const ringX = useTransform(() => px.get() * -26);
  const plateX = useTransform(() => px.get() * 46 - p.get() * 160);
  const plateY = useTransform(p, [0, 1], [0, 90]);
  const plateTurn = useTransform(p, [0, 1], [-8, -70]);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-glow" aria-hidden />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="display">
            {h.lines.map((l) => (
              <span key={l} className="line">
                <span>{l} </span>
              </span>
            ))}
          </h1>
          <p className="lead up-in mt-7" style={{ animationDelay: ".3s" }}>
            {h.sub}
          </p>
          <div className="up-in mt-9" style={{ animationDelay: ".42s" }}>
            <Stores />
            <p className="mt-4 text-[0.95rem] text-[color:var(--muted)]">{h.note}</p>
          </div>
        </div>
        <div className="hero-stage">
          <motion.div className="hero-rings" style={reduced ? undefined : { scale: ringScale, rotate: ringTurn, x: ringX }}>
            <Rings
              draw
              width={52}
              gap={13}
              rings={[
                { tone: "kcal", value: 0.8 },
                { tone: "protein", value: 0.66 },
                { tone: "carbs", value: 0.52 },
              ]}
            />
          </motion.div>
          <div className="hero-phone">
            <motion.div style={reduced ? undefined : { rotateX, rotateY, rotateZ, y: phoneY }}>
              <Phone src={h.screen} alt={h.screenAlt} priority />
            </motion.div>
          </div>
          <motion.div className="hero-plate" style={reduced ? undefined : { x: plateX, y: plateY, rotate: plateTurn }}>
            <Image src={h.plate} alt={h.plateAlt} width={682} height={502} priority sizes="(max-width: 900px) 62vw, 28vw" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
