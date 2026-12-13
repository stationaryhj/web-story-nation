// 검색엔진용 캐릭터 정보 조회 (서버에서만 사용)
const API_URL =
  process.env.NEXT_PUBLIC_STORYNATION_API_URL || 'https://krapi.universestationery.com'

export const SITE_URL = 'https://www.storynation.co.kr'

// 검색 노출에서 뺄 단어 (학생·미성년 연상)
const BLOCK_WORDS = ['학생', '학교', '고등', '중학', '초등', '교복', '메스가키', '로리', '미성년', '아이돌 연습생']

export type SeoCharbot = {
  key: number
  title: string
  intro: string
  img: string | null
  nsfw: number
  hidden: boolean
  updatedAt?: string
}

export function imageUrl(url?: string | null): string | null {
  if (!url) return null
  if (url.startsWith('http')) return url
  if (url.indexOf('kr/') > -1) return url.replace('kr/', 'https://d287ta38o0t5x8.cloudfront.net/')
  if (url.indexOf('image/') > -1) return 'https://d2gimcyf1gz7jq.cloudfront.net/' + url.replace(/^\//, '')
  return null
}

export function isSafeForSearch(c: { title?: string; intro?: string; subject?: string }): boolean {
  const text = `${c.title ?? ''} ${c.subject ?? ''} ${c.intro ?? ''}`
  return !BLOCK_WORDS.some((w) => text.includes(w))
}

async function post(path: string, body: unknown, revalidate: number) {
  const res = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    next: { revalidate },
  })
  if (!res.ok) throw new Error(`${path} ${res.status}`)
  return res.json()
}

export async function getCharbotForSeo(id: string): Promise<SeoCharbot | null> {
  const key = Number(id)
  if (!Number.isFinite(key) || key <= 0) return null
  try {
    const j = await post('/api/charbot/get', { world_list_detail_chrbot_key: key }, 3600)
    const c = j?.chrbot
    if (!c) return null
    return {
      key,
      title: String(c.title ?? '').trim(),
      intro: String(c.intro ?? '').trim(),
      img: imageUrl(c.img_url),
      nsfw: Number(c.nsfw ?? 0),
      hidden: Number(c.block_type ?? 0) !== 0 || Number(c.delete_yn ?? 0) !== 0 || !isSafeForSearch(c),
    }
  } catch {
    return null
  }
}

// 인기순 일반(nsfw 2) 캐릭터 목록
export async function getPopularCharbotsForSeo(pages = 3, perPage = 100) {
  const out: { key: number; updatedAt?: string }[] = []
  for (let page = 1; page <= pages; page++) {
    try {
      const j = await post(
        '/api/charbot/getlist',
        { type: '0', chrbot_tag_keys: '', nsfw: 2, order: 1, page, paginate: perPage, countryCode: 'KR', safety: 1 },
        86400
      )
      const list: any[] = j?.chrbotList?.data ?? []
      for (const c of list) {
        if (!c?.world_list_detail_chrbot_key) continue
        if (!isSafeForSearch(c)) continue
        out.push({ key: c.world_list_detail_chrbot_key, updatedAt: c.update_dt || c.updated_at || undefined })
      }
      if (list.length < perPage) break
    } catch {
      break
    }
  }
  return out
}
