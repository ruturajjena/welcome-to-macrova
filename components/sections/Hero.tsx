import theme from "@/config/theme";
import { PhoneShowcase } from "@/components/phone/PhoneShowcase";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { Blooms } from "@/components/ui/Blooms";
import { Icon } from "@/components/ui/Icon";

/**
 * Hero — headline + phone (Daily Blueprint / home) with floating cards.
 *
 * The copy column is a Server Component and its entrance is CSS-driven
 * (`.rise`). That matters: framer-motion would server-render `opacity: 0`
 * inline, leaving the LCP headline invisible until hydration — bad for Largest
 * Contentful Paint and broken entirely if JS fails. CSS keyframes run without
 * hydration and are disabled under prefers-reduced-motion.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pt-36"
    >
      <Blooms variant="hero" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <span className="eyebrow rise rise-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {theme.hero.eyebrow}
          </span>

          <h1 className="rise rise-2 mt-5 text-balance text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.1rem]">
            {theme.hero.headline.map((seg, i) => {
              const accent = "accent" in seg && seg.accent;
              return (
                <span key={i} className={accent ? "text-gradient" : undefined}>
                  {seg.text}
                </span>
              );
            })}
          </h1>

          <p className="rise rise-3 mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {theme.hero.subhead}
          </p>

          <div className="rise rise-4 mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:items-start lg:justify-start">
            <a
              href={theme.hero.primary.href}
              className="btn btn-accent h-12 w-full px-6 text-[15px] sm:w-auto"
            >
              <Icon name="Sparkles" className="h-4 w-4" />
              {theme.hero.primary.label}
            </a>
            <a
              href={theme.hero.secondary.href}
              className="btn btn-ghost h-12 w-full px-6 text-[15px] sm:w-auto"
            >
              {theme.hero.secondary.label}
              <Icon name="Play" className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="rise rise-5 mt-7 lg:flex lg:justify-start">
            <StoreBadges className="justify-center lg:justify-start" />
          </div>

          <p className="rise rise-6 mt-5 text-[13px] font-medium text-faint">
            {theme.hero.trust}
          </p>
        </div>

        {/* Phone — client component, animates on mount. */}
        <div className="rise rise-3 relative flex justify-center lg:justify-end">
          <PhoneShowcase
            screen="home"
            cards={theme.hero.cards}
            activeCard={null}
          />
        </div>
      </div>
    </section>
  );
}
