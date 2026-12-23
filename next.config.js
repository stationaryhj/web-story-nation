// 검색 결과에 나오면 안 되는 개인 페이지 (robots.txt 로 막으면 noindex 를 읽지 못하므로 막지 않는다)
const NOINDEX_PATHS = [
  '/shop-recharge',
  '/my-account',
  '/my-profile',
  '/my-characters/:path*',
  '/settings',
  '/login/:path*',
  '/guest',
  '/chat-list',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: [
      'universestationery.s3.amazonaws.com',
      's3.amazonaws.com',
      'en.universestationery.imgs',
      's3.us-east-1.amazonaws.com',
      'universestationery-en.s3.us-east-1.amazonaws.com',
    ],
    unoptimized: true,
  },
  async headers() {
    return NOINDEX_PATHS.map(source => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }));
  },
  async rewrites() {
    return [
      {
        source: '/nakama/:path*',
        destination: 'https://chat.universestationery.com/:path*',
      },
      {
        source: '/callback',
        destination: '/oauth-callback.html',
      },
    ];
  },
  turbopack: {},
  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? {
            exclude: ['error'],
          }
        : false,
  },
};

module.exports = nextConfig;
