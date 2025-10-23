import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["localhost"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Enable static exports
  output: "export",
  // Disable server components for now
  experimental: {
    appDir: true,
  },
};

export default nextConfig;
