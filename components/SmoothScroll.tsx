"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useSafeReducedMotion } from "@/lib/hooks";

/** Smooth wheel scrolling and gliding anchor links. Off for reduced motion. */
export function SmoothScroll() {
  const reduced = useSafeReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const el = a && document.getElementById(a.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      lenis.scrollTo(el, { duration: 1.4 });
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
