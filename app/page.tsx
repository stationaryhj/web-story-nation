import type { Metadata } from 'next'
import MainPage from '@/views/main/home'
import PageTransition from '@/components/motion/PageTransition'

// /?chrbot_key=… 공유 링크·utm이 붙은 주소도 모두 홈 하나로 묶음
export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <PageTransition>
      <MainPage />
    </PageTransition>
  )
}
