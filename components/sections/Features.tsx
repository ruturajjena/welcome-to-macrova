"use client";

import { motion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp } from "@/lib/motion";

/**
 * The capability grid. Cards lift and reveal a soft accent wash on hover;
 * `span: 2` cards run double-width on large screens to break the rhythm.
 */
export function Features() {
  const { eyebrow, heading, subhead, items } = theme.features;

  return (
    <section id="features" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="Sparkles" className="h-3.5 w-3.5" /> {eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 text-muted">{subhead}</p>
      </Reveal>

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((f) => (
          <motion.article
            key={f.title}
            variants={revealUp}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={[
              "group relative overflow-hidden rounded-card border border-border",
              "bg-surface p-6 transition-colors duration-300 hover:border-accent/35",
              f.span === 2 ? "lg:col-span-2" : "",
            ].join(" ")}
          >
            {/* Accent wash on hover */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_0%,rgb(var(--c-accent-rgb)/0.10),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                <Icon name={f.icon} className="h-5 w-5" />
              </span>

              <h3 className="mt-5 text-[1.02rem] font-bold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {f.body}
              </p>
            </div>
          </motion.article>
        ))}
      </RevealGroup>
    </section>
  );
}
