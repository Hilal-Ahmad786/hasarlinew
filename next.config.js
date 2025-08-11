/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    
    // Optimize images
    images: {
      domains: ['localhost', 'marmarapert.com'],
      formats: ['image/avif', 'image/webp'],
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    
    // Internationalization
    i18n: {
      locales: ['tr'],
      defaultLocale: 'tr',
    },
    
    // Headers for security and SEO
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            {
              key: 'X-DNS-Prefetch-Control',
              value: 'on'
            },
            {
              key: 'X-XSS-Protection',
              value: '1; mode=block'
            },
            {
              key: 'X-Frame-Options',
              value: 'SAMEORIGIN'
            },
            {
              key: 'X-Content-Type-Options',
              value: 'nosniff'
            },
            {
              key: 'Referrer-Policy',
              value: 'origin-when-cross-origin'
            }
          ]
        }
      ];
    },
    
    // Redirects
    async redirects() {
      return [
        {
          source: '/hasarli-arac',
          destination: '/hizmetler/hasarli-arac-alan',
          permanent: true,
        },
        {
          source: '/kazali-arac',
          destination: '/hizmetler/kazali-arac-alan',
          permanent: true,
        },
      ];
    },
    
    // Environment variables
    env: {
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    },
    
    // Webpack configuration
    webpack: (config, { isServer }) => {
      // Fix for styled-jsx
      if (!isServer) {
        config.resolve.fallback = {
          ...config.resolve.fallback,
          fs: false,
        };
      }
      return config;
    },
  };
  
  module.exports = nextConfig;