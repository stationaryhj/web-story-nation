import type { Metadata } from 'next'
import MainPage from '@/views/main/home'
import PageTransition from '@/components/motion/PageTransition'
import { getCharbotForSeo, isIndexable } from '@/lib/seo/charbot'
import HomeHub from '@/views/seo/HomeHub'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

// /?chrbot_key=번호 공유 링크는 그 캐릭터의 소개 페이지로, 나머지 주소(utm 등)는 홈 하나로 묶음.
// 검색에 올리지 않는 캐릭터(성인·숨김·학생 연상)는 전처럼 홈으로 묶는다.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const key = (await searchParams).chrbot_key
  const c = typeof key === 'string' ? await getCharbotForSeo(key) : null
  return { alternates: { canonical: c?.title && isIndexable(c) ? `/chat/${c.key}` : '/' } }
}

export default async function Page({ searchParams }: Props) {
  // 주소 뒤 값(tab, chrbot_key)에 따라 달라지므로 요청마다 서버에서 그림
  await searchParams
  return (
    <PageTransition>
      <MainPage hub={<HomeHub />} />
    </PageTransition>
  )
}
