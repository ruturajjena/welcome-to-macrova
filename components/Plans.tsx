"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import theme from "@/config/theme";
import { Phone, Swing } from "@/components/Phone";
import { Title } from "@/components/Title";
import { clamp } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

const s = theme.plans;

/** Seven real plates roll past, one for each day, behind the plan itself. */
export function Plans() {
  const ref = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const reduced = useSafeReducedMotion();
  const [travel, setTravel] = useState(0);
  const [wide, setWide] = useState(true);
  const pinned = useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: row, offset: ["start 80%", "end 12%"] }).scrollYProgress;
  // Read both every time so the transform stays subscribed to each of them.
  const p = useTransform(() => {
    const a = pinned.get();
    const b = passing.get();
    return wide ? a : b;
  });
  const x = useTransform(() => -clamp((p.get() - 0.04) / 0.9) * travel);
  const turn = useTransform(p, [0, 1], [50, -150]);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setWide(window.innerWidth > 900);
      setTravel(Math.max(0, el.scrollWidth - document.documentElement.clientWidth));
    });
    ro.observe(el);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="plans" ref={ref} className="plans">
      <div className="plans-pin">
        <div className="wrap plans-top">
          <Title text={s.title} />
          <p className="lead">{s.sub}</p>
          <p className="premium">{s.premium}</p>
        </div>
        <div className={reduced ? "overflow-x-auto" : ""}>
          <motion.ul ref={row} className="week" style={reduced ? undefined : { x }}>
            {s.week.map((d) => (
              <li key={d.day}>
                <div className="week-plate">
                  <motion.div style={reduced ? undefined : { rotate: turn }}>
                    <Image src={d.plate} alt="" width={680} height={500} sizes="(max-width: 900px) 55vw, 24vw" />
                  </motion.div>
                </div>
                <p className="num mt-4">{d.day}</p>
                <p className="mt-2 text-lg font-semibold">{d.name}</p>
              </li>
            ))}
          </motion.ul>
        </div>
        <div className="plans-phone">
          <Swing from={-22} to={12}>
            <Phone src={s.screen} alt={s.screenAlt} />
          </Swing>
        </div>
      </div>
    </section>
  );
}
