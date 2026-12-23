import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.join(appRoot, "../..");

// Security headers for every route. The CSP lists only what this site loads:
// itself, the AudioEye toolbar, and the Google Fonts that toolbar requests.
//
// Trade-off: pages are prerendered, so there is no per-request nonce to give
// Next's inline scripts, and script-src needs 'unsafe-inline'. The policy still
// blocks scripts from unlisted hosts, framing, plugins, and <base> hijacking,
// but it would not stop an injected inline script.
const contentSecurityPolicy = [
  "default-src 'self'",
  // React's dev build uses eval; production does not.
  `script-src 'self' 'unsafe-inline'${
    process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""
  } https://*.audioeye.com`,
  "style-src 'self' 'unsafe-inline' https://*.audioeye.com https://fonts.googleapis.com",
  "img-src 'self' data: https://*.audioeye.com",
  "font-src 'self' data: https://*.audioeye.com https://fonts.gstatic.com",
  "connect-src 'self' https://*.audioeye.com",
  "frame-src 'self' https://*.audioeye.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // Each unique (image, width) pair is one Vercel image transformation.
    // Keep transformed results cached for 31 days (Next 16 defaults to 4 hours,
    // which re-transforms every image several times a day). Rename a file in
    // /public instead of overwriting it if you need a new version picked up.
    minimumCacheTTL: 2678400,
    // Fewer candidate widths = fewer transformations per image.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [128, 256],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yahtz.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "calculator.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "gaming-trivia.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "pwa-shields.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "apple-music-activity.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "bruner-dynamics.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "easy-as-pie-ui.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "button-creator.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "snake.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "giphy-search.richardtaylordawson.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "www.simplyrootedspa.com",
        pathname: "/images/social-share.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "www.balancedtaxsolutions.com",
        pathname: "/images/social-share.png",
        search: "",
      },
    ],
  },
  turbopack: {
    root: monorepoRoot,
  },
};

export default nextConfig;
