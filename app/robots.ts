import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo/charbot'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // 내 정보·충전 같은 개인 페이지는 여기서 막지 않고 next.config.js 의 noindex 헤더로 뺀다.
        // (여기서 막으면 구글이 noindex 를 읽지 못해 주소만 검색에 남는다)
        disallow: [
          '/payment',
          '/callback',
          '/pass',
          '/skeleton-example',
          '/nakama/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
