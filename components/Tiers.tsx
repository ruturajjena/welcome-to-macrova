"use client";

import { motion } from "framer-motion";
import theme from "@/config/theme";
import { Title } from "@/components/Title";
import { EASE } from "@/lib/ease";

const s = theme.tiers;

function List({ items, tone }: { items: readonly string[]; tone: string }) {
  return (
    <motion.ul
      className="mt-6"
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {items.map((x) => (
        <li key={x}>
          <svg viewBox="0 0 24 24" className="tick" fill="none" aria-hidden>
            <motion.path
              d="M4 13.2 9.6 18.6 20 6.4"
              stroke={tone}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </svg>
          {x}
        </li>
      ))}
    </motion.ul>
  );
}

export function Tiers() {
  return (
    <section id="tiers" className="tiers wrap">
      <Title text={s.title} />
      <div className="tier-grid">
        <div>
          <h3>{s.free.name}</h3>
          <List items={s.free.items} tone="var(--ink)" />
        </div>
        <div>
          <h3 className="text-[color:var(--accent)]">{s.premium.name}</h3>
          <p className="mt-3 text-lg font-semibold">{s.premium.lead}</p>
          <List items={s.premium.items} tone="var(--accent)" />
        </div>
      </div>
      <p className="mt-10 max-w-[62ch] text-[color:var(--muted)]">{s.note}</p>
      <p className="mt-3 max-w-[62ch] text-[color:var(--muted)]">
        {s.web.text}{" "}
        <a className="font-semibold text-[color:var(--ink)] underline decoration-2 underline-offset-4" href={s.web.href}>
          {s.web.label}
        </a>
      </p>
    </section>
  );
}
