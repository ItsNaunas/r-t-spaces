import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
  async redirects() {
    return [
      // Old policies URL. A permanent 301 (it used to be a temporary 307).
      { source: "/policies", destination: "/terms", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        // The Vercel copy of the site (r-t-spaces.vercel.app) duplicates www.rtspaces.co.uk.
        // Keep it out of search results without redirecting it, so anything
        // still pointed at that host (webhooks, old links) keeps working.
        // Every page's canonical tag already points at www.rtspaces.co.uk.
        source: "/:path*",
        has: [{ type: "host", value: "r-t-spaces.vercel.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
