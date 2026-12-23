import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL, getSafeCharbots } from '@/lib/seo/charbot'
import { THEMES } from '@/lib/seo/themes'
import { Breadcrumb, CardList, H2, JsonLd, SeoShell, breadcrumbLd } from '@/views/seo/parts'

export const revalidate = 86400

const title = 'AI 캐릭터 채팅 시작하는 법 - 가입 없이 웹에서 | 스토리네이션'
const description = 'AI 캐릭터 채팅이 처음인 분을 위한 안내. 캐릭터 고르는 법, 첫 마디 예시, 지문 쓰는 법을 정리했어요. 스토리네이션은 가입과 설치 없이 웹에서 바로 해 볼 수 있어요.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/guide/ai-character-chat' },
  openGraph: { type: 'article', title, description, url: '/guide/ai-character-chat', siteName: '스토리네이션', images: ['/images/sn-thumb.jpg'] },
}

const FAQ = [
  { q: '가입하지 않아도 대화할 수 있나요?', a: '네. 캐릭터 페이지에서 대화하기를 누르면 비회원으로 바로 시작돼요. 처음에는 무료로 받은 펜으로 대화해 볼 수 있어요.' },
  { q: '앱을 꼭 설치해야 하나요?', a: '아니요. 웹 브라우저에서 바로 할 수 있어요. 앱이 편하다면 플레이스토어나 앱스토어에서 스토리네이션을 검색하세요.' },
  { q: '캐릭터가 하는 말은 진짜 사람이 쓰는 건가요?', a: '아니요. 제작자가 만든 설정을 바탕으로 AI가 답을 써요. 등장인물과 이야기는 모두 지어낸 것이에요.' },
  { q: '직접 캐릭터를 만들 수도 있나요?', a: '네. 회원이면 이름, 소개, 첫 메시지, 상세 설명을 채워 나만의 캐릭터를 만들 수 있어요.' },
]

export default async function CharacterChatGuide() {
  const cards = (await getSafeCharbots()).slice(0, 6)
  return (
    <SeoShell>
      <JsonLd data={breadcrumbLd(SITE_URL, [{ name: '홈', path: '/' }, { name: 'AI 캐릭터 채팅 시작하기', path: '/guide/ai-character-chat' }])} />
      <Breadcrumb items={[{ name: '홈', href: '/' }, { name: 'AI 캐릭터 채팅 시작하기' }]} />
      <article>
        <h1 className="text-2xl font-bold">AI 캐릭터 채팅, 처음 시작하는 법</h1>
        <p className="mt-3 leading-relaxed">
          AI 캐릭터 채팅은 성격과 배경이 정해진 캐릭터와 글로 대화하며 이야기를 이어 가는 놀이예요. 소설을 읽는 것과 달리 내가 한 말에 따라 다음 장면이 바뀌어요.
        </p>
        <H2>1. 캐릭터 고르기</H2>
        <p className="text-sm leading-relaxed">
          좋아하는 드라마나 웹소설의 분위기를 떠올려 장르부터 고르면 쉬워요. 캐릭터 페이지에서 첫 장면을 미리 읽어 보고, 다음 대사가 궁금해지는 캐릭터를 고르세요.
        </p>
        <p className="mt-3 flex flex-wrap gap-2 text-sm">
          {THEMES.map((t) => (
            <Link key={t.slug} href={`/characters/${t.slug}`} prefetch={false} className="rounded-full border border-secondary-300 px-3 py-1 dark:border-dark-secondary-300">
              {t.name}
            </Link>
          ))}
        </p>
        <H2>2. 첫 마디 쓰기</H2>
        <p className="text-sm leading-relaxed">&quot;안녕&quot;만 보내면 답도 짧아지기 쉬워요. 행동이나 상황을 한 줄 더하면 이야기가 훨씬 빨리 풀려요.</p>
        <ul className="mt-3 space-y-2 rounded-2xl bg-secondary-50 p-4 text-sm leading-relaxed dark:bg-dark-secondary-50">
          <li>인사 대신: *비에 젖은 우산을 접으며* 혹시 여기 자리 있어요?</li>
          <li>관계 정하기: 우리 십 년 친구잖아. 솔직히 말해 봐.</li>
          <li>사건 던지기: 방금 네 이름으로 이상한 편지가 왔어.</li>
        </ul>
        <H2>3. 지문으로 분위기 살리기</H2>
        <p className="text-sm leading-relaxed">
          별표 두 개 사이에 쓴 글(*문을 살짝 닫으며*)은 대사가 아니라 행동과 상황으로 전달돼요. 표정, 거리, 날씨를 적으면 캐릭터의 답도 더 생생해져요.
        </p>
        <H2>4. 이야기가 막힐 때</H2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li>장소를 옮겨 보세요. 예: *한 시간 뒤, 바닷가*</li>
          <li>캐릭터에게 질문을 던져 숨긴 이야기를 꺼내게 해 보세요.</li>
          <li>새 인물이나 갑작스러운 사건을 하나 넣어 보세요.</li>
        </ul>
        <H2>자주 묻는 질문</H2>
        {FAQ.map((f) => (
          <section key={f.q} className="mb-4">
            <h3 className="font-bold">{f.q}</h3>
            <p className="mt-1 text-sm leading-relaxed">{f.a}</p>
          </section>
        ))}
      </article>
      {cards.length > 0 && (
        <>
          <H2>지금 인기 있는 캐릭터</H2>
          <CardList cards={cards} />
        </>
      )}
      <p className="mt-6 text-sm">
        <Link href="/guide/worldbuilding" className="underline">나만의 세계관 만들기 순서와 양식 보기</Link>
      </p>
    </SeoShell>
  )
}
