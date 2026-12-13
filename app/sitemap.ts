import type { MetadataRoute } from 'next'
import { SITE_URL, getPopularCharbotsForSeo } from '@/lib/seo/charbot'

// 하루 한 번 새로 만듦
export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/search`, lastModified: now, changeFrequency: 'daily', priority: 0.6 },
  ]
  const chars = await getPopularCharbotsForSeo()
  const seen = new Set<number>()
  for (const c of chars) {
    if (seen.has(c.key)) continue
    seen.add(c.key)
    const d = c.updatedAt ? new Date(c.updatedAt) : now
    base.push({
      url: `${SITE_URL}/chat/${c.key}`,
      lastModified: isNaN(d.getTime()) ? now : d,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }
  return base
}
