import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@autoblogwriter/sdk"],
  async redirects() {
    return [
      {
        source: "/docs",
        destination: "https://docs.autoblogwriter.app/",
        permanent: true,
      },
    ];
  },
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
