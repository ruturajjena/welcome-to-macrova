"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import theme from "@/config/theme";
import { Title } from "@/components/Title";
import { EASE } from "@/lib/ease";
import { useSafeReducedMotion } from "@/lib/hooks";

const t = theme.train;
const media = (id: string, ext: string) => `/assets/v3/moves/${id}.${ext}`;

/** Exercise picker with the app's own demos. The clips share the section's background. */
export function Train() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useInView(stage, { margin: "400px 0px", once: true });
  const visible = useInView(stage, { amount: 0.25 });
  const reduced = useSafeReducedMotion();
  const move = t.moves[i];

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (visible && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [visible, reduced, i, near]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + t.moves.length) % t.moves.length;
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="train" className="train">
      <div className="wrap train-grid">
        <div className="contents min-[901px]:block">
          <div className="train-head grid gap-5">
            <Title text={t.title} />
            <p className="lead">{t.sub}</p>
            <p className="premium text-[color:var(--accent)]">{t.premium}</p>
          </div>
          <div className="moves" role="tablist" aria-label={t.pick} aria-orientation="vertical" onKeyDown={onKey}>
            {t.moves.map((m, n) => (
              <button
                key={m.id}
                ref={(el) => {
                  tabs.current[n] = el;
                }}
                type="button"
                role="tab"
                id={`move-${m.id}`}
                aria-selected={n === i}
                aria-controls="move-panel"
                tabIndex={n === i ? 0 : -1}
                className="move"
                onClick={() => setI(n)}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>
        <div id="move-panel" role="tabpanel" aria-labelledby={`move-${move.id}`}>
          <div ref={stage} className="athlete">
            <AnimatePresence initial={false}>
              <motion.div
                key={move.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                {near ? (
                  <video
                    ref={video}
                    src={media(move.id, "mp4")} poster={media(move.id, "webp")}
                    aria-label={`3D demo of a ${move.name.toLowerCase()}`}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    controls={reduced}
                  />
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.dl
              key={move.id}
              className="muscles"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div>
                <dt>{t.target}</dt>
                <dd className="text-[#ff6a78]">{move.target.join(", ")}</dd>
              </div>
              <div>
                <dt>{t.also}</dt>
                <dd>{move.also.join(", ")}</dd>
              </div>
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
