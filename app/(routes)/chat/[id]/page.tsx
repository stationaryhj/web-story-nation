import { getCharbotForSeo, getSafeCharbots, pickRelated } from '@/lib/seo/charbot'
import ChatEntry from '@/views/chat/entry'
import CharacterLanding from '@/views/seo/CharacterLanding'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// 쇼츠·광고 링크(from, utm_source)와 채팅 화면에서 돌아온 경우(adult)는 전처럼 바로 대화로 넘긴다.
// 아무 표시 없이 들어온 사람(검색)에게는 읽을 글이 있는 소개 페이지를 먼저 보여 준다.
export default async function ChatPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams])
  if (query.from || query.utm_source || query.adult) return <ChatEntry id={id} />

  const c = await getCharbotForSeo(id)
  if (!c || !c.title) return <ChatEntry id={id} />
  const related = pickRelated(await getSafeCharbots(), c.tags, c.key)
  return <CharacterLanding c={c} related={related} />
}
