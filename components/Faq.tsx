"use client";

import { useState } from "react";
import theme from "@/config/theme";
import { Title } from "@/components/Title";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="faq">
      <div className="wrap faq-grid">
        <Title text={theme.faq.title} />
        <div>
          {theme.faq.items.map((f, i) => (
            <div key={f.q} className="qa">
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`a${i}`}
                  id={`q${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {f.q}
                  <i aria-hidden />
                </button>
              </h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="qa-a" data-open={open === i}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
