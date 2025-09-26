import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mihouse.ge',
        port: '',
        pathname: '/image/cache/catalog/products/**',
      },
      {
        protocol: 'https',
        hostname: 'icrshop.ge',
        port: '',
        pathname: '/assets/local/catalog/thumbnails/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.superstore.ge',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'roniko.ge',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'media.dressup.ge',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
