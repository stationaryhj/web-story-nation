import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  // 한글 닉네임은 이미 인코딩돼 들어올 수 있어 한 번만 인코딩되게 맞춤
  let name = id
  try {
    name = decodeURIComponent(id)
  } catch {}
  return { alternates: { canonical: `/author/${encodeURIComponent(name)}` } }
}

export default function AuthorLayout({ children }: { children: ReactNode }) {
  return children
}
