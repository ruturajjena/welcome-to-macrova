import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import theme from "@/config/theme";
import { themeCss } from "@/lib/cssVars";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

/* ---------------------------------------------------------------- SEO ------
 * All copy comes from theme.seo. Keep the existing macrova.in title/description
 * intent so search rankings don't regress. Edit strings in config/theme.ts.
 * -------------------------------------------------------------------------- */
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
        url: "/assets/web-dash-desktop.png",
        width: 2880,
        height: 1800,
        alt: theme.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: theme.seo.title,
    description: theme.seo.description,
    images: ["/assets/web-dash-desktop.png"],
  },
  robots: { index: true, follow: true },
  category: "Health & Fitness",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: theme.colors.light.bg },
    { media: "(prefers-color-scheme: dark)", color: theme.colors.dark.bg },
  ],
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
      logo: `${url}/assets/logo.png`,
      sameAs: [
        theme.brand.stores.google,
        theme.brand.stores.apple,
        ...theme.brand.social.map((s) => s.href),
      ],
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
      featureList: theme.features.items.map((f) => f.title),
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Theme colour variables generated from config/theme.ts */}
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
