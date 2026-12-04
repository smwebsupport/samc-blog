import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Merged from .js
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
  
  // Merged from .ts
  devIndicators: false,
  reactCompiler: true,
  allowedDevOrigins: ['smonstol1520'],
  
  async rewrites() {
    return [
      { 
        source: "/uploads/:path*", 
        destination: "http://127.0.0.1:1337/uploads/:path*" 
      },
    ];
  },
  
  images: {
    unoptimized: true, // From .js
    remotePatterns: [   // From .ts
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
