import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL, getSafeCharbots } from '@/lib/seo/charbot'
import { charactersOf, getTheme } from '@/lib/seo/themes'
import CopyTemplateButton from '@/views/seo/CopyTemplateButton'
import { Breadcrumb, CardList, H2, JsonLd, SeoShell, breadcrumbLd } from '@/views/seo/parts'

export const revalidate = 86400

const title = '세계관 만들기 사이트 - 세계관 정리·설정 양식 복사 | 스토리네이션'
const description = '세계관 만들기 순서 7단계와 버튼 하나로 복사하는 세계관 설정 양식, 채워 넣은 예시까지. 완성한 설정은 스토리네이션에서 AI 캐릭터로 만들어 직접 대화해 볼 수 있어요.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/guide/worldbuilding' },
  openGraph: { type: 'article', title, description, url: '/guide/worldbuilding', siteName: '스토리네이션', images: ['/images/sn-thumb.jpg'] },
}

const STEPS = [
  { h: '1. 한 문장으로 요약하기', p: '"마법을 쓰면 기억을 잃는 나라"처럼 현실과 다른 점 하나를 한 문장으로 적어요. 이 문장이 흔들리지 않으면 나머지 설정도 덜 꼬여요.' },
  { h: '2. 규칙과 대가 정하기', p: '마법, 초능력, 기술이 무엇을 할 수 있는지보다 무엇을 할 수 없는지를 먼저 정해요. 대가가 분명할수록 사건이 저절로 생겨요.' },
  { h: '3. 장소 세 곳만 만들기', p: '처음부터 지도 전체를 그릴 필요는 없어요. 주인공이 사는 곳, 갈등이 있는 곳, 아무도 가지 않는 곳 이렇게 세 곳이면 이야기를 시작할 수 있어요.' },
  { h: '4. 세력과 원하는 것 적기', p: '나라, 길드, 가문마다 원하는 것을 한 줄씩 적어요. 원하는 것이 서로 부딪치는 두 세력이 이야기의 중심 갈등이 돼요.' },
  { h: '5. 평범한 하루 상상하기', p: '그 세계 사람은 아침에 무엇을 먹고 무엇으로 돈을 벌까요? 이런 작은 설정이 세계를 진짜처럼 느끼게 해요.' },
  { h: '6. 인물 넣기', p: '규칙 때문에 손해를 본 사람과 이득을 본 사람을 한 명씩 만들어요. 세계관을 설명하지 않아도 두 사람의 대화로 설정이 드러나요.' },
  { h: '7. 직접 말을 걸어 보기', p: '설정집만 읽어서는 빈틈이 잘 안 보여요. 인물에게 질문을 던져 보면 정하지 않은 부분이 바로 드러나요.' },
]

const TEMPLATE = `[세계관 이름]
한 문장 요약:
시대와 분위기:

[규칙]
할 수 있는 것:
할 수 없는 것:
대가:

[장소]
주인공이 사는 곳:
갈등이 있는 곳:
아무도 가지 않는 곳:

[세력]
세력 A / 원하는 것:
세력 B / 원하는 것:

[인물]
이름 / 나이 / 하는 일:
말투와 버릇:
숨기는 것:
나(대화 상대)와의 관계:

[첫 장면]
언제, 어디서, 무슨 일이 벌어지고 있나:`

const EXAMPLE = `[세계관 이름]
잊힌 등대의 나라
한 문장 요약: 마법을 쓸 때마다 가장 아끼는 기억이 하나씩 사라지는 나라
시대와 분위기: 증기선이 막 다니기 시작한 항구 도시, 늘 안개가 낌

[규칙]
할 수 있는 것: 등대 불빛이 닿는 곳에서 바람과 물을 움직이기
할 수 없는 것: 죽은 사람을 되살리기, 사라진 기억을 되찾기
대가: 마법 한 번에 기억 하나

[장소]
주인공이 사는 곳: 항구 끝의 낡은 등대
갈등이 있는 곳: 기억을 사고파는 야시장
아무도 가지 않는 곳: 불이 꺼진 일곱 번째 등대

[세력]
등대지기 조합 / 원하는 것: 마법을 금지하고 불빛을 지키기
야시장 상인회 / 원하는 것: 더 많은 사람이 마법을 쓰게 하기

[인물]
이름 / 나이 / 하는 일: 서윤 / 27세 / 등대지기
말투와 버릇: 짧게 말하고, 중요한 일은 손등에 적어 둠
숨기는 것: 누구를 잊었는지 모르지만 잊었다는 사실은 앎
나(대화 상대)와의 관계: 서윤이 잊어버린 오랜 친구

[첫 장면]
언제, 어디서, 무슨 일이 벌어지고 있나: 폭풍이 치는 밤, 등대 문을 두드린 나에게 서윤이 "처음 뵙겠습니다"라고 인사한다`

