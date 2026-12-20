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
    // Remote project previews are served unoptimized, so no remote hosts are
    // allowed through /_next/image. This also stops anyone using this site as
    // an image-optimization proxy for other domains.
    remotePatterns: [],
  },
}

export default nextConfig
