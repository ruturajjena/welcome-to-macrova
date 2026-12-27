"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { flushSync } from "react-dom";
import type { PaletteKey } from "@/config/theme";

type Ctx = { palette: PaletteKey; choose: (p: PaletteKey, from: HTMLElement) => void };
const PaletteContext = createContext<Ctx>({ palette: "ember", choose: () => {} });
export const usePalette = () => useContext(PaletteContext);

type VTDocument = Document & { startViewTransition?: (cb: () => void) => unknown };

/** Recolours the whole page, wiping outwards from the button that was pressed. */
export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [palette, setPalette] = useState<PaletteKey>("ember");

  const choose = useCallback((p: PaletteKey, from: HTMLElement) => {
    const root = document.documentElement;
    const r = from.getBoundingClientRect();
    root.style.setProperty("--wx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--wy", `${r.top + r.height / 2}px`);
    const apply = () =>
      flushSync(() => {
        root.dataset.palette = p;
        setPalette(p);
      });
    const doc = document as VTDocument;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced) doc.startViewTransition(apply);
    else apply();
  }, []);

  return <PaletteContext.Provider value={{ palette, choose }}>{children}</PaletteContext.Provider>;
}
