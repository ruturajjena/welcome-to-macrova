"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp } from "@/lib/motion";

/**
 * Showcase for the web dashboard at app.macrova.in.
 * The screenshot is rendered from sample data — never a real user's account.
 */
export function DashboardPreview() {
  const d = theme.dashboard;
  const reduce = useReducedMotion();

  return (
    <section id="dashboard" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="Monitor" className="h-3.5 w-3.5" /> {d.eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {d.heading}
        </h2>
        <p className="mt-3 text-muted">{d.subhead}</p>
      </Reveal>

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
        {/* Highlights */}
        <RevealGroup className="order-2 grid gap-6 lg:order-1">
          {d.highlights.map((h) => (
            <Reveal key={h.title} variants={revealUp} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Icon name={h.icon} className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h3 className="font-bold tracking-tight">{h.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">
                  {h.body}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal variants={revealUp}>
            <a
              href={d.href}
              className="btn btn-accent mt-2 inline-flex"
              target="_blank"
              rel="noopener noreferrer"
            >
              {d.ctaLabel}
              <Icon name="ArrowRight" className="h-4 w-4" />
            </a>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
              <Icon name="Lock" className="h-3.5 w-3.5 shrink-0" />
              {d.note}
            </p>
          </Reveal>
        </RevealGroup>

        {/* Screenshot */}
        <Reveal className="order-1 lg:order-2">
          <motion.div
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="relative overflow-hidden rounded-card border border-border shadow-card"
          >
            <Image
              src={d.image}
              alt={d.imageAlt}
              width={2880}
              height={1800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
