import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**', // This wildcard allows any image path from Cloudinary
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/campuses/:slug*',
        destination: '/about#our-campuses',
        permanent: true,
      },
      {
        source: '/campuses',
        destination: '/about#our-campuses',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;