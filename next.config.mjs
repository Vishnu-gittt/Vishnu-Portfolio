const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy for the static site.
// - 'unsafe-inline' scripts: required by Next.js App Router's inline hydration payload (no nonce setup).
// - 'unsafe-inline' styles: required by framer-motion's inline style animations.
// - 'unsafe-eval' only in development (React Refresh / HMR).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // CSP on pages/assets, but not the PDF (browser PDF viewers can misbehave under a strict CSP)
        source: "/((?!.*\\.pdf$).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
      {
        source: "/Vishnu%20Varthan%20N%20-%20Resume.pdf",
        headers: [{ key: "Content-Type", value: "application/pdf" }],
      },
    ];
  },
};

export default nextConfig;
