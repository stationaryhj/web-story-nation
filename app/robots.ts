import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo/charbot'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/payment',
          '/shop-recharge',
          '/my-account',
          '/my-profile',
          '/my-characters',
          '/settings',
          '/login',
          '/callback',
          '/pass',
          '/guest',
          '/chat-list',
          '/skeleton-example',
          '/nakama/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
