"use client";

import { motion } from "framer-motion";
import theme from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { revealUp } from "@/lib/motion";

/**
 * Free vs Premium comparison.
 *
 * Deliberately shows NO prices: subscription options and prices are presented
 * in-app on the purchase screen, which is also what the App Store terms in the
 * app describe. We compare capability only, then send people to the stores.
 */
export function Tiers() {
  const t = theme.tiers;

  return (
    <section id="tiers" className="container-page py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">
          <Icon name="Sparkles" className="h-3.5 w-3.5" /> {t.eyebrow}
        </span>
        <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-3 text-muted">{t.subhead}</p>
      </Reveal>

      <RevealGroup className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
        {t.plans.map((plan) => (
          <motion.div
            key={plan.name}
            variants={revealUp}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className={[
              "relative flex flex-col overflow-hidden rounded-card border p-7",
              plan.featured
                ? "border-accent/40 bg-surface shadow-card"
                : "border-border bg-surface",
            ].join(" ")}
          >
            {plan.featured ? (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(60%_100%_at_50%_100%,rgb(var(--c-accent-rgb)/0.16),transparent_70%)]"
                />
                <span className="absolute right-5 top-5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-strong">
                  Most popular
                </span>
              </>
            ) : null}

            <div className="relative flex flex-1 flex-col">
              <h3 className="text-xl font-extrabold tracking-tight">
                {plan.name}
              </h3>
              <p className="mt-1.5 text-[14px] text-muted">{plan.tagline}</p>

              <ul className="mb-8 mt-7 grid gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]">
                    <span
                      className={[
                        "mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full",
                        plan.featured
                          ? "bg-accent text-accent-ink"
                          : "bg-surface-2 text-muted",
                      ].join(" ")}
                    >
                      <Icon name="Check" className="h-3 w-3" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={theme.brand.stores.google}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  "btn mt-auto w-full",
                  plan.featured ? "btn-accent" : "btn-ghost",
                ].join(" ")}
              >
                {plan.cta}
              </a>
            </div>
          </motion.div>
        ))}
      </RevealGroup>

      <Reveal className="mx-auto mt-8 max-w-2xl">
        <p className="text-center text-[13px] leading-relaxed text-faint">
          {t.priceNote}
        </p>
      </Reveal>
    </section>
  );
}
