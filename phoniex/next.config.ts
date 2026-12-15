import type { NextConfig } from "next";

const toBooking = ["/contact", "/partner", "/start", "/era", "/era/index.html"];
const toHome = ["/app", "/app/:path*", "/admin", "/admin/:path*", "/partners/:path*", "/model/:path*", "/media/:path*", "/renovation-media/:path*", "/auth/:path*", "/properties", "/properties/:path*", "/agents", "/automation", "/industries", "/industries/:path*", "/pricing", "/samples", "/login", "/signup", "/onboarding", "/era/home.html"];

// Security headers for every page. The CSP sets only frame-ancestors, so nothing else on the site changes.
// The Builder's preview is a sandboxed srcdoc iframe made by the page itself, so it is not affected.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The website is PHONIEX ERA: its pages live in /public; "/" shows the ERA homepage.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/home.html" }], afterFiles: [], fallback: [] };
  },
  // Old PHONIEX Intelligence addresses (and printed QR codes) go to the matching ERA page.
  async redirects() {
    return [
      ...toBooking.map((source) => ({ source, destination: "/index.html", permanent: false })),
      ...toHome.map((source) => ({ source, destination: "/", permanent: false })),
      { source: "/era/:file", destination: "/:file", permanent: false },
      { source: "/assistant", destination: "/assistant.html", permanent: false },
      { source: "/ai", destination: "/assistant.html", permanent: false },
      { source: "/builder", destination: "/builder.html", permanent: false },
      { source: "/followup", destination: "/followup.html", permanent: false },
    ];
  },
};

export default nextConfig;
