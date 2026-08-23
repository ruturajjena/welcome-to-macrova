"use client";

import { motion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp } from "@/lib/motion";

/** Premium meal-plan day, rendered as a vertical timeline of meal cards. */
export function MealPlans() {
  const m = theme.mealPlans;
  const total = m.day.reduce((sum, meal) => sum + meal.kcal, 0);

  return (
    <section id="plans" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="Apple" className="h-3.5 w-3.5" /> {m.eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {m.heading}
        </h2>
        <p className="mt-3 text-muted">{m.subhead}</p>
      </Reveal>

      <div className="mx-auto mt-14 max-w-3xl">
        {/* Day summary */}
        <Reveal className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-strong">
              {m.badge}
            </span>
            <span className="text-sm font-semibold">Day 1 · Sample plan</span>
          </div>
          <div className="flex gap-5 text-sm tabular-nums">
            <Summary label="kcal" value={total} />
            <Summary
              label="protein"
              value={m.day.reduce((s, x) => s + x.p, 0)}
              unit="g"
            />
            <Summary
              label="carbs"
              value={m.day.reduce((s, x) => s + x.c, 0)}
              unit="g"
            />
            <Summary
              label="fat"
              value={m.day.reduce((s, x) => s + x.f, 0)}
              unit="g"
            />
          </div>
        </Reveal>

        {/* Timeline */}
        <RevealGroup className="relative mt-4">
          <div
            aria-hidden
            className="absolute bottom-6 left-[27px] top-6 hidden w-px bg-border sm:block"
          />
          {m.day.map((meal) => (
            <motion.div
              key={meal.slot}
              variants={revealUp}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="relative mt-3 flex items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-accent/30"
            >
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-border bg-bg text-accent">
                <Icon name={meal.icon} className="h-5 w-5" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent-strong">
                    {meal.slot}
                  </span>
                  <span className="text-[11px] tabular-nums text-faint">
                    {meal.time}
                  </span>
                </div>
                <p className="mt-0.5 truncate font-semibold">{meal.name}</p>
                <p className="mt-1 text-[12px] tabular-nums text-muted">
                  P {meal.p}g · C {meal.c}g · F {meal.f}g
                </p>
              </div>

              <span className="shrink-0 text-right font-bold tabular-nums">
                {meal.kcal}
                <span className="ml-1 text-[11px] font-medium text-muted">
                  kcal
                </span>
              </span>
            </motion.div>
          ))}
        </RevealGroup>

        <p className="mt-5 text-center text-[13px] text-faint">
          Illustrative of a generated plan. Your plan is built from your own
          goals, cuisine and restrictions.
        </p>
      </div>
    </section>
  );
}

function Summary({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit?: string;
}) {
  return (
    <span className="text-center">
      <span className="block font-bold">
        {value}
        {unit}
      </span>
      <span className="block text-[11px] uppercase tracking-wider text-faint">
        {label}
      </span>
    </span>
  );
}
