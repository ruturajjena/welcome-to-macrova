import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import theme from "@/config/theme";
import { themeCss } from "@/lib/cssVars";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-archivo",
});

/* SEO copy comes from theme.seo in config/theme.ts. */
const url = theme.brand.domain;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: theme.seo.title,
  description: theme.seo.description,
  keywords: [...theme.seo.keywords],
  applicationName: theme.brand.name,
  authors: [{ name: theme.brand.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url,
    siteName: theme.brand.name,
    title: theme.seo.title,
    description: theme.seo.description,
    locale: "en_US",
    images: [
      {
        url: theme.seo.ogImage,
        width: 1200,
        height: 630,
        alt: theme.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: theme.seo.title,
    description: theme.seo.description,
    images: [theme.seo.ogImage],
  },
  robots: { index: true, follow: true },
  category: "Health & Fitness",
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

/* ------------------------------------------------------------------ schema --
 * Full @graph so search engines and AI answer engines can resolve Macrova as an
 * entity: the organisation, the site, the app, and the FAQ. Mirrors the FAQ
 * copy rendered on the page (Google requires visible parity).
 * -------------------------------------------------------------------------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${url}/#organization`,
      name: theme.brand.name,
      url,
      logo: `${url}/assets/v3/logo.png`,
      sameAs: [theme.brand.stores.google, theme.brand.stores.apple, ...theme.brand.social.map((s) => s.href)],
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: theme.brand.name,
      description: theme.seo.description,
      publisher: { "@id": `${url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${url}/#app`,
      name: theme.brand.name,
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, Android",
      url,
      downloadUrl: theme.brand.stores.google,
      description: theme.seo.description,
      publisher: { "@id": `${url}/#organization` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [...theme.tiers.free.items, ...theme.tiers.premium.items],
      inLanguage: theme.languages.list.map((l) => l.code),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: theme.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Palette variables generated from config/theme.ts */}
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: ".line > span { transform: none !important } .day, .scan, .plans { height: auto !important }",
            }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
