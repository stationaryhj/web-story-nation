'use client'

import { getAnalytics, logEvent } from 'firebase/analytics'
import app from '@/app/firebase'

/** 비회원도 바로 대화 화면으로 넘어가는 버튼. 누르기 전에는 계정을 만들지 않는다(검색 로봇이 비회원 계정을 만드는 것도 막음) */
export default function StartChatButton({ id, title }: { id: number; title: string }) {
  const onClick = () => {
    try {
      logEvent(getAnalytics(app), 'search_start_chat', { character_id: String(id), character_title: title })
    } catch {}
  }
  return (
    <a
      href={`/chat/${id}?from=search`}
      rel="nofollow"
      onClick={onClick}
      className="flex w-full items-center justify-center rounded-xl bg-primary-500 px-6 py-4 text-base font-bold text-white"
    >
      가입 없이 바로 대화하기
    </a>
  )
}
