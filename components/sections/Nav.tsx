"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import theme from "@/config/theme";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Icon } from "@/components/ui/Icon";
import { EASE } from "@/lib/motion";

/**
 * Floating nav — transparent over the hero, then blurs and gains a hairline
 * border once scrolled. Mobile gets an animated full-height drawer.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll and allow Escape to close while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass border-b" : "border-b border-transparent"
        }`}
        style={
          scrolled
            ? undefined
            : { background: "transparent", backdropFilter: "none" }
        }
      >
        <nav className="container-page flex h-16 items-center justify-between gap-4">
          <Logo />

          {/* Section links */}
          <div className="hidden items-center gap-6 lg:flex">
            {theme.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* App links */}
            <a
              href={theme.nav.app.dashboard.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-muted transition-colors hover:text-ink lg:inline"
            >
              {theme.nav.app.dashboard.label}
            </a>
            <a
              href={theme.nav.app.login.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-muted transition-colors hover:text-ink lg:inline"
            >
              {theme.nav.app.login.label}
            </a>

            <ThemeToggle />

            <a
              href={theme.nav.cta.href}
              className="btn btn-accent h-10 px-4 text-sm"
            >
              <Icon name="Sparkles" className="h-4 w-4" />
              <span className="hidden sm:inline">{theme.nav.cta.label}</span>
              <span className="sm:hidden">Free</span>
            </a>

            {/* Drawer trigger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition-colors hover:bg-surface-2 lg:hidden"
            >
              <Icon name="Menu" className="h-[18px] w-[18px]" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-drawer"
            className="fixed inset-0 z-[60] lg:hidden"
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <motion.div
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              variants={{ hidden: { x: "100%" }, show: { x: 0 } }}
              transition={{ duration: 0.42, ease: EASE }}
              className="absolute inset-y-0 right-0 flex w-[min(20rem,86vw)] flex-col border-l border-border bg-bg p-6"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition-colors hover:bg-surface-2"
                >
                  <Icon name="X" className="h-[18px] w-[18px]" />
                </button>
              </div>

              <div className="mt-8 grid gap-1">
                {theme.nav.links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, ease: EASE }}
                    className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-surface-2"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto grid gap-2 border-t border-border pt-6">
                <a
                  href={theme.nav.app.dashboard.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  <Icon name="Monitor" className="h-4 w-4" />
                  {theme.nav.app.dashboard.label}
                </a>
                <a
                  href={theme.nav.app.login.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  {theme.nav.app.login.label}
                </a>
                <a
                  href={theme.nav.cta.href}
                  onClick={() => setOpen(false)}
                  className="btn btn-accent w-full"
                >
                  <Icon name="Sparkles" className="h-4 w-4" />
                  {theme.nav.cta.label}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
