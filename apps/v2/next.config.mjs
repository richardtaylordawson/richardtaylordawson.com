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
    process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''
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
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  pageExtensions: ['js', 'jsx'],
  reactStrictMode: true,
  experimental: {
    scrollRestoration: true,
  },
  images: {
    // Each unique (image, width) pair is one Vercel image transformation.
    // Cache results for 31 days instead of Next 16's 4-hour default.
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 1080, 1920],
    imageSizes: [64, 128, 256],
    // Only the exact project preview images may be optimized, so this site
    // can't be used to transform arbitrary images from these domains.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pwa-shields.richardtaylordawson.com',
        pathname: '/images/social-share.png',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'calculator.richardtaylordawson.com',
        pathname: '/images/social-share.png',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'gaming-trivia.richardtaylordawson.com',
        pathname: '/images/social-share.png',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'giphy-search.richardtaylordawson.com',
        pathname: '/images/social-share.png',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'www.simplyrootedspa.com',
        pathname: '/images/social-share.png',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'balancedtaxsolutions.com',
        pathname: '/images/social-share.png',
        search: '',
      },
    ],
  },
}

export default nextConfig
