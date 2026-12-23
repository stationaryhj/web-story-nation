import type { MetadataRoute } from 'next'
import { SITE_URL, getCharbotForSeo, getSafeCharbots, isIndexable } from '@/lib/seo/charbot'
import { MIN_THEME_CARDS, THEMES, charactersOf } from '@/lib/seo/themes'

// 하루 한 번 새로 만듦
export const revalidate = 86400

const MAX_CHARACTERS = 1000
/** 소개 페이지에 읽을 글이 이보다 짧으면 사이트맵에 넣지 않음 */
const MIN_TEXT = 200
const BATCH = 10

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cards = await getSafeCharbots()
  const out: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/characters`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/guide/worldbuilding`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/guide/ai-character-chat`, changeFrequency: 'monthly', priority: 0.9 },
    ...THEMES.filter((t) => charactersOf(t, cards).length >= MIN_THEME_CARDS).map((t) => ({
      url: `${SITE_URL}/characters/${t.slug}`,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/search`, changeFrequency: 'daily', priority: 0.4 },
  ]
  const targets = cards.slice(0, MAX_CHARACTERS)
  for (let i = 0; i < targets.length; i += BATCH) {
    const batch = targets.slice(i, i + BATCH)
    const details = await Promise.all(batch.map((c) => getCharbotForSeo(String(c.key), revalidate)))
    batch.forEach((card, n) => {
      const c = details[n]
      if (!c || !isIndexable(c)) return
      if (c.intro.length + c.detail.length + c.firstScene.length < MIN_TEXT) return
      const d = card.updatedAt ? new Date(card.updatedAt) : null
      out.push({
        url: `${SITE_URL}/chat/${card.key}`,
        lastModified: d && !Number.isNaN(d.getTime()) ? d : undefined,
        changeFrequency: 'weekly',
        priority: 0.6,
      })
    })
  }
  return out
}
