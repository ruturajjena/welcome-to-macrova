import theme from "@/config/theme";

/**
 * Turns the app palettes in config/theme.ts into CSS custom properties
 * (`--kcal-a`, `--protein-b`, `--accent`, ...). Ember is the default; the
 * others apply when <html data-palette="aurora|electric">.
 */
export function themeCss(): string {
  return Object.entries(theme.palettes)
    .map(([key, colours]) => {
      const vars = Object.entries(colours)
        .map(([k, v]) => `--${k}:${v};`)
        .join("");
      return `${key === "ember" ? ":root" : `html[data-palette="${key}"]`}{${vars}}`;
    })
    .join("");
}
