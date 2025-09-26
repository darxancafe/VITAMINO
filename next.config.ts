import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Поддержка Server Components для Next.js 15
  serverExternalPackages: ['@apollo/client'],
  
  // Оптимизация изображений
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // Оптимизация сборки
  compiler: {
    // Удаляем console.log в продакшене
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;