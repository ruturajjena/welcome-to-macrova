"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import theme from "@/config/theme";
import { LiveRing } from "@/components/Rings";

/** Fixed bar. The ring around the logo fills as you read down the page. */
export function Nav() {
  const { scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => setCurrent((c) => (e.isIntersecting ? `#${e.target.id}` : c === `#${e.target.id}` ? "" : c))),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    theme.nav.links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="nav" data-solid={solid && !open}>
        <div className="wrap">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-ring">
              <LiveRing value={scrollYProgress} tone="kcal" width={64} track={0.3} />
              <Image src="/assets/v3/logo.png" alt="" width={60} height={60} priority />
            </span>
            {theme.brand.name}
          </a>
          <nav className="hide-sm ml-auto flex gap-8" aria-label="Sections">
            {theme.nav.links.map((l) => (
              <a key={l.href} href={l.href} aria-current={current === l.href ? "location" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 min-[901px]:ml-0">
            <a className="btn" href={theme.nav.cta.href} onClick={() => setOpen(false)}>
              {theme.nav.cta.label}
            </a>
            <button
              type="button"
              className="menu-btn min-[901px]:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
            >
              <span>
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>
      <nav id="menu" className="menu min-[901px]:hidden" data-open={open} aria-label="Menu">
        {theme.nav.links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href={theme.nav.app.href} onClick={() => setOpen(false)}>
          {theme.nav.app.label}
        </a>
      </nav>
    </>
  );
}
