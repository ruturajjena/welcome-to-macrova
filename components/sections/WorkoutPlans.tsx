"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp, EASE } from "@/lib/motion";

/**
 * Workout session timeline with interactive completion states.
 * Ticking exercises is a local, illustrative interaction — the real plan lives
 * in the app, so nothing here is persisted.
 */
export function WorkoutPlans() {
  const w = theme.workout;
  const [done, setDone] = useState<boolean[]>(() =>
    Array(w.exercises.length).fill(false),
  );

  const completed = done.filter(Boolean).length;
  const pct = (completed / w.exercises.length) * 100;

  return (
    <section id="workout" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="Dumbbell" className="h-3.5 w-3.5" /> {w.eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {w.heading}
        </h2>
        <p className="mt-3 text-muted">{w.subhead}</p>
      </Reveal>

      <div className="mx-auto mt-14 max-w-3xl">
        {/* Session header */}
        <Reveal className="card p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-strong">
                {w.badge}
              </span>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight">
                {w.focus}
              </h3>
              <div className="mt-2 flex flex-wrap gap-4 text-[13px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="Clock" className="h-3.5 w-3.5" />
                  {w.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="Flame" className="h-3.5 w-3.5" />
                  {w.difficulty}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="Dumbbell" className="h-3.5 w-3.5" />
                  {w.exercises.length} exercises
                </span>
              </div>
            </div>

            <span className="text-sm font-bold tabular-nums">
              {completed}/{w.exercises.length}
            </span>
          </div>

          {/* Completion bar */}
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
            <motion.div
              className="h-full rounded-full bg-accent"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
        </Reveal>

        {/* Exercises */}
        <RevealGroup className="mt-4 grid gap-3">
          {w.exercises.map((ex, i) => (
            <motion.div key={ex.name} variants={revealUp}>
              <button
                type="button"
                onClick={() =>
                  setDone((prev) => prev.map((v, j) => (j === i ? !v : v)))
                }
                aria-pressed={done[i]}
                className={[
                  "flex w-full items-center gap-4 rounded-card border p-4 text-left transition-colors",
                  done[i]
                    ? "border-accent/35 bg-accent/[0.06]"
                    : "border-border bg-surface hover:border-accent/25",
                ].join(" ")}
              >
                <span
                  className={[
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors",
                    done[i]
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-border",
                  ].join(" ")}
                >
                  {done[i] ? <Icon name="Check" className="h-4 w-4" /> : null}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={[
                      "block truncate font-semibold",
                      done[i] ? "text-muted line-through" : "",
                    ].join(" ")}
                  >
                    {ex.name}
                  </span>
                  <span className="mt-0.5 flex flex-wrap gap-3 text-[12px] tabular-nums text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Icon name="Repeat" className="h-3 w-3" />
                      {ex.sets} × {ex.reps}
                    </span>
                    <span>Rest {ex.rest}</span>
                  </span>
                </span>
              </button>
            </motion.div>
          ))}
        </RevealGroup>

        <p className="mt-5 text-center text-[13px] text-faint">
          Sample session. Your split is generated from your goal, schedule and
          available equipment.
        </p>
      </div>
    </section>
  );
}
