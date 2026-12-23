import Link from 'next/link'
import { getSafeCharbots } from '@/lib/seo/charbot'
import { THEMES } from '@/lib/seo/themes'
import { CardList } from './parts'

/** 홈 아래쪽 안내. 검색엔진이 캐릭터·장르 페이지로 따라갈 수 있는 링크 모음이기도 하다 */
export default async function HomeHub() {
  const cards = (await getSafeCharbots()).slice(0, 12)
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 text-secondary-900 dark:text-dark-secondary-800">
      <h2 className="text-xl font-bold">장르별 AI 캐릭터 채팅</h2>
      <p className="mt-2 text-sm leading-relaxed">
        스토리네이션(스네)은 AI 캐릭터와 대화하며 세계관과 이야기를 함께 만드는 캐릭터 채팅이에요. 마음에 드는 장르부터 골라 보세요.
      </p>
      <p className="mt-4 flex flex-wrap gap-2 text-sm">
        {THEMES.map((t) => (
          <Link key={t.slug} href={`/characters/${t.slug}`} prefetch={false} className="rounded-full border border-secondary-300 px-3 py-1 dark:border-dark-secondary-300">
            {t.name}
          </Link>
        ))}
      </p>
      {cards.length > 0 && (
        <div className="mt-6">
          <CardList cards={cards} />
        </div>
      )}
      <p className="mt-6 flex flex-col gap-2 text-sm">
        <Link href="/characters" prefetch={false} className="underline">장르별 캐릭터 모두 보기</Link>
        <Link href="/guide/ai-character-chat" prefetch={false} className="underline">AI 캐릭터 채팅 처음 시작하는 법</Link>
        <Link href="/guide/worldbuilding" prefetch={false} className="underline">세계관 만들기 순서와 정리 양식</Link>
      </p>
    </section>
  )
}
