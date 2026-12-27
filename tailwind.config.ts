import type { Config } from "tailwindcss";

/** Layout utilities only. Colours come from config/theme.ts through CSS variables. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};

export default config;
