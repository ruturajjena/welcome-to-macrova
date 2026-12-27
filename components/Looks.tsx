"use client";

import theme from "@/config/theme";
import { usePalette } from "@/components/Palette";
import { PhoneStack, Swing } from "@/components/Phone";
import { Title } from "@/components/Title";

const s = theme.looks;

function Swatch({ p }: { p: keyof typeof theme.palettes }) {
  const c = theme.palettes[p];
  const rings = [
    { r: 41, w: 15, from: c["kcal-a"], to: c["kcal-b"], v: 0.78 },
    { r: 23, w: 15, from: c["protein-a"], to: c["protein-b"], v: 0.62 },
  ];
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden>
      {rings.map((g, i) => (
        <g key={i} transform="rotate(-90 50 50)">
          <linearGradient id={`${p}${i}`}>
            <stop stopColor={g.from} />
            <stop offset="1" stopColor={g.to} />
          </linearGradient>
          <circle cx="50" cy="50" r={g.r} stroke={g.from} strokeWidth={g.w} opacity="0.3" />
          <circle
            cx="50"
            cy="50"
            r={g.r}
            stroke={`url(#${p}${i})`}
            strokeWidth={g.w}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={`${g.v} 2`}
          />
        </g>
      ))}
    </svg>
  );
}

/** The app's theme picker. It recolours this page as well as the phone. */
export function Looks() {
  const { palette, choose } = usePalette();
  return (
    <section id="looks" className="looks">
      <div className="looks-glow" aria-hidden />
      <div className="wrap split">
        <div>
          <Title text={s.title} />
          <p className="lead mt-6">{s.sub}</p>
          <div className="swatches" role="radiogroup" aria-label="Colour theme">
            {s.options.map((o) => (
              <button
                key={o.key}
                type="button"
                role="radio"
                aria-checked={palette === o.key}
                className="swatch"
                onClick={(e) => choose(o.key, e.currentTarget)}
              >
                <Swatch p={o.key} />
                <span>{o.name}</span>
              </button>
            ))}
          </div>
        </div>
        <Swing from={-24} to={14}>
          <PhoneStack screens={s.options.map((o) => ({ key: o.key, src: o.screen }))} active={palette} alt={s.screenAlt} />
        </Swing>
      </div>
    </section>
  );
}
