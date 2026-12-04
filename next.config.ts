import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  // The existing WordPress site serves every page with a trailing slash.
  // Keeping the same URLs preserves search rankings and inbound links.
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 768, 1024, 1280, 1600, 1920],
    imageSizes: [32, 64, 96, 128, 256, 384],
    qualities: [70, 75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/video/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/brand/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Removed off-scope K9 service routes (Patrol Dogs only) -> redirect to Patrol Dogs.
      { source: "/search-dogs/", destination: "/patrol-dogs/", permanent: true },
      { source: "/drug-detection-dogs/", destination: "/patrol-dogs/", permanent: true },
      { source: "/drug-detection-dogs-events/", destination: "/patrol-dogs/", permanent: true },
      // Regional Manchester URL aliases -> canonical Manchester page.
      { source: "/k9-security-manchester/", destination: "/manchester/", permanent: true },
      { source: "/manchester-security/", destination: "/manchester/", permanent: true },
      // Old WordPress feed / author archives have no equivalent.
      { source: "/feed/", destination: "/blogs/", permanent: true },
      { source: "/author/:slug*", destination: "/blogs/", permanent: true },
      { source: "/category/:slug*", destination: "/blogs/", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
