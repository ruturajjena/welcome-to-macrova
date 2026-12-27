"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import theme from "@/config/theme";
import { LiveRing } from "@/components/Rings";
import { Stores } from "@/components/Stores";
import { Title } from "@/components/Title";
import { useSafeReducedMotion } from "@/lib/hooks";
import { QR } from "@/lib/qr";

const s = theme.download;

/** The page's last ring closes as you arrive. */
export function Download() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const close = useTransform(scrollYProgress, [0.25, 1], [0, 1]);
  const reduced = useSafeReducedMotion();
  const turnA = useTransform(scrollYProgress, [0, 1], [-120, 12]);
  const turnB = useTransform(scrollYProgress, [0, 1], [130, -10]);
  return (
    <section id="download" ref={ref} className="download">
      <div className="download-rings" aria-hidden>
        <LiveRing value={close} tone="fat" width={96} track={0.12} />
      </div>
      <motion.div className="lean a" style={reduced ? undefined : { rotate: turnA }}>
        <Image src={s.plates[0]} alt="" width={719} height={617} sizes="(max-width: 900px) 68vw, 34vw" />
      </motion.div>
      <motion.div className="lean b" style={reduced ? undefined : { rotate: turnB }}>
        <Image src={s.plates[1]} alt="" width={655} height={473} sizes="(max-width: 900px) 68vw, 34vw" />
      </motion.div>
      <div className="wrap download-in">
        <Title text={s.title} />
        <p className="lead">{s.sub}</p>
        <Stores dark className="justify-center" />
        <div className="qr hide-sm mt-2">
          <svg
            viewBox={`0 0 ${QR.size} ${QR.size}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label="QR code that opens the Macrova download page"
          >
            <path stroke="#000" d={QR.path} />
          </svg>
          {s.qr}
        </div>
      </div>
    </section>
  );
}
