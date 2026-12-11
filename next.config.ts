import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images are pre-sized and compressed to WebP at build-asset time (public/images),
    // so the Vercel Image Optimization service is not used.
    unoptimized: true,
  },
};

export default nextConfig;
