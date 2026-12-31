// 검색엔진용 캐릭터 정보 조회 (서버에서만 사용)
const API_URL =
  process.env.NEXT_PUBLIC_STORYNATION_API_URL || 'https://krapi.universestationery.com'

export const SITE_URL = 'https://www.storynation.co.kr'

// 검색 노출에서 뺄 단어 (학생·미성년 연상, 선정적·가학적 설정). 태그까지 함께 본다.
// 모든 글(상세 설명·첫 장면 포함)에서 보는 단어
const BLOCK_WORDS = [
  '학생', '학교', '고등', '중학', '초등', '교복', '메스가키', '로리', '미성년', '아이돌 연습생', '아이돌양성',
  '여고', '남고', '고교', '수학여행', '일진', '왕따', '찐따', '쇼타', '급식', '고딩', '중딩', '조교', '참교육', '변태',
  '야동', '섹스', '강간', '능욕', '근친', '의붓', '스캇', '네토', '19금', '팬티', '속옷', '알몸', '비키니', '파파카츠', '성인용',
  // 어린이가 주인공인 만화 캐릭터·유아 설정
  '짱구', '유치원', '잼민',
]
// 제목·소개·태그에만 보는 단어 (긴 글에서는 '제자리', '가슴이 뛴다'처럼 다른 뜻으로 흔히 쓰임)
const BLOCK_WORDS_SUMMARY = [
  '같은 반', '같은반', '반장', '아카데미', '선생', '제자', '소녀', '소년', '노예', '길들이', '남매', '누나', '여동생',
  '오빠', '엄마', '임신', '밝히는', '방귀', 'NTR', '가슴', '신체검사',
]
// 1~18세·살 표기 ('15세 이용가' 같은 등급 표기는 제외)
const MINOR_AGE = /(^|\D)(\d|1[0-8])\s*(세|살)(?!대|기|계|\s*(이용|이상))/

export type SeoCharbot = {
  key: number
  title: string
  intro: string
  img: string | null
  nsfw: number
  hidden: boolean
  author: string
  tags: string[]
  /** 제작자가 공개로 둔 상세 설명 */
  detail: string
  /** 첫 장면(첫 메시지) */
  firstScene: string
}

export type SeoCard = { key: number; title: string; intro: string; img: string | null; tags: string[]; updatedAt?: string }

export function imageUrl(url?: string | null): string | null {
  if (!url) return null
  if (url.startsWith('http')) return url
  if (url.indexOf('kr/') > -1) return url.replace('kr/', 'https://d287ta38o0t5x8.cloudfront.net/')
  if (url.indexOf('image/') > -1) return 'https://d2gimcyf1gz7jq.cloudfront.net/' + url.replace(/^\//, '')
  return null
}

const joinText = (parts: unknown[]) => parts.map((v) => (v == null ? '' : String(v))).join(' ')

/** @param summary 제목·소개·태그  @param body 상세 설명·첫 장면 */
export function isSafeForSearch(summary: unknown[], body: unknown[] = []): boolean {
  const head = joinText(summary)
  const text = `${head} ${joinText(body)}`
  return (
    !BLOCK_WORDS.some((w) => text.includes(w)) &&
    !BLOCK_WORDS_SUMMARY.some((w) => head.includes(w)) &&
    !MINOR_AGE.test(text)
  )
}

const splitTags = (tags: unknown) =>
  String(tags ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

// {{user}} 뒤에 받침 없는 이름용 조사가 붙어 있으면 '당신'에 맞게 바꿈
const USER_JOSA: Record<string, string> = { 는: '은', 를: '을', 가: '이', 와: '과', 로: '으로', 야: '', 랑: '이랑' }

/** {{user}}·마크다운·그림 주소를 걷어 내고 읽을 수 있는 글로 바꿈 */
export function cleanText(raw: unknown, charName: string): string {
  return String(raw ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\{\{user\}\}(는|를|가|와|로|야|랑)?/gi, (_m, josa?: string) => `당신${josa ? USER_JOSA[josa] : ''}`)
    .replace(/\{\{char\}\}/gi, charName)
    .replace(/[*#`]+/g, '')
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** 첫 메시지는 일반 글이거나, 스토리형 캐릭터는 JSON 으로 저장돼 있음 */
function parseFirstTalk(raw: unknown): string {
  const text = String(raw ?? '').trim()
  if (!text.startsWith('{')) return text
  try {
    const messages = JSON.parse(text)?.examples?.[0]?.example
    if (!Array.isArray(messages)) return ''
    return messages.map((m: { message?: string }) => m?.message ?? '').join('\n\n')
  } catch {
    return ''
  }
}

export function cut(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text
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

export async function getCharbotForSeo(id: string, revalidate = 3600): Promise<SeoCharbot | null> {
  const key = Number(id)
  if (!Number.isFinite(key) || key <= 0) return null
  try {
    const j = await post('/api/charbot/get', { world_list_detail_chrbot_key: key }, revalidate)
    const c = j?.chrbot
    if (!c) return null
    const title = String(c.title ?? '').trim()
    const detail = Number(c.content_show_yn) === 2 ? cleanText(c.content_public, title) : ''
    const firstScene = cleanText(parseFirstTalk(c.first_talk), title)
    return {
      key,
      title,
      intro: cleanText(c.intro, title),
      img: imageUrl(c.img_url),
      nsfw: Number(c.nsfw ?? 0),
      hidden:
        Number(c.block_type ?? 0) !== 0 ||
        Number(c.delete_yn ?? 0) !== 0 ||
        !isSafeForSearch([c.title, c.subject, c.intro, c.tags], [detail, firstScene]),
      author: String(c.nick_nm ?? '').trim(),
      tags: splitTags(c.tags),
      detail,
      firstScene,
    }
  } catch {
    return null
  }
}

/** 검색에 올려도 되는 캐릭터인지 (성인·숨김·학생 연상 제외) */
export const isIndexable = (c: SeoCharbot) => !c.hidden && c.nsfw !== 1

/** 인기순 일반(nsfw 2) 캐릭터 목록. 검색에 올려도 되는 것만. 하루 한 번 새로 읽음 */
export async function getSafeCharbots(maxPages = 25, perPage = 100): Promise<SeoCard[]> {
  const out = new Map<number, SeoCard>()
  for (let page = 1; page <= maxPages; page++) {
    try {
      const j = await post(
        '/api/charbot/getlist',
        { type: '0', chrbot_tag_keys: '', nsfw: 2, order: 1, page, paginate: perPage, countryCode: 'KR', safety: 1 },
        86400
      )
      const list: any[] = j?.chrbotList?.data ?? []
      for (const c of list) {
        const key = c?.world_list_detail_chrbot_key
        if (!key || out.has(key) || !c.title) continue
        if (!isSafeForSearch([c.title, c.subject, c.intro, c.tags])) continue
        const title = String(c.title).trim()
        out.set(key, {
          key,
          title,
          intro: cleanText(c.intro, title).replace(/\s+/g, ' '),
          img: imageUrl(c.img_url),
          tags: splitTags(c.tags),
          updatedAt: c.update_dt || c.updated_at || undefined,
        })
      }
      if (list.length < perPage) break
    } catch {
      break
    }
  }
  return [...out.values()]
}

/** 같은 태그가 많은 순으로 비슷한 캐릭터 */
export function pickRelated(all: SeoCard[], tags: string[], exceptKey: number, count = 6): SeoCard[] {
  return all
    .filter((c) => c.key !== exceptKey)
    .map((c, i) => ({ c, i, score: c.tags.filter((t) => tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, count)
    .map((x) => x.c)
}
