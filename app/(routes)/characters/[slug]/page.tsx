import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL, getSafeCharbots } from '@/lib/seo/charbot'
import { MIN_THEME_CARDS, THEMES, charactersOf, getTheme } from '@/lib/seo/themes'
import { Breadcrumb, CardList, H2, JsonLd, SeoShell, breadcrumbLd } from '@/views/seo/parts'

export const revalidate = 86400
export const dynamicParams = false
export const generateStaticParams = () => THEMES.map((t) => ({ slug: t.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const theme = getTheme((await params).slug)
  if (!theme) return {}
  const title = `${theme.name} AI 캐릭터 채팅 추천 | 스토리네이션`
  const description = theme.lead.slice(0, 120)
  const url = `/characters/${theme.slug}`
  const count = charactersOf(theme, await getSafeCharbots()).length
  return {
    title,
    description,
    alternates: { canonical: url },
    // 보여 줄 캐릭터가 적은 장르는 내용이 빈약하므로 검색에 올리지 않음
    robots: count >= MIN_THEME_CARDS ? undefined : { index: false, follow: true },
    openGraph: { type: 'website', title, description, url, siteName: '스토리네이션', images: ['/images/sn-thumb.jpg'] },
  }
}

export default async function ThemePage({ params }: Props) {
  const theme = getTheme((await params).slug)
  if (!theme) notFound()
  const cards = charactersOf(theme, await getSafeCharbots()).slice(0, 60)
  return (
    <SeoShell>
      <JsonLd
        data={breadcrumbLd(SITE_URL, [
          { name: '홈', path: '/' },
          { name: '캐릭터', path: '/characters' },
          { name: theme.name, path: `/characters/${theme.slug}` },
        ])}
      />
      <Breadcrumb items={[{ name: '홈', href: '/' }, { name: '캐릭터', href: '/characters' }, { name: theme.name }]} />
      <h1 className="text-2xl font-bold">{theme.name} AI 캐릭터 채팅</h1>
      <p className="mt-3 leading-relaxed">{theme.lead}</p>
      <H2>이렇게 말을 걸어 보세요</H2>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {theme.tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <H2>{theme.name} 캐릭터</H2>
      <CardList cards={cards} />
      <H2>다른 장르</H2>
      <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {THEMES.filter((t) => t.slug !== theme.slug).map((t) => (
          <Link key={t.slug} href={`/characters/${t.slug}`} prefetch={false} className="underline">
            {t.name}
          </Link>
        ))}
      </p>
    </SeoShell>
  )
}
