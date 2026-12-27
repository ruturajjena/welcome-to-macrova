"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useInView } from "framer-motion";
import theme from "@/config/theme";
import { PhoneStack } from "@/components/Phone";
import { Title } from "@/components/Title";
import { EASE } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

const s = theme.languages;

/** Tours all seven languages once when it comes into view, then waits for you. */
export function Languages() {
  const [i, setI] = useState(0);
  const touched = useRef(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.45, once: true });
  const reduced = useSafeReducedMotion();
  const tilt = useAnimationControls();

  useEffect(() => {
    if (!inView || reduced) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      if (touched.current || n > s.list.length) return clearInterval(id);
      setI(n % s.list.length);
    }, 1050);
    return () => clearInterval(id);
  }, [inView, reduced]);

  useEffect(() => {
    if (reduced) return;
    tilt.start({ rotateY: [i % 2 ? -14 : 14, i % 2 ? 26 : -26, i % 2 ? 14 : -14], transition: { duration: 0.85, ease: EASE } });
  }, [i, reduced, tilt]);

  return (
    <section id="languages" ref={ref} className="langs">
      <div className="wrap split">
        <div>
          <Title text={s.title} />
          <p className="lead mt-6">{s.sub}</p>
          <div className="lang-list" role="radiogroup" aria-label="App language">
            {s.list.map((l, n) => (
              <button
                key={l.code}
                type="button"
                role="radio"
                aria-checked={n === i}
                aria-label={l.name}
                lang={l.code}
                className="lang"
                onClick={() => {
                  touched.current = true;
                  setI(n);
                }}
              >
                {l.native}
              </button>
            ))}
          </div>
        </div>
        <motion.div className="phone-slot" animate={tilt}>
          <PhoneStack
            screens={s.list.map((l) => ({ key: l.code, src: l.screen }))}
            active={s.list[i].code}
            alt={`${s.screenAlt}: ${s.list[i].name}`}
          />
        </motion.div>
      </div>
    </section>
  );
}
