"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/hooks";

const SIZES = "(max-width: 900px) 66vw, 26vw";

export function StatusBar({ onLight = false }: { onLight?: boolean }) {
  return (
    <div className={`bar ${onLight ? "on-light" : ""}`} aria-hidden>
      <span>3:41</span>
    </div>
  );
}

/** A phone showing one real app screen. Width comes from --pw on a parent. */
export function Phone({ src, alt, onLight, priority }: { src: string; alt: string; onLight?: boolean; priority?: boolean }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <Image src={src} alt={alt} width={900} height={1956} sizes={SIZES} priority={priority} />
        <StatusBar onLight={onLight} />
      </div>
    </div>
  );
}

/** A phone that crossfades between several screens. */
export function PhoneStack({ screens, active, alt }: { screens: { key: string; src: string }[]; active: string; alt: string }) {
  return (
    <div className="phone">
      <div className="phone-screen stack">
        {screens.map((s) => (
          <Image
            key={s.key}
            src={s.src}
            alt={s.key === active ? alt : ""}
            aria-hidden={s.key !== active}
            data-on={s.key === active}
            width={900}
            height={1956}
            sizes={SIZES}
          />
        ))}
        <StatusBar />
      </div>
    </div>
  );
}

/** Swings its phone from one side to the other as it crosses the screen. */
export function Swing({ from, to, children }: { from: number; to: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [from, to]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [14, 2, -6]);
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  return (
    <div ref={ref} className="phone-slot" style={{ perspective: 1600 }}>
      <motion.div style={reduced ? undefined : { rotateY, rotateX, y }}>{children}</motion.div>
    </div>
  );
}
