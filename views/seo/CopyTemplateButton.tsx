'use client'

import { useState } from 'react'

/** 양식 복사 버튼. 복사가 막힌 브라우저에서는 직접 선택하도록 안내한다 */
export default function CopyTemplateButton({ text }: { text: string }) {
  const [label, setLabel] = useState('양식 복사하기')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('복사했어요')
    } catch {
      setLabel('위 양식을 길게 눌러 복사해 주세요')
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="mt-3 w-full rounded-xl border border-primary-500 px-6 py-3 text-center font-bold text-primary-500"
    >
      {label}
    </button>
  )
}
