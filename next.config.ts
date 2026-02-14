import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@autoblogwriter/sdk"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
      },
    ],
  },
};

export default nextConfig;
