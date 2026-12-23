import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL, getSafeCharbots } from '@/lib/seo/charbot'
import { MIN_THEME_CARDS, THEMES, charactersOf } from '@/lib/seo/themes'
import { Breadcrumb, CardList, H2, JsonLd, SeoShell, breadcrumbLd } from '@/views/seo/parts'

export const revalidate = 86400

const title = 'AI 캐릭터 채팅 추천 - 장르별 캐릭터 모음 | 스토리네이션'
const description = '로맨스, 츤데레, 소꿉친구, 로맨스 판타지, 이세계, 수인까지 장르별로 고르는 AI 캐릭터 채팅. 설치와 가입 없이 웹에서 바로 대화할 수 있어요.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/characters' },
  openGraph: { type: 'website', title, description, url: '/characters', siteName: '스토리네이션', images: ['/images/sn-thumb.jpg'] },
}

export default async function CharactersPage() {
  const all = await getSafeCharbots()
  const themes = THEMES.map((theme) => ({ theme, cards: charactersOf(theme, all) })).filter((x) => x.cards.length >= MIN_THEME_CARDS)
  return (
    <SeoShell>
      <JsonLd data={breadcrumbLd(SITE_URL, [{ name: '홈', path: '/' }, { name: '캐릭터', path: '/characters' }])} />
      <Breadcrumb items={[{ name: '홈', href: '/' }, { name: '캐릭터' }]} />
      <h1 className="text-2xl font-bold">장르별 AI 캐릭터 채팅</h1>
      <p className="mt-3 leading-relaxed">
        좋아하는 분위기를 고르면 어울리는 캐릭터를 볼 수 있어요. 마음에 드는 캐릭터를 누르면 첫 장면을 미리 읽고, 가입 없이 바로 대화를 시작할 수 있어요.
      </p>
      <nav aria-label="장르" className="mt-5 flex flex-wrap gap-2 text-sm">
        {themes.map(({ theme }) => (
          <Link key={theme.slug} href={`/characters/${theme.slug}`} className="rounded-full border border-secondary-300 px-4 py-2 dark:border-dark-secondary-300">
            {theme.name}
          </Link>
        ))}
      </nav>
      {themes.map(({ theme, cards }) => (
        <section key={theme.slug}>
          <H2>{theme.name} 캐릭터</H2>
          <CardList cards={cards.slice(0, 3)} />
          <p className="mt-3 text-sm">
            <Link href={`/characters/${theme.slug}`} className="underline">
              {theme.name} 캐릭터 모두 보기
            </Link>
          </p>
        </section>
      ))}
      <H2>처음이라면</H2>
      <p className="flex flex-col gap-2 text-sm">
        <Link href="/guide/ai-character-chat" className="underline">AI 캐릭터 채팅 처음 시작하는 방법</Link>
        <Link href="/guide/worldbuilding" className="underline">세계관 만들기: 설정 정리부터 캐릭터와 대화까지</Link>
      </p>
    </SeoShell>
  )
}
