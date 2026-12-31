import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * 'unsafe-inline' is needed because Next.js inlines small scripts into the HTML.
 * The alternative, nonces, would force every page to render per request and lose
 * static performance. Add third-party origins (analytics, CMS images) here.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // The dithered artwork blurs easily, so every image is served at 90.
    // AVIF is left out because Next.js compresses it harder than the number set.
    formats: ["image/webp"],
    qualities: [90],
    // The defaults plus 1440 and 2880, so the design width gets an exact match.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 2880, 3840],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Addresses on the previous site. The terms themselves refer to `/privacy`.
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      {
        source: "/terms.pdf",
        destination: "/terms-and-conditions",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
