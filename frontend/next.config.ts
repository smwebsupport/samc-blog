import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  devIndicators: false,
  reactCompiler: true,
  allowedDevOrigins: ['smonstol1520'],
   images: {
    // Add this block to allow images from your Strapi backend
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'smonstol1520',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      }
    ],
  },
};

export default nextConfig;
