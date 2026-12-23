'use client'

import React, { useEffect, useState } from 'react'
import { Suspense } from 'react'
import ChatDetailClient from '@/views/chat/detail'
import { NakamaProvider } from '@/app/providers/NakamaProviders'
import { CHAT_URL } from '@/services/api/storyNationApi';
import { useChatStore } from '@/store/useChatStore'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { ChrbotData } from '@/types/api'


const serverConfig = {
  serverUrl: CHAT_URL || '',
  serverPort: '443',
  useSSL: true,
  autoConnect: false,
  serverKey: 'defaultkey'
} as const;

const checkChatBotData = (chatBot: ChrbotData) => {
  if (chatBot.block_type !== 0) {
    toast.error('정책 위반 사항이 포함되어 비공개된 캐릭터입니다.', {
      toastId: 'block-error',
    })
    return false
  }

  if (chatBot.delete_yn !== 0) {
    toast.error('삭제된 캐릭터입니다.', {
      toastId: 'delete-error',
    })
    return false
  }

  return true
}

export default function ChatEntry({ id }: { id: string }) {
  const router = useRouter()
  const { isLoading, error, chatBotData, fetchChatBotData } = useChatStore()

  // 불러오기를 마치기 전에는 '찾을 수 없습니다' 대신 로딩 표시
  const [isRequested, setIsRequested] = useState(false)

  useEffect(() => {
    const initPage = async () => {
      await fetchChatBotData(Number(id))
      setIsRequested(true)
      if (chatBotData && !checkChatBotData(chatBotData)) {
        router.back()
      }
    }
    initPage()
  }, [id])


  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  if (!chatBotData && !isRequested) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if(!chatBotData) {
    return <div>캐릭터 정보를 찾을 수 없습니다. {id}</div>
  }


  return (
    <div className="flex flex-col justify-center items-center h-screen w-100vw bg-neutral-100 dark:bg-dark-background-DEFAULT">
      <div className="flex flex-col justify-center items-center h-screen max-w-[1280px] w-full bg-neutral-100 dark:bg-dark-background-DEFAULT">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
          }
        >
          <NakamaProvider {...serverConfig}>
            <ChatDetailClient characterId={id} />
          </NakamaProvider>
        </Suspense>
      </div>
    </div>
  )
}
