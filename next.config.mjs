/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Deployed on Vercel, so we keep the Next.js image pipeline (AVIF/WebP +
  // responsive srcset). This replaced the old `output: "export"` setup that was
  // needed for GitHub Pages and forced `unoptimized: true`.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [400, 640, 828, 1080, 1200, 1600, 1920],
  },

  // Keeps /privacy/ and /support/ URLs identical to the live site so no
  // existing link or search result breaks.
  trailingSlash: true,


  async redirects() {
    return [
      // The old page lived at /download/; keep that URL working.
      { source: "/download", destination: "/downloads", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
