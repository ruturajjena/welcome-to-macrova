"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import theme from "@/config/theme";
import { Phone, StatusBar } from "@/components/Phone";
import { Title } from "@/components/Title";
import { smooth } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

const s = theme.scan;

/** Phone width and centre for this viewport. The photo's clip needs real pixels. */
function layout() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const small = vw <= 900;
  const pw = small ? Math.min(vw * 0.62, (vh * (vh < 640 ? 0.55 : 0.62)) / 2.126) : Math.min(vw * 0.24, (vh * 0.84) / 2.126, 380);
  return { vw, vh, pw, cx: small ? vw / 2 : vw * 0.61, cy: small ? vh - (pw * 2.126) / 2 - 20 : vh / 2 + 24 };
}

function Num({
  p,
  i,
  value,
  unit,
  label,
  tone,
}: {
  p: MotionValue<number>;
  i: number;
  value: number;
  unit: string;
  label: string;
  tone: string;
}) {
  const a = 0.72 + i * 0.045;
  const x = useTransform(p, (v) => `${(1 - smooth(v, a, a + 0.09)) * 45}%`);
  const opacity = useTransform(p, (v) => smooth(v, a, a + 0.06));
  const num = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(p, "change", (v) => {
    if (num.current) num.current.textContent = `${Math.round(value * smooth(v, a, a + 0.12))}`;
  });
  return (
    <motion.div style={{ x, opacity }}>
      <div className="num" style={{ color: `var(--${tone}-b)` }}>
        <span ref={num}>{value}</span>
        {unit ? <small className="ml-1 text-[0.45em]">{unit}</small> : null}
      </div>
      <p className="mt-1 text-lg font-semibold">{label}</p>
    </motion.div>
  );
}

/** A full-screen photo shrinks into the phone, gets scanned, and turns into the result. */
export function Scan() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [box, setBox] = useState<ReturnType<typeof layout> | null>(null);

  useEffect(() => {
    let last = 0;
    const measure = () => {
      // Phones fire resize when the address bar hides; only a new width matters there.
      if (last && window.innerWidth === last && window.innerWidth <= 900) return;
      last = window.innerWidth;
      setBox(layout());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const k = useTransform(p, (v) => smooth(v, 0.04, 0.34));
  const b = box ?? { vw: 1440, vh: 900, pw: 340, cx: 878, cy: 474 };
  const sw = b.pw * 0.956;
  const sh = b.pw * 2.082;
  const top = useTransform(k, (v) => v * (b.cy - sh / 2));
  const bottom = useTransform(k, (v) => v * (b.vh - b.cy - sh / 2));
  const start = useTransform(k, (v) => v * (b.cx - sw / 2));
  const end = useTransform(k, (v) => v * (b.vw - b.cx - sw / 2));
  const round = useTransform(k, (v) => v * b.pw * 0.137);
  const clipPath = useMotionTemplate`inset(${top}px ${end}px ${bottom}px ${start}px round ${round}px)`;
  const shade = useTransform(k, [0, 0.8], [0.62, 0]);
  const zoom = useTransform(k, [0, 1], [1.12, 1]);
  const body = useTransform(p, (v) => smooth(v, 0.24, 0.34));
  const corners = useTransform(p, (v) => smooth(v, 0.32, 0.38) * (1 - smooth(v, 0.6, 0.64)));
  const beamY = useTransform(p, (v) => `${-110 + 410 * smooth(v, 0.38, 0.6)}%`);
  const beamOn = useTransform(p, (v) => smooth(v, 0.37, 0.4) * (1 - smooth(v, 0.58, 0.61)));
  const resultY = useTransform(p, (v) => `${(1 - smooth(v, 0.6, 0.72)) * 102}%`);

  if (reduced) {
    return (
      <section id="scan" className="wrap insights-grid" style={{ paddingBlock: "7rem" }}>
        <div className="grid gap-6">
          <Title text={s.title} />
          <p className="lead">{s.sub}</p>
        </div>
        <div className="phone-slot">
          <Phone src={s.screen} alt={s.screenAlt} />
        </div>
      </section>
    );
  }

  return (
    <section id="scan" ref={ref} className="scan" aria-label={s.title}>
      <div className="scan-pin" style={{ "--pw": `${b.pw}px`, "--cx": `${b.cx}px`, "--cy": `${b.cy}px` } as React.CSSProperties}>
        <motion.div className="scan-body" style={{ opacity: body }}>
          <div className="phone" />
        </motion.div>
        <motion.div className="scan-photo" style={{ clipPath }}>
          <motion.div className="h-full" style={{ scale: zoom }}>
            <Image src={s.photo} alt={s.photoAlt} width={1500} height={1500} sizes="100vw" />
          </motion.div>
          <motion.div className="absolute inset-0 bg-[#08080a]" style={{ opacity: shade }} />
        </motion.div>
        <div className="scan-screen">
          <motion.div className="scan-beam" style={{ y: beamY, opacity: beamOn }} aria-hidden />
          <motion.svg
            className="scan-corners"
            style={{ opacity: corners, width: "82%" }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            stroke="#fff"
            aria-hidden
          >
            <path
              d="M2 20V9Q2 2 9 2H20M80 2H91Q98 2 98 9V20M98 80V91Q98 98 91 98H80M20 98H9Q2 98 2 91V80"
              vectorEffect="non-scaling-stroke"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </motion.svg>
          <motion.div className="absolute inset-0" style={{ y: resultY }}>
            <Image
              src={s.screen}
              alt={s.screenAlt}
              width={900}
              height={1956}
              sizes="(max-width: 900px) 62vw, 26vw"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
          <motion.div style={{ opacity: body }}>
            <StatusBar />
          </motion.div>
        </div>
        <div className="scan-copy">
          <Title text={s.title} />
          <p className="lead">{s.sub}</p>
        </div>
        <div className="scan-nums hide-sm" aria-hidden>
          {s.result.map((r, i) => (
            <Num key={r.label} p={p} i={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
