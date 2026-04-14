/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      ],
    },
    {
      // Proxy routes need relaxed COEP so cross-origin fetch works
      source: '/api/proxy/:path*',
      headers: [
        { key: 'Cross-Origin-Embedder-Policy', value: 'unsafe-none' },
        { key: 'Cross-Origin-Opener-Policy', value: 'unsafe-none' },
      ],
    },
  ],
};

module.exports = nextConfig;
