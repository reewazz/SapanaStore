import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // <--- REQUIRED for Static Export
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
