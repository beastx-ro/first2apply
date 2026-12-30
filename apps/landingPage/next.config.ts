import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    esmExternals: 'loose',
  },
  allowedDevOrigins: ['local.first2apply.com', 'app.local.first2apply.com', 'dragos.beastx.ro'],
};

export default nextConfig;
