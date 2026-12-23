import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_URL, getCharbotForSeo, isIndexable } from '@/lib/seo/charbot'

// 캐릭터마다 검색 결과에 보일 제목·설명·미리보기 그림
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const c = await getCharbotForSeo(id)
  if (!c || !c.title) {
    return { title: 'AI 캐릭터 채팅 | 스토리네이션', alternates: { canonical: `${SITE_URL}/chat/${id}` } }
  }
  const title = `${c.title} - AI 캐릭터 채팅 | 스토리네이션`
  const intro = c.intro.replace(/\s+/g, ' ').slice(0, 110)
  const description = `${intro}${intro ? ' ' : ''}스토리네이션에서 '${c.title}' 캐릭터와 가입 없이 바로 대화해 보세요.`
  const url = `${SITE_URL}/chat/${c.key}`
  // 성인 캐릭터·숨김·학생 연상 캐릭터는 검색에 올리지 않음
  const noindex = !isIndexable(c)
  const images = !noindex && c.img ? [{ url: c.img, alt: c.title }] : undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { type: 'website', title, description, url, siteName: '스토리네이션', images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images: images?.map((i) => i.url) },
  }
}

export default function ChatIdLayout({ children }: { children: ReactNode }) {
  return children
}
