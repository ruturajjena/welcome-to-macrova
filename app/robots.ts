import type { MetadataRoute } from "next";
import theme from "@/config/theme";

/**
 * Allows the AI search/citation crawlers explicitly (GPTBot, PerplexityBot,
 * ClaudeBot, Google-Extended…) — blocking them would mean those engines can
 * never cite Macrova.
 */
export default function robots(): MetadataRoute.Robots {
  const base = theme.brand.domain;

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
