/** @type {import('next').NextConfig} */
const nextConfig = {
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