const FAQ = [
  { q: '세계관은 어디까지 정해 놓고 시작해야 하나요?', a: '한 문장 요약, 규칙과 대가, 첫 장면 정도면 충분해요. 나머지는 이야기를 진행하면서 필요할 때 채우는 편이 앞뒤가 잘 맞아요.' },
  { q: '스토리네이션에서 만든 세계관은 어떻게 쓰나요?', a: '캐릭터 만들기에서 상세 설명에 세계관과 인물 설정을, 첫 메시지에 첫 장면을 넣으면 그 설정을 아는 캐릭터와 대화할 수 있어요. 공개하지 않을 설정은 AI에게만 전달되는 칸에 따로 적을 수 있어요.' },
  { q: '나만 볼 수도 있나요?', a: '네. 게시 범위를 비공개로 두면 나만 대화할 수 있어요. 다만 한 번 공개한 캐릭터는 다시 비공개로 바꿀 수 없으니 다듬은 뒤에 공개하세요.' },
]

export default async function WorldbuildingGuide() {
  const all = await getSafeCharbots()
  const pick = ['romance-fantasy', 'modern-fantasy', 'isekai'].flatMap((slug) => {
    const theme = getTheme(slug)
    return theme ? charactersOf(theme, all).slice(0, 4) : []
  })
  const examples = pick.filter((c, i) => pick.findIndex((x) => x.key === c.key) === i).slice(0, 6)
  return (
    <SeoShell>
      <JsonLd data={breadcrumbLd(SITE_URL, [{ name: '홈', path: '/' }, { name: '세계관 만들기', path: '/guide/worldbuilding' }])} />
      <Breadcrumb items={[{ name: '홈', href: '/' }, { name: '세계관 만들기' }]} />
      <article>
        <h1 className="text-2xl font-bold">세계관 만들기: 짜는 순서와 정리 양식</h1>
        <p className="mt-3 leading-relaxed">
          소설, 웹툰, 자캐, 역할극에 쓸 세계관을 처음 만들 때 따라 하기 좋은 순서예요. 아래 양식을 복사해 채운 다음, 스토리네이션에서 캐릭터로 만들면 내가 짠 세계 안에서 직접 대화해 볼 수 있어요.
        </p>
        <H2>세계관 짜는 순서 7단계</H2>
        {STEPS.map((s) => (
          <section key={s.h} className="mb-4">
            <h3 className="font-bold">{s.h}</h3>
            <p className="mt-1 text-sm leading-relaxed">{s.p}</p>
          </section>
        ))}
        <H2>복사해서 쓰는 세계관 정리 양식</H2>
        <pre className="select-all whitespace-pre-wrap rounded-2xl bg-secondary-50 p-4 font-sans text-sm leading-relaxed dark:bg-dark-secondary-50">
          {TEMPLATE}
        </pre>
        <CopyTemplateButton text={TEMPLATE} />
        <H2>세계관 설정 양식을 채운 예시</H2>
        <p className="mb-3 text-sm leading-relaxed">길게 쓰지 않아도 돼요. 칸마다 한 줄씩만 채워도 이야기를 시작할 수 있어요.</p>
        <pre className="whitespace-pre-wrap rounded-2xl bg-secondary-50 p-4 font-sans text-sm leading-relaxed dark:bg-dark-secondary-50">
          {EXAMPLE}
        </pre>
        <H2>만든 세계관으로 AI 캐릭터와 대화하기</H2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>스토리네이션에 로그인하고 &apos;캐릭터 만들기&apos;를 열어요.</li>
          <li>이름과 한 줄 소개를 적고, 첫 메시지에 양식의 &apos;첫 장면&apos;을 넣어요.</li>
          <li>상세 설명에 규칙, 세력, 인물 설정을 붙여 넣어요.</li>
          <li>먼저 비공개로 대화해 보고, 어색한 부분을 고친 뒤 공개해요.</li>
        </ol>
        <p className="mt-5">
          <Link href="/my-characters" prefetch={false} rel="nofollow" className="block rounded-xl bg-primary-500 px-6 py-4 text-center font-bold text-white">
            내 세계관으로 캐릭터 만들기
          </Link>
        </p>
        <H2>자주 묻는 질문</H2>
        {FAQ.map((f) => (
          <section key={f.q} className="mb-4">
            <h3 className="font-bold">{f.q}</h3>
            <p className="mt-1 text-sm leading-relaxed">{f.a}</p>
          </section>
        ))}
      </article>
      {examples.length > 0 && (
        <>
          <H2>세계관이 돋보이는 캐릭터 구경하기</H2>
          <CardList cards={examples} />
          <p className="mt-4 text-sm">
            <Link href="/characters" className="underline">장르별 캐릭터 모두 보기</Link>
          </p>
        </>
      )}
    </SeoShell>
  )
}
